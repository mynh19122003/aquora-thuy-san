# Yêu cầu Codex: Văn phòng AI, bản 2 (chia phòng, phong cách gen Z)

Chỉ sửa `scripts/van-phong.html` (và `scripts/van-phong.js` nếu thật cần). Không đụng `app/`, `src/`, `public/`. Không thêm thư viện ngoài, không tải tài nguyên từ mạng (font, ảnh, CDN). Mọi thứ vẽ bằng HTML/CSS/SVG nội tuyến.

## Mục tiêu
Người dùng thấy văn phòng hiện tại "chưa sinh động". Làm lại bố cục thành **mặt bằng nhiều phòng**, nhìn **gen Z**: màu pastel/neon nhẹ, bo góc lớn, đồ decor vui, chuyển động mượt.

## Chia phòng (xem từ trên xuống kiểu isometric nhẹ hoặc mặt bằng 2D có chiều sâu)
1. **Phòng làm việc** – bàn của Codex (code), Antigravity 1 (kiểm thử), Antigravity 2 (tìm tài liệu). Màn hình sáng khi bận.
2. **Phòng sếp/điều phối** – bàn Claude, có bảng kanban nhỏ trên tường hiện việc đang giao (lấy từ `task`/`desks[].say` sẵn có).
3. **Pantry / quầy cà phê** – máy pha, tủ lạnh dán sticker, đèn neon chữ "coffee first".
4. **Góc chill** – sofa/bean bag, cây xanh, máy chơi game hoặc đàn ghi-ta, đèn LED dây.
5. **Phòng họp kính nhỏ** – nơi các AI tụ lại "nói chuyện" khi cùng rảnh.

Các phòng có tường/vách kính và cửa; nhân vật **đi bộ thật** giữa các phòng (di chuyển theo đường qua cửa, không dịch chuyển tức thời).

## Hành vi
- Bận → về bàn mình ngồi làm, bong bóng nói việc bằng lời người thường (giữ logic `say` hiện có).
- Rảnh → chọn ngẫu nhiên: pha cà phê ở pantry, nằm bean bag lướt điện thoại, chơi game, tưới cây, rủ nhau vào phòng họp tán gẫu. Bong bóng câu ngắn kiểu gen Z, tiếng Việt, lịch sự, không tục: "chill xíu rồi làm tiếp", "cà phê là chân ái", "deadline gì tầm này", "ok slay"… (khoảng 15–20 câu, xoay vòng).
- Khi Claude giao việc mới → Claude đi tới bàn người nhận, hiện bong bóng "Việc mới nè: …" rồi về phòng.
- Giữ: tạm dừng khi tab ẩn, tôn trọng `prefers-reduced-motion`, không re-render bằng innerHTML mỗi lần poll, đồng hồ/cửa sổ theo giờ.

## Phong cách
- Bảng màu pastel (tím lilac, hồng đào, xanh mint, vàng bơ) + 1–2 điểm neon. Có chế độ ban đêm (sau 18h) tối hơn, đèn LED sáng lên.
- Avatar mỗi AI có "nét riêng": Codex đội mũ len + tai nghe, Antigravity 1 kính tròn + kính lúp, Antigravity 2 tóc búi + chồng sách, Claude áo blazer + cốc trà.
- Thanh trạng thái trên cùng dạng "pill": tên phòng, số AI đang bận, giờ.
- Vẫn đọc được trên điện thoại (màn hẹp: cuộn ngang mặt bằng hoặc thu nhỏ vừa khung).

## Kiểm tra
- Mở `http://localhost:3300`, xem ở 1440px và 390px, không lỗi console.
- Chụp 2 ảnh (sáng/đêm có thể giả lập bằng tham số `?gio=21`) vào `.phoi-hop/van-phong-2-*.png` nếu chụp được.
- Không commit. Báo ngắn gọn đã làm gì.
