# Yêu cầu Codex: sửa vòng 1 cho ảnh minh hoạ (08/12/2026)

Tiếp theo `docs/YEU-CAU-CODEX-ANH-MINH-HOA.md`. Thay đổi vòng trước **chưa commit**, vẫn nằm trong thư mục làm việc.
Antigravity đã kiểm thử: analyze sạch, 272/272 test đạt. Claude đã kiểm chứng lại các lỗi dưới đây, tất cả đều đúng.
Làm hết 5 việc, theo thứ tự.

## 1. [Vừa] Thay ảnh tôm bệnh bằng ảnh màu
**Hiện trạng:** `app/assets/photos/tom-benh.webp` là ảnh scan đen trắng lấy từ bài báo năm 1978, có 2 mũi tên vẽ đè,
nhiễu hạt. Ảnh cắt rất dẹt (840×212) nên khi lên màn mất cả đuôi lẫn đầu tôm.

**Cần làm:**
- **Tìm ảnh khác:**
  - Ảnh **màu**, chụp **cận cảnh một con tôm bệnh thật** (tôm thẻ hoặc tôm sú).
  - Dấu hiệu thấy được bằng mắt thường: đốm trắng, đỏ thân, đen mang, hoại tử đuôi, mềm vỏ…
  - Không có mũi tên, chữ hay ký hiệu vẽ đè. Không ghê rợn.
- **Nguồn ảnh:** như vòng trước (phạm vi công cộng / Pexels / Unsplash / Pixabay / Wikimedia CC0, dùng thương mại,
  không bắt buộc ghi công).
  - Gợi ý nơi tìm: ảnh của FAO, NOAA, USDA, các trường đại học có giấy phép CC, Wikimedia Commons ("white spot
    syndrome", "shrimp disease", "Penaeus vannamei disease").
  - Không tìm được ảnh đạt chuẩn giấy phép thì **dừng và báo lại**. Không dùng ảnh không rõ giấy phép.
- **Cắt khung:** khoảng 2,6:1 đến 3:1 (vd 840×300), giữ trọn con tôm, chừa lề hai bên để `BoxFit.cover` trong
  `WaveHero(height: 122)` ở màn 360–390 dp không cắt mất đầu hay đuôi.
- **Đặt lại tên:** `semanticLabel` ghi đúng thứ nhìn thấy trong ảnh mới.
- **Ghi nguồn:** sửa dòng của `tom-benh.webp` trong `NGUON-ANH.md`.
- **Ảnh cũ:** bỏ ảnh đen trắng, không giữ lại trong `assets/`.

## 2. [Vừa] Tiêu đề tab "Chụp ảnh nước" bị cắt chữ
**Hiện trạng:** `app/lib/ui/water_screen.dart:87–90`. Ở màn 360 dp với chữ 130%, chữ chỉ còn "Chụp ảnh nướ". Lỗi này
có từ trước vòng này, nhưng sửa luôn.

**Cần làm:**
- Để tiêu đề tab hiện đủ chữ ở 360 dp + chữ 130% và ở 320 dp + chữ 100%. **Không đổi câu chữ.**
- Hướng ưu tiên: giảm `labelPadding` và cho chữ tab xuống 2 dòng khi thiếu chỗ (`Tab(child: Text(..., textAlign:
  center, maxLines: 2))`, đủ chiều cao). Không thu nhỏ chữ dưới cỡ chữ người dùng chọn.

## 3. [Nhẹ] Thiếu khoảng cách dưới ảnh ở tab Nhập chỉ số
**Hiện trạng:** `water_screen.dart:100–101`, `_waterGallery()`. Khi ảnh từ máy chủ rỗng, `WaveHero` dính sát thẻ "Ảnh
màu nước" bên dưới.

**Cần làm:**
- Thêm khoảng cách giống các màn khác (`AppSpace.gap` hoặc 12 dp), áp dụng cho cả nhánh có ảnh từ máy chủ.
- Kiểm tra lại tab Chụp ảnh nước để khoảng cách không bị nhân đôi.

## 4. [Nhẹ, nhưng làm vì người nuôi sẽ thấy] Thống nhất thang màu nước
**Hiện trạng:** hai thang màu nước khác nhau.
- `_WaterColorReference` (tab chụp ảnh, `water_screen.dart:227–275`) có 5 mức: Xanh nõn chuối, Vàng nâu (tảo khuê),
  Xanh lá đậm, Trong veo, Đen / nâu đen.
- `WaterColorScale` (màn kết quả AI, `widgets.dart:536+`) có 5 mức khác: Trong, Xanh nhạt, Xanh, Xanh đậm, Xanh nâu.
  `_colorIndex()` (`water_screen.dart:387–395`) chỉ nhận diện các mức này.
- AI trả `water_color` là chữ mô tả tự do (vd "xanh lá chuối non").

**Cần làm:**
- **Một danh sách màu dùng chung** trong `widgets.dart`, mỗi mục có: màu, tên, ý nghĩa ngắn, các từ khoá nhận diện.
  Gồm:
  - Trong
  - Xanh nhạt / nõn chuối (tốt)
  - Xanh vừa
  - Xanh đậm (tảo dày)
  - Vàng nâu (tảo khuê, tốt)
  - Xanh nâu
  - Đen / nâu đen (đáy bẩn)

  Có thể gộp bớt nếu trùng nghĩa, nhưng hai màn phải dùng **cùng tên và cùng màu**.
- **Dùng chung danh sách đó:**
  - `_WaterColorReference`: hiện tên + ý nghĩa.
  - `WaterColorScale`: hiện tên, đánh dấu mức đang chọn.
- **Nhận diện màu:** `_colorIndex()` đổi sang dựa trên từ khoá của danh sách mới. Thêm test cho các chuỗi: "xanh lá
  chuối non", "vàng nâu", "nâu đen", "trong", "xanh đậm".
- **Giữ ràng buộc cũ:** dải màu không tràn ở 360 dp + chữ 130%, có Semantics, tương phản chữ ≥ 4,5:1.
- **Không sửa server** (`src/`).

## 5. [Nhẹ] Ảnh cho ăn và ảnh chụp màn hình
- **`cho-an.webp`:** cắt bỏ thùng xốp có chữ "ỐC NHỒI / 80K/KG" ở góc phải, vẫn giữ trọn người và vòng cám rải.
  Nếu cắt xong mà chủ thể bị lệch thì giữ nguyên ảnh và ghi lý do.
- **`nuoc-ao.webp`:** giữ nguyên, không phải sửa.
- **Ảnh chụp màn hình:** sau khi xong mọi tệp ảnh, **xuất lại toàn bộ** vào `app/build/screenshots/minh-hoa/`:
  - 6 màn như vòng trước;
  - thêm màn kết quả màu nước (`WaterResultScreen`) có thang màu mới;
  - thêm tab ở 320 dp.

## Ràng buộc (như vòng trước)
- **Phạm vi được sửa:** `app/lib/ui/`, `app/lib/theme.dart`, `app/assets/photos/`, `NGUON-ANH.md`, `app/test/`.
- **Không sửa:** `app/lib/data/`, `app/lib/state/`, `src/`.
- **Định dạng:** chỉ `dart format` các file mình sửa.
- **Không commit, không push. Không đọc/in file bí mật.**

## Báo lại
1. `cd app && flutter analyze` sạch, `flutter test` đạt hết (ghi số test).
2. Đường dẫn các ảnh chụp mới.
3. Nguồn và giấy phép của ảnh tôm mới, dung lượng các ảnh đã đổi.
4. Việc nào chưa làm được và vì sao.

## Bổ sung mục 1: người dùng đã quyết (08/12/2026)

Được dùng ảnh **CC BY 4.0 hoặc CC BY-SA**, có ghi công. Phần "không bắt buộc ghi công" ở mục 1 bỏ đi, các yêu cầu khác của
mục 1 giữ nguyên (ảnh màu, cận cảnh, không mũi tên, cắt khung 2,6–3:1).

- **Chọn ảnh:** chọn ảnh đẹp và rõ dấu hiệu bệnh nhất trong 2 nguồn Codex đã tìm (Wikimedia, tác giả Herman Gunawan,
  CC BY-SA 3.0; bộ dữ liệu ShrimpDiseaseImageBD trên Mendeley, CC BY 4.0) hoặc nguồn CC BY khác. Nếu hai ảnh đẹp ngang
  nhau thì ưu tiên CC BY 4.0, vì CC BY-SA buộc bản ảnh đã cắt cũng phải theo BY-SA.
- **Ghi công ngay trong app:** đặt một dòng chữ nhỏ ngay dưới `WaveHero` ở màn Chẩn đoán, vd "Ảnh: <tác giả>, <giấy
  phép>".
  - Dùng `AppType.caption`, màu `AppColors.muted`, căn phải.
  - Chữ đạt tương phản ≥ 4,5:1.
  - Chỉ hiện khi đang dùng ảnh này. Khi máy chủ có bộ ảnh `galleries['diagnose']` thì không hiện.
- **Ghi nguồn:** `NGUON-ANH.md` ghi đủ tác giả, link ảnh gốc, link giấy phép, và ghi rõ "đã cắt khung".
  - Ảnh BY-SA thì ghi thêm: bản đã cắt cũng theo CC BY-SA.
- **Đặt lại tên:** `semanticLabel` mô tả đúng ảnh mới.
- **Kiểm tra lại:** `flutter analyze`, `flutter test`, xuất lại ảnh chụp màn Chẩn đoán (390 dp, và 360 dp chữ 130%).
