// Phần dùng chung: header, footer, giỏ hàng, định dạng, tải danh mục.
const BRAND = "Aquora";

const LOGO_SVG = `<svg class="logo-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <circle cx="16" cy="16" r="15" stroke="currentColor" stroke-width="1.5"/>
  <path d="M6 17c3-3 6-3 10 0s7 3 10 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M8 22c2.5-2 5-2 8 0s5.5 2 8 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".5"/>
</svg>`;

const NAV = [
  ["/chan-doan.html", "Chẩn đoán AI"],
  ["/benh.html", "Thư viện bệnh"],
  ["/quan-ly-nuoc.html", "Quản lý nước"],
  ["/san-pham.html", "Sản phẩm", "shop"],
];

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const vnd = (n) => new Intl.NumberFormat("vi-VN").format(n) + " ₫";

function renderChrome() {
  const here = location.pathname;
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `<div class="container">
      <a class="logo" href="/">${LOGO_SVG}<span>${BRAND}<small>Sức khoẻ thuỷ sản</small></span></a>
      <nav class="nav" id="nav">${NAV.map(([href, label, shop]) => `<a href="${href}" class="${here === href ? "active" : ""}"${shop ? " data-shop" : ""}>${label}</a>`).join("")}</nav>
      <a class="cart-link" href="/gio-hang.html" aria-label="Giỏ hàng" data-shop>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg>
        <span class="cart-count" id="cart-count">0</span>
      </a>
      <button class="menu-btn" aria-label="Mở menu" onclick="document.getElementById('nav').classList.toggle('open')">
        <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>`;
  }
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `<div class="container">
      <div class="footer-grid">
        <div>
          <a class="logo" href="/">${LOGO_SVG}<span>${BRAND}</span></a>
          <p class="muted small" style="margin-top:16px;max-width:36ch">Chẩn đoán bệnh thuỷ sản bằng AI, quản lý chất lượng nước và cung cấp giải pháp điều trị cho người nuôi tôm, cá.</p>
        </div>
        <div><h4>Dịch vụ</h4>${NAV.map(([h, l, shop]) => `<a href="${h}"${shop ? " data-shop" : ""}>${l}</a>`).join("")}</div>
        <div><h4>Hỗ trợ</h4><a href="/gio-hang.html" data-shop>Giỏ hàng</a><a href="/#tu-van">Yêu cầu tư vấn</a><a href="/#faq">Câu hỏi thường gặp</a></div>
        <div id="footer-contact"><h4>Liên hệ</h4><a href="/#tu-van">Yêu cầu chuyên gia gọi lại</a></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${BRAND}. Kết quả chẩn đoán AI mang tính tham khảo.</span><span><a href="/dieu-khoan.html">Điều khoản sử dụng</a> · <a href="/chinh-sach-rieng-tu.html">Chính sách quyền riêng tư</a></span></div>
    </div>`;
  }
  updateCartCount();
  // Cửa hàng (FEATURE_SHOP) và hotline, Zalo (CONTACT_HOTLINE, CONTACT_ZALO) lấy từ cấu hình máy chủ, khớp với app.
  // Mặc định ẩn mọi phần [data-shop]; chỉ hiện khi máy chủ bật cửa hàng.
  fetch("/api/catalog").then((r) => r.json()).then(({ contact: k = {}, features = {} }) => {
      if (features.shop) document.documentElement.classList.add("shop-on");
      else if (/\/(san-pham|gio-hang)\.html$/.test(location.pathname)) {
        const main = document.querySelector("main");
        if (main) main.innerHTML = '<div class="container" style="padding:64px 0"><h1>Cửa hàng tạm ngưng</h1><p class="muted">Cửa hàng chưa mở. Cần tư vấn sản phẩm, hãy <a href="/#tu-van">gửi yêu cầu chuyên gia gọi lại</a>.</p></div>';
      }
      const box = document.getElementById("footer-contact");
      if (!box) return;
      const digits = (x) => String(x).replace(/\D/g, "");
      if (k.hotline) box.insertAdjacentHTML("beforeend", `<a href="tel:${digits(k.hotline)}">Hotline ${esc(k.hotline)}</a>`);
      if (k.zalo) box.insertAdjacentHTML("beforeend", `<a href="https://zalo.me/${digits(k.zalo)}" target="_blank" rel="noopener">Zalo ${esc(k.zalo)}</a>`);
    }).catch(() => {});
}

// ---------- Giỏ hàng (lưu trên trình duyệt) ----------
const Cart = {
  get() {
    try { return JSON.parse(localStorage.getItem("cart") || "[]"); } catch { return []; }
  },
  set(items) {
    try { localStorage.setItem("cart", JSON.stringify(items)); } catch {}
    updateCartCount();
  },
  add(id, qty = 1) {
    const items = Cart.get();
    const found = items.find((i) => i.id === id);
    if (found) found.qty += qty; else items.push({ id, qty });
    Cart.set(items);
  },
  update(id, qty) {
    Cart.set(Cart.get().map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  },
  remove(id) { Cart.set(Cart.get().filter((i) => i.id !== id)); },
  clear() { Cart.set([]); },
};

function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = Cart.get().reduce((s, i) => s + i.qty, 0);
}

function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2400);
}

function addToCart(id, name) {
  Cart.add(id);
  toast(`Đã thêm “${name}” vào giỏ hàng`);
}

let _catalog;
async function loadCatalog() {
  if (!_catalog) _catalog = fetch("/api/catalog").then((r) => r.json());
  return _catalog;
}

function productCard(p) {
  return `<article class="product">
    <div class="product-visual"><div class="pack"><span class="pk-brand">${BRAND}</span><span class="pk-name">${esc(p.name)}</span><span class="pk-bar"></span></div></div>
    <div class="product-body">
      <span class="muted small">${esc(p.category)} · ${esc(p.unit)}</span>
      <h3>${esc(p.name)}</h3>
      <p class="desc">${esc(p.description)}</p>
      <p class="small" style="margin:0"><span class="muted">Liều dùng:</span> ${esc(p.dose)}</p>
      <div class="product-foot">
        <span class="price">${vnd(p.price)}</span>
        <button class="btn sm" onclick="addToCart('${p.id}', ${esc(JSON.stringify(p.name))})">Thêm vào giỏ</button>
      </div>
    </div>
  </article>`;
}

function severityTag(sev) {
  const cls = sev === "Rất nguy hiểm" ? "bad" : sev === "Nguy hiểm" ? "warn" : "";
  return `<span class="tag ${cls}">${esc(sev)}</span>`;
}

const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
const normalizePhone = (p) => String(p || "").replace(/[\s.-]/g, "");

document.addEventListener("DOMContentLoaded", renderChrome);
