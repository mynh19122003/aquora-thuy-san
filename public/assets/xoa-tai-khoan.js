// Xoá tài khoản từ web (Google Play yêu cầu): đăng nhập rồi gọi /api/me/delete, rồi xoá phiên vừa tạo.
document.getElementById("delform").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("dmsg"), btn = document.getElementById("dbtn");
  const phone = document.getElementById("dphone").value, password = document.getElementById("dpass").value;
  const post = (url, body, token) =>
    fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) })
      .then(async (r) => ({ ok: r.ok, d: await r.json().catch(() => ({})) }));
  btn.disabled = true;
  msg.textContent = "Đang xử lý…";
  try {
    const login = await post("/api/auth/login", { phone, password });
    if (!login.ok) { msg.textContent = login.d.error || "Số điện thoại hoặc mật khẩu không đúng."; return; }
    const del = await post("/api/me/delete", { password }, login.d.token);
    if (!del.ok) { msg.textContent = del.d.error || "Không xoá được, vui lòng thử lại."; return; }
    document.getElementById("delform").innerHTML = '<p><b>Đã xoá tài khoản ' + phone.replace(/[<>&"]/g, "") + '.</b> Dữ liệu đi kèm đã được xoá.</p>';
  } catch {
    msg.textContent = "Không kết nối được máy chủ, vui lòng thử lại.";
  } finally {
    btn.disabled = false;
  }
});
