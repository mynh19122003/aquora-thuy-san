// "Văn phòng AI": trang nhỏ chạy trên máy, hiện Claude, Codex, Antigravity đang làm gì.
// Đọc trạng thái thật: tiến trình đang chạy (ps) và nhật ký trong .phoi-hop/ (đã gitignore).
// Chạy: node scripts/van-phong.js  → http://127.0.0.1:3300  (chỉ nghe trên máy này).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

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
    agy: find(/\bagy --print\b/, /zsh -c|perl -e|\[TIM-TAI-LIEU\]|\[KIEM-THU-THIET-BI\]/),
    device: find(/\bagy --print \[KIEM-THU-THIET-BI\]/, /zsh -c|perl -e/),
    research: find(/\bagy --print \[TIM-TAI-LIEU\]/, /zsh -c|perl -e/),
  };
}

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

  const agyLog = [newest("agy-")].filter((x) => x && !/^agy-(tim|thietbi)-/.test(x.name))[0] ||
    trySync(() => fs.readdirSync(DIR), [])
      .filter((f) => f.startsWith("agy-") && !/^agy-(tim|thietbi)-/.test(f))
      .map((f) => ({ file: path.join(DIR, f), name: f, mtime: fs.statSync(path.join(DIR, f)).mtimeMs }))
      .sort((a, b) => b.mtime - a.mtime)[0];
  const devLog = newest("agy-thietbi-");
  const devReport = newest("kiem-thu-thiet-bi");
  const devBusy = ps.device.length > 0;
  const resLog = newest("agy-tim-");
  const resReport = newest("tim-");
  const resBusy = ps.research.length > 0;
  const report = newest("kiem-thu-", "kiem-thu-thiet-bi");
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
        say: codexBusy
          ? lastLineSync(codexLog?.file || "") || "Đang làm…"
          : codexSummary?.line || "Rảnh, chờ Claude giao việc.",
        since: ago(codexBusy ? codexLog?.mtime : codexSummary?.mtime),
      },
      {
        id: "agy",
        name: "Antigravity 1",
        role: "Kiểm thử · báo lỗi",
        busy: agyBusy,
        runFor: elapsed(ps.agy),
        say: agyBusy ? lastLineSync(agyLog?.file || "") || "Đang chạy kiểm thử…" : lastLineSync(agyLog?.file || "") || "Rảnh, chờ có bản để kiểm.",
        report: report?.name || null,
        since: ago(agyBusy ? agyLog?.mtime : report?.mtime ?? agyLog?.mtime),
      },
      {
        id: "agy2",
        name: "Antigravity 2",
        role: "Tìm tài liệu · ảnh · giấy phép",
        busy: resBusy,
        runFor: elapsed(ps.research),
        say: lastLineSync((resBusy ? resLog : resReport ?? resLog)?.file || "") || (resBusy ? "Đang tra cứu…" : "Rảnh, chờ việc tìm tài liệu."),
        report: resReport?.name || null,
        since: ago((resBusy ? resLog : resReport ?? resLog)?.mtime),
      },
      {
        id: "agy3",
        name: "Antigravity 3",
        role: "Kiểm thử iOS · Android",
        busy: devBusy,
        runFor: elapsed(ps.device),
        say: lastLineSync((devBusy ? devLog : devReport ?? devLog)?.file || "") || (devBusy ? "Đang chạy máy ảo…" : "Rảnh, chờ bản cuối để test trên máy ảo."),
        report: devReport?.name || null,
        since: ago((devBusy ? devLog : devReport ?? devLog)?.mtime),
      },
    ],
  };
}

const PAGE = fs.readFileSync(path.join(ROOT, "scripts", "van-phong.html"), "utf8");

http
  .createServer(async (req, res) => {
    if (req.url === "/api/state") {
      const s = await state();
      res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      return res.end(JSON.stringify(s));
    }
    if (req.url === "/" || req.url === "/index.html") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(PAGE);
    }
    res.writeHead(404).end();
  })
  .listen(PORT, "127.0.0.1", () => console.log(`Văn phòng AI: http://127.0.0.1:${PORT}`));
