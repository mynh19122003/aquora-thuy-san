// Trang quản trị. Tách khỏi admin.html để trang chạy với chính sách bảo mật chỉ cho phép mã từ file của máy chủ
// (Content-Security-Policy script-src 'self'): mã lạ chèn vào trang không chạy được, không đọc được mã phiên.
// Phiên đăng nhập: mỗi người một tài khoản (số điện thoại + mật khẩu). Lưu mã phiên trên trình duyệt này đến khi đăng xuất.
const TOKEN = "aquoraAdminToken";
const getToken = () => { try { return localStorage.getItem(TOKEN) || ""; } catch { return ""; } };
const setToken = (t) => { try { t ? localStorage.setItem(TOKEN, t) : localStorage.removeItem(TOKEN); } catch {} };
let me = null;
let tab = "overview";
const STATUS = { moi: "Mới", "da-lien-he": "Đã liên hệ", "dang-theo-doi": "Đang theo dõi", "hoan-tat": "Hoàn tất" };
const ROLE = { owner: "Quản trị chính", admin: "Quản trị viên" };
const actor = () => (me ? me.name || me.phone : "");
const authHeaders = () => ({ Authorization: `Bearer ${getToken()}` });
const api = async (url, opt = {}) => {
  const r = await fetch(url, { ...opt, headers: { ...authHeaders(), "Content-Type": "application/json", ...(opt.headers || {}) } });
  if (r.status === 401 || r.status === 403) {
    const d = await r.clone().json().catch(() => ({}));
    if (d.mustChangePassword) openAccount();
    else if (r.status === 401 || /chưa được cấp quyền/.test(d.error || "")) { toast(d.error || "Vui lòng đăng nhập"); showAuth(); }
  }
  return r;
};

const forms = ["login", "register", "forgot", "setup"];
function showForm(name) { forms.forEach((f) => (document.getElementById(f).hidden = f !== name)); }
async function showAuth() {
  me = null; setToken("");
  document.getElementById("app").hidden = true;
  document.getElementById("auth").hidden = false;
  const st = await fetch("/api/admin/status").then((r) => r.json()).catch(() => ({ ownerExists: true }));
  document.getElementById("forgotlink").hidden = !st.ownerExists;
  document.getElementById("setuptitle").textContent = st.ownerExists ? "Quản trị chính đặt lại mật khẩu" : "Thiết lập quản trị chính";
  document.getElementById("setupnote").hidden = st.ownerExists;
  document.getElementById("setupback").hidden = !st.ownerExists;
  showForm(st.ownerExists ? "login" : "setup");
}
function signedIn(user) {
  me = user;
  document.getElementById("who").textContent = user.name ? `${user.name} (${user.phone})` : user.phone;
  document.getElementById("whorole").textContent = ROLE[user.role] || "";
  document.getElementById("stafftab").hidden = user.role !== "owner";
  // Người trước có thể đang ở tab khác (kể cả tab chỉ chủ mới thấy): luôn về tab đầu, xoá nội dung cũ.
  tab = "overview";
  document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  document.getElementById("staff").innerHTML = document.getElementById("lib").innerHTML = document.getElementById("nutri").innerHTML = document.getElementById("chats").innerHTML = document.getElementById("users").innerHTML = document.getElementById("aichats").innerHTML = document.getElementById("overview").innerHTML = document.getElementById("table").innerHTML = "";
  document.getElementById("auth").hidden = true;
  document.getElementById("app").hidden = false;
  if (user.mustChangePassword) openAccount(); else { load(); refreshChatBadge(); }
}

// ---------- Tài khoản của tôi ----------
const accdlg = document.getElementById("accdlg");
function openAccount() {
  if (!me) return;
  accname.value = me.name || ""; accuser.value = me.phone;
  document.getElementById("accphone").textContent = me.phone;
  document.getElementById("accmust").hidden = !me.mustChangePassword;
  document.getElementById("nameform").hidden = !!me.mustChangePassword;
  document.getElementById("accclose").textContent = me.mustChangePassword ? "Đăng xuất" : "Đóng";
  if (!accdlg.open) accdlg.showModal();
}
document.getElementById("accbtn").addEventListener("click", openAccount);
// Đang dùng mật khẩu tạm thì không đóng hộp để làm việc khác được: chỉ đổi mật khẩu hoặc đăng xuất.
accdlg.addEventListener("cancel", (e) => { if (me && me.mustChangePassword) e.preventDefault(); });
document.getElementById("accclose").addEventListener("click", () => {
  accdlg.close();
  if (me && me.mustChangePassword) document.getElementById("logout").click();
});
document.getElementById("nameform").addEventListener("submit", async (e) => {
  e.preventDefault();
  const r = await api("/api/admin/account", { method: "PATCH", body: JSON.stringify({ name: accname.value }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { toast(d.error || "Không lưu được"); return; }
  me = d.user; document.getElementById("who").textContent = `${me.name} (${me.phone})`;
  toast("Đã đổi họ tên");
});
document.getElementById("passform").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (pnew.value !== pnew2.value) { toast("Hai lần nhập mật khẩu mới không khớp"); return; }
  const r = await api("/api/admin/account/password", { method: "POST", body: JSON.stringify({ current: pcur.value, password: pnew.value }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { toast(d.error || "Không đổi được"); return; }
  pcur.value = pnew.value = pnew2.value = "";
  const wasMust = me.mustChangePassword;
  setToken(d.token); me = d.user;
  accdlg.close(); toast("Đã đổi mật khẩu");
  if (wasMust) signedIn(me);
});
document.getElementById("auth").addEventListener("click", (e) => {
  const f = e.target.dataset && e.target.dataset.show;
  if (f) { e.preventDefault(); showForm(f); }
});
async function post(url, body) {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return { ok: r.ok, d: await r.json().catch(() => ({})) };
}
document.getElementById("login").addEventListener("submit", async (e) => {
  e.preventDefault();
  const { ok, d } = await post("/api/admin/login", { phone: lphone.value, password: lpass.value });
  if (!ok) { toast(d.error || "Đăng nhập thất bại"); return; }
  lpass.value = ""; setToken(d.token); signedIn(d.user);
});
document.getElementById("register").addEventListener("submit", async (e) => {
  e.preventDefault();
  const { ok, d } = await post("/api/auth/register", { name: rname.value, phone: rphone.value, password: rpass.value, otp: rotp.value });
  if (!ok) { toast(d.error || "Đăng ký thất bại"); return; }
  rpass.value = rotp.value = ""; lphone.value = d.user.phone; showForm("login");
  toast(`Đã tạo tài khoản ${d.user.phone}. Nhờ quản trị chính cấp quyền rồi đăng nhập.`);
});
// Gửi mã OTP (đăng ký / quên mật khẩu); nút đếm ngược 60 giây trước khi gửi lại được.
document.querySelectorAll("button[data-otp]").forEach((btn) => btn.addEventListener("click", async () => {
  const purpose = btn.dataset.otp;
  const phone = (purpose === "register" ? rphone : fphone).value;
  btn.disabled = true;
  const { ok, d } = await post("/api/auth/otp", { phone, purpose });
  if (!ok) { btn.disabled = false; toast(d.error || "Không gửi được mã"); return; }
  toast("Đã gửi mã tới " + phone + ". Mã dùng được 5 phút.");
  let left = d.resendIn || 60;
  const tick = () => {
    if (left <= 0) { btn.disabled = false; btn.textContent = "Gửi lại mã"; return; }
    btn.textContent = `Gửi lại (${left--}s)`;
    setTimeout(tick, 1000);
  };
  tick();
}));
document.getElementById("forgot").addEventListener("submit", async (e) => {
  e.preventDefault();
  const { ok, d } = await post("/api/auth/reset", { phone: fphone.value, otp: fotp.value, password: fpass.value });
  fpass.value = fotp.value = "";
  if (!ok) { toast(d.error || "Không đặt lại được"); return; }
  lphone.value = d.user.phone; showForm("login");
  toast("Đã đặt mật khẩu mới. Đăng nhập bằng mật khẩu này.");
});
document.getElementById("setup").addEventListener("submit", async (e) => {
  e.preventDefault();
  const { ok, d } = await post("/api/admin/setup", { name: sname.value, phone: sphone.value, password: spass.value, key: skey.value });
  skey.value = spass.value = "";
  if (!ok) { toast(d.error || "Không thiết lập được"); return; }
  setToken(d.token); signedIn(d.user); toast("Đã thiết lập. Từ giờ đăng nhập bằng số điện thoại và mật khẩu này.");
});
document.getElementById("logout").addEventListener("click", async () => {
  await fetch("/api/admin/logout", { method: "POST", headers: authHeaders() }).catch(() => {});
  showAuth();
});

// Ảnh khách gửi chỉ mở được khi đã đăng nhập: tải bằng mã phiên rồi xem ngay trong trang.
document.addEventListener("click", async (e) => {
  const a = e.target.closest && e.target.closest("a[data-img]");
  if (!a) return;
  e.preventDefault();
  const r = await api(`/api/admin/uploads/${encodeURIComponent(a.dataset.img)}`);
  if (!r.ok) { toast("Không mở được ảnh"); return; }
  const img = document.getElementById("imgview");
  if (img.src) URL.revokeObjectURL(img.src);
  img.src = URL.createObjectURL(await r.blob());
  document.getElementById("imgdlg").showModal();
});
document.getElementById("imgdlg").addEventListener("click", (e) => e.currentTarget.close());

// ---------- Quản trị viên (chỉ quản trị chính) ----------
async function renderStaff() {
  const r = await api("/api/admin/staff");
  if (!r.ok) return;
  const rows = await r.json();
  const box = document.getElementById("staff");
  box.innerHTML = `
    <h2 style="margin:20px 0 6px">Quản trị viên</h2>
    <p class="small muted">Người được cấp quyền đăng nhập trang này bằng số điện thoại và mật khẩu của họ. Họ cần đăng ký tài khoản trước (trong app hoặc bấm "Đăng ký" ở trang đăng nhập này). Thu hồi quyền có hiệu lực ngay.</p>
    <form id="grant" style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
      <input id="gphone" type="tel" inputmode="tel" required placeholder="Số điện thoại cần cấp quyền" style="max-width:260px">
      <button class="btn">Cấp quyền quản trị</button></form>
    <div class="table-wrap"><table class="param-table"><thead><tr><th>Người</th><th>Vai trò</th><th>Cấp bởi</th><th></th></tr></thead><tbody>
    ${rows.map((u) => `<tr><td><b>${esc(u.name || "—")}</b><br><a href="tel:${esc(u.phone)}">${esc(u.phone)}</a></td>
      <td>${esc(ROLE[u.role] || u.role)}</td>
      <td class="small">${esc(u.roleBy || "—")}${u.roleAt ? `<br><span class="muted">${new Date(u.roleAt).toLocaleString("vi-VN")}</span>` : ""}</td>
      <td>${u.role === "owner" ? "" : `<button class="chip" type="button" data-reset="${esc(u.phone)}" data-resetname="${esc(u.name || u.phone)}">Đặt lại mật khẩu</button> <button class="chip" type="button" data-revoke="${esc(u.phone)}">Thu hồi</button>`}${u.mustChangePassword ? '<br><span class="small muted">Đang dùng mật khẩu tạm</span>' : ""}</td></tr>`).join("")}
    </tbody></table></div>
    <h2 style="margin:28px 0 6px">Nhật ký đăng nhập và cấp quyền</h2>
    <p class="small muted">200 sự kiện gần nhất (giữ 365 ngày). Thấy nhiều lần "Đăng nhập sai" lạ hoặc đăng nhập từ nơi lạ: đổi mật khẩu và thu hồi quyền người đó.</p>
    <div class="table-wrap"><table class="param-table" id="audittable"><tbody><tr><td class="muted">Đang tải…</td></tr></tbody></table></div>`;
  renderAudit();
}
async function renderAudit() {
  const t = document.getElementById("audittable");
  const r = await api("/api/admin/audit?limit=200");
  if (!t || !r.ok) return;
  const rows = await r.json();
  const bad = new Set(["admin-login-fail", "admin-login-denied", "admin-setup-fail"]);
  t.innerHTML = `<thead><tr><th>Lúc</th><th>Sự kiện</th><th>Người</th><th>Tài khoản bị tác động</th><th>IP / thiết bị</th></tr></thead><tbody>
    ${rows.length ? rows.map((a) => `<tr><td class="small">${new Date(a.createdAt).toLocaleString("vi-VN")}</td>
      <td>${bad.has(a.event) ? `<b style="color:#b42318">${esc(a.label)}</b>` : esc(a.label)}${a.detail ? `<br><span class="small muted">${esc(a.detail)}</span>` : ""}</td>
      <td class="small">${esc(a.who || "—")}</td><td class="small">${esc(a.target || "—")}</td>
      <td class="small">${esc(a.ip || "—")}<br><span class="muted">${esc((a.ua || "").slice(0, 60))}</span></td></tr>`).join("") : '<tr><td colspan="5" class="muted">Chưa có sự kiện.</td></tr>'}</tbody>`;
}
async function setStaff(phone, role) {
  const r = await api("/api/admin/staff", { method: "POST", body: JSON.stringify({ phone, role }) });
  const d = await r.json().catch(() => ({}));
  toast(r.ok ? (role ? `Đã cấp quyền cho ${d.user.name || d.user.phone}` : "Đã thu hồi quyền") : d.error || "Không lưu được");
  if (r.ok) renderStaff();
}
document.getElementById("staff").addEventListener("submit", (e) => { e.preventDefault(); setStaff(document.getElementById("gphone").value, "admin"); });
document.getElementById("staff").addEventListener("click", (e) => {
  const p = e.target.dataset && e.target.dataset.revoke;
  if (p && confirm(`Thu hồi quyền quản trị của ${p}?`)) setStaff(p, null);
  const rp = e.target.dataset && e.target.dataset.reset;
  if (rp) {
    resetPhone = rp;
    document.getElementById("resetwho").textContent = e.target.dataset.resetname;
    resetpass.value = ""; resetdlg.showModal();
  }
});
let resetPhone = null;
const resetdlg = document.getElementById("resetdlg");
document.getElementById("resetcancel").addEventListener("click", () => resetdlg.close());
document.getElementById("resetform").addEventListener("submit", async (e) => {
  e.preventDefault();
  const r = await api("/api/admin/staff/reset", { method: "POST", body: JSON.stringify({ phone: resetPhone, password: resetpass.value }) });
  const d = await r.json().catch(() => ({}));
  resetpass.value = "";
  if (!r.ok) { toast(d.error || "Không đặt lại được"); return; }
  resetdlg.close(); toast("Đã đặt mật khẩu tạm. Báo trực tiếp cho người đó."); renderStaff();
});
document.querySelector(".filters").addEventListener("click", (e) => {
  if (!e.target.dataset.tab) return;
  tab = e.target.dataset.tab;
  pageLimit = 200;
  document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("active", b === e.target));
  load();
});

const NOTE_STATUS = { draft: "Nháp", published: "Đã xuất bản", archived: "Đã gỡ" };
let diseaseNames = null;
async function loadDiseases() {
  if (diseaseNames) return;
  const c = await (await fetch("/api/catalog")).json();
  diseaseNames = Object.fromEntries(c.diseases.map((d) => [d.id, d.name]));
  document.getElementById("kdisease").innerHTML = c.diseases.map((d) => `<option value="${esc(d.id)}">${esc(d.name)}</option>`).join("");
}

function renderKnowledge(t, rows, time) {
  t.innerHTML = `<thead><tr><th>Thời gian</th><th>Bệnh</th><th>Tiêu đề và nội dung</th><th>Người nhập</th><th>Trạng thái</th></tr></thead><tbody>${rows.length ? rows.map((x) => `<tr>
    <td class="small">${time(x.createdAt)}</td>
    <td class="small">${esc(diseaseNames[x.diseaseId] || x.diseaseId)}</td>
    <td style="min-width:320px"><input data-id="${x.id}" data-field="title" value="${esc(x.title)}" style="font-weight:600"><textarea data-id="${x.id}" data-field="content" rows="4" style="margin-top:6px;width:100%">${esc(x.content)}</textarea></td>
    <td class="small">${esc(x.author || "—")}</td>
    <td><select data-id="${x.id}" data-field="status">${Object.entries(NOTE_STATUS).map(([k, v]) => `<option value="${k}" ${x.status === k ? "selected" : ""}>${v}</option>`).join("")}</select>${x.status === "published" ? '<br><span class="small muted">AI và app đang dùng</span>' : ""}</td>
  </tr>`).join("") : '<tr><td colspan="5" class="muted">Chưa có mục nào.</td></tr>'}</tbody>`;
}

document.getElementById("kform").addEventListener("submit", async (e) => {
  e.preventDefault();
  const body = { diseaseId: kdisease.value, title: ktitle.value, content: kcontent.value };
  const r = await api("/api/admin/knowledge", { method: "POST", body: JSON.stringify(body) });
  if (!r.ok) { toast((await r.json()).error || "Lưu thất bại"); return; }
  ktitle.value = ""; kcontent.value = "";
  toast("Đã lưu nháp");
  load();
});

const EXTRA = { healthy: "Khoẻ mạnh", "moi-truong": "Do môi trường nuôi", khac: "Khác" };
const ACTION = { "tra-loi": "Nhắn người nuôi", "ket-qua-ai": "AI trả kết quả", "trang-thai": "Đổi trạng thái", "ghi-chu": "Ghi chú", "ket-qua-xet-nghiem": "Kết quả xét nghiệm", "vao-kho-du-lieu": "Đưa vào kho dữ liệu", "ra-kho-du-lieu": "Bỏ khỏi kho dữ liệu", "yeu-cau-chuyen-gia": "Yêu cầu chuyên gia" };
const logHtml = (x) => (x.log && x.log.length)
  ? `<details class="small" style="margin-top:6px"><summary>Nhật ký (${x.log.length})</summary>${x.log.map((e) => `<div>${new Date(e.at).toLocaleString("vi-VN")} · <b>${esc(e.by)}</b> · ${esc(ACTION[e.action] || e.action)}${e.detail ? ` · ${esc(e.detail)}` : ""}</div>`).join("")}${x.ai ? `<div class="muted">AI: ${esc(x.ai.provider)} / ${esc(x.ai.model)} · lời nhắc ${esc(x.ai.promptVersion || "")}</div>` : ""}</details>`
  : "";
const labHtml = (x) => x.type === "tu-van" && !x.caseId ? "" : `<div style="margin-top:6px">${x.image || (x.images && x.images.length) ? `<span class="small muted">${x.trainConsent ? "Đồng ý dùng ảnh cho AI" : "Không đồng ý dùng ảnh cho AI"}</span><br>` : ""}${x.lab ? `<span class="small"><b>Xét nghiệm:</b> ${esc(x.lab.labelName)}${x.lab.method ? ` (${esc(x.lab.method)})` : ""}${x.dataset ? " · <b>trong kho dữ liệu</b>" : ""}</span><br>` : ""}<button class="chip" type="button" data-lab="${x.id}" data-consent="${x.trainConsent ? 1 : 0}">${x.lab ? "Sửa kết quả xét nghiệm" : "Nhập kết quả xét nghiệm"}</button></div>`;

let labCase = null;
const labdlg = document.getElementById("labdlg");
document.getElementById("labcancel").addEventListener("click", () => labdlg.close());
document.getElementById("table").addEventListener("click", async (e) => {
  const reportId = e.target.dataset?.aiReview;
  if (reportId) {
    e.target.disabled = true;
    try {
      const r = await api(`/api/admin/ai-reports/${encodeURIComponent(reportId)}/review`, { method: "PATCH" });
      if (!r.ok) throw new Error("Không cập nhật được báo cáo.");
      toast("Đã đánh dấu đã xem.");
      if (tab === "ai-reports") load();
    } catch {
      e.target.disabled = false;
      toast("Không cập nhật được báo cáo. Vui lòng thử lại.");
    }
    return;
  }
  const id = e.target.dataset && e.target.dataset.lab;
  if (!id) return;
  if (!actor()) { toast("Nhập tên người thao tác trước (để ghi nhật ký)"); return; }
  await loadDiseases();
  labCase = id;
  document.getElementById("labcase").textContent = id;
  const consent = e.target.dataset.consent === "1";
  labds.checked = consent;
  labds.disabled = !consent;
  document.getElementById("labnoconsent").hidden = consent;
  document.getElementById("lablabel").innerHTML = Object.entries(diseaseNames).map(([k, v]) => `<option value="${esc(k)}">${esc(v)}</option>`).join("") + Object.entries(EXTRA).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
  labdlg.showModal();
});
document.getElementById("labform").addEventListener("submit", async (e) => {
  e.preventDefault();
  const body = { label: lablabel.value, labelText: labtext.value, method: labmethod.value, note: labnote.value, addToDataset: labds.checked, actor: actor() };
  const r = await api(`/api/admin/leads/${labCase}/lab`, { method: "POST", body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { toast(d.error || "Lưu thất bại"); return; }
  labdlg.close();
  toast(d.warning || "Đã lưu kết quả xét nghiệm");
  labtext.value = labmethod.value = labnote.value = "";
  load();
});

document.getElementById("dszip").addEventListener("click", async () => {
  toast("Đang đóng gói ảnh…");
  const r = await api("/api/admin/dataset.zip");
  if (!r.ok) { toast("Không tải được"); return; }
  const name = (r.headers.get("content-disposition") || "").match(/filename="([^"]+)"/)?.[1] || "aquora-dataset.zip";
  const url = URL.createObjectURL(await r.blob());
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  URL.revokeObjectURL(url);
});

// Độ chính xác của AI so với kết quả xét nghiệm (mọi ca chẩn đoán đã có kết quả).
async function renderAiAccuracy() {
  const box = document.getElementById("aiacc");
  const r = await api("/api/admin/ai-accuracy");
  if (!r.ok) { box.innerHTML = ""; return; }
  const a = await r.json();
  if (!a.total.n) { box.innerHTML = "<b>Độ chính xác của AI</b>: chưa có ca nào được xét nghiệm để so sánh."; return; }
  const pct = (x) => (x.pct == null ? "—" : `${x.pct}%`);
  const name = (id) => esc(diseaseNames[id] || EXTRA[id] || (id === "unknown" ? "Không xác định được" : id));
  box.innerHTML = `<b>Độ chính xác của AI</b> so với kết quả xét nghiệm: <b>${pct(a.total)}</b> (${a.total.correct}/${a.total.n} ca đúng)
    <table style="margin-top:8px"><thead><tr><th>Bệnh (xét nghiệm)</th><th>Số ca</th><th>AI đúng</th><th>AI hay nhầm sang</th></tr></thead><tbody>
    ${a.byLabel.map((x) => `<tr><td>${esc(x.labelName)}</td><td>${x.n}</td><td>${pct(x)}</td><td>${x.confusedWith.map((w) => `${name(w.id)} (${w.n})`).join(", ") || "—"}</td></tr>`).join("")}
    </tbody></table>
    <div style="margin-top:6px">Theo mức tin cậy AI báo: ${a.byConfidence.map((b) => `${esc(b.band)}: ${pct(b)} (${b.n} ca)`).join(" · ")}</div>
    <div class="muted">Theo model: ${a.byModel.map((m) => `${esc(m.model)}: ${pct(m)} (${m.n} ca)`).join(" · ")}</div>`;
}

document.getElementById("dscsv").addEventListener("click", async () => {
  const r = await api("/api/admin/dataset.csv");
  if (!r.ok) { toast("Không tải được"); return; }
  const url = URL.createObjectURL(await r.blob());
  Object.assign(document.createElement("a"), { href: url, download: "aquora-dataset.csv" }).click();
  URL.revokeObjectURL(url);
});

document.getElementById("pwform").addEventListener("submit", async (e) => {
  e.preventDefault();
  const r = await api("/api/admin/users/reset", { method: "POST", body: JSON.stringify({ phone: pwphone.value, password: pwtemp.value }) });
  const d = await r.json().catch(() => ({}));
  pwtemp.value = "";
  toast(r.ok ? `Đã đặt mật khẩu tạm cho ${d.user.phone}. Báo trực tiếp cho người nuôi.` : d.error || "Không đặt lại được");
});

// Lượt dùng AI hôm nay (Gemini miễn phí có hạn mức theo phút và theo ngày).
async function renderAiUsage() {
  const r = await api("/api/admin/ai-usage");
  if (!r.ok) return;
  const u = await r.json();
  const sum = (counts, ev) => Object.entries(counts || {}).filter(([k]) => k.endsWith("." + ev)).reduce((s, [, v]) => s + v, 0);
  const day = u.days[0] && u.days[0].date === new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10) ? u.days[0].counts : {};
  const n = u.now;
  document.getElementById("aiusage").innerHTML = `<b>AI hôm nay</b> (${esc(u.provider)} · ${esc(u.model)}):
    ${sum(day, "call")} lượt gọi · ${sum(day, "ok")} thành công · ${sum(day, "cache")} dùng lại câu trả lời cũ (không tốn lượt) ·
    ${sum(day, "quota")} lần hết lượt · ${sum(day, "busy")} lần báo bận · ${sum(day, "error")} lỗi khác<br>
    <span class="muted">Đang chạy ${n.running}, xếp hàng ${n.waiting}, ${n.callsLastMinute}/${n.limits.rpm} lượt trong 1 phút gần nhất.</span>
    ${n.pausedUntil ? `<br><b style="color:#a33">Tạm ngưng gọi AI tới ${new Date(n.pausedUntil).toLocaleTimeString("vi-VN")}: ${esc(n.pausedReason)}</b>` : ""}`;
}

function renderDataset(t, rows, time) {
  t.innerHTML = `<thead><tr><th>Ca</th><th>Ảnh</th><th>Nhãn đúng (xét nghiệm)</th><th>AI dự đoán ban đầu</th><th>Xác nhận</th></tr></thead><tbody>${rows.length ? rows.map((x) => `<tr>
    <td class="small"><strong>${esc(x.caseId)}</strong><br>${esc(x.species)}</td>
    <td><a href="#" data-img="${esc(x.image)}">Ảnh ${x.imageIndex}/${x.imageCount}</a></td>
    <td><strong>${esc(x.labelName)}</strong>${x.method ? `<br><span class="small muted">${esc(x.method)}</span>` : ""}</td>
    <td class="small">${esc(diseaseNames[x.aiPredicted] || EXTRA[x.aiPredicted] || (x.aiPredicted === "unknown" ? "Không xác định được" : x.aiPredicted))} · ${esc(x.aiConfidence)}%<br><span class="muted">${esc(x.aiModel)}</span></td>
    <td class="small">${esc(x.confirmedBy || "—")}<br>${time(x.confirmedAt)}</td>
  </tr>`).join("") : '<tr><td colspan="5" class="muted">Chưa có ảnh nào được xét nghiệm và đưa vào kho.</td></tr>'}</tbody>`;
}

// ---------- Thư viện bệnh & ảnh minh hoạ ----------
let lib = null;
const imgUrl = (f) => `/api/media/${encodeURIComponent(f)}`;
const linesOf = (a) => (a || []).join("\n");

/** Thu nhỏ ảnh về tối đa 1280px, JPEG 85% (ảnh điện thoại 5–10 MB → khoảng 200–400 KB). */
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = Object.assign(document.createElement("canvas"), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.85));
}
async function upload(files) {
  const out = [];
  for (const f of files) {
    const fd = new FormData();
    fd.append("image", await shrink(f), "anh.jpg");
    const r = await fetch("/api/admin/media", { method: "POST", headers: authHeaders(), body: fd });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { toast(d.error || "Tải ảnh thất bại"); continue; }
    out.push({ file: d.file, caption: "" });
  }
  return out;
}
const imagesHtml = (items, attr) => items.map((x, i) => `<figure><img src="${imgUrl(x.file)}" alt=""><input data-${attr}-cap="${i}" value="${esc(x.caption)}" placeholder="Chú thích"><button type="button" data-${attr}-del="${i}">Xoá</button></figure>`).join("") || '<span class="muted">Chưa có ảnh.</span>';
const readCaptions = (box, items, attr) => box.querySelectorAll(`[data-${attr}-cap]`).forEach((el) => (items[+el.dataset[attr + "Cap"]].caption = el.value));

async function renderLibrary() {
  const r = await api("/api/admin/library");
  if (!r.ok) return;
  lib = await r.json();
  const box = document.getElementById("lib");
  const sp = (ids) => ids.map((i) => esc(lib.species[i] || i)).join(", ");
  box.innerHTML = `
    <h2 style="margin:20px 0 6px">Bộ ảnh chạy (gallery) trong app</h2>
    <p class="small muted">Ảnh hiện ở Trang chủ, mục Chẩn đoán và Nước ao. Bấm Lưu bộ ảnh sau khi thêm, xoá hoặc sửa chú thích.</p>
    ${Object.entries(lib.galleryNames).map(([g, name]) => `<div style="border:1px solid #e5e2db;border-radius:14px;padding:12px;margin:10px 0">
      <b>${esc(name)}</b><div class="imgs" data-gbox="${g}">${imagesHtml(lib.galleries[g] || [], "g")}</div>
      <input type="file" accept="image/*" multiple data-gfile="${g}"> <button class="btn" type="button" data-gsave="${g}">Lưu bộ ảnh</button></div>`).join("")}
    <h2 style="margin:24px 0 6px">Thư viện bệnh</h2>
    <p class="small muted">Sửa xong là app và AI dùng ngay, không cần cập nhật app. Bệnh có dấu ✎ là đã được sửa so với bản gốc.</p>
    <button class="btn" type="button" id="dznew">+ Thêm bệnh mới</button>
    <div class="table-wrap"><table class="param-table"><thead><tr><th>Bệnh</th><th>Đối tượng</th><th>Ảnh</th><th>Trạng thái</th><th></th></tr></thead><tbody>
    ${lib.diseases.map((d) => `<tr><td><b>${esc(d.name)}</b>${d.updatedAt ? ' <span title="Đã sửa">✎</span>' : ""}<br><span class="small muted">${esc(d.agent || "")}</span></td>
      <td class="small">${sp(d.species)}</td><td>${(d.images || []).length}</td>
      <td class="small">${d.hidden ? "Đang ẩn" : "Hiển thị"}${d.updatedBy ? `<br><span class="muted">Sửa: ${esc(d.updatedBy)}</span>` : ""}</td>
      <td><button class="chip" type="button" data-dzedit="${esc(d.id)}">Sửa</button></td></tr>`).join("")}</tbody></table></div>`;
}

const galleryDraft = {};
document.getElementById("lib").addEventListener("click", async (e) => {
  const t = e.target;
  if (t.id === "dznew") return openDisease(null);
  if (t.dataset.dzedit) return openDisease(t.dataset.dzedit);
  const gbox = t.closest("[data-gbox]");
  if (t.dataset.gDel !== undefined && gbox) {
    const g = gbox.dataset.gbox, items = (galleryDraft[g] ||= [...(lib.galleries[g] || [])]);
    readCaptions(gbox, items, "g"); items.splice(+t.dataset.gDel, 1); gbox.innerHTML = imagesHtml(items, "g");
  }
  if (t.dataset.gsave) {
    if (!actor()) { toast("Nhập tên người thao tác trước"); return; }
    const g = t.dataset.gsave, items = (galleryDraft[g] ||= [...(lib.galleries[g] || [])]);
    readCaptions(document.querySelector(`[data-gbox="${g}"]`), items, "g");
    const r = await api(`/api/admin/galleries/${g}`, { method: "PUT", body: JSON.stringify({ items, actor: actor() }) });
    toast(r.ok ? "Đã lưu bộ ảnh" : "Lưu thất bại"); delete galleryDraft[g]; renderLibrary();
  }
});
document.getElementById("lib").addEventListener("change", async (e) => {
  const g = e.target.dataset.gfile;
  if (!g) return;
  const items = (galleryDraft[g] ||= [...(lib.galleries[g] || [])]);
  const box = document.querySelector(`[data-gbox="${g}"]`);
  readCaptions(box, items, "g");
  toast("Đang tải ảnh…");
  items.push(...(await upload(e.target.files)));
  e.target.value = ""; box.innerHTML = imagesHtml(items, "g"); toast("Đã tải ảnh, bấm Lưu bộ ảnh");
});

let dzEditing = null, dzImages = [];
const dzdlg = document.getElementById("dzdlg");
function openDisease(id) {
  if (!actor()) { toast("Nhập tên người thao tác trước (để ghi nhật ký)"); return; }
  const d = id ? lib.diseases.find((x) => x.id === id) : { species: [], images: [], severity: "Trung bình" };
  dzEditing = id;
  document.getElementById("dztitle").textContent = id ? `Sửa: ${d.name}` : "Thêm bệnh mới";
  dzname.value = d.name || ""; dzagent.value = d.agent || ""; dzgroup.value = d.group || "";
  dzsev.innerHTML = lib.severities.map((v) => `<option ${v === d.severity ? "selected" : ""}>${esc(v)}</option>`).join("");
  dzspecies.innerHTML = lib.groups.map((g) => g.subgroups.map((sg) => sg.species.map((s) => `<label><input type="checkbox" value="${s}" ${d.species.includes(s) ? "checked" : ""}> ${esc(lib.species[s])}</label>`).join("")).join("")).join("");
  dzsummary.value = d.summary || ""; dzsymptoms.value = linesOf(d.symptoms); dzcauses.value = linesOf(d.causes);
  dzprotocol.value = linesOf(d.protocol); dzprevention.value = linesOf(d.prevention); dzhidden.checked = Boolean(d.hidden);
  dzImages = [...(d.images || [])]; dzimages.innerHTML = imagesHtml(dzImages, "d");
  dzdlg.showModal();
}
document.getElementById("dzcancel").addEventListener("click", () => dzdlg.close());
dzimages.addEventListener("click", (e) => {
  if (e.target.dataset.dDel === undefined) return;
  readCaptions(dzimages, dzImages, "d"); dzImages.splice(+e.target.dataset.dDel, 1); dzimages.innerHTML = imagesHtml(dzImages, "d");
});
dzfile.addEventListener("change", async () => {
  readCaptions(dzimages, dzImages, "d"); toast("Đang tải ảnh…");
  dzImages.push(...(await upload(dzfile.files))); dzfile.value = ""; dzimages.innerHTML = imagesHtml(dzImages, "d");
});
document.getElementById("dzform").addEventListener("submit", async (e) => {
  e.preventDefault();
  readCaptions(dzimages, dzImages, "d");
  const body = {
    name: dzname.value, agent: dzagent.value, group: dzgroup.value, severity: dzsev.value,
    species: [...dzspecies.querySelectorAll("input:checked")].map((x) => x.value),
    summary: dzsummary.value, symptoms: dzsymptoms.value, causes: dzcauses.value, protocol: dzprotocol.value,
    prevention: dzprevention.value, images: dzImages, hidden: dzhidden.checked, actor: actor(),
  };
  const r = await api(dzEditing ? `/api/admin/library/${dzEditing}` : "/api/admin/library", { method: dzEditing ? "PUT" : "POST", body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { toast(d.error || "Lưu thất bại"); return; }
  dzdlg.close(); diseaseNames = null; toast("Đã lưu. App và AI dùng bản mới ngay."); renderLibrary();
});

// ---------- Dinh dưỡng: bảng khẩu phần, cẩm nang, câu hỏi người nuôi gửi AI ----------
let nutri = null;
const stageLines = (st) => st.map((x) => `${x.upTo} | ${x.rate} | ${x.meals} | ${x.feed} | ${x.protein}`).join("\n");
// Tổng quan: ca chưa xử lý quá 24 giờ, số ca 14 ngày, bệnh hay gặp và vùng nhiều ca 30 ngày.
// Thanh cột nhỏ theo ngày (14 ngày), dùng cho các biểu đồ trong Tổng quan.
function miniBars(days, key, color, unit, title) {
  const max = Math.max(1, ...days.map((d) => d[key]));
  const sum = days.reduce((s, d) => s + d[key], 0);
  return `<div><div class="small" style="display:flex;justify-content:space-between"><b>${esc(title)}</b><span class="muted">${sum} ${esc(unit)} / 14 ngày</span></div>
    <div role="img" aria-label="${esc(title)} mỗi ngày" style="display:flex;align-items:flex-end;gap:3px;height:64px;margin-top:6px">
    ${days.map((d) => `<div title="${esc(d.date)}: ${d[key]} ${esc(unit)}" style="flex:1;height:${Math.max(2, (d[key] / max) * 60)}px;background:${d[key] ? color : "#e5e2db"};border-radius:3px"></div>`).join("")}</div></div>`;
}

const fmtNum = (n) => Number(n || 0).toLocaleString("vi-VN");
const fmtWait = (h) => (h >= 48 ? `${Math.floor(h / 24)} ngày` : h >= 1 ? `${h} giờ` : "vừa xong");
const fmtMinutes = (m) => (m == null ? "—" : m >= 1440 ? `${Math.round(m / 144) / 10} ngày` : m >= 60 ? `${Math.round(m / 6) / 10} giờ` : `${m} phút`);

async function renderOverview() {
  const box = document.getElementById("overview");
  await loadDiseases();
  const r = await api("/api/admin/overview");
  if (!r.ok) { box.innerHTML = '<p class="muted">Không tải được tổng quan.</p>'; return; }
  const o = await r.json();
  const a = o.app;
  const name = (id) => esc(diseaseNames[id] || EXTRA[id] || id);
  const TYPE = { "chan-doan": "Chẩn đoán", nuoc: "Nước ao", "tu-van": "Yêu cầu tư vấn" };
  const card = 'style="padding:14px 16px;border:1px solid #e5e2db;border-radius:14px;min-width:0;background:#fff"';
  const kpi = (label, value, note, tabName, warn) => `<button type="button" ${tabName ? `data-goto="${tabName}"` : "disabled"} style="text-align:left;padding:12px 14px;border:1px solid ${warn ? "#f0c9c9" : "#e5e2db"};border-radius:14px;background:${warn ? "#fdf3f3" : "#fff"};font:inherit;color:inherit;cursor:${tabName ? "pointer" : "default"}">
    <div class="small muted">${esc(label)}</div><div style="font-size:28px;font-weight:700;line-height:1.2;color:${warn ? "#b42318" : "inherit"}">${value}</div><div class="small muted">${note}</div></button>`;
  const caseDays = o.days.map((d) => ({ ...d, cases: d.total }));
  box.innerHTML = `
  <div style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));margin-top:12px">
    ${kpi("Người dùng có tài khoản", fmtNum(a.users.total), `+${a.users.new7} trong 7 ngày · +${a.users.new30} trong 30 ngày`, "users")}
    ${kpi("Ca chẩn đoán, nước ao, tư vấn", fmtNum(o.total30), `30 ngày · ${o.labConfirmed30} ca có xét nghiệm`, "leads")}
    ${kpi("Ca mới chưa xử lý quá 24 giờ", o.pendingCount, "Đổi trạng thái ở tab Khách hàng", "leads", o.pendingCount > 0)}
    ${kpi("Tin nhắn chờ chuyên gia", a.expert.waitingCount, `Trả lời trung bình ${fmtMinutes(a.expert.medianReplyMinutes30)} (30 ngày)`, "chats", a.expert.waitingCount > 0)}
    ${kpi("Câu hỏi gửi AI", fmtNum(a.ai.chats30 + a.ai.nutrition30), `30 ngày · ${a.ai.askExpert30} câu AI khuyên hỏi chuyên gia`, "ai-chats")}
    ${kpi("Báo cáo nội dung AI chưa xem", a.ai.reportsPending, "Người dùng báo AI trả lời sai", "ai-reports", a.ai.reportsPending > 0)}
  </div>

  <div style="display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));margin-top:14px">
    <div ${card}>
      <strong>Hoạt động 14 ngày</strong>
      <div style="display:grid;gap:14px;margin-top:10px">
        ${miniBars(caseDays, "cases", "#2e4a50", "ca", "Ca gửi lên (chẩn đoán, nước, tư vấn)")}
        ${miniBars(a.days, "ai", "#12a99c", "câu", "Câu hỏi gửi AI")}
        ${miniBars(a.days, "messages", "#9a5b00", "tin", "Tin nhắn gửi chuyên gia")}
        ${miniBars(a.days, "signups", "#0b6e6b", "người", "Đăng ký mới")}
      </div>
      <div class="small muted" style="display:flex;justify-content:space-between;margin-top:4px"><span>${esc(o.days[0].date.slice(5))}</span><span>${esc(o.days[o.days.length - 1].date.slice(5))}</span></div>
    </div>

    <div ${card}>
      <strong>Tin nhắn đang chờ trả lời</strong>
      ${a.expert.waiting.length ? `<table style="margin-top:8px;width:100%"><tbody>${a.expert.waiting.map((w) => `<tr data-openchat="${esc(w.id)}" style="cursor:pointer">
        <td class="small" style="white-space:nowrap;color:${w.hours >= 24 ? "#b42318" : "inherit"}">${fmtWait(w.hours)}</td>
        <td class="small"><b>${esc(w.name || w.phone)}</b><br><span class="muted">${esc(w.lastText)}</span></td></tr>`).join("")}</tbody></table>
        <p class="small muted">Bấm vào một dòng để mở cuộc trò chuyện.</p>` : '<p class="small muted">Không ai đang chờ. Tốt!</p>'}
      <p class="small muted" style="margin-top:8px">${a.expert.threads} cuộc trò chuyện · ${a.expert.replies30} lượt trả lời trong 30 ngày</p>
    </div>

    <div ${card}>
      <strong>Ao nuôi trong app</strong> <span class="small muted">(người dùng đã đăng nhập, đồng bộ: ${a.users.syncing})</span>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0">
        <div><div class="small muted">Đang nuôi</div><b style="font-size:20px">${fmtNum(a.ponds.active)}</b> ao</div>
        <div><div class="small muted">Con giống thả</div><b style="font-size:20px">${fmtNum(a.ponds.stocked)}</b></div>
        <div><div class="small muted">Thu hoạch 30 ngày</div><b style="font-size:20px">${a.ponds.harvested30}</b> ao</div>
      </div>
      ${a.ponds.bySpecies.length ? `<table style="width:100%"><tbody>${a.ponds.bySpecies.map((x) => `<tr><td>${esc(x.name)}</td><td style="text-align:right">${x.ponds} ao</td><td class="small muted" style="text-align:right">${fmtNum(x.stocked)} con</td></tr>`).join("")}</tbody></table>` : '<p class="small muted">Chưa có ao nào được đồng bộ.</p>'}
      <p class="small muted" style="margin-top:8px">30 ngày: ${fmtNum(a.ponds.feedLogs30)} lần ghi cho ăn (${fmtNum(a.ponds.feedKg30)} kg), ${fmtNum(a.ponds.waterLogs30)} lần đo nước.</p>
    </div>

    <div ${card}>
      <strong>Ca mới chưa xử lý quá 24 giờ: <span style="color:${o.pendingCount ? "#a33" : "inherit"}">${o.pendingCount}</span></strong>
      ${o.pending.length ? `<table style="margin-top:8px;width:100%"><tbody>${o.pending.map((p) => `<tr>
        <td class="small" style="white-space:nowrap">${p.hours} giờ</td><td class="small">${esc(TYPE[p.type] || p.type)}<br><span class="muted">${esc(p.name || "—")} · ${esc(p.phone)}</span></td>
        <td class="small muted">${esc(p.region)}<br>Mã ca ${esc(p.id)}</td></tr>`).join("")}</tbody></table>
        <p class="small muted">Đổi trạng thái ở tab Khách hàng / chẩn đoán để ca rời danh sách này.</p>` : '<p class="small muted">Không có ca nào bị bỏ sót.</p>'}
    </div>

    <div ${card}>
      <strong>Bệnh hay gặp (30 ngày)</strong>
      <p class="small muted" style="margin:4px 0 8px">Theo kết quả xét nghiệm; ca chưa xét nghiệm tính theo AI.</p>
      ${o.diseases.length ? `<table style="width:100%"><tbody>${o.diseases.map((d) => `<tr><td>${name(d.id)}</td><td style="text-align:right;white-space:nowrap">${d.n} ca</td></tr>`).join("")}</tbody></table>` : '<p class="small muted">Chưa có.</p>'}
    </div>
    <div ${card}>
      <strong>Vùng nhiều ca (30 ngày)</strong>
      ${o.regions.length ? `<table style="width:100%;margin-top:8px"><tbody>${o.regions.map((g) => `<tr><td>${esc(g.region)}</td><td style="text-align:right;white-space:nowrap">${g.n} ca</td><td class="small muted">${g.topDisease ? `${name(g.topDisease.id)} (${g.topDisease.n})` : ""}</td></tr>`).join("")}</tbody></table>` : '<p class="small muted">Chưa có ca nào ghi vùng nuôi.</p>'}
    </div>
  </div>`;
}

// Chuyển tab từ thẻ số liệu / dòng tin nhắn trong Tổng quan.
function goTab(name) {
  const btn = document.querySelector(`[data-tab="${name}"]`);
  if (btn) btn.click();
}
document.getElementById("overview").addEventListener("click", (e) => {
  const chat = e.target.closest("[data-openchat]");
  if (chat) { chatOpen = chat.dataset.openchat; goTab("chats"); return; }
  const g = e.target.closest("[data-goto]");
  if (g) goTab(g.dataset.goto);
});

// ---------- Người dùng app ----------
let usersQuery = "";
async function renderUsers() {
  const box = document.getElementById("users");
  const [r, n] = await Promise.all([
    api(`/api/admin/users${usersQuery ? `?q=${encodeURIComponent(usersQuery)}` : ""}`),
    nutri ? null : api("/api/admin/nutrition"), // để hiện tên loài thay cho mã
  ]);
  if (n?.ok) nutri = await n.json();
  if (!r.ok) { box.innerHTML = '<p class="muted">Không tải được danh sách người dùng.</p>'; return; }
  const rows = await r.json();
  const total = r.headers.get("X-Total-Count") || rows.length;
  const day = (s) => (s ? new Date(s).toLocaleDateString("vi-VN") : "—");
  const sp = (id) => esc((nutri?.species || {})[id] || id);
  box.innerHTML = `
  <form id="usersearch" style="display:flex;gap:8px;margin:12px 0;max-width:520px">
    <input id="usersq" type="search" placeholder="Tìm theo số điện thoại hoặc tên" value="${esc(usersQuery)}" style="flex:1;min-width:0">
    <button class="btn" type="submit">Tìm</button></form>
  <p class="small muted">${total} người dùng${usersQuery ? " khớp" : ""}. Mật khẩu quên: dùng mục "Đặt mật khẩu tạm" ở tab Khách hàng.</p>
  <div class="table-wrap"><table class="param-table"><thead><tr><th>Người dùng</th><th>Đăng ký</th><th>Ca đã gửi</th><th>Ao nuôi</th><th>Đồng bộ gần nhất</th><th>Tin nhắn</th></tr></thead><tbody>
  ${rows.length ? rows.map((u) => `<tr>
    <td><b>${esc(u.name || "—")}</b>${u.demo ? ' <span class="small muted">(thử)</span>' : ""}<br><a href="tel:${esc(u.phone)}">${esc(u.phone)}</a></td>
    <td class="small">${day(u.createdAt)}</td>
    <td>${u.cases}</td>
    <td>${u.activePonds} đang nuôi${u.ponds > u.activePonds ? `<br><span class="small muted">${u.ponds - u.activePonds} đã thu</span>` : ""}${u.species.length ? `<br><span class="small muted">${u.species.map(sp).join(", ")}</span>` : ""}</td>
    <td class="small">${day(u.syncedAt)}</td>
    <td>${u.chat ? `<button class="chip" type="button" data-openchat="${esc(u.id)}">${u.chat.unread ? "● " : ""}${u.chat.count} tin</button>` : '<span class="small muted">—</span>'}</td>
  </tr>`).join("") : '<tr><td colspan="6" class="muted">Chưa có người dùng.</td></tr>'}</tbody></table></div>`;
}
document.getElementById("users").addEventListener("submit", (e) => {
  if (e.target.id !== "usersearch") return;
  e.preventDefault();
  usersQuery = document.getElementById("usersq").value.trim();
  renderUsers();
});
document.getElementById("users").addEventListener("click", (e) => {
  const b = e.target.closest("[data-openchat]");
  if (b) { chatOpen = b.dataset.openchat; goTab("chats"); }
});

// ---------- Trò chuyện AI: xem AI trả lời gì ----------
async function renderAiChats() {
  const box = document.getElementById("aichats");
  const [r, n] = await Promise.all([api("/api/admin/ai-chats"), nutri ? null : api("/api/admin/nutrition")]);
  if (n?.ok) nutri = await n.json();
  if (!r.ok) { box.innerHTML = '<p class="muted">Không tải được.</p>'; return; }
  const rows = await r.json();
  const sp = (id) => esc((nutri?.species || {})[id] || id);
  const time = (s) => new Date(s).toLocaleString("vi-VN");
  box.innerHTML = `
  <p class="small muted" style="margin-top:12px">Câu người nuôi hỏi trong màn "Trò chuyện với AI" của app (mới nhất trước). Câu có dấu ⚑ là AI khuyên hỏi thêm chuyên gia. Câu hỏi riêng về dinh dưỡng xem ở tab Dinh dưỡng; câu bị báo cáo xem ở tab Báo cáo AI.</p>
  <div class="table-wrap"><table class="param-table"><thead><tr><th>Thời gian</th><th>Người nuôi hỏi</th><th>AI trả lời</th></tr></thead><tbody>
  ${rows.length ? rows.map((x) => `<tr><td class="small">${time(x.createdAt)}<br><span class="muted">${x.species ? sp(x.species) : "Không rõ loài"}${x.region ? ` · ${esc(x.region)}` : ""}${x.userId ? " · có tài khoản" : ""}</span></td>
    <td style="max-width:300px">${x.askExpert ? "⚑ " : ""}${esc(x.message)}</td>
    <td class="small" style="max-width:440px">${esc(x.answer)}${x.tips && x.tips.length ? `<ul style="margin:4px 0 0 16px">${x.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${x.ai ? `<div class="muted">${esc(x.ai.model)} · ${esc(x.ai.promptVersion || "")}</div>` : ""}</td></tr>`).join("") : '<tr><td colspan="3" class="muted">Chưa có câu hỏi nào.</td></tr>'}</tbody></table></div>`;
}

async function renderNutrition() {
  const [r, q] = await Promise.all([api("/api/admin/nutrition"), api("/api/admin/nutrition/questions")]);
  if (!r.ok) return;
  nutri = await r.json();
  const questions = q.ok ? await q.json() : [];
  const sp = (id) => esc(nutri.species[id] || id);
  const time = (s) => new Date(s).toLocaleString("vi-VN");
  document.getElementById("nutri").innerHTML = `
    <h2 style="margin:20px 0 6px">Bảng khẩu phần cho ăn</h2>
    <p class="small muted">App dùng bảng này để tính lượng thức ăn mỗi ngày theo cỡ con. Mỗi dòng: <b>cỡ con tới (g/con) | % khối lượng thân mỗi ngày | số cữ | cỡ thức ăn | độ đạm</b>, cỡ con tăng dần. Lưu xong app và AI dùng ngay.</p>
    ${Object.entries(nutri.feeding).map(([id, f]) => `<details style="border:1px solid #e5e2db;border-radius:14px;padding:10px 12px;margin:8px 0">
      <summary><b>${sp(id)}</b> <span class="small muted">· ${f.stages.length} mức${f.updatedBy ? ` · sửa: ${esc(f.updatedBy)}` : ""}</span></summary>
      <div style="display:grid;gap:8px;margin-top:10px" data-feed="${esc(id)}">
        <div class="small" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">Nhiệt độ ăn mạnh (°C)
          <input data-f="t0" type="number" step="0.5" value="${f.temp[0]}" style="width:80px"> –
          <input data-f="t1" type="number" step="0.5" value="${f.temp[1]}" style="width:80px">
          <label><input data-f="molt" type="checkbox" ${f.molt ? "checked" : ""}> Có lột xác (tôm)</label></div>
        <textarea data-f="stages" rows="${f.stages.length + 1}" style="font-family:ui-monospace,monospace;font-size:13px">${esc(stageLines(f.stages))}</textarea>
        <label class="small">Cách kiểm tra sức ăn<textarea data-f="check" rows="2" maxlength="500">${esc(f.check || "")}</textarea></label>
        <label class="small">Lưu ý riêng<textarea data-f="note" rows="2" maxlength="500">${esc(f.note || "")}</textarea></label>
        <button class="btn" type="button" data-feedsave="${esc(id)}" style="justify-self:start">Lưu bảng ${sp(id)}</button>
      </div></details>`).join("")}
    <h2 style="margin:24px 0 6px">Cẩm nang dinh dưỡng</h2>
    <p class="small muted">Bài hiện trong app (mục Dinh dưỡng → Cẩm nang) và được AI dùng khi trả lời người nuôi.</p>
    <button class="btn" type="button" id="gdnew">+ Thêm bài</button>
    <div class="table-wrap"><table class="param-table"><thead><tr><th>Bài</th><th>Loài</th><th>Trạng thái</th><th></th></tr></thead><tbody>
    ${nutri.guides.map((g) => `<tr><td><b>${esc(g.title)}</b>${g.updatedAt ? ' <span title="Đã sửa">✎</span>' : ""}<br><span class="small muted">${esc(g.summary || "")}</span></td>
      <td class="small">${g.species.length ? g.species.map(sp).join(", ") : "Mọi loài"}</td>
      <td class="small">${g.hidden ? "Đang ẩn" : "Hiển thị"}${g.updatedBy ? `<br><span class="muted">Sửa: ${esc(g.updatedBy)}</span>` : ""}</td>
      <td><button class="chip" type="button" data-gdedit="${esc(g.id)}">Sửa</button></td></tr>`).join("")}</tbody></table></div>
    <h2 style="margin:24px 0 6px">Người nuôi hỏi AI về dinh dưỡng</h2>
    <p class="small muted">Xem AI trả lời gì để chỉnh cẩm nang cho đúng. Câu có dấu ⚑ là AI khuyên hỏi thêm chuyên gia.</p>
    <div class="table-wrap"><table class="param-table"><thead><tr><th>Thời gian</th><th>Câu hỏi</th><th>AI trả lời</th></tr></thead><tbody>
    ${questions.length ? questions.map((x) => `<tr><td class="small">${time(x.createdAt)}<br><span class="muted">${x.species ? sp(x.species) : "Không rõ loài"}${x.region ? ` · ${esc(x.region)}` : ""}</span></td>
      <td style="max-width:280px">${x.askExpert ? "⚑ " : ""}${esc(x.question)}</td>
      <td class="small" style="max-width:420px">${esc(x.answer)}${x.tips && x.tips.length ? `<ul style="margin:4px 0 0 16px">${x.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${x.ai ? `<div class="muted">${esc(x.ai.model)} · ${esc(x.ai.promptVersion || "")}</div>` : ""}</td></tr>`).join("") : '<tr><td colspan="3" class="muted">Chưa có câu hỏi nào.</td></tr>'}</tbody></table></div>`;
}
document.getElementById("nutri").addEventListener("click", async (e) => {
  const t = e.target;
  if (t.id === "gdnew") return openGuide(null);
  if (t.dataset.gdedit) return openGuide(t.dataset.gdedit);
  if (!t.dataset.feedsave) return;
  const box = t.closest("[data-feed]");
  const v = (f) => box.querySelector(`[data-f="${f}"]`);
  const body = { temp: [Number(v("t0").value), Number(v("t1").value)], molt: v("molt").checked, stages: v("stages").value, check: v("check").value, note: v("note").value };
  const r = await api(`/api/admin/nutrition/feeding/${encodeURIComponent(t.dataset.feedsave)}`, { method: "PUT", body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  toast(r.ok ? "Đã lưu bảng khẩu phần. App dùng bản mới ngay." : d.error || "Lưu thất bại");
  if (r.ok) renderNutrition();
});

let gdEditing = null, gdImages = [];
const gddlg = document.getElementById("gddlg");
function openGuide(id) {
  const g = id ? nutri.guides.find((x) => x.id === id) : { species: [], images: [], points: [] };
  gdEditing = id;
  document.getElementById("gdtitle").textContent = id ? `Sửa: ${g.title}` : "Thêm bài cẩm nang";
  gdname.value = g.title || ""; gdsummary.value = g.summary || ""; gdpoints.value = linesOf(g.points); gdhidden.checked = Boolean(g.hidden);
  gdspecies.innerHTML = Object.entries(nutri.species).map(([k, v]) => `<label><input type="checkbox" value="${esc(k)}" ${g.species.includes(k) ? "checked" : ""}> ${esc(v)}</label>`).join("");
  gdImages = [...(g.images || [])]; gdimages.innerHTML = imagesHtml(gdImages, "n");
  gddlg.showModal();
}
document.getElementById("gdcancel").addEventListener("click", () => gddlg.close());
gdimages.addEventListener("click", (e) => {
  if (e.target.dataset.nDel === undefined) return;
  readCaptions(gdimages, gdImages, "n"); gdImages.splice(+e.target.dataset.nDel, 1); gdimages.innerHTML = imagesHtml(gdImages, "n");
});
gdfile.addEventListener("change", async () => {
  readCaptions(gdimages, gdImages, "n"); toast("Đang tải ảnh…");
  gdImages.push(...(await upload(gdfile.files))); gdfile.value = ""; gdimages.innerHTML = imagesHtml(gdImages, "n");
});
document.getElementById("gdform").addEventListener("submit", async (e) => {
  e.preventDefault();
  readCaptions(gdimages, gdImages, "n");
  const body = {
    title: gdname.value, summary: gdsummary.value, points: gdpoints.value, images: gdImages, hidden: gdhidden.checked,
    species: [...gdspecies.querySelectorAll("input:checked")].map((x) => x.value),
  };
  const r = await api(gdEditing ? `/api/admin/nutrition/guides/${encodeURIComponent(gdEditing)}` : "/api/admin/nutrition/guides", { method: gdEditing ? "PUT" : "POST", body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { toast(d.error || "Lưu thất bại"); return; }
  gddlg.close(); toast("Đã lưu. App và AI dùng bản mới ngay."); renderNutrition();
});

const PANES = { overview: "overview", library: "lib", staff: "staff", nutrition: "nutri", chats: "chats", users: "users", "ai-chats": "aichats" };
const reportKinds = { diagnosis: "Chẩn đoán", water: "Ảnh nước", nutrition: "Hỏi đáp dinh dưỡng", chat: "Trò chuyện AI" };
const reportReasons = { unsafe: "Có thể gây hại", offensive: "Phản cảm", incorrect: "Sai hoặc gây hiểu lầm", other: "Lý do khác" };

function renderAiReports(table, rows, time) {
  table.innerHTML = `<thead><tr><th>Thời gian</th><th>Kết quả</th><th>Lý do</th><th>Nội dung AI</th><th>Trạng thái</th></tr></thead>
    <tbody>${rows.length ? rows.map((r) => `<tr>
      <td>${time(r.createdAt)}</td>
      <td>${esc(reportKinds[r.kind] || r.kind)}<br><code>${esc(r.resultId)}</code></td>
      <td>${esc(reportReasons[r.reason] || r.reason)}</td>
      <td>${r.content ? `<details><summary>Xem nội dung</summary><pre style="white-space:pre-wrap;max-height:18rem;overflow:auto">${esc(JSON.stringify(r.content, null, 2))}</pre></details>` : "Kết quả đã xoá"}</td>
      <td>${r.reviewedAt ? `Đã xem<br><span class="small muted">${time(r.reviewedAt)}</span>` : `<button class="chip" type="button" data-ai-review="${esc(r.id)}">Đánh dấu đã xem</button>`}</td>
    </tr>`).join("") : '<tr><td colspan="5">Chưa có báo cáo AI.</td></tr>'}</tbody>`;
}

let pageLimit = 200;
document.getElementById("more").addEventListener("click", () => { pageLimit += 200; load(); });
async function load() {
  document.getElementById("tablewrap").hidden = tab in PANES;
  document.getElementById("more").hidden = true;
  document.getElementById("aiusage").hidden = document.getElementById("aiacc").hidden = true;
  document.getElementById("pwreset").hidden = tab !== "leads";
  for (const [k, el] of Object.entries(PANES)) document.getElementById(el).hidden = tab !== k;
  if (tab in PANES) {
    document.getElementById("kform").hidden = document.getElementById("dsbar").hidden = true;
    await ({ overview: renderOverview, library: renderLibrary, staff: renderStaff, nutrition: renderNutrition, chats: renderChats, users: renderUsers, "ai-chats": renderAiChats })[tab]();
    return;
  }
  document.getElementById("kform").hidden = tab !== "knowledge";
  document.getElementById("dsbar").hidden = tab !== "dataset";
  document.getElementById("aiusage").hidden = document.getElementById("aiacc").hidden = tab !== "dataset";
  if (tab === "dataset") renderAiUsage();
  if (tab === "knowledge" || tab === "dataset" || tab === "leads") await loadDiseases();
  const requestedTab = tab;
  const paged = tab === "leads" || tab === "orders" || tab === "ai-reports";
  const r = await api(paged ? `/api/admin/${requestedTab}?limit=${pageLimit}` : `/api/admin/${requestedTab}`);
  if (!r.ok || tab !== requestedTab) return;
  const rows = await r.json();
  if (tab !== requestedTab) return;
  // Ca và đơn chia trang: hiện nút "Tải thêm" khi còn bản ghi cũ hơn.
  const total = Number(r.headers.get("X-Total-Count") || rows.length);
  const more = document.getElementById("more");
  more.hidden = !paged || rows.length >= total;
  more.textContent = `Tải thêm (đang xem ${rows.length}/${total})`;
  const t = document.getElementById("table");
  const statusSel = (x) => `<select data-id="${x.id}" data-field="status">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${x.status === k ? "selected" : ""}>${v}</option>`).join("")}</select>`;
  const time = (s) => new Date(s).toLocaleString("vi-VN");
  if (tab === "ai-reports") { renderAiReports(t, rows, time); return; }
  if (tab === "knowledge") { renderKnowledge(t, rows, time); return; }
  if (tab === "dataset") { renderDataset(t, rows, time); renderAiAccuracy(); return; }
  if (tab === "leads") {
    t.innerHTML = `<thead><tr><th>Thời gian</th><th>Khách hàng</th><th>Nội dung</th><th>Kết quả AI</th><th>Ảnh</th><th>Trạng thái / ghi chú</th></tr></thead><tbody>${rows.map((x) => `<tr>
      <td class="small">${time(x.createdAt)}<br><span class="muted">Mã ca: <b>${esc(x.id)}</b></span>${x.caseId ? `<br><span class="muted">Về ca: ${esc(x.caseId)}</span>` : ""}${x.userId ? '<br><span class="muted">Có tài khoản</span>' : ""}</td>
      <td><strong>${esc(x.name || "—")}</strong><br><a href="tel:${esc(x.phone)}">${esc(x.phone)}</a></td>
      <td class="small" style="max-width:320px">${esc(x.description)}${x.pondInfo ? `<br><span class="muted">Ao: ${esc(x.pondInfo)}</span>` : ""}</td>
      <td class="small">${x.diagnosis ? `${esc(x.diagnosis.name || x.diagnosis.disease_id)}<br><span class="muted">${x.diagnosis.confidence}%</span>` : "Yêu cầu tư vấn"}</td>
      <td>${(x.images && x.images.length ? x.images : x.image ? [x.image] : []).map((f, i) => `<a href="#" data-img="${esc(f)}">Ảnh ${i + 1}</a>`).join("<br>") || "—"}</td>
      <td>${statusSel(x)}<input data-id="${x.id}" data-field="note" value="${esc(x.note || "")}" placeholder="Ghi chú nội bộ (người nuôi không thấy)" style="margin-top:6px">${x.userId ? `<textarea data-id="${x.id}" data-field="reply" rows="2" maxlength="1000" placeholder="Nhắn người nuôi (hiện trong app)" style="margin-top:6px;width:100%">${esc(x.reply?.text || "")}</textarea>` : '<div class="small muted" style="margin-top:6px">Khách chưa đăng nhập: gọi điện để báo.</div>'}${labHtml(x)}${logHtml(x)}</td>
    </tr>`).join("")}</tbody>`;
  } else {
    t.innerHTML = `<thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Sản phẩm</th><th>Tổng</th><th>Trạng thái</th></tr></thead><tbody>${rows.map((x) => `<tr>
      <td><strong>${esc(x.id)}</strong><br><span class="small muted">${time(x.createdAt)}</span></td>
      <td>${esc(x.name)}<br><a href="tel:${esc(x.phone)}">${esc(x.phone)}</a><br><span class="small muted">${esc(x.address)}</span></td>
      <td class="small">${x.items.map((i) => `${esc(i.name)} × ${i.qty}`).join("<br>")}${x.note ? `<br><em>${esc(x.note)}</em>` : ""}</td>
      <td>${vnd(x.total)}</td>
      <td>${statusSel(x)}</td>
    </tr>`).join("")}</tbody>`;
  }
}

document.getElementById("table").addEventListener("change", async (e) => {
  const { id, field } = e.target.dataset;
  if (!id) return;
  const r = await api(`/api/admin/${tab}/${id}`, { method: "PATCH", body: JSON.stringify({ [field]: e.target.value, actor: actor() }) });
  toast(r.ok ? "Đã lưu" : "Lưu thất bại");
  if (r.ok && tab === "knowledge" && field === "status") load();
});

// Mở trang: còn phiên thì vào thẳng, không thì hiện đăng nhập (hoặc thiết lập lần đầu).
(async () => {
  if (!getToken()) return showAuth();
  const r = await fetch("/api/admin/me", { headers: authHeaders() });
  r.ok ? signedIn((await r.json()).user) : showAuth();
})();

// ---------- Tin nhắn với người nuôi ----------
// Danh sách cuộc trò chuyện bên trái, nội dung và ô trả lời bên phải. Tự tải lại 10 giây một lần khi đang mở tab.
let chatOpen = null; // id cuộc trò chuyện đang xem
let chatTimer = null;
const chatTime = (s) => new Date(s).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });

async function refreshChatBadge() {
  const r = await api("/api/admin/chats").catch(() => null);
  if (!r?.ok) return null;
  const d = await r.json();
  document.getElementById("chatstab").textContent = d.unread ? `Tin nhắn (${d.unread})` : "Tin nhắn";
  return d;
}

async function renderChats({ keepDraft = false } = {}) {
  const box = document.getElementById("chats");
  const d = await refreshChatBadge();
  if (!d) { box.innerHTML = '<p class="muted">Không tải được tin nhắn.</p>'; return; }
  let thread = null;
  if (chatOpen) {
    const r = await api(`/api/admin/chats/${encodeURIComponent(chatOpen)}`);
    if (r.ok) thread = await r.json(); else chatOpen = null;
    if (thread) { const t = d.threads.find((x) => x.id === thread.id); if (t) t.unreadStaff = false; await refreshChatBadge(); }
  }
  const draft = keepDraft ? document.getElementById("chattext")?.value || "" : "";
  const card = "border:1px solid #e5e2db;border-radius:14px";
  box.innerHTML = `
  <div style="display:grid;gap:14px;grid-template-columns:minmax(220px,320px) minmax(0,1fr);margin-top:12px;align-items:start">
    <div style="${card};max-height:70vh;overflow:auto">
      ${d.threads.length ? d.threads.map((t) => `<button type="button" data-chat="${esc(t.id)}" style="display:block;width:100%;text-align:left;padding:10px 12px;border:0;border-bottom:1px solid #eee;background:${t.id === chatOpen ? "#eaf7f5" : "transparent"};cursor:pointer;font:inherit;color:inherit">
        <b>${esc(t.name || t.phone || "Người nuôi")}</b>${t.unreadStaff ? ' <span style="background:#c0262d;color:#fff;border-radius:99px;padding:0 7px;font-size:12px">mới</span>' : ""}
        <br><span class="small muted">${esc(t.phone || "")} · ${esc(chatTime(t.updatedAt))}</span>
        <br><span class="small">${t.lastFrom === "staff" ? "Bạn: " : ""}${esc(t.lastText || "")}</span></button>`).join("") : '<p class="small muted" style="padding:12px">Chưa có ai nhắn.</p>'}
    </div>
    <div style="${card};padding:12px;min-width:0">
      ${thread ? `
        <strong>${esc(thread.name || "Người nuôi")}</strong> · <a href="tel:${esc(thread.phone)}">${esc(thread.phone)}</a>
        <div id="chatlog" style="display:flex;flex-direction:column;gap:8px;max-height:55vh;overflow:auto;margin:10px 0;padding:4px">
          ${thread.messages.map((m) => `<div style="align-self:${m.from === "staff" ? "flex-end" : "flex-start"};max-width:78%;padding:8px 12px;border-radius:14px;background:${m.from === "staff" ? "#0b6e6b" : "#f1f4f5"};color:${m.from === "staff" ? "#fff" : "inherit"};white-space:pre-wrap">${esc(m.text)}
            <div class="small" style="opacity:.75;margin-top:2px">${m.from === "staff" ? esc(m.by || "Chuyên gia") + " · " : ""}${esc(chatTime(m.at))}</div></div>`).join("")}
        </div>
        <form id="chatform" style="display:flex;gap:8px;align-items:flex-end">
          <textarea id="chattext" rows="2" maxlength="2000" required placeholder="Trả lời người nuôi… (Ctrl+Enter để gửi)" style="flex:1;min-width:0"></textarea>
          <button class="btn" type="submit">Gửi</button>
        </form>` : '<p class="muted">Chọn một cuộc trò chuyện bên trái.</p>'}
    </div>
  </div>`;
  const ta = document.getElementById("chattext");
  if (ta) ta.value = draft;
  const log = document.getElementById("chatlog");
  if (log) log.scrollTop = log.scrollHeight;
  clearTimeout(chatTimer);
  chatTimer = setTimeout(() => {
    // Không làm mất chữ đang gõ: chỉ tải lại khi ô trả lời trống hoặc giữ lại bản nháp.
    if (tab === "chats" && !document.getElementById("app").hidden) renderChats({ keepDraft: true });
  }, 10_000);
}

document.getElementById("chats").addEventListener("click", (e) => {
  const b = e.target.closest("[data-chat]");
  if (!b) return;
  chatOpen = b.dataset.chat;
  renderChats();
});
document.getElementById("chats").addEventListener("keydown", (e) => {
  if (e.target.id === "chattext" && e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    document.getElementById("chatform").requestSubmit();
  }
});
document.getElementById("chats").addEventListener("submit", async (e) => {
  if (e.target.id !== "chatform") return;
  e.preventDefault();
  const ta = document.getElementById("chattext");
  const text = ta.value.trim();
  if (!text || !chatOpen) return;
  ta.disabled = true;
  const r = await api(`/api/admin/chats/${encodeURIComponent(chatOpen)}`, { method: "POST", body: JSON.stringify({ text }) });
  ta.disabled = false;
  if (!r.ok) { toast((await r.json().catch(() => ({}))).error || "Không gửi được."); return; }
  ta.value = "";
  renderChats();
});
// Số tin chưa đọc trên nút tab, cập nhật mỗi phút kể cả khi đang ở tab khác.
setInterval(() => { if (me && !document.getElementById("app").hidden && tab !== "chats") refreshChatBadge(); }, 60_000);
