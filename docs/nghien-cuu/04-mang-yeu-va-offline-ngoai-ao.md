# Đề xuất 4: Hỗ trợ mạng yếu & offline toàn diện ngoài ao (hàng chờ ảnh nước, cache ảnh đĩa, dữ liệu dự phòng)

- **Ưu tiên:** 4 / 8 (Cao)
- **Màn / luồng:** Màu nước ao (`WaterScreen`), Hàng chờ offline (`PendingModel`), Thư viện bệnh & Cẩm nang (`NetImage`), Trang chủ (`HomeScreen`), Khởi động app (`AppShell`, `CatalogModel`)
- **Công sức:** L (lớn, 2–3 ngày)
- **Trạng thái:** chờ duyệt

---

## 1. Hiện trạng

1. **Đánh giá ảnh màu nước ao KHÔNG có hàng chờ offline và KHÔNG có màn chờ phân tích:**
   - So sánh với luồng Chẩn đoán bệnh tại `app/lib/ui/diagnose_screen.dart:86-104` (có `AnalyzingScreen` để huỷ an toàn + khi gặp `outcome is ApiException && outcome.network` sẽ gọi `PendingModel.enqueue` lưu ca chờ gửi):
   - Tại `app/lib/ui/water_screen.dart:51-81`, khi bấm **Đánh giá nước**, app gọi `diagnoseWater(...)` trực tiếp với vòng xoay nhỏ 18 px ngay trên nút (`water_screen.dart:237-238`). Nếu mất mạng hoặc quá giờ (`api_client.dart:292`, timeout 90 giây), nhánh `on ApiException catch (e)` tại `water_screen.dart:76-78` **chỉ hiện 1 SnackBar thoáng qua**, không lưu ảnh vào hàng chờ. Người nuôi đóng app hoặc chuyển sang việc khác là mất ảnh và thông số vừa nhập.
2. **Hàng chờ `PendingModel` chưa tự kích hoạt ngay khi có mạng lại / quay lại app, và chỉ báo kết quả ở 1 tab:**
   - `app/lib/state/pending.dart:195-203` chỉ đặt lịch thử lại cố định mỗi 1 phút (`Timer.periodic`). Khi người nuôi từ bờ ao đi vào nhà có Wi-Fi và mở lại app (`AppLifecycleState.resumed`), hoặc khi một lệnh khác vừa kết nối được máy chủ (`ApiClient.onReachable` tại `app/lib/data/api_client.dart:51`), `PendingModel` không thử gửi ngay mà phải đợi hết chu kỳ timer.
   - `app/lib/ui/diagnose_screen.dart:140,322-394`: `_PendingBanner` (báo có ca chờ gửi / đã gửi xong có kết quả) chỉ đặt trong `DiagnoseScreen`, không hiển thị trên `HomeScreen` (`app/lib/ui/home_screen.dart:115-125`).
3. **Ảnh Thư viện bệnh, Cẩm nang và Ảnh của tôi không được lưu đệm trên đĩa (disk cache):**
   - `app/lib/ui/media.dart:18-27` (`NetImage`) và `app/lib/ui/account_screens.dart:535-542` (`_CaseCard`) dùng `Image.network` mặc định của Flutter. Mặc định `NetworkImage` chỉ lưu đệm trong RAM (`ImageCache`), tắt app là mất.
   - Do đó dù `CatalogModel` đã lưu danh mục bệnh offline trong `SharedPreferences` (`app/lib/state/app_state.dart:16-23`), nhưng khi người nuôi mở **Thư viện bệnh** hoặc **Cẩm nang** ở ngoài ao không có mạng, mọi ảnh minh hoạ bệnh đều hiện biểu tượng ảnh vỡ (`Icons.broken_image_outlined` tại `media.dart:25`). Khi có 3G yếu, app lại tốn băng thông tải lại ảnh cũ mỗi lần mở lại.
4. **Mở app lần đầu ở nơi mất mạng bị chặn hoàn toàn:**
   - `app/lib/ui/shell.dart:43-57`: Khi `catalog.catalog == null` và `catalog.error != null`, toàn bộ khung app hiển thị màn hình trắng `ErrorRetry`, không thể truy cập cả các tính năng 100% cục bộ như đo 7 chỉ số nước (`water_standards.dart`), quản lý **Ao của tôi** (`PondModel`) hay **Nhắc việc** (`RemindersScreen`).

---

## 2. Vấn đề với người nuôi tôm cá

- **Vùng nuôi tôm cá (ĐBSCL, ven biển) sóng 4G/3G rất chập chờn:** Người nuôi thường phải chụp ảnh nước ao/tôm bệnh ngoài bờ đìa (không sóng hoặc 1 vạch E/3G) rồi chạy xe vào chòi/nhà mới có Wi-Fi.
- **Trải nghiệm chênh lệch giữa Bệnh và Nước ao:** Chẩn đoán bệnh cho phép lưu gửi sau khi mất mạng, nhưng chụp ảnh nước ao thì báo lỗi cụt và không lưu — dễ gây hụt hẫng và mất công đi chụp lại.
- **Đọc thư viện bệnh ngoài ao không có ảnh đối chiếu:** Với người lớn tuổi, nhìn ảnh dấu hiệu bệnh (đốm trắng, gan tụy, phân trắng) quan trọng hơn đọc chữ dài; mất ảnh khi offline làm giảm hẳn giá trị của thư viện bệnh.

---

## 3. Đề xuất cụ thể (đủ để lập trình viên làm)

1. **Mở rộng `PendingModel` hỗ trợ cả ca "Đánh giá ảnh nước ao" và dùng chung `AnalyzingScreen`:**
   - Trong `app/lib/state/pending.dart:13-40`: thêm trường `kind` (`'disease'` mặc định để tương thích dữ liệu cũ trong `queue.json`, hoặc `'water'`) vào `PendingCase`.
   - Trong `PendingModel.trySend()` (`pending.dart:113-128`): nếu `c.kind == 'water'`, gọi `_api.diagnoseWater(...)` với ảnh đầu tiên và trường `params`, `species`, `region`, `phone`, `name`, `trainConsent` rồi lưu vào `_history.add(HistoryKind.water, res.raw)` (lưu ý bổ sung `clientRef` ở API `/api/water/diagnose` nếu máy chủ hỗ trợ chống trùng, tương tự `/api/diagnose`).
   - Tại `app/lib/ui/water_screen.dart:62-80`:
     - Tổng quát hoá `AnalyzingScreen<T>` (`app/lib/ui/analyzing_screen.dart:11`) để nhận `Future<T>` và tiêu đề tuỳ biến (*"Đang phân tích nước ao"*).
     - Nếu `outcome is ApiException && outcome.network`: gọi `PendingModel.enqueue(..., kind: 'water')`, xoá ảnh đang chọn, hiện thông báo rõ ràng giống `diagnose_screen.dart:104`.

2. **Tự động thử gửi lại ngay khi quay lại app hoặc mạng thông trở lại, và báo trên Trang chủ:**
   - Đổi `ApiClient.onReachable` (`app/lib/data/api_client.dart:51`) thành danh sách listener (hoặc chuyển tiếp từ `CatalogModel`/`main.dart`) để khi bất kỳ yêu cầu mạng nào thành công, `PendingModel.trySend()` chạy ngay lập tức.
   - Thêm `WidgetsBindingObserver` (giống `CaseUpdatesModel` trong `case_updates.dart`) cho `PendingModel` để gọi `trySend()` ngay khi `AppLifecycleState.resumed`.
   - Đưa bản thu gọn của `_PendingBanner` (tách thành widget dùng chung `PendingCasesBanner` trong `widgets.dart`) lên cả `HomeScreen` (`home_screen.dart:115`) và `WaterScreen` (`water_screen.dart:200`), không chỉ riêng `DiagnoseScreen`.

3. **Lưu đệm ảnh mạng xuống ổ đĩa (Disk Cache) cho `NetImage` và `MyCasesScreen`:**
   - Thêm gói chuẩn `cached_network_image` (hoặc tự viết disk cache nhẹ vào `getTemporaryDirectory()/img_cache` theo hash URL + giới hạn dung lượng 50 MB / 30 ngày nếu muốn giảm phụ thuộc ngoài).
   - Cập nhật `app/lib/ui/media.dart:18-27` (`NetImage`) và `app/lib/ui/account_screens.dart:535-542` dùng ảnh có disk cache (truyền được `httpHeaders: api.authHeaders` cho `MyCasesScreen`).
   - Trong `errorBuilder` của `NetImage`, thay vì chỉ hiện icon ảnh vỡ tĩnh, thêm chữ nhỏ *"Chưa tải được ảnh"* (với chế độ xem lớn `_FullGallery`, thêm nút **Thử tải lại** gọi `imageCache.evict` + `setState`).

4. **Đóng gói sẵn bản `catalog_fallback.json` trong `app/assets/` cho lần mở app đầu tiên offline:**
   - Export một bản snapshot gọn của `/api/catalog` (danh sách loài, bệnh phổ biến, bảng khẩu phần cho ăn, hướng dẫn cơ bản) vào `app/assets/catalog_fallback.json`.
   - Trong `CatalogModel.load()` (`app/lib/state/app_state.dart:42-59`): nếu `catalog == null` và `fetchCatalogJson()` thất bại do lỗi mạng, nạp `rootBundle.loadString('assets/catalog_fallback.json')`, đặt `offline = true` và `error = e.message`. Nhờ đó `AppShell` (`shell.dart:46-52`) vẫn mở được toàn bộ app kèm thanh `_OfflineBar` thay vì khoá cứng ở màn `ErrorRetry`.

---

## 4. Nguồn tham khảo

- **Flutter Official Architecture — Offline-First Support:** Mô hình lưu đệm cục bộ + hàng chờ đồng bộ + nguồn dữ liệu dự phòng khi mất mạng — https://docs.flutter.dev/app-architecture/design-patterns/offline-first
- **Flutter Official Docs — Performance & Networking / Caching Images:** Quản lý bộ nhớ đệm ảnh và cải thiện trải nghiệm trên mạng chậm — https://docs.flutter.dev/perf/best-practices
- **Material Design 3 — Offline & Error States:** Hướng dẫn hiển thị trạng thái kết nối và cho phép người dùng tiếp tục thao tác cục bộ — https://m3.material.io/foundations/accessible-design

---

## 5. Tiêu chí kiểm tra

- [ ] Bật chế độ máy bay, vào **Nước ao → Chụp ảnh nước**, chọn ảnh và bấm **Đánh giá nước** → hiện màn phân tích rồi tự lưu vào hàng chờ offline kèm thông báo; tắt chế độ máy bay và mở lại app → ca nước tự gửi và kết quả xuất hiện trong **Lịch sử** + hiện banner thông báo trên **Trang chủ**.
- [ ] Mở **Thư viện bệnh** khi có mạng để ảnh tải 1 lần, sau đó tắt app hẳn, bật chế độ máy bay và mở lại app → ảnh minh hoạ bệnh vẫn hiển thị bình thường (không hiện icon ảnh vỡ).
- [ ] Cài mới app (xoá sạch dữ liệu), bật chế độ máy bay rồi mở app lần đầu → vẫn vào được Trang chủ, dùng được Đo chỉ số nước, Tính lượng ăn, Ao của tôi và đọc Thư viện bệnh từ bản dự phòng, kèm thanh báo mất mạng có nút **Thử lại** ở trên cùng.
