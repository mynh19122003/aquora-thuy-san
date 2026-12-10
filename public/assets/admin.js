// Trang quản trị. Tách khỏi admin.html để trang chạy với chính sách bảo mật chỉ cho phép mã từ file của máy chủ
// (Content-Security-Policy script-src 'self'): mã lạ chèn vào trang không chạy được, không đọc được mã phiên.
// Phiên đăng nhập: mỗi người một tài khoản (số điện thoại + mật khẩu). Lưu mã phiên trên trình duyệt này đến khi đăng xuất.
const TOKEN = "aquoraAdminToken";
const getToken = () => { try { return localStorage.getItem(TOKEN) || ""; } catch { return ""; } };
const setToken = (t) => { try { t ? localStorage.setItem(TOKEN, t) : localStorage.removeItem(TOKEN); } catch {} };
let me = null;
let tab = "overview";
let openedLeadId = null;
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
  setTab("overview");
  document.getElementById("whoavatar").textContent = (user.name || user.phone || "?").trim().split(/\s+/).pop().slice(0, 1).toUpperCase();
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
// Tiêu đề và mô tả ngắn trên thanh trên cùng theo từng mục.
const PAGE = {
  overview: ["Tổng quan", "Số liệu 14–30 ngày của app và việc cần xử lý"],
  leads: ["Ca & chẩn đoán", "Ca chẩn đoán, ảnh nước ao, yêu cầu tư vấn người nuôi gửi lên"],
  chats: ["Tin nhắn", "Trò chuyện với người nuôi, tự tải lại 10 giây một lần"],
  users: ["Người dùng", "Tài khoản người nuôi, ao đã đồng bộ và tin nhắn"],
  orders: ["Đơn hàng", "Đơn đặt sản phẩm từ trang web"],
  "ai-chats": ["Trò chuyện AI", "Câu hỏi người nuôi gửi AI gần đây"],
  "ai-reports": ["Báo cáo AI", "Nội dung AI bị người dùng báo sai hoặc không an toàn"],
  dataset: ["Kho dữ liệu AI", "Ảnh đã xét nghiệm xác nhận, độ chính xác và chi phí AI"],
  knowledge: ["Kiến thức kỹ thuật viên", "Kinh nghiệm điều trị cho AI và app dùng"],
  library: ["Thư viện bệnh & ảnh", "Bài cẩm nang và ảnh minh hoạ trong app"],
  "outside-catalog": ["Bệnh AI gợi ý ngoài thư viện", "Mở ca gốc để kiểm tra trước khi bổ sung bệnh vào thư viện."],
  nutrition: ["Dinh dưỡng", "Bảng khẩu phần, cẩm nang cho ăn, câu hỏi gửi AI"],
  staff: ["Quản trị viên", "Cấp quyền và đặt lại mật khẩu cho nhân viên"],
};
function setTab(name) {
  tab = name;
  openedLeadId = null;
  pageLimit = 200;
  document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  const [title, sub] = PAGE[tab] || [tab, ""];
  document.getElementById("pagetitle").textContent = title;
  document.getElementById("pagesub").textContent = sub;
  document.title = `${title} — Quản trị Tôm Cá Khoẻ`;
}
document.querySelector(".filters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-tab]");
  if (!b) return;
  setTab(b.dataset.tab);
  load();
  document.querySelector(".content")?.scrollTo?.(0, 0);
  window.scrollTo(0, 0);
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
    ${Object.entries(lib.galleryNames).map(([g, name]) => `<div style="border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 0">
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
  return `<div class="spark"><div class="spark-head"><span>${esc(title)}</span><b>${fmtNum(sum)} <span class="muted">${esc(unit)}</span></b></div>
    <div class="bars" role="img" aria-label="${esc(title)} mỗi ngày, tổng ${sum} ${esc(unit)} trong 14 ngày">
    ${days.map((d) => `<i title="${esc(d.date)}: ${d[key]} ${esc(unit)}" style="height:${Math.max(4, (d[key] / max) * 100)}%;${d[key] ? `background:${color}` : ""}"></i>`).join("")}</div></div>`;
}

const fmtNum = (n) => Number(n || 0).toLocaleString("vi-VN");
const fmtWait = (h) => (h >= 48 ? `${Math.floor(h / 24)} ngày` : h >= 1 ? `${h} giờ` : "vừa xong");
const fmtMinutes = (m) => (m == null ? "—" : m >= 1440 ? `${Math.round(m / 144) / 10} ngày` : m >= 60 ? `${Math.round(m / 6) / 10} giờ` : `${m} phút`);
// Biểu tượng nhỏ cho thẻ số liệu (nét, cùng bộ với thanh bên).
const KPI_ICON = {
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.7 3 2.5 3.5 5.2"/>',
  cases: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  spark: '<path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9z"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
};

async function renderOverview() {
  const box = document.getElementById("overview");
  await loadDiseases();
  const r = await api("/api/admin/overview");
  if (!r.ok) { box.innerHTML = '<p class="muted">Không tải được tổng quan.</p>'; return; }
  const o = await r.json();
  const a = o.app;
  const name = (id) => esc(diseaseNames[id] || EXTRA[id] || id);
  const TYPE = { "chan-doan": "Chẩn đoán", nuoc: "Nước ao", "tu-van": "Yêu cầu tư vấn" };
  const kpi = (icon, label, value, note, tabName, warn) => `<button type="button" class="kpi${warn ? " warn" : ""}" ${tabName ? `data-goto="${tabName}"` : "disabled"}>
    <span class="kpi-icon"><svg aria-hidden="true" viewBox="0 0 24 24">${KPI_ICON[icon]}</svg></span>
    <span class="kpi-label">${esc(label)}</span><span class="kpi-value">${value}</span><span class="kpi-note">${note}</span></button>`;
  const caseDays = o.days.map((d) => ({ ...d, cases: d.total }));
  const rows = (items, empty) => (items.length ? `<table class="list"><tbody>${items.join("")}</tbody></table>` : `<p class="empty">${empty}</p>`);
  const maxSp = Math.max(1, ...a.ponds.bySpecies.map((x) => x.ponds));
  const maxD = Math.max(1, ...o.diseases.map((d) => d.n));
  const maxR = Math.max(1, ...o.regions.map((g) => g.n));
  const meter = (n, max) => `<span class="meter"><i style="width:${Math.max(4, (n / max) * 100)}%"></i></span>`;
  box.innerHTML = `
  <div class="kpis">
    ${kpi("users", "Người dùng có tài khoản", fmtNum(a.users.total), `+${a.users.new7} trong 7 ngày · +${a.users.new30} trong 30 ngày`, "users")}
    ${kpi("cases", "Ca gửi lên (30 ngày)", fmtNum(o.total30), `${o.labConfirmed30} ca có xét nghiệm`, "leads")}
    ${kpi("clock", "Ca chưa xử lý quá 24 giờ", o.pendingCount, o.pendingCount ? "Cần đổi trạng thái" : "Không ca nào bị bỏ sót", "leads", o.pendingCount > 0)}
    ${kpi("chat", "Tin nhắn chờ chuyên gia", a.expert.waitingCount, `Trả lời trung bình ${fmtMinutes(a.expert.medianReplyMinutes30)}`, "chats", a.expert.waitingCount > 0)}
    ${kpi("spark", "Câu hỏi gửi AI (30 ngày)", fmtNum(a.ai.chats30 + a.ai.nutrition30), `${a.ai.askExpert30} câu AI khuyên hỏi chuyên gia`, "ai-chats")}
    ${kpi("flag", "Báo cáo AI chưa xem", a.ai.reportsPending, "Người dùng báo AI trả lời sai", "ai-reports", a.ai.reportsPending > 0)}
  </div>

  <div class="dash">
    <section class="card span2">
      <header class="card-head"><h2>Hoạt động 14 ngày</h2><span class="muted small">${esc(o.days[0].date.slice(5).split("-").reverse().join("/"))} – ${esc(o.days[o.days.length - 1].date.slice(5).split("-").reverse().join("/"))}</span></header>
      <div class="sparks">
        ${miniBars(caseDays, "cases", "#0F3B57", "ca", "Ca gửi lên")}
        ${miniBars(a.days, "ai", "#12A99C", "câu", "Câu hỏi gửi AI")}
        ${miniBars(a.days, "messages", "#C27C0E", "tin", "Tin nhắn gửi chuyên gia")}
        ${miniBars(a.days, "signups", "#0B6E6B", "người", "Đăng ký mới")}
      </div>
    </section>

    <section class="card">
      <header class="card-head"><h2>Tin nhắn đang chờ</h2>${a.expert.waitingCount ? `<span class="pill warn">${a.expert.waitingCount} chờ</span>` : '<span class="pill ok">Đã trả lời hết</span>'}</header>
      ${rows(a.expert.waiting.map((w) => `<tr class="click" data-openchat="${esc(w.id)}">
        <td><b>${esc(w.name || w.phone)}</b><br><span class="muted small clamp">${esc(w.lastText)}</span></td>
        <td class="num"><span class="pill ${w.hours >= 24 ? "bad" : "warn"}">${fmtWait(w.hours)}</span></td></tr>`), "Không ai đang chờ.")}
      <footer class="card-foot">${a.expert.threads} cuộc trò chuyện · ${a.expert.replies30} lượt trả lời trong 30 ngày</footer>
    </section>

    <section class="card">
      <header class="card-head"><h2>Ao nuôi trong app</h2><span class="muted small">${a.users.syncing} người đồng bộ</span></header>
      <div class="stats3">
        <div><span>Đang nuôi</span><b>${fmtNum(a.ponds.active)}</b><small>ao</small></div>
        <div><span>Con giống thả</span><b>${fmtNum(a.ponds.stocked)}</b><small>con</small></div>
        <div><span>Thu hoạch 30 ngày</span><b>${a.ponds.harvested30}</b><small>ao</small></div>
      </div>
      ${rows(a.ponds.bySpecies.map((x) => `<tr><td>${esc(x.name)}</td><td class="bar">${meter(x.ponds, maxSp)}</td><td class="num">${x.ponds} ao</td></tr>`), "Chưa có ao nào được đồng bộ.")}
      <footer class="card-foot">30 ngày: ${fmtNum(a.ponds.feedLogs30)} lần ghi cho ăn (${fmtNum(a.ponds.feedKg30)} kg) · ${fmtNum(a.ponds.waterLogs30)} lần đo nước</footer>
    </section>

    <section class="card">
      <header class="card-head"><h2>Ca chưa xử lý quá 24 giờ</h2>${o.pendingCount ? `<span class="pill bad">${o.pendingCount}</span>` : '<span class="pill ok">0</span>'}</header>
      ${rows(o.pending.slice(0, 6).map((p) => `<tr class="click" data-goto="leads">
        <td><b>${esc(TYPE[p.type] || p.type)}</b>${p.region ? ` <span class="muted small">· ${esc(p.region)}</span>` : ""}<br><span class="muted small">${esc(p.name || "—")} · ${esc(p.phone)} · mã ${esc(p.id)}</span></td>
        <td class="num"><span class="pill bad">${fmtWait(p.hours)}</span></td></tr>`), "Không có ca nào bị bỏ sót.")}
      ${o.pendingCount > 6 ? `<footer class="card-foot"><a href="#" data-goto="leads">Xem tất cả ${o.pendingCount} ca ở mục Ca &amp; chẩn đoán →</a></footer>` : ""}
    </section>

    <section class="card">
      <header class="card-head"><h2>Bệnh hay gặp</h2><span class="muted small">30 ngày</span></header>
      ${rows(o.diseases.map((d) => `<tr><td>${name(d.id)}</td><td class="bar">${meter(d.n, maxD)}</td><td class="num">${d.n} ca</td></tr>`), "Chưa có.")}
      <footer class="card-foot">Theo kết quả xét nghiệm; ca chưa xét nghiệm tính theo AI.</footer>
    </section>

    <section class="card">
      <header class="card-head"><h2>Vùng nhiều ca</h2><span class="muted small">30 ngày</span></header>
      ${rows(o.regions.map((g) => `<tr><td>${esc(g.region)}${g.topDisease ? `<br><span class="muted small">${name(g.topDisease.id)} (${g.topDisease.n})</span>` : ""}</td><td class="bar">${meter(g.n, maxR)}</td><td class="num">${g.n} ca</td></tr>`), "Chưa có ca nào ghi vùng nuôi.")}
    </section>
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
  if (g) { e.preventDefault(); goTab(g.dataset.goto); }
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
let aiChatDownOnly = false;
const experienceDialog = document.getElementById("chat-experience-dialog");
const experienceForm = document.getElementById("chat-experience-form");
const experienceStates = { draft: "Nháp", approved: "Đã duyệt", hidden: "Đã ẩn" };
let experienceEdit = null;
let experienceSaving = false;
const chatFeedbackReasons = { incorrect: "Sai", unclear: "Chưa rõ", not_applicable: "Không áp dụng được" };

async function renderAiChats() {
  const box = document.getElementById("aichats");
  const [r, n, k] = await Promise.all([
    api(`/api/admin/ai-chats${aiChatDownOnly ? "?vote=down" : ""}`),
    nutri ? null : api("/api/admin/nutrition"),
    api("/api/admin/chat-experiences"),
  ]);
  if (n?.ok) nutri = await n.json();
  if (!r.ok) { box.innerHTML = '<p class="muted">Không tải được.</p>'; return; }
  const [rows, experiences] = await Promise.all([r.json(), k.ok ? k.json() : []]);
  if (tab !== "ai-chats") return;
  const bySource = new Map(experiences.filter((x) => x.sourceChatId).map((x) => [x.sourceChatId, x]));
  const sp = (id) => esc((nutri?.species || {})[id] || id);
  const time = (s) => new Date(s).toLocaleString("vi-VN");
  box.innerHTML = `
  <p class="small muted" style="margin-top:12px">Câu người nuôi hỏi trong màn "Trò chuyện với AI" của app (mới nhất trước). Câu có dấu ⚑ là AI khuyên hỏi thêm chuyên gia. Câu hỏi riêng về dinh dưỡng xem ở tab Dinh dưỡng; câu bị báo cáo xem ở tab Báo cáo AI.</p>
  <label><input type="checkbox" id="ai-chat-down-only" ${aiChatDownOnly ? "checked" : ""}> Chỉ hiện câu bị đánh giá chưa hữu ích</label>
  <div class="table-wrap"><table class="param-table"><thead><tr><th>Thời gian</th><th>Người nuôi hỏi</th><th>AI trả lời</th><th>Đánh giá</th></tr></thead><tbody>
  ${rows.length ? rows.map((x) => `<tr><td class="small">${time(x.createdAt)}<br><span class="muted">${x.species ? sp(x.species) : "Không rõ loài"}${x.region ? ` · ${esc(x.region)}` : ""}${x.userId ? " · có tài khoản" : ""}</span></td>
    <td style="max-width:300px">${x.askExpert ? "⚑ " : ""}${esc(x.message)}</td>
    <td class="small" style="max-width:440px">${esc(x.answer)}${x.tips && x.tips.length ? `<ul style="margin:4px 0 0 16px">${x.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${x.ai ? `<div class="muted">${esc(x.ai.model)} · ${esc(x.ai.promptVersion || "")}</div>` : ""}</td>
    <td class="small">${x.feedbackVote === "up" ? "Hữu ích" : x.feedbackVote === "down"
      ? `<strong>${esc(chatFeedbackReasons[x.feedback?.reason] || "Chưa hữu ích")}</strong>
         <div>${esc(x.feedback?.note || "")}</div>` : "—"}
       ${x.consentVersion === 1 ? `<div><button class="btn" type="button" data-review-chat="${esc(x.id)}">${bySource.has(x.id) ? "Sửa kinh nghiệm" : "Duyệt làm kinh nghiệm"}</button></div>` : ""}</td></tr>`).join("") : '<tr><td colspan="4" class="muted">Chưa có câu hỏi nào.</td></tr>'}</tbody></table></div>
  <section class="card">
    <h2>Kho kinh nghiệm hỏi đáp</h2>
    ${k.ok ? `<button class="btn" type="button" id="chat-experience-add">Thêm kinh nghiệm</button>
    <div class="table-wrap"><table class="param-table"><thead><tr><th>Loài</th><th>Câu hỏi mẫu</th><th>Câu trả lời chuẩn</th><th>Trạng thái</th></tr></thead><tbody>
    ${experiences.length ? experiences.map((item) => `<tr>
      <td>${sp(item.species)}</td><td>${esc(item.question)}<div class="small muted">${esc(item.tags.join(", "))}</div></td>
      <td>${esc(item.answer)}</td><td>${esc(experienceStates[item.status])}
        <div><button class="btn" type="button" data-edit-experience="${esc(item.id)}">Sửa</button>
        ${item.status === "hidden" ? "" : `<button class="btn" type="button" data-hide-experience="${esc(item.id)}">Ẩn</button>`}</div>
      </td></tr>`).join("") : '<tr><td colspan="4" class="muted">Chưa có kinh nghiệm.</td></tr>'}
    </tbody></table></div>` : '<p class="muted">Không tải được kho kinh nghiệm.</p>'}
  </section>`;
  box.onclick = async (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.id === "chat-experience-add") openChatExperience();
    if (button.dataset.reviewChat) {
      const source = rows.find((x) => x.id === button.dataset.reviewChat);
      openChatExperience(bySource.get(source.id), source);
    }
    if (button.dataset.editExperience) openChatExperience(experiences.find((x) => x.id === button.dataset.editExperience));
    if (button.dataset.hideExperience) {
      button.disabled = true;
      try {
        await writeChatExperience(button.dataset.hideExperience, { status: "hidden" });
        await renderAiChats();
      } catch (error) {
        toast(error.message);
        button.disabled = false;
      }
    }
  };
  box.querySelector("#ai-chat-down-only").onchange = (event) => {
    aiChatDownOnly = event.target.checked;
    renderAiChats();
  };
}

function openChatExperience(item, source) {
  experienceEdit = { id: item?.id, sourceChatId: source?.id };
  const fields = experienceForm.elements;
  fields.question.value = item?.question ?? source?.message ?? "";
  fields.answer.value = item?.answer ?? [source?.answer, ...(source?.tips || [])].filter(Boolean).join("\n");
  fields.species.innerHTML = '<option value="">Chọn loài nuôi</option>' +
    Object.entries(nutri?.species || {}).map(([id, name]) => `<option value="${esc(id)}">${esc(name)}</option>`).join("");
  fields.species.value = item?.species ?? source?.species ?? "";
  fields.tags.value = (item?.tags || []).join(", ");
  experienceDialog.showModal();
}

document.getElementById("chat-experience-cancel").onclick = () => experienceDialog.close();

async function writeChatExperience(id, body) {
  const response = await api(`/api/admin/chat-experiences${id ? `/${encodeURIComponent(id)}` : ""}`, {
    method: id ? "PATCH" : "POST",
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "Không lưu được kinh nghiệm.");
  }
}

experienceForm.onsubmit = async (event) => {
  event.preventDefault();
  if (experienceSaving) return;
  const body = Object.fromEntries(new FormData(experienceForm));
  body.tags = body.tags.split(",").map((tag) => tag.trim()).filter(Boolean);
  body.status = event.submitter?.value || "draft";
  body.sourceChatId = experienceEdit.sourceChatId;
  experienceSaving = true;
  try {
    await writeChatExperience(experienceEdit.id, body);
    experienceDialog.close();
    await renderAiChats();
  } catch (error) {
    toast(error.message);
  } finally {
    experienceSaving = false;
  }
};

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
    ${Object.entries(nutri.feeding).map(([id, f]) => `<details style="border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin:8px 0">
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

function renderOutsideCatalog(table, groups, time) {
  table.innerHTML = `<thead><tr><th scope="col">Bệnh nghi ngờ</th><th scope="col">Số ca</th><th scope="col">Ca gốc</th></tr></thead>
    <tbody>${groups.length ? groups.map((group) => `<tr>
      <td>${esc(group.name)}</td>
      <td>${group.count}</td>
      <td><details><summary>Xem danh sách ca</summary><ul>${group.cases.map((c) => `<li>
        <button class="chip" type="button" data-open-lead="${esc(c.id)}">Mở ca ${esc(c.id)}</button>
        <span class="small muted">${time(c.createdAt)}</span>
      </li>`).join("")}</ul></details></td>
    </tr>`).join("") : '<tr><td colspan="3">Chưa có ca AI gợi ý ngoài thư viện.</td></tr>'}</tbody>`;
}

function leadDiagnosisHtml(lead) {
  const outside = lead.ai?.result?.outside_catalog;
  if (outside) {
    const items = (lines) => `<ul>${lines.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>`;
    return `<strong>${esc(outside.name)}</strong><br>
      <span class="muted">Gợi ý ngoài thư viện · ${esc(outside.confidence)}%</span>
      <details><summary>Xem nhận định AI</summary>
        <div>Tác nhân nghi ngờ: ${esc(outside.agent)}</div>
        <b>Dấu hiệu</b>${items(outside.signs)}
        <b>Việc nên làm ngay</b>${items(outside.actions)}
      </details>`;
  }
  const diagnosis = lead.diagnosis;
  return diagnosis
    ? `${esc(diagnosis.name || diagnosis.disease_id)}<br><span class="muted">${diagnosis.confidence}%</span>`
    : "Yêu cầu tư vấn";
}

let pageLimit = 200;
document.getElementById("more").addEventListener("click", () => { pageLimit += 200; load(); });
document.getElementById("back-outside-catalog").addEventListener("click", () => goTab("outside-catalog"));
document.getElementById("table").addEventListener("click", (e) => {
  const button = e.target.closest("[data-open-lead]");
  if (!button) return;
  setTab("leads");
  openedLeadId = button.dataset.openLead;
  const table = document.getElementById("table");
  table.innerHTML = '<tbody><tr><td role="status">Đang tải ca gốc…</td></tr></tbody>';
  load();
  document.getElementById("back-outside-catalog").focus();
});

async function load() {
  const requestedTab = tab;
  const leadId = openedLeadId;
  document.getElementById("tablewrap").hidden = tab in PANES;
  document.getElementById("more").hidden = true;
  document.getElementById("aiusage").hidden = document.getElementById("aiacc").hidden = true;
  document.getElementById("pwreset").hidden = tab !== "leads" || Boolean(leadId);
  document.getElementById("back-outside-catalog").hidden = !leadId;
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
  const paged = !leadId && ["leads", "orders", "ai-reports"].includes(requestedTab);
  const query = leadId ? `?caseId=${encodeURIComponent(leadId)}` : paged ? `?limit=${pageLimit}` : "";
  const r = await api(`/api/admin/${requestedTab}${query}`).catch(() => null);
  if (tab !== requestedTab || openedLeadId !== leadId) return;
  const t = document.getElementById("table");
  if (!r?.ok) {
    if (leadId) t.innerHTML = '<tbody><tr><td role="status">Không tải được ca gốc.</td></tr></tbody>';
    return;
  }
  const rows = await r.json();
  if (tab !== requestedTab || openedLeadId !== leadId) return;
  // Ca và đơn chia trang: hiện nút "Tải thêm" khi còn bản ghi cũ hơn.
  const total = Number(r.headers.get("X-Total-Count") || rows.length);
  const more = document.getElementById("more");
  more.hidden = !paged || rows.length >= total;
  more.textContent = `Tải thêm (đang xem ${rows.length}/${total})`;
  const statusSel = (x) => `<select data-id="${x.id}" data-field="status">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${x.status === k ? "selected" : ""}>${v}</option>`).join("")}</select>`;
  const time = (s) => new Date(s).toLocaleString("vi-VN");
  if (tab === "outside-catalog") { renderOutsideCatalog(t, rows, time); return; }
  if (tab === "ai-reports") { renderAiReports(t, rows, time); return; }
  if (tab === "knowledge") { renderKnowledge(t, rows, time); return; }
  if (tab === "dataset") { renderDataset(t, rows, time); renderAiAccuracy(); return; }
  if (tab === "leads") {
    t.innerHTML = `<thead><tr><th>Thời gian</th><th>Khách hàng</th><th>Nội dung</th><th>Kết quả AI</th><th>Ảnh</th><th>Trạng thái / ghi chú</th></tr></thead><tbody>${rows.map((x) => `<tr>
      <td class="small">${time(x.createdAt)}<br><span class="muted">Mã ca: <b>${esc(x.id)}</b></span>${x.caseId ? `<br><span class="muted">Về ca: ${esc(x.caseId)}</span>` : ""}${x.userId ? '<br><span class="muted">Có tài khoản</span>' : ""}</td>
      <td><strong>${esc(x.name || "—")}</strong><br><a href="tel:${esc(x.phone)}">${esc(x.phone)}</a></td>
      <td class="small" style="max-width:320px">${esc(x.description)}${x.pondInfo ? `<br><span class="muted">Ao: ${esc(x.pondInfo)}</span>` : ""}</td>
      <td class="small">${leadDiagnosisHtml(x)}</td>
      <td>${(x.images && x.images.length ? x.images : x.image ? [x.image] : []).map((f, i) => `<a href="#" data-img="${esc(f)}">Ảnh ${i + 1}</a>`).join("<br>") || "—"}</td>
      <td>${statusSel(x)}<input data-id="${x.id}" data-field="note" value="${esc(x.note || "")}" placeholder="Ghi chú nội bộ (người nuôi không thấy)" style="margin-top:6px">${x.userId ? `<textarea data-id="${x.id}" data-field="reply" rows="2" maxlength="1000" placeholder="Nhắn người nuôi (hiện trong app)" style="margin-top:6px;width:100%">${esc(x.reply?.text || "")}</textarea>` : '<div class="small muted" style="margin-top:6px">Khách chưa đăng nhập: gọi điện để báo.</div>'}${labHtml(x)}${logHtml(x)}</td>
    </tr>`).join("") || (leadId ? '<tr><td colspan="6">Không tìm thấy ca gốc.</td></tr>' : "")}</tbody>`;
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
  const badge = document.getElementById("chatsbadge");
  badge.textContent = d.unread > 99 ? "99+" : String(d.unread);
  badge.hidden = !d.unread;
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
  box.innerHTML = `
  <div class="chat">
    <div class="card chat-list">
      ${d.threads.length ? d.threads.map((t) => `<button type="button" data-chat="${esc(t.id)}" class="thread${t.id === chatOpen ? " on" : ""}">
        <span class="avatar sm">${esc((t.name || t.phone || "?").trim().split(/\s+/).pop().slice(0, 1).toUpperCase())}</span>
        <span class="thread-body"><span class="thread-top"><b>${esc(t.name || t.phone || "Người nuôi")}</b><span class="muted small">${esc(chatTime(t.updatedAt))}</span></span>
        <span class="small clamp${t.unreadStaff ? " strong" : " muted"}">${t.lastFrom === "staff" ? "Bạn: " : ""}${esc(t.lastText || "")}</span></span>
        ${t.unreadStaff ? '<em class="badge">mới</em>' : ""}</button>`).join("") : '<p class="empty">Chưa có ai nhắn.</p>'}
    </div>
    <div class="card chat-main">
      ${thread ? `
        <header class="chat-head"><span class="avatar">${esc((thread.name || "?").trim().split(/\s+/).pop().slice(0, 1).toUpperCase())}</span>
          <div><b>${esc(thread.name || "Người nuôi")}</b><br><a class="small" href="tel:${esc(thread.phone)}">${esc(thread.phone)}</a></div></header>
        <div id="chatlog" class="chat-log">
          ${thread.messages.map((m) => `<div class="msg ${m.from === "staff" ? "me" : "them"}">${esc(m.text)}<span class="msg-meta">${m.from === "staff" ? esc(m.by || "Chuyên gia") + " · " : ""}${esc(chatTime(m.at))}</span></div>`).join("")}
        </div>
        <form id="chatform" class="chat-form">
          <textarea id="chattext" rows="2" maxlength="2000" required placeholder="Trả lời người nuôi… (Ctrl+Enter để gửi)"></textarea>
          <button class="btn" type="submit">Gửi</button>
        </form>` : '<p class="empty">Chọn một cuộc trò chuyện bên trái.</p>'}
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
