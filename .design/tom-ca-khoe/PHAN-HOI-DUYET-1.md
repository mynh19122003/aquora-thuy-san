# Phản hồi duyệt đợt 1: đổi hướng thiết kế theo mẫu của khách

Ngày 04/12/2026. Chủ dự án **không duyệt** hướng "sổ ghi chép, nền giấy kem, xanh rêu, đất nung" trong `DESIGN_BRIEF.md`
và `DESIGN_TOKENS.md`. Khách hàng muốn app trông giống **5 ảnh mẫu** trong `tham-khao/`:

| Ảnh | Màn tương ứng trong app |
|---|---|
| `tham-khao/01-trang-chu.jpg` | Trang chủ |
| `tham-khao/02-chan-doan-benh.jpg` | Chẩn đoán bệnh (form + kết quả) |
| `tham-khao/03-chan-doan-mau-nuoc.jpg` | Nước ao: kết quả phân tích ảnh màu nước |
| `tham-khao/04-huong-dan-cho-an.jpg` | Dinh dưỡng → Cẩm nang cho ăn |
| `tham-khao/05-tinh-luong-an.jpg` | Dinh dưỡng → Tính lượng ăn |

**Việc cần làm:** sửa lại `DESIGN_BRIEF.md`, `INFORMATION_ARCHITECTURE.md`, `DESIGN_TOKENS.md` theo phản hồi này, push, rồi
**gửi duyệt lại** (kèm 1–2 ảnh dựng thử Trang chủ + Chẩn đoán ở 390×844) trước khi làm các đợt 2–7.
Các yêu cầu trong `docs/YEU-CAU-CODEX-GIAO-DIEN.md` mục 2 (cỡ chữ, tương phản, vùng bấm, tiếng Việt) **vẫn giữ nguyên**;
chỗ nào mẫu mâu thuẫn với mục 2 thì theo mục 2 (xem phần C).

---

## A. Lấy từ mẫu (bắt buộc)

**Cảm giác chung:** sáng, sạch, tươi, mát như mặt nước ao; chuyên nghiệp, có công nghệ (AI) nhưng gần gũi. Nhiều ảnh
thật về ao nuôi, tôm, cá.

**Màu:** xanh ngọc (teal) làm màu chính, nền trắng ánh xanh nước, chữ xanh than đậm. Gợi ý để bắt đầu (đo lại tương phản
bằng `ui-ux-pro-max`, chỉnh cho đạt mục 2):

| Token | Gợi ý | Dùng cho |
|---|---|---|
| `brand` | `#0E6E70` | Nút chính, chip đang chọn, tab đang chọn, tiêu đề kết quả |
| `brandDeep` | `#0A4F57` | Trạng thái nhấn, chữ trên nền `brandSoft` |
| `brandSoft` | `#DDF0EF` | Ô icon, nền chip chưa chọn, nền tab đang chọn |
| `bg` | `#F3F8F9` | Nền màn hình |
| `surface` | `#FFFFFF` | Thẻ, form |
| `text` / `muted` | `#12314A` / `#4A6072` | Chữ chính / phụ |
| `sky` | dải chuyển `#E6F4F7` → `#FFFFFF` | Phần đầu màn hình phía sau logo |
| `ok` / `warn` / `bad` | xanh lá / cam đất / đỏ | Nhãn trạng thái ("Ổn", "Cần theo dõi", "Nguy cơ cao") dạng viên thuốc có chấm màu |

**Thành phần lặp lại:**
- **Đầu màn hình:** logo Tôm Cá Khoẻ + tên app + 1 dòng mô tả trên nền trời nhạt, mép dưới **đường cong sóng nước**.
- **Dải ảnh lớn** bo góc 20–24 dp ở đầu mỗi màn tính năng (ảnh cá/tôm, ao, thức ăn); có thể có khung ngắm mảnh trên ảnh.
- **Ô icon vuông bo góc** nền `brandSoft`, icon nét màu `brand`, đứng trước tiêu đề mỗi khối và mỗi dòng form.
- **Chip loài có icon con vật** (cá, tôm, ốc, ếch), chip đang chọn tô `brand` chữ trắng.
- **Thẻ trắng bo góc 20 dp**, bóng rất nhẹ, khoảng cách rộng.
- **Thanh tab dưới** 4 mục, mục đang chọn có nền viên thuốc `brandSoft` + chữ/icon `brand` đậm.

**Từng màn:**
- **Trang chủ** (`01`): đầu màn có ảnh toàn cảnh ao nuôi; lưới **2×2 thẻ có ảnh**: *Chẩn đoán bệnh*, *Chẩn đoán màu
  nước*, *Hướng dẫn cho ăn*, *Tính lượng ăn*. Mỗi thẻ: ảnh trên, ô icon + tên + 1 dòng mô tả + mũi tên. Bên dưới giữ các
  phần app đang có: kết quả gần đây, Thư viện bệnh, Liên hệ chuyên gia (thẻ/hàng gọn, không lặp lưới tính năng cũ).
- **Chẩn đoán bệnh** (`02`): dải ảnh → chip loài → thẻ *Tải ảnh* (Chụp ảnh nút đặc, Chọn từ thư viện nút nhạt) →
  thẻ *Mô tả triệu chứng (không bắt buộc)* gồm **ô tích triệu chứng thường gặp** theo loài (đốm đỏ/lở loét, bơi bất
  thường, mang nhạt, giảm ăn, …) + ô gõ thêm → nút gửi. Kết quả: thẻ *Nhận định của AI* với ô icon AI, **tên bệnh to màu
  `brand`**, **vòng tin cậy** kèm chữ mức (Cao/Trung bình/Thấp), 1–2 câu giải thích, rồi *Việc nên làm* đánh số 1-2-3.
  Ô tích triệu chứng **chỉ là cách nhập**: ghép thành câu nối vào `description` đang gửi lên API, không đổi API.
- **Nước ao – kết quả ảnh** (`03`): dải ảnh mặt nước; thẻ kết quả: tên màu nước + nhãn mức (viên thuốc); **thang màu nước
  tham chiếu** 5 ô (Trong → Xanh nhạt → Xanh → Xanh đậm → Xanh nâu) với ô khớp `water_color` được viền nổi; các chỉ số
  dạng thẻ nhỏ (icon + tên + số to + nhãn trạng thái + 1 câu); *Khuyến nghị* dạng hàng icon + việc + giải thích.
- **Cẩm nang cho ăn** (`04`): chip giai đoạn nuôi + chip loài; thẻ hướng dẫn có các dòng icon; 3 thẻ nhỏ (Giờ cho ăn, Số
  cữ, Loại thức ăn); khối *Hôm nay nên làm* có đầu khối màu `brand` và danh sách tích xanh.
- **Tính lượng ăn** (`05`): dải ảnh; form dạng **hàng: ô icon + nhãn bên trái, ô nhập có đơn vị bên phải**; nút
  *Tính* to, rộng hết thẻ; kết quả **3 thẻ số lớn** (kg/ngày, % khối lượng đàn, số cữ/ngày) + dòng *Lưu ý*.

## B. Điều hướng (thay cho bảng tab trong `INFORMATION_ARCHITECTURE.md`)

Theo mẫu, thanh dưới là **Trang chủ · Chẩn đoán · Dinh dưỡng · Tài khoản**:
- **Chẩn đoán** có 2 phần chuyển qua lại ở đầu màn: *Bệnh tôm cá* | *Nước ao* (Nước ao gồm nhập chỉ số và chụp ảnh màu
  nước như hiện có).
- **Dinh dưỡng** giữ các mục hiện có (Tính lượng ăn, Ao của tôi, Cẩm nang, Hỏi AI).
- **Tài khoản**: hồ sơ, Ảnh của tôi, Lịch sử, Nhắc việc, Chữ to, Liên hệ chuyên gia, chính sách.
- Thư viện bệnh, Lịch sử, Chuyên gia vào từ Trang chủ.
- Windows: thanh bên cùng các mục, đủ Thư viện, Lịch sử, Ảnh của tôi; Tài khoản + hotline ở đáy thanh bên.
- Nếu phải đổi tên tab hoặc chỗ đặt màn mà test đang dùng, sửa test theo.

## C. Chỗ phải làm KHÁC mẫu (vì người dùng là người nuôi ngoài bờ ao)

1. **Toàn bộ tiếng Việt, thương hiệu Tôm Cá Khoẻ**, logo `app/assets/brand/logo.png`. Không dùng chữ "AquaCare AI".
2. **Cỡ chữ:** mẫu có chữ mô tả ~13 px, chữ phụ xám nhạt. App phải giữ chữ thân **≥ 16 sp**, chữ phụ ≥ 14 sp và đạt
   tương phản 4.5:1 (đo `muted` trên `bg` và trên `brandSoft`).
3. **Đầu màn chiếm chỗ:** mẫu lặp logo + mô tả trên mọi màn (~150 dp). Chỉ Trang chủ có đầu màn đầy đủ; màn bên trong
   dùng đầu gọn (nút quay lại + tiêu đề), dải ảnh ≤ 160 dp ở 360×780 và **thu lại khi cuộn**, để form và nút gửi vẫn
   thấy được trên điện thoại nhỏ.
4. **Không bịa số liệu.** Mẫu nước ao có "Độ đục 28 NTU", "Oxy hoà tan 5,8 mg/L": chỉ hiện chỉ số nào máy chủ thật sự trả
   (`readings` từ AI) hoặc người dùng đã nhập. Không có thì ẩn thẻ đó. Tương tự, vòng tin cậy lấy đúng `confidence`.
5. **Chữ trên ảnh** phải có lớp phủ tối/sáng đủ tương phản; không đặt thông tin quan trọng chỉ trên ảnh.
6. **Ảnh:** ảnh trong mẫu là ảnh dựng, **không dùng lại**. Dùng ảnh thật có giấy phép dùng thương mại miễn phí
   (Pexels/Unsplash) hoặc ảnh chủ dự án cung cấp; ưu tiên cảnh Việt Nam: ao lót bạt, tôm thẻ, cá tra, cá rô phi, quạt
   nước. Ghi nguồn + giấy phép từng ảnh vào `app/assets/photos/NGUON-ANH.md`. Nén WebP, rộng tối đa 1200 px, mỗi ảnh
   ≤ 150 KB, tổng ≤ 2 MB. Ảnh nào chưa có thì dùng nền chuyển màu `sky` + hình minh hoạ đơn giản, **không** để khung
   trống.
7. **Bóng, chuyển màu, sóng nước** dùng nhẹ tay và đúng một kiểu; tôn trọng "giảm chuyển động" của máy.

## D. Giữ nguyên từ đợt 1

Các phần đã làm tốt ở đợt 1 vẫn dùng: danh sách màn, luồng chính và nhánh lỗi/mất mạng, từ ngữ dùng chung, quy tắc
khả năng tiếp cận, bố cục Windows ≥ 1000 dp, bộ ảnh "trước" trong `app/build/screenshots/truoc/`.
