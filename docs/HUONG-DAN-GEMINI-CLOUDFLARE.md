# Cho AI (Gemini) chạy được trên Render qua Cloudflare

Tạo ngày 03/12/2026. Mất khoảng 5 phút, miễn phí, **không cần thẻ**.

## Vì sao cần làm

Gọi Gemini từ máy chủ Render (khu Singapore) bị Google từ chối:

```
AI error: ... "code":400, "message":"User location is not supported for the API use."
```

Google chặn Gemini API theo địa chỉ IP, và IP của Render nằm trong vùng bị chặn. Khoá Gemini vẫn đúng: cùng khoá đó gọi
từ máy Mac ở Việt Nam thì chạy. Lỗi này làm app luôn trả "Chưa xác định được bệnh" (kết quả dự phòng `demo`).

**Cách sửa:** máy chủ không gọi thẳng Google nữa, mà gọi qua một **Cloudflare Worker**, một đoạn mã nhỏ chạy miễn phí
trên mạng Cloudflare và chuyển tiếp nguyên văn yêu cầu tới Google. Google thấy IP của Cloudflare chứ không thấy IP của
Render.

```
App → Render (tomcakhoe.onrender.com) → Cloudflare Worker → Google Gemini
```

Đoạn mã Worker nằm trong repo: `deploy/cloudflare/gemini-proxy.js`. Worker có mật khẩu riêng (`PROXY_KEY`): người lạ biết
địa chỉ Worker cũng không gọi được. Worker không lưu khoá Gemini; khoá vẫn chỉ nằm trên Render.

---

## Bước 1. Tạo mật khẩu cho Worker

Mở Terminal trên Mac, chạy:

```bash
openssl rand -hex 24
```

Copy dòng chữ số vừa hiện ra (48 ký tự). Đây là **mật khẩu Worker**, dùng ở bước 3 và bước 4. Không gửi qua chat.

## Bước 2. Tạo tài khoản Cloudflare

1. Vào https://dash.cloudflare.com/sign-up, đăng ký bằng email và mật khẩu, rồi xác nhận email.
2. Không cần thêm tên miền hay thẻ. Nếu Cloudflare hỏi thêm tên miền, bỏ qua (Skip).

## Bước 3. Tạo Worker

1. Menu trái chọn **Compute (Workers)** → **Workers & Pages** → nút **Create**.
2. Chọn **Start with Hello World!**. Đặt tên Worker: `tomcakhoe-gemini` → **Deploy**.
3. Bấm **Edit code**. Xoá toàn bộ mã mẫu bên trái, dán **toàn bộ** nội dung file
   `deploy/cloudflare/gemini-proxy.js` vào → bấm **Deploy** (góc phải trên).
4. Quay lại trang Worker → tab **Settings** → mục **Variables and Secrets** → **Add**:
   - Type: **Secret**
   - Variable name: `PROXY_KEY`
   - Value: mật khẩu Worker ở bước 1
   - Bấm **Deploy**.
5. Ở tab **Settings** → **Domains & Routes**, copy địa chỉ dạng
   `https://tomcakhoe-gemini.<tên-tài-khoản>.workers.dev`. Đây là **địa chỉ Worker**.

**Kiểm tra Worker** (thay địa chỉ và mật khẩu của bạn):

```bash
curl -H "x-proxy-key: MAT-KHAU-WORKER" https://tomcakhoe-gemini.TEN.workers.dev/health
```

Phải in ra `ok`. In ra `Forbidden` nghĩa là mật khẩu ở lệnh và ở `PROXY_KEY` khác nhau.

## Bước 4. Khai báo trên Render

Render → dịch vụ **tomcakhoe** → **Environment** → thêm 2 biến:

| Key | Value |
|---|---|
| `GEMINI_BASE_URL` | địa chỉ Worker ở bước 3.5 (bắt đầu bằng `https://`, không có `/` ở cuối) |
| `GEMINI_PROXY_KEY` | mật khẩu Worker ở bước 1 |

Giữ nguyên `GEMINI_API_KEY` và `AI_PROVIDER=gemini`. Bấm **Save, rebuild, and deploy**, chờ đến khi thấy **Live**.

## Bước 5. Kiểm tra

Gửi một ca chẩn đoán trong app (mô tả: "Tôm thẻ 35 ngày, gan tụy nhạt màu, ruột rỗng, bỏ ăn 2 ngày").

- **Đúng:** có tên bệnh, độ tin cậy khác 0%, không có chữ "DEMO".
- **Sai:** vẫn "Chưa xác định được bệnh" → xem Render → **Logs**, tìm dòng `AI error:`:

| Logs ghi | Nguyên nhân | Sửa |
|---|---|---|
| `403 ... Forbidden` | `GEMINI_PROXY_KEY` trên Render khác `PROXY_KEY` trên Cloudflare | Dán lại cùng một mật khẩu ở cả hai nơi |
| `User location is not supported` | Chưa đặt `GEMINI_BASE_URL`, hoặc Render chưa triển khai lại | Kiểm tra biến, Save, rebuild, and deploy |
| `ENOTFOUND` / `fetch failed` | Địa chỉ Worker sai | Copy lại địa chỉ ở bước 3.5 |
| `API key not valid` | Khoá Gemini sai | Dán lại `GEMINI_API_KEY` |
| `429` / quá tải | Hết lượt miễn phí của Gemini trong ngày | Chờ hôm sau hoặc dùng khoá trả phí |

## Ghi chú

- Gói miễn phí của Cloudflare Workers cho 100.000 lượt mỗi ngày, quá đủ cho nhóm thử.
- Khi chuyển sang VPS ở Việt Nam: thử gọi thẳng trước (xoá 2 biến `GEMINI_BASE_URL`, `GEMINI_PROXY_KEY`). Chỉ khi Logs báo
  lỗi vị trí mới cần đặt lại 2 biến này.
- Muốn đổi mật khẩu Worker: tạo mật khẩu mới (bước 1), sửa `PROXY_KEY` trên Cloudflare và `GEMINI_PROXY_KEY` trên Render.
