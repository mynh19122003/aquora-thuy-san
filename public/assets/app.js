// Phần dùng chung cho các trang còn lại trên máy chủ: trang quản trị, chính sách, điều khoản, xoá tài khoản.
// Aquora không có website cho người nuôi: mọi chức năng nằm trong ứng dụng.
const BRAND = "Aquora";

const LOGO_SVG = `<svg class="logo-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <circle cx="16" cy="16" r="15" stroke="currentColor" stroke-width="1.5"/>
  <path d="M6 17c3-3 6-3 10 0s7 3 10 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M8 22c2.5-2 5-2 8 0s5.5 2 8 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".5"/>
</svg>`;

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const vnd = (n) => new Intl.NumberFormat("vi-VN").format(n) + " ₫";

let _catalog = null;
async function loadCatalog() {
  if (!_catalog) _catalog = fetch("/api/catalog").then((r) => r.json());
  return _catalog;
}

function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2400);
}

/** Đầu trang (logo) và chân trang (chính sách, điều khoản, xoá tài khoản, hotline / Zalo từ cấu hình máy chủ). */
function renderChrome() {
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `<div class="container"><a class="logo" href="/">${LOGO_SVG}<span>${BRAND}<small>Sức khoẻ thuỷ sản</small></span></a></div>`;
  }
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.className = "site-footer";
  footer.innerHTML = `<div class="container"><div class="footer-bottom">
      <span>© ${new Date().getFullYear()} ${BRAND}. Kết quả chẩn đoán AI mang tính tham khảo.</span>
      <span id="footer-links"><a href="/dieu-khoan.html">Điều khoản sử dụng</a> · <a href="/chinh-sach-rieng-tu.html">Chính sách quyền riêng tư</a> · <a href="/xoa-tai-khoan.html">Xoá tài khoản</a></span>
    </div></div>`;
  loadCatalog().then(({ contact: k = {} }) => {
    const digits = (x) => String(x).replace(/\D/g, "");
    const parts = [k.hotline && `<a href="tel:${digits(k.hotline)}">Hotline ${esc(k.hotline)}</a>`, k.zalo && `<a href="https://zalo.me/${digits(k.zalo)}" target="_blank" rel="noopener">Zalo ${esc(k.zalo)}</a>`].filter(Boolean);
    if (parts.length) document.getElementById("footer-links").insertAdjacentHTML("beforeend", " · " + parts.join(" · "));
  }).catch(() => {});
}

document.addEventListener("DOMContentLoaded", renderChrome);
