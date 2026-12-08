// "Văn phòng AI": trang nhỏ chạy trên máy, hiện Claude, Codex, Antigravity đang làm gì.
// Đọc trạng thái thật: tiến trình đang chạy (ps) và nhật ký trong .phoi-hop/ (đã gitignore).
// Chạy: node scripts/van-phong.js  → http://127.0.0.1:3300  (chỉ nghe trên máy này).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import os from "node:os";
import { createHash, randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

const run = promisify(execFile);
const ROOT = fs.realpathSync(fileURLToPath(new URL("..", import.meta.url)));
const DIR = path.join(ROOT, ".phoi-hop");
const INBOX = path.join(DIR, "hop-thu.json");
const DOCS = path.join(ROOT, "docs");
const RESEARCH = path.join(DOCS, "nghien-cuu");
const PROPOSALS = path.join(RESEARCH, "DANH-SACH.md");
const MODEL_FILE = path.join(DIR, "mo-hinh.json");
const BODY_LIMIT = 16 * 1024;
const REPORT_LIMIT = 1024 * 1024;
const PORT = Number(process.env.VAN_PHONG_PORT || 3300);

const NGUOI = {
  claude: { name: "Claude", fullName: "Claude Code", role: "Điều phối" },
  codex: { name: "Bin", fullName: "Codex", role: "Code" },
  agy: { name: "Su", fullName: "Antigravity 1", role: "Kiểm thử" },
  agy2: { name: "Mây", fullName: "Antigravity 2", role: "Tìm tài liệu" },
};

const safe = async (fn, fallback) => { try { return await fn(); } catch { return fallback; } };
const trySync = (fn, fallback) => { try { return fn(); } catch { return fallback; } };

/** Tệp mới nhất trong .phoi-hop khớp tiền tố. */
function newest(prefix, skip, extension = "") {
  const files = directoryFiles(DIR);
  let best = null;
  for (const f of files) {
    if (!f.startsWith(prefix) || (skip && f.startsWith(skip)) || !f.endsWith(extension)) continue;
    const st = trySync(() => fs.lstatSync(path.join(DIR, f)), null);
    if (!st?.isFile()) continue;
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
    agy: find(/\bagy --print\b/, /zsh -c|perl -e|\[TIM-TAI-LIEU\]|\bagy --print \/quota\s*$/),
    research: find(/\bagy --print \[TIM-TAI-LIEU\]/, /zsh -c|perl -e/),
  };
}

/** Việc chính của một AI, do Claude ghi khi giao việc: .phoi-hop/viec-<id>.json {"viec": "...", "at": ms}. */
const job = (id) => trySync(() => readCoordinationJson(`viec-${id}.json`), null);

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
  const tail = trySync(() => readEnd(file, 12000), "");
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
  // Làm mới ngầm để lệnh /quota không chặn nhịp cập nhật mặt bằng.
  void quota();
  const ps = await processes();
  const ago = (t) => (t ? Math.round((Date.now() - t) / 1000) : null);

  const codexLog = newest("codex-");
  const codexSummary = newest("codex-", null, ".md");
  const codexBusy = ps.codexExec.length > 0 || ps.codexTui.length > 0;

  const agyLog = newest("agy-", "agy-tim-");

  const resLog = newest("agy-tim-");
  const resReport = newest("tim-");
  const resBusy = ps.research.length > 0;
  const report = newest("kiem-thu-");
  const agyBusy = ps.agy.length > 0;

  const claudeState = trySync(() => readCoordinationJson("claude.json"), null);
  const models = trySync(readModels, {});

  const { stdout: git } = await safe(() => run("git", ["status", "--short"], { cwd: ROOT }), { stdout: "" });
  const changed = git.split("\n").filter(Boolean).length;

  const task = (() => {
    const report = reportFiles(DOCS).find(({ duongDan }) => duongDan.startsWith("docs/YEU-CAU-CODEX"));
    return report ? { file: path.basename(report.duongDan), title: report.ten } : null;
  })();

  const now = Date.now();
  return {
    now,
    task,
    changed,
    desks: [
      {
        id: "claude",
        model: typeof claudeState?.model === "string" ? claudeState.model : null,
        busy: claudeState ? claudeState.busy !== false && ago(claudeState.at) < 900 : false,
        say: claudeState?.say || "Đang chờ việc mới từ chủ dự án.",
        since: claudeState ? ago(claudeState.at) : null,
      },
      {
        id: "codex",
        model: models.codex?.model || null,
        busy: codexBusy,
        runFor: elapsed(ps.codexExec.length ? ps.codexExec : ps.codexTui),
        mode: ps.codexExec.length ? "tự chạy" : ps.codexTui.length ? "bạn đang mở" : "",
        say: codexBusy
          ? sayBusy(job("codex"), codexLog?.file, `Đang làm việc ${NGUOI.claude.name} giao`)
          : sayIdle(job("codex"), `Rảnh, chờ ${NGUOI.claude.name} giao việc.`),
        since: ago(codexBusy ? codexLog?.mtime : codexSummary?.mtime),
      },
      {
        id: "agy",
        model: models.agy?.model || null,
        busy: agyBusy,
        runFor: elapsed(ps.agy),
        say: agyBusy ? sayBusy(job("agy"), agyLog?.file, "Đang kiểm thử") : sayIdle(job("agy"), "Rảnh, chờ có bản để kiểm."),
        report: report?.name || null,
        since: ago(agyBusy ? agyLog?.mtime : report?.mtime ?? agyLog?.mtime),
      },
      {
        id: "agy2",
        model: models.agy2?.model || null,
        busy: resBusy,
        runFor: elapsed(ps.research),
        say: resBusy ? sayBusy(job("agy2"), resLog?.file, "Đang tìm tài liệu") : sayIdle(job("agy2"), "Rảnh, chờ việc tìm tài liệu."),
        report: resReport?.name || null,
        since: ago((resBusy ? resLog : resReport ?? resLog)?.mtime),
      },
    ].map((desk) => {
      const shift = shiftStatus(desk.id, now);
      return { ...desk, ...NGUOI[desk.id], ...shift, busy: desk.busy && !shift.offShift };
    }),
  };
}

// Đọc lại giao diện mỗi lần tải trang: sửa van-phong.html xong chỉ cần tải lại trang, không phải khởi động lại.
const PAGE_FILE = path.join(ROOT, "scripts", "van-phong.html");

// Xem qua mạng nhà: VAN_PHONG_LAN=1 node scripts/van-phong.js rồi mở http://<IP máy Mac>:3300.
// Không cần mã khoá, nhưng chỉ nhận máy trong mạng riêng (192.168.x, 10.x, 172.16–31.x). Mặc định chỉ nghe trên chính máy này.
const LAN = process.env.VAN_PHONG_LAN === "1";
const privateIp = (ip) => {
  const v = String(ip || "").replace(/^::ffff:/, "");
  return v === "::1" || /^127\./.test(v) || /^10\./.test(v) || /^192\.168\./.test(v) || /^172\.(1[6-9]|2\d|3[01])\./.test(v) || /^f[cd]/i.test(v) || /^fe80:/i.test(v);
};
function allowed(req, res) {
  if ((!LAN && req.method !== "POST") || privateIp(req.socket.remoteAddress)) return true;
  res.writeHead(403).end();
  return false;
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(res, status, data) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  const origin = req.headers.origin;
  if (origin !== undefined && (!req.headers.host || origin !== `http://${req.headers.host}`)) {
    throw new HttpError(403, "Origin không khớp với máy chủ.");
  }
  const type = req.headers["content-type"]?.split(";")[0].trim().toLowerCase();
  if (type !== "application/json") throw new HttpError(415, "Cần gửi application/json.");
  const tooLarge = () => new HttpError(413, "Nội dung vượt quá 16 KB.");
  if (Number(req.headers["content-length"]) > BODY_LIMIT) throw tooLarge();

  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    function collect(chunk) {
      size += chunk.length;
      if (size > BODY_LIMIT) {
        chunks.length = 0;
        req.off("data", collect);
        reject(tooLarge());
        return;
      }
      chunks.push(chunk);
    }
    req.on("data", collect);
    req.once("error", reject);
    req.once("end", () => {
      if (size > BODY_LIMIT) return;
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
        resolve(body);
      } catch {
        reject(new HttpError(400, "Nội dung JSON không hợp lệ."));
      }
    });
  });
}

function withFile(file, read) {
  const fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
  try {
    const stat = fs.fstatSync(fd);
    if (!stat.isFile()) throw new HttpError(403, "Chỉ có thể mở tệp thường.");
    return read(fd, stat);
  } finally {
    fs.closeSync(fd);
  }
}

function readDataFile(file) {
  return withFile(file, (fd, stat) => ({ text: fs.readFileSync(fd, "utf8"), mode: stat.mode & 0o777 }));
}

function readBytes(fd, length, offset = 0) {
  const buffer = Buffer.alloc(length);
  let read = 0;
  while (read < length) {
    const bytes = fs.readSync(fd, buffer, read, length - read, offset + read);
    if (!bytes) break;
    read += bytes;
  }
  return buffer.toString("utf8", 0, read);
}

function readEnd(file, limit) {
  return withFile(file, (fd, stat) => readBytes(fd, Math.min(stat.size, limit), Math.max(0, stat.size - limit)));
}

function writeAtomic(file, text, mode = 0o600) {
  const temp = path.join(path.dirname(file), `.${path.basename(file)}.${randomUUID()}.tmp`);
  try {
    fs.writeFileSync(temp, text, { flag: "wx", mode });
    fs.chmodSync(temp, mode);
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}

function checkDirectory(dir) {
  if (fs.realpathSync(dir) !== dir) throw new HttpError(403, "Đường dẫn thư mục không hợp lệ.");
}

function directoryFiles(dir) {
  return trySync(() => {
    checkDirectory(dir);
    return fs.readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => entry.name);
  }, []);
}

function readCoordinationJson(name) {
  checkDirectory(DIR);
  return JSON.parse(readDataFile(path.join(DIR, name)).text);
}

function readInbox() {
  try {
    checkDirectory(DIR);
    const { text, mode } = readDataFile(INBOX);
    const jobs = JSON.parse(text);
    if (!Array.isArray(jobs)) throw new Error("Hộp thư việc phải là một mảng.");
    return { jobs, mode };
  } catch (error) {
    if (error.code === "ENOENT") return { jobs: [] };
    throw error;
  }
}

function addJob(body) {
  const { tieuDe, moTa = "", uuTien = "bình thường" } = body;
  if (typeof tieuDe !== "string" || !tieuDe.trim() || tieuDe.length > 120 ||
      typeof moTa !== "string" || moTa.length > 2000 ||
      !["gấp", "bình thường", "để sau"].includes(uuTien)) {
    throw new HttpError(400, "Kiểm tra lại tiêu đề, mô tả và mức ưu tiên.");
  }
  fs.mkdirSync(DIR, { recursive: true });
  const { jobs, mode } = readInbox();
  const item = {
    id: randomUUID(), at: Date.now(), tieuDe: tieuDe.trim(), moTa: moTa.trim(),
    uuTien, trangThai: "mới",
  };
  jobs.push(item);
  writeAtomic(INBOX, JSON.stringify(jobs, null, 2) + "\n", mode);
  return item;
}

// Giữ vị trí của từng ô để thay đúng phần chữ trong ô trạng thái.
function tableCells(line) {
  if (!line.trimStart().startsWith("|") || !line.trimEnd().endsWith("|")) return [];
  const pipes = [...line.matchAll(/\\.|\|/g)].filter((match) => match[0] === "|");
  return pipes.slice(1).map((pipe, i) => {
    const start = pipes[i].index + 1;
    return { start, end: pipe.index, value: line.slice(start, pipe.index).trim() };
  });
}

function readProposals() {
  checkDirectory(RESEARCH);
  const { text, mode } = readDataFile(PROPOSALS);
  const lines = text.split(/(\r\n|\n|\r)/);
  const rows = [];
  const header = lines.findIndex((line) => tableCells(line).map((cell) => cell.value).join("|") ===
    "Tên đề xuất|Màn / luồng|Lợi ích cho người nuôi|Công sức|Trạng thái|File chi tiết");
  if (header === -1) throw new Error("Không tìm thấy bảng đề xuất.");
  for (let i = header + 4; i < lines.length; i += 2) {
    const cells = tableCells(lines[i]);
    if (cells.length !== 6) break;
    const [title, screen, benefit, effort, status, file] = cells;
    const heading = /^(\d+)\.\s+(.+)$/.exec(title.value);
    if (!heading) continue;
    const link = /^\[[^\]]*\]\(([^)]+)\)$/.exec(file.value)?.[1];
    rows.push({
      line: i, status, link,
      proposal: {
        so: Number(heading[1]), ten: heading[2], manLuong: screen.value, loiIch: benefit.value,
        congSuc: effort.value, trangThai: status.value, tenFile: link ? path.posix.basename(link) : "",
      },
    });
  }
  return { lines, rows, mode };
}

function detailFile(link) {
  if (!link) throw new HttpError(404, "Đề xuất chưa có tệp chi tiết.");
  let target;
  try {
    target = decodeURIComponent(link).replace(/^\.\//, "");
  } catch {
    throw new HttpError(403, "Đường dẫn tệp chi tiết không hợp lệ.");
  }
  const parts = target.split("/");
  if (parts.some((part) => !part || part.startsWith(".") || /[:\\\u0000-\u001f]/.test(part)) ||
      path.extname(target) !== ".md") {
    throw new HttpError(403, "Đường dẫn tệp chi tiết không hợp lệ.");
  }
  const file = path.join(RESEARCH, target);
  if (fs.realpathSync(file) !== file) throw new HttpError(403, "Đường dẫn tệp chi tiết không hợp lệ.");
  return readDataFile(file).text;
}

function updateProposal(proposals, row, status) {
  if (row.status.value !== "chờ duyệt") throw new HttpError(409, "Đề xuất đã được xử lý.");
  const { lines, mode } = proposals;
  const { start, end, value } = row.status;
  const line = lines[row.line];
  const offset = start + line.slice(start, end).indexOf(value);
  lines[row.line] = line.slice(0, offset) + status + line.slice(offset + value.length);
  writeAtomic(PROPOSALS, lines.join(""), mode);
  return { ...row.proposal, trangThai: status };
}

function latestRollout(dir) {
  let latest;
  for (const entry of trySync(() => fs.readdirSync(dir, { withFileTypes: true }), [])) {
    const file = path.join(dir, entry.name);
    let candidate;
    if (entry.isDirectory()) candidate = latestRollout(file);
    else if (entry.isFile() && /^rollout-.*\.jsonl$/.test(entry.name)) {
      const stat = trySync(() => fs.lstatSync(file), null);
      if (stat?.isFile()) candidate = { file, mtime: stat.mtimeMs };
    }
    if (candidate && (!latest || candidate.mtime > latest.mtime)) latest = candidate;
  }
  return latest;
}

function quotaWindow(value) {
  if (!Number.isFinite(value?.used_percent) || value.used_percent < 0) return null;
  return {
    usedPercent: value.used_percent,
    resetAt: Number.isFinite(value.resets_at) ? value.resets_at * 1000 : null,
  };
}

function codexQuota() {
  const rollout = latestRollout(path.join(os.homedir(), ".codex", "sessions"));
  if (!rollout) return null;
  // Giới hạn đọc đuôi vì một dòng JSONL có thể chứa đầu ra rất lớn.
  for (const limit of [256 * 1024, 4 * 1024 * 1024]) {
    const tail = readEnd(rollout.file, limit);
    for (const line of tail.split("\n").reverse()) {
      if (!line.includes('"rate_limits"') || !line.includes('"token_count"')) continue;
      const event = trySync(() => JSON.parse(line), null);
      if (event?.type !== "event_msg" || event.payload?.type !== "token_count") continue;
      const limits = event.payload.rate_limits;
      // Một số sự kiện trả hạn mức riêng theo mô hình, không phải hạn mức chung của Codex.
      if (!limits || (limits.limit_id && limits.limit_id !== "codex")) continue;
      const primary = quotaWindow(limits.primary);
      const secondary = quotaWindow(limits.secondary);
      if (primary || secondary) return { primary, secondary };
    }
    if (Buffer.byteLength(tail) < limit) break;
  }
  return null;
}

const QUOTA_UNAVAILABLE = { message: "Chưa đọc được quota" };
let quotaCache;
let quotaPending;

async function agyQuota() {
  // /quota ở chế độ in trả về các cột nhóm, hạn mức, phần trăm còn lại và giờ đặt lại.
  const { stdout } = await run("agy", ["--print", "/quota"], {
    cwd: ROOT, timeout: 20000, killSignal: "SIGKILL", maxBuffer: 256 * 1024,
  });
  const windows = stdout.split(/\r?\n/).flatMap((line) => {
    const [group, label, remaining, reset, extra] = line.split("\t");
    if (!label || extra !== undefined || !/^\d{1,3}%$/.test(remaining)) return [];
    const percent = Number.parseInt(remaining, 10);
    if (percent > 100) return [];
    const resetAt = Date.parse(reset);
    return [{ label: group && group !== label ? group + " · " + label : label,
      usedPercent: 100 - percent, resetAt: Number.isFinite(resetAt) && resetAt > 0 ? resetAt : null }];
  });
  return windows.length ? { windows } : QUOTA_UNAVAILABLE;
}

function quota() {
  // agy /quota mất ~6 giây CPU trên Mac Intel, nên chỉ hỏi lại mỗi 5 phút.
  if (quotaCache && Date.now() - quotaCache.at < 300_000) return quotaCache.data;
  if (quotaPending) return quotaPending;
  const codex = trySync(codexQuota, null) || QUOTA_UNAVAILABLE;
  quotaPending = safe(agyQuota, QUOTA_UNAVAILABLE).then((agy) => {
    // Hai vai trò Antigravity dùng cùng quota mà CLI cục bộ đang đăng nhập.
    const data = { codex, agy, agy2: agy, claude: { message: "Xem bằng /usage trong Claude Code" } };
    quotaCache = { at: Date.now(), data };
    quotaPending = null;
    return data;
  });
  return quotaPending;
}

function shiftStatus(id, now) {
  const data = quotaCache?.data[id];
  const windows = (data?.windows ?? [data?.primary, data?.secondary]).filter((window) =>
    window && (window.resetAt === null || window.resetAt > now));
  const percent = windows.length ? Math.max(...windows.map((window) => window.usedPercent)) : null;
  const blockers = windows.filter((window) => window.usedPercent >= 100).map((window) => window.resetAt);
  const marker = trySync(() => {
    checkDirectory(DIR);
    const file = path.join(DIR, `het-quota-${id}.json`);
    return withFile(file, (fd, stat) => {
      if (stat.size > BODY_LIMIT) return null;
      return JSON.parse(readBytes(fd, stat.size));
    });
  }, null);
  if (Number.isFinite(marker?.at) && marker.at <= now &&
      (marker.hoiPhuc === null || (Number.isFinite(marker.hoiPhuc) && marker.hoiPhuc > now))) {
    blockers.push(marker.hoiPhuc);
  }
  return {
    quotaPercent: percent,
    offShift: blockers.length > 0,
    resumesAt: blockers.length && blockers.every(Number.isFinite) ? Math.max(...blockers) : null,
  };
}

const MODEL_SOURCES = {
  codex: ["codex", ["debug", "models"]],
  agy: ["agy", ["models"]],
};
const MODEL_AGENTS = ["codex", "agy", "agy2"];
const modelCatalogs = new Map();
const modelSource = (id) => id === "agy2" ? "agy" : id;

function normalizeModels(stdout, source) {
  const data = trySync(() => JSON.parse(stdout), null);
  let entries = Array.isArray(data) ? data : data?.models;
  if (!entries && source === "agy") {
    // agy models in hai cột ID và nhãn, phân cách bằng tab khi stdout là pipe.
    entries = stdout.split(/\r?\n/).flatMap((line) => {
      const [id, label, extra] = line.split("\t");
      return /^[\w][\w./:@-]*$/.test(id) && id.toLowerCase() !== "id" && label && extra === undefined ?
        [{ id, label }] : [];
    });
  }
  if (!Array.isArray(entries)) return [];
  const models = new Map();
  for (const entry of entries) {
    const slug = entry?.slug ?? entry?.id ?? entry?.model;
    const name = entry?.display_name ?? entry?.displayName ?? entry?.label ?? entry?.name ?? slug;
    if (typeof slug !== "string" || !slug || typeof name !== "string") continue;
    let levels = entry.supported_reasoning_levels ?? entry.supportedReasoningLevels ?? entry.efforts;
    if (!levels && source === "agy") {
      // Các biến thể của agy ghi effort ngay trong nhãn hoặc ở cuối ID.
      const effort = /\((minimal|extra-low|low|medium|high|xhigh|max)\)$/i.exec(name)?.[1] ??
        /-(extra-low|minimal|low|medium|high|xhigh|max)$/.exec(slug)?.[1];
      if (effort) levels = [effort.toLowerCase()];
    }
    const efforts = Array.isArray(levels) ?
      [...new Set(levels.map((level) => level?.effort ?? level).filter((level) => typeof level === "string" && level))] : [];
    models.set(slug, { slug, name, efforts });
  }
  return [...models.values()];
}

function modelCatalog(source, reload = false) {
  const cached = modelCatalogs.get(source);
  if (cached?.pending) return cached.pending;
  if (!reload && cached && Date.now() - cached.at < 3_600_000) return cached.data;
  const [command, args] = MODEL_SOURCES[source];
  const pending = run(command, args, { cwd: ROOT, timeout: 20_000, killSignal: "SIGKILL", maxBuffer: 8 * 1024 * 1024 })
    .then(({ stdout }) => normalizeModels(stdout, source))
    .catch(() => [])
    .then((models) => {
      const data = { models, message: models.length ? "" : "Không tải được danh sách mô hình." };
      modelCatalogs.set(source, { at: Date.now(), data });
      return data;
    });
  modelCatalogs.set(source, { pending });
  return pending;
}

function readModels() {
  try {
    const data = readCoordinationJson("mo-hinh.json");
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Tệp mô hình không hợp lệ.");
    return Object.fromEntries(MODEL_AGENTS.flatMap((id) => {
      const { model, effort } = data[id] || {};
      return typeof model === "string" && typeof effort === "string" ? [[id, { model, effort }]] : [];
    }));
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
}

async function saveModels(body) {
  const entries = Object.entries(body);
  if (!entries.length || entries.some(([id, choice]) =>
    !MODEL_AGENTS.includes(id) || typeof choice?.model !== "string" || typeof choice?.effort !== "string")) {
    throw new HttpError(400, "Chọn mô hình và mức suy nghĩ cho Codex hoặc Antigravity.");
  }
  const validated = await Promise.all(entries.map(async ([id, { model, effort }]) => {
    const catalog = await modelCatalog(modelSource(id));
    if (!catalog.models.some((entry) => entry.slug === model && entry.efforts.includes(effort))) {
      throw new HttpError(400, catalog.message || "Mô hình hoặc mức suy nghĩ không có trong danh sách.");
    }
    return [id, { model, effort }];
  }));
  // Không chờ tác vụ khác giữa lúc đọc lựa chọn hiện có và ghi, để giữ các cập nhật đồng thời.
  fs.mkdirSync(DIR, { recursive: true });
  const choices = { ...readModels(), ...Object.fromEntries(validated) };
  writeAtomic(MODEL_FILE, JSON.stringify(choices, null, 2) + "\n");
  return choices;
}

const REPORT_SOURCES = [
  ...Object.keys(NGUOI).map((id) => [DIR, new RegExp(`^ban-giao-${id}\\.md$`), id, "Bàn giao"]),
  [DIR, /^codex-.*\.md$/, "codex", "Báo cáo"],
  [DIR, /^kiem-thu-.*\.md$/, "agy", "Kiểm thử"],
  [DIR, /^tim-.*\.md$/, "agy2", "Tìm tài liệu"],
  [RESEARCH, /^[^.].*\.md$/, "agy2", "Nghiên cứu"],
  [DOCS, /^YEU-CAU-.*\.md$/, "claude", "Yêu cầu"],
];

function reportFiles(onlyDirectory) {
  const reports = [];
  const filesByDir = new Map();
  for (const [dir, pattern, ai, loai] of REPORT_SOURCES) {
    if (onlyDirectory && dir !== onlyDirectory) continue;
    if (!filesByDir.has(dir)) filesByDir.set(dir, directoryFiles(dir));
    for (const name of filesByDir.get(dir)) {
      if (!pattern.test(name)) continue;
      const file = path.join(dir, name);
      const duongDan = path.relative(ROOT, file);
      const id = createHash("sha256").update(duongDan).digest("hex").slice(0, 32);
      const report = trySync(() => withFile(file, (fd, stat) => {
        const first = readBytes(fd, Math.min(stat.size, 4096));
        const fallback = loai === "Bàn giao" ? `Bàn giao của ${NGUOI[ai].name}` : name.slice(0, -3).replace(/[-_]+/g, " ");
        const ten = /^#\s+([^\r\n]+)/m.exec(first)?.[1].trim() || fallback;
        return { id, ten, ai, loai, viec: fallback, at: stat.mtimeMs, bytes: stat.size, duongDan };
      }), null);
      if (report) reports.push(report);
    }
  }
  return reports.sort((a, b) => b.at - a.at || a.duongDan.localeCompare(b.duongDan));
}

function reportDetail(id) {
  const report = reportFiles().find((entry) => entry.id === id);
  if (!report) throw new HttpError(404, "Không tìm thấy báo cáo.");
  const file = path.join(ROOT, report.duongDan);
  checkDirectory(path.dirname(file));
  const noiDung = withFile(file, (fd, stat) => {
    if (stat.size > REPORT_LIMIT) throw new HttpError(413, "Báo cáo vượt quá 1 MB.");
    const content = readBytes(fd, stat.size);
    if (fs.fstatSync(fd).size > REPORT_LIMIT) throw new HttpError(413, "Báo cáo vượt quá 1 MB.");
    return content;
  });
  return { ...report, noiDung };
}

http
  .createServer(async (req, res) => {
    if (!allowed(req, res)) return;
    try {
      const body = req.method === "POST" ? await readBody(req) : null;
      const rawPath = req.url.split("?")[0];
      let pathname;
      try {
        pathname = decodeURIComponent(rawPath);
      } catch {
        throw new HttpError(400, "Đường dẫn không hợp lệ.");
      }
      if (pathname.split("/").some((part) => part === ".." || part === ".") || /[\\\u0000]/.test(pathname)) {
        throw new HttpError(pathname.startsWith("/api/bao-cao/") ? 400 : 403, "Đường dẫn không hợp lệ.");
      }
      const get = req.method === "GET";
      if (get && pathname === "/api/state") return json(res, 200, await state());
      if (get && pathname === "/api/quota") return json(res, 200, await quota());
      if (pathname === "/api/mo-hinh") {
        if (get) return json(res, 200, readModels());
        if (body) return json(res, 200, await saveModels(body));
      }
      const modelPath = /^\/api\/mo-hinh\/danh-sach\/(codex|agy|agy2)$/.exec(pathname);
      if (modelPath && (get || body)) {
        return json(res, 200, await modelCatalog(modelSource(modelPath[1]), Boolean(body)));
      }
      if (get && pathname === "/api/bao-cao") return json(res, 200, reportFiles());
      const reportPath = /^\/api\/bao-cao\/([a-f0-9]{32})$/.exec(pathname);
      if (get && reportPath) return json(res, 200, reportDetail(reportPath[1]));
      if (pathname === "/api/viec") {
        if (get) return json(res, 200, readInbox().jobs);
        if (body) return json(res, 200, addJob(body));
      }
      if (get && pathname === "/api/de-xuat") {
        return json(res, 200, readProposals().rows.map(({ proposal }) => proposal));
      }
      const proposalPath = /^\/api\/de-xuat\/(\d+)$/.exec(pathname);
      if (proposalPath && (get || body)) {
        if (body && !["đã duyệt", "bỏ"].includes(body.trangThai)) {
          throw new HttpError(400, "Chỉ có thể đặt trạng thái đã duyệt hoặc bỏ.");
        }
        const proposals = readProposals();
        const row = proposals.rows.find(({ proposal }) => proposal.so === Number(proposalPath[1]));
        if (!row) throw new HttpError(404, "Không tìm thấy đề xuất.");
        if (get) return json(res, 200, { ...row.proposal, noiDung: detailFile(row.link) });
        return json(res, 200, updateProposal(proposals, row, body.trangThai));
      }
      if (get && (pathname === "/" || pathname === "/index.html")) {
        const people = JSON.stringify(NGUOI).replace(/</g, "\\u003c");
        const page = fs.readFileSync(PAGE_FILE, "utf8").replace("<!-- NGUOI -->", () => people);
        res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
        return res.end(page);
      }
      json(res, 404, { loi: "Không tìm thấy đường dẫn." });
    } catch (error) {
      req.resume();
      const status = error instanceof HttpError ? error.status : error.code === "ENOENT" ? 404 : 500;
      const loi = error instanceof HttpError ? error.message : status === 404 ? "Không tìm thấy tệp." : "Không thể đọc hoặc lưu dữ liệu.";
      if (!res.destroyed) json(res, status, { loi });
    }
  })
  .listen(PORT, LAN ? "0.0.0.0" : "127.0.0.1", () => {
    console.log(`Văn phòng AI: http://127.0.0.1:${PORT}`);
    if (!LAN) return;
    const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal);
    for (const i of ips) console.log(`Trong mạng nhà: http://${i.address}:${PORT}`);
  });
