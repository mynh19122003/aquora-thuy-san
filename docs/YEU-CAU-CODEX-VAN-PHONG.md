# Yêu cầu Codex: làm Văn phòng AI sinh động hơn (08/12/2026)

Trang `scripts/van-phong.html` (giao diện) và `scripts/van-phong.js` (máy chủ nhỏ trên máy, cổng 3300) hiện 4 bàn:
Claude, Codex, Antigravity 1, Antigravity 2. Mỗi bàn có hai trạng thái **thật** lấy từ `/api/state`:
- `busy: true`: đang làm việc. Người nhún nhẹ, màn hình chạy dòng mã, bong bóng hiện câu đang làm.
- `busy: false`: rảnh. Hiện chỉ nhắm mắt và có chữ "z z", trông chán.

Chủ dự án muốn văn phòng **sinh động hơn**, nhất là lúc rảnh: đi uống cà phê, nói chuyện, tưới cây…

## Cần làm
1. **Lúc rảnh:** mỗi người rảnh tự chọn ngẫu nhiên một hoạt động, đổi sau khoảng 20–40 giây. Không phải ai rảnh cũng
   làm cùng một việc cùng lúc. Các hoạt động:
   - Đi tới **máy pha cà phê** ở góc phòng, cầm cốc có hơi bốc lên, rồi quay về bàn.
   - **Hai người rảnh đứng nói chuyện** với nhau, có bong bóng chat nhỏ ("…", "☕", "😄").
   - **Tưới cây** (chậu cây ở góc).
   - Ngồi ghế **duỗi người / ngáp**, hoặc ngủ gật (giữ "z z" làm một lựa chọn).
   - Nhìn ra **cửa sổ**.
2. **Lúc bận:** giữ hiệu ứng gõ phím hiện có. Thêm tách cà phê trên bàn có hơi bốc nhẹ. Thỉnh thoảng có tờ giấy hoặc
   biểu tượng ✓ bay lên khi nhật ký vừa đổi (`since` nhỏ hơn 5 giây).
3. **Chuyển trạng thái:**
   - Đang làm sang rảnh: người đứng dậy và vươn vai, rồi mới đi làm việc khác.
   - Rảnh sang có việc: người đi nhanh về bàn rồi ngồi gõ.
   - Không giật cục khi trang cập nhật dữ liệu 3 giây một lần: **không vẽ lại toàn bộ bàn bằng `innerHTML` mỗi lần**.
     Chỉ cập nhật chữ và đổi lớp CSS, giữ nguyên vị trí và hoạt động đang diễn ra của từng người.
4. **Phòng:**
   - Thêm máy pha cà phê ở góc, một bàn nhỏ ở giữa để đứng nói chuyện, đồng hồ treo tường chạy theo giờ thật.
   - Cửa sổ đổi màu theo giờ thật: sáng, chiều, tối. Buổi tối phòng tối đi một chút, đèn bàn bật.
5. **Giữ nguyên:**
   - Dữ liệu thật từ `/api/state`.
   - Bong bóng hiện câu đang làm, bảng tên, nhãn "Đang làm việc / Đang rảnh".
   - Thanh trên cùng có tên việc gần nhất và số tệp chưa commit.
   - Màu riêng của từng nhân vật (Claude cam, Codex đen, Antigravity 1 xanh tím đỏ có 📱, Antigravity 2 xanh có 🔎).

## Ràng buộc
- **Chỉ sửa** `scripts/van-phong.html`. `scripts/van-phong.js` chỉ sửa nếu thật cần, và không đổi cấu trúc dữ liệu
  `/api/state`. **Không đụng** `app/`, `src/`, `public/`, `docs/` (trừ file này).
- **Không dùng thư viện ngoài, font hay ảnh tải từ mạng.** Chỉ HTML/CSS/SVG/JS thuần, vẽ bằng CSS hoặc SVG nội tuyến.
  Emoji được dùng.
- **Nhẹ máy** (Mac Intel 8 GB, trang mở cả ngày):
  - Ưu tiên chuyển động bằng CSS `transform`/`opacity`.
  - Không chạy vòng `requestAnimationFrame` liên tục khi không cần.
  - Dừng chuyển động khi tab bị ẩn (`document.hidden`).
- **Tôn trọng `prefers-reduced-motion`:** khi bật thì không đi lại, chỉ đổi tư thế tĩnh.
- **Đọc được:**
  - Chữ tương phản ≥ 4,5:1.
  - Mỗi bàn có `aria-label` nêu tên và trạng thái thật. Hoạt động trang trí (cà phê, tưới cây) đặt `aria-hidden`.
- **Bố cục:**
  - 1280 px: 4 bàn một hàng.
  - Dưới 1000 px: 2 cột.
  - Dưới 560 px: 1 cột. Màn hẹp thì bỏ bớt đi lại, chỉ đổi tư thế tại chỗ.
- **Không commit, không push.**

## Kiểm tra trước khi báo xong
- `node --check scripts/van-phong.js`.
- Chạy `node scripts/van-phong.js` ở **cổng khác** để không đụng bản đang mở: `VAN_PHONG_PORT=3310 node
  scripts/van-phong.js`. Kiểm tra `/api/state` trả JSON và trang tải không lỗi. Xong thì tắt tiến trình đó.
- Tóm tắt bằng tiếng Việt: đã thêm hoạt động nào, cách tránh giật khi cập nhật, cách tiết kiệm máy.
