// "Văn phòng AI": trang nhỏ chạy trên máy, hiện Claude, Codex, Antigravity đang làm gì.
// Đọc trạng thái thật: tiến trình đang chạy (ps) và nhật ký trong .phoi-hop/ (đã gitignore).
// Chạy: node scripts/van-phong.js  → http://127.0.0.1:3300  (chỉ nghe trên máy này).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import os from "node:os";
import crypto from "node:crypto";

const run = promisify(execFile);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DIR = path.join(ROOT, ".phoi-hop");
const PORT = Number(process.env.VAN_PHONG_PORT || 3300);

const safe = async (fn, fallback) => { try { return await fn(); } catch { return fallback; } };
const trySync = (fn, fallback) => { try { return fn(); } catch { return fallback; } };

/** Dòng có nghĩa cuối cùng của một tệp nhật ký (bỏ dòng trống, mã màu, dòng kỹ thuật). */
function lastLineSync(file) {
  try {
    const text = fs.readFileSync(file, "utf8").slice(-20000).replace(/\x1b\[[0-9;]*m/g, "");
    return (
      text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length > 3 && !/^(exit=|\[exited|tokens used|-{3,}|```|#+\s*$)/i.test(l))
        .pop()
        ?.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/file:\/\/\S+/g, "")
        .replace(/[*`]/g, "")
        .slice(0, 220) || ""
    );
  } catch {
    return "";
  }
}

/** Tệp mới nhất trong .phoi-hop khớp tiền tố. */
function newest(prefix, skip) {
  const files = trySync(() => fs.readdirSync(DIR), []);
  let best = null;
  for (const f of files) {
    if (!f.startsWith(prefix) || (skip && f.startsWith(skip))) continue;
    const st = fs.statSync(path.join(DIR, f));
    if (!st.isFile()) continue;
    if (!best || st.mtimeMs > best.mtime) best = { file: path.join(DIR, f), name: f, mtime: st.mtimeMs };
  }
  return best;
}

async function processes() {
  const { stdout } = await safe(() => run("ps", ["-axo", "pid=,etime=,command="]), { stdout: "" });
  const lines = stdout.split("\n");
  const find = (re, not) => lines.filter((l) => re.test(l) && !(not && not.test(l)));
  return {
    codexExec: find(/codex(-darwin[^ ]*)?\/[^ ]*codex exec|\bcodex exec\b/, /zsh -c|perl -e/),
    codexTui: find(/\/codex\s*$/),
    agy: find(/\bagy --print\b/, /zsh -c|perl -e|\[TIM-TAI-LIEU\]/),
    research: find(/\bagy --print \[TIM-TAI-LIEU\]/, /zsh -c|perl -e/),
  };
}

/** Việc chính của một AI, do Claude ghi khi giao việc: .phoi-hop/viec-<id>.json {"viec": "...", "at": ms}. */
const job = (id) => trySync(() => JSON.parse(fs.readFileSync(path.join(DIR, `viec-${id}.json`), "utf8")), null);

/** Đoán bước đang làm từ đuôi nhật ký, nói bằng lời thường (không hiện lệnh, mã, đường dẫn). */
const PHASES = [
  [/web[ _]search|search_query|https?:\/\/|commons\.wikimedia|mendeley/i, "đang tìm trên mạng"],
  [/apply_patch|\*\*\* (Begin|Update|Add) |write_file|replace_file/i, "đang sửa mã"],
  [/flutter (test|analyze)|npm test|node --test|dart analyze/i, "đang chạy kiểm thử"],
  [/screenshot|kieu_h_test|chup-man-hinh|view_image/i, "đang chụp và xem màn hình"],
  [/simctl|emulator-|adb |may-ao/i, "đang chạy máy ảo"],
  [/sed -n|rg -n|cat |read_file|git diff|git status/i, "đang đọc mã"],
];
function phase(file) {
  const tail = trySync(() => fs.readFileSync(file, "utf8").slice(-12000), "");
  let best = null;
  for (const [re, label] of PHASES) {
    const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    let m, last = -1;
    while ((m = g.exec(tail))) last = m.index;
    if (last > (best?.at ?? -1)) best = { at: last, label };
  }
  return best?.label || "đang làm";
}
const sayBusy = (j, file, fallback) => `${j?.viec || fallback} · ${file ? phase(file) : "đang làm"}`;
const sayIdle = (j, fallback) => (j?.viec ? `Vừa xong: ${j.viec}. Đang nghỉ.` : fallback);

const elapsed = (ps) => (ps[0] ? ps[0].trim().split(/\s+/)[1] : "");

async function state() {
  const ps = await processes();
  const ago = (t) => (t ? Math.round((Date.now() - t) / 1000) : null);

  const codexLog = newest("codex-");
  const codexSummary = (() => {
    const md = trySync(() => fs.readdirSync(DIR), []).filter((f) => /^codex-.*\.md$/.test(f));
    if (!md.length) return null;
    const f = md.map((n) => ({ n, t: fs.statSync(path.join(DIR, n)).mtimeMs })).sort((a, b) => b.t - a.t)[0];
    return { name: f.n, mtime: f.t, line: lastLineSync(path.join(DIR, f.n)) };
  })();
  const codexBusy = ps.codexExec.length > 0 || ps.codexTui.length > 0;

  const agyLog = [newest("agy-")].filter((x) => x && !/^agy-tim-/.test(x.name))[0] ||
    trySync(() => fs.readdirSync(DIR), [])
      .filter((f) => f.startsWith("agy-") && !/^agy-tim-/.test(f))
      .map((f) => ({ file: path.join(DIR, f), name: f, mtime: fs.statSync(path.join(DIR, f)).mtimeMs }))
      .sort((a, b) => b.mtime - a.mtime)[0];

  const resLog = newest("agy-tim-");
  const resReport = newest("tim-");
  const resBusy = ps.research.length > 0;
  const report = newest("kiem-thu-");
  const agyBusy = ps.agy.length > 0;

  const claudeFile = path.join(DIR, "claude.json");
  const claudeState = trySync(() => JSON.parse(fs.readFileSync(claudeFile, "utf8")), null);

  const { stdout: git } = await safe(() => run("git", ["status", "--short"], { cwd: ROOT }), { stdout: "" });
  const changed = git.split("\n").filter(Boolean).length;

  const task = (() => {
    const list = trySync(() => fs.readdirSync(path.join(ROOT, "docs")), []).filter((f) => /^YEU-CAU-CODEX.*\.md$/.test(f));
    if (!list.length) return null;
    const f = list.map((n) => ({ n, t: fs.statSync(path.join(ROOT, "docs", n)).mtimeMs })).sort((a, b) => b.t - a.t)[0];
    const first = fs.readFileSync(path.join(ROOT, "docs", f.n), "utf8").split("\n").find((l) => l.startsWith("# "));
    return { file: f.n, title: (first || f.n).replace(/^#\s*/, "") };
  })();

  return {
    now: Date.now(),
    task,
    changed,
    desks: [
      {
        id: "claude",
        name: "Claude",
        role: "Giao việc · điều phối",
        busy: claudeState ? claudeState.busy !== false && ago(claudeState.at) < 900 : false,
        say: claudeState?.say || "Đang chờ việc mới từ chủ dự án.",
        since: claudeState ? ago(claudeState.at) : null,
      },
      {
        id: "codex",
        name: "Codex",
        role: "Viết mã",
        busy: codexBusy,
        runFor: elapsed(ps.codexExec.length ? ps.codexExec : ps.codexTui),
        mode: ps.codexExec.length ? "tự chạy" : ps.codexTui.length ? "bạn đang mở" : "",
        say: codexBusy ? sayBusy(job("codex"), codexLog?.file, "Đang làm việc Claude giao") : sayIdle(job("codex"), "Rảnh, chờ Claude giao việc."),
        since: ago(codexBusy ? codexLog?.mtime : codexSummary?.mtime),
      },
      {
        id: "agy",
        name: "Antigravity 1",
        role: "Kiểm thử · iOS · Android · báo lỗi",
        busy: agyBusy,
        runFor: elapsed(ps.agy),
        say: agyBusy ? sayBusy(job("agy"), agyLog?.file, "Đang kiểm thử") : sayIdle(job("agy"), "Rảnh, chờ có bản để kiểm."),
        report: report?.name || null,
        since: ago(agyBusy ? agyLog?.mtime : report?.mtime ?? agyLog?.mtime),
      },
      {
        id: "agy2",
        name: "Antigravity 2",
        role: "Tìm tài liệu · ảnh · giấy phép",
        busy: resBusy,
        runFor: elapsed(ps.research),
        say: resBusy ? sayBusy(job("agy2"), resLog?.file, "Đang tìm tài liệu") : sayIdle(job("agy2"), "Rảnh, chờ việc tìm tài liệu."),
        report: resReport?.name || null,
        since: ago((resBusy ? resLog : resReport ?? resLog)?.mtime),
      },
    ],
  };
}

const PAGE = fs.readFileSync(path.join(ROOT, "scripts", "van-phong.html"), "utf8");

// Xem qua mạng nội bộ: VAN_PHONG_LAN=1 node scripts/van-phong.js. Cần mã khoá (lưu .phoi-hop/van-phong-key, đã gitignore),
// chỉ nhận máy trong mạng riêng (192.168.x, 10.x, 172.16–31.x). Mặc định chỉ nghe trên chính máy này.
const LAN = process.env.VAN_PHONG_LAN === "1";
const KEY_FILE = path.join(DIR, "van-phong-key");
const KEY = LAN
  ? trySync(() => fs.readFileSync(KEY_FILE, "utf8").trim(), "") ||
    (() => {
      const k = crypto.randomBytes(12).toString("hex");
      fs.mkdirSync(DIR, { recursive: true });
      fs.writeFileSync(KEY_FILE, k, { mode: 0o600 });
      return k;
    })()
  : "";
const privateIp = (ip) => {
  const v = String(ip || "").replace(/^::ffff:/, "");
  return v === "::1" || /^127\./.test(v) || /^10\./.test(v) || /^192\.168\./.test(v) || /^172\.(1[6-9]|2\d|3[01])\./.test(v) || /^f[cd]/i.test(v) || /^fe80:/i.test(v);
};
const sameKey = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
function allowed(req, res, url) {
  if (!LAN) return true;
  if (!privateIp(req.socket.remoteAddress)) {
    res.writeHead(403).end();
    return false;
  }
  const cookie = /(?:^|;\s*)vp=([0-9a-f]+)/.exec(req.headers.cookie || "")?.[1] || "";
  if (cookie && sameKey(cookie, KEY)) return true;
  const q = url.searchParams.get("key") || "";
  if (q && sameKey(q, KEY)) {
    res.writeHead(302, { "set-cookie": `vp=${KEY}; Path=/; HttpOnly; SameSite=Strict; Max-Age=31536000`, location: "/" });
    res.end();
    return false;
  }
  res.writeHead(401, { "content-type": "text/plain; charset=utf-8" }).end("Cần mở bằng đường link có mã khoá (in ra khi bật văn phòng).");
  return false;
}

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    if (!allowed(req, res, url)) return;
    if (url.pathname === "/api/state") {
      const s = await state();
      res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      return res.end(JSON.stringify(s));
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(PAGE);
    }
    res.writeHead(404).end();
  })
  .listen(PORT, LAN ? "0.0.0.0" : "127.0.0.1", () => {
    console.log(`Văn phòng AI: http://127.0.0.1:${PORT}`);
    if (!LAN) return;
    const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal);
    for (const i of ips) console.log(`Trong mạng nhà (mở một lần trên điện thoại): http://${i.address}:${PORT}/?key=${KEY}`);
  });
