# Nghiên cứu nguồn ảnh thật cho 4 ô chức năng trang chủ — Tôm Cá Khoẻ

**Ngày lập:** 08/12/2026  
**Mục tiêu:** Chọn ảnh chụp **thật** (không AI), dùng thương mại hợp lệ, nhìn vào hiểu ngay chức năng ngay cả ở kích thước thẻ nhỏ trên trang chủ (**~160×100 dp**, tỷ lệ xấp xỉ **16:10**).  
**Tiêu chí bản quyền & nội dung:**
- Ưu tiên **không bắt buộc ghi công**: Public Domain, CC0, Pexels, Unsplash, Pixabay.
- Chấp nhận **CC BY** (CC BY 4.0 / 3.0 / 2.0) nếu không có phương án không ghi công tốt hơn; ghi công đặt tại mục **Tài khoản → Giấy phép** (không hiện trên màn hình chính).
- **Loại bỏ hoàn toàn** ảnh `CC BY-SA`, `CC BY-NC`, `CC BY-ND`, ảnh có logo/chữ nổi rõ hoặc lộ rõ mặt người.

> **Lưu ý quan trọng khi kiểm duyệt trực quan trước khi đưa vào app:** Báo cáo này chỉ tổng hợp nguồn và xác minh giấy phép/metadata (chưa tải file ảnh về máy). Trước khi cắt khung 16:10 và đóng gói WebP, cần mở trực tiếp từng ảnh khuyên dùng để kiểm tra góc cắt ở kích thước thu nhỏ `160×100 dp`, đảm bảo không dính mặt người hoặc chữ/nhãn ở mép ảnh.

---

## 0. Đánh giá 4 ảnh sẵn có trong `app/assets/photos/`

| Tệp hiện có | Nguồn & giấy phép | Hiện trạng khi xem trực tiếp | Khuyến nghị dùng lại cho trang chủ |
| --- | --- | --- | --- |
| `tom-benh.webp` | Bộ *ShrimpDiseaseImageBD* v3 (Mendeley Data), **CC BY 4.0** | Tôm sú trên khay xanh dương; thân tôm tối màu, vùng đỏ gần mang hơi chìm ở cỡ 160×100 dp, khó nhận ngay là vật nuôi đang bệnh. | **Không ưu tiên** cho trang chủ (góp ý ưu tiên cá bệnh có vết xuất huyết đỏ nổi bật; chỉ giữ làm dự phòng). |
| `nuoc-ao.webp` | USAID Vietnam (ao tôm Quất Lâm, Nam Định), **Public Domain** | Ảnh lấy cả bờ cỏ, chòi bạt xanh và bóng nhà bê tông phản chiếu nên mặt nước trông xám nhạt, **không thấy rõ màu nước ao** (xanh đọt chuối / nâu trà). | **Nên thay** vì không làm rõ chủ đề "Màu nước ao". |
| `cho-an.webp` | HONG SON (Pexels), **Pexels License** | Đường cám vung từ gáo đỏ rất nổi ở cỡ nhỏ và bối cảnh lồng bè Việt Nam gần gũi, **nhưng vi phạm tiêu chí tránh ảnh lộ mặt rõ & có chữ**: người đàn ông ngồi giữa ảnh lộ mặt rất rõ, thùng xốp bên phải ghi chữ *"ỐC NHỒI 80K/KG"*, người rải cám cởi trần. | **Nên thay** (chỉ dùng lại nếu chấp nhận cắt rất sâu sang nửa trên-phải để bỏ hẳn mặt người ngồi và thùng xốp, nhưng dễ hụt độ nét/bố cục). |
| `cam-vien.webp` | Peggy Greb / USDA ARS (`D776-1`), **Public Domain** | Chỉ có đống cám viên nâu trên nền trắng tinh, **không có cân, ca đong hay xô** nên nhìn không ra ý "Tính lượng ăn". | **Nên thay** bằng ảnh có cân/xô đong cám; chỉ giữ dự phòng nếu UI tự ghép biểu tượng cân lên góc thẻ. |

---

## 1. Ô "Chẩn đoán bệnh"

**Yêu cầu hình ảnh:** Cá (ưu tiên) hoặc tôm **bị bệnh thấy rõ dấu hiệu** như vết **xuất huyết đỏ** trên thân, gốc vây, miệng, mắt (cá tra, rô phi, chép, trắm…); ở cỡ 160×100 dp vẫn nhận ngay là cá bệnh chứ không phải cá khoẻ.

### Ứng viên 1 (Khuyên dùng số 1 — Public Domain, không bắt buộc ghi công)
- **Tên ảnh:** *Viral Hemorrhagic Septicemia (VHS)* — Cá rô vàng xuất huyết đỏ do VHS
- **Link trang ảnh gốc:** <https://www.usgs.gov/media/images/viral-hemorrhagic-septicemia-vhs>
- **Link tải trực tiếp file ảnh:** <https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/styles/full_width/public/thumbnails/image/HSLDiseaseVHSThumb.jpg>
- **Tác giả:** U.S. Geological Survey (USGS) — Western Fisheries Research Center
- **Giấy phép:** **Public Domain** (tác phẩm công vụ liên bang Hoa Kỳ, dùng thương mại tự do, không bắt buộc ghi công) — [USGS Copyrights and Credits](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits)
- **Kích thước:** Bản ảnh web full-width trên kho S3 của USGS (metadata trang không ghi số pixel cố định; cần kiểm tra pixel thực khi tải để bảo đảm đủ nét cho ô ~160×100 dp ở mật độ 3x ≈ 480×300 px).
- **Mô tả ảnh thấy gì:** Cá rô vàng (*Perca flavescens* — dáng thân bầu quen thuộc gần giống cá rô phi/cá nước ngọt) có các **mảng xuất huyết đỏ đậm nổi bật** trên thân, gốc vây và vùng đầu/miệng. Không logo, không chữ, không người.
- **Đánh giá ở cỡ 160×100 dp:** Rất dễ nhận ra cá bị xuất huyết đỏ ngay lập tức.
- **Ghi chú thêm (cùng loạt USGS Public Domain để đối chiếu khi chọn góc nét hơn):** *Juvenile herring with classic signs of VHS* (tác giả Paul Hershberger / USGS Western Fisheries Research Center — cá trích con xuất huyết đỏ rực quanh mắt, miệng và gốc vây):
  - Trang gốc: <https://www.usgs.gov/media/images/juvenile-herring-classic-signs-vhs>
  - Link tải trực tiếp: <https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/thumbnails/image/MMFSDiseaseJHVHS.jpg>

### Ứng viên 2 (Khuyên dùng thay thế nếu ưu tiên đúng cá nuôi Việt Nam: cá trắm cỏ / cá mè / cá trôi — CC BY 4.0)
- **Tên nguồn:** Bộ dữ liệu *MatsyaDx-BD: An image dataset of freshwater fish diseases from aquaculture farms in Bangladesh* — thư mục **`Bacterial Red Disease`** (bệnh đốm đỏ/xuất huyết, 653 ảnh) và **`Epizootic Ulcerative Syndrome (EUS)`** (hội chứng lở loét)
- **Link trang gốc:** <https://data.mendeley.com/datasets/sxkynv9t7n/1> (DOI: `10.17632/sxkynv9t7n.1`)
- **Link tải trực tiếp file ảnh:** Tải gói dữ liệu từ trang Mendeley Data ở trên (cùng quy trình đã áp dụng với `tom-benh.webp` từ *ShrimpDiseaseImageBD*), sau đó chọn 1 ảnh đơn chụp cận thân cá rõ vết đỏ nhất trong thư mục `Bacterial Red Disease`.
- **Tác giả:** Md Abdus Salam, Rahat Khan, F M Javed Mehedi Shamrat, Farhana Akter và MD. Asraf Ali
- **Giấy phép:** **CC BY 4.0** (dùng thương mại hợp lệ, đặt ghi công trong trang **Giấy phép** của app) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **Kích thước:** Bộ gồm 2.137 ảnh màu RGB chụp tại ao nuôi cá nước ngọt (Rajshahi, Bangladesh); độ phân giải từng tệp nằm trong gói tải về.
- **Mô tả ảnh thấy gì:** Ảnh chụp thực tế ngoài trại nuôi của **cá trắm cỏ (*Grass Carp*), cá trôi Ấn (*Rohu*) và cá mè (*Silver Carp*)** bị xuất huyết đỏ rực trên thân/bụng/vây hoặc loét đỏ sâu trên mình.
- **Đánh giá ở cỡ 160×100 dp:** Cực kỳ trực quan và thân thuộc với bà con nuôi cá nước ngọt Việt Nam (vì có sẵn 653 ảnh đốm đỏ nên dễ chọn đúng 1 tấm có nền sáng, cá nằm ngang 16:10 và vết đỏ nổi bật).

### Ứng viên 3 (Cá da trơn nhiễm *Aeromonas hydrophila* — cần kiểm tra lại ghi chú bản quyền trước khi dùng)
- **Tên ảnh:** USDA ARS **`D4617-1`** — *Fish infected with Aeromonas hydrophila commonly show reddening of the skin, fins, and eyes*
- **Link trang gốc:** Tra mã `D4617-1` trong thư viện ảnh USDA ARS <https://www.ars.usda.gov/oc/images/photos/> (minh hoạ cho bài nghiên cứu *"Researchers are Close to Hooking Fatal Catfish Disease"* trên `ars.usda.gov`)
- **Link tải trực tiếp file ảnh:** Không có đường dẫn tĩnh trực tiếp được lập chỉ mục công khai; cần mở trực tiếp mục `D4617-1` trên USDA ARS Image Gallery để lấy file gốc.
- **Tác giả:** Anita M. Kelly (Giáo sư Khuyến nông Đại học Auburn, cộng tác với Phòng thí nghiệm Sức khoẻ Động vật Thuỷ sản USDA ARS tại Auburn, Alabama)
- **Giấy phép:** Theo [USDA ARS Image Gallery Copyright](https://www.ars.usda.gov/oc/images/copyright/), ảnh của nhân viên ARS là **Public Domain**; **tuy nhiên**, vì tác giả là giảng viên Đại học Auburn (cộng tác viên ngoài liên bang), **cần kiểm tra kỹ dòng bản quyền trên trang ảnh `D4617-1`** xem có thông báo bảo lưu bản quyền của trường/tác giả hay không trước khi sử dụng thương mại.
- **Kích thước:** Chưa công bố trong chỉ mục tìm kiếm (ảnh thư viện USDA ARS thường độ phân giải cao).
- **Mô tả ảnh thấy gì:** Cá nheo/cá da trơn nuôi ao nhiễm vi khuẩn *Aeromonas hydrophila* — đúng tác nhân gây bệnh xuất huyết trên cá tra Việt Nam — thấy rõ da, vây và mắt đỏ ửng do xuất huyết.

> **Ghi chú ứng viên đã xem xét và loại / để dự phòng:**
> - `File:Figure-4-Nile-tilapia--Oreochromis-niloticus--from-Lake-Sentani-showing-gross-clinical-signs-of-streptococcosis.jpg` (<https://commons.wikimedia.org/wiki/File:Figure-4-Nile-tilapia--Oreochromis-niloticus--from-Lake-Sentani-showing-gross-clinical-signs-of-streptococcosis.jpg>, Hilal Anshary et al. 2014, **CC BY 4.0**): Đúng cá rô phi bị xuất huyết/lồi mắt, nhưng là hình ghép nhiều khung từ bài báo khoa học nên có thể có nhãn chữ `A/B/C` hoặc mũi tên; chỉ dùng nếu cắt sạch được 1 khung đơn không dính chữ.
> - `File:Columnaris disease.jpg` (USFWS, Public Domain, 800×600 px): Chụp cận mang cá hồi bị thối mang, ở cỡ 160×100 dp khó nhận ra hình con cá.

### Ảnh khuyên dùng cho Ô 1
- **Khuyên dùng ưu tiên (không cần ghi công, có link tải ngay):** **Ứng viên 1 — USGS Cá rô vàng xuất huyết VHS** (`viral-hemorrhagic-septicemia-vhs`, đối chiếu thêm bản cá trích VHS cùng loạt để chọn ảnh nét hơn khi thu nhỏ 160×100 dp).
- **Khuyên dùng nếu muốn đúng cá nuôi ao Việt Nam (chấp nhận CC BY 4.0 trong trang Giấy phép):** **Ứng viên 2 — MatsyaDx-BD** (chọn 1 ảnh cá trắm cỏ có vết đốm đỏ xuất huyết rõ nhất trong thư mục `Bacterial Red Disease`).

---

## 2. Ô "Màu nước ao"

**Yêu cầu hình ảnh:** Mặt nước ao nuôi nhìn rõ **màu nước** (xanh đọt chuối, nâu trà…) hoặc tay cầm cốc/chai nước ao để soi màu; ở cỡ 160×100 dp phải thấy rõ ngay sắc màu nước đặc trưng của ao nuôi, không bị bóng nhà/trời làm nước trông xám nhạt như `nuoc-ao.webp`.

### Ứng viên 1 (Khuyên dùng số 1 — Nhìn vào hiểu ngay "Màu nước ao" ở cỡ 160×100 dp)
- **Tên ảnh:** `File:Louisiana Catfish Ponds k4724-7.jpg`
- **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:Louisiana_Catfish_Ponds_k4724-7.jpg>
- **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/Louisiana_Catfish_Ponds_k4724-7.jpg>
- **Tác giả:** Scott Bauer / USDA ARS (Bộ Nông nghiệp Hoa Kỳ)
- **Giấy phép:** Gắn thẻ **CC BY 2.0** trên Wikimedia Commons (chuyển từ Flickr USDA) — [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); đồng thời mã gốc `K4724-7` là ảnh công vụ USDA ARS ([USDA ARS Copyright](https://www.ars.usda.gov/oc/images/copyright/)). Dùng thương mại hợp lệ; khuyến nghị vẫn ghi 1 dòng nguồn ngắn trong trang **Giấy phép** cho an toàn tuyệt đối.
- **Kích thước:** **2.700 × 1.815 px** (960 KB, tỷ lệ ngang 3:2 rất khớp 16:10).
- **Mô tả ảnh thấy gì:** Ảnh chụp từ trên cao cụm nhiều ao đất nuôi cá da trơn nằm liền kề nhau ở Louisiana; **mỗi ao mang một sắc màu nước khác nhau rõ rệt** (xanh đọt chuối, xanh lục, xanh sẫm, nâu lục) phản ánh sự khác nhau về mật độ và loài tảo trong ao. Không chữ, không logo, không mặt người.
- **Đánh giá ở cỡ 160×100 dp:** Xuất sắc. Chính sự tương phản màu nước xanh – nâu giữa các ô ao liền kề giúp người dùng hiểu ngay tính năng *"Màu nước ao"* chỉ trong 1 giây, không nhầm với cảnh sông hồ hay ao cảnh.

### Ứng viên 2 (Khuyên dùng thay thế — CC0 100% không bắt buộc ghi công)
- **Tên ảnh:** `File:Fish Farming Ponds.jpg`
- **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:Fish_Farming_Ponds.jpg>
- **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/Fish_Farming_Ponds.jpg>
- **Tác giả:** Alabama Extension (Hệ thống Khuyến nông Bang Alabama)
- **Giấy phép:** **CC0 1.0 Universal** (từ bỏ toàn bộ bản quyền, dùng thương mại tự do, không bắt buộc ghi công) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Kích thước:** **5.472 × 2.885 px** (rất sắc nét, dễ cắt 16:10).
- **Mô tả ảnh thấy gì:** Cụm ao nuôi cá thương phẩm chụp góc rộng/từ trên cao, nhìn rõ các ô ao đất với màu nước xanh đặc trưng của ao nuôi thuỷ sản; không logo, không chữ, không người.
- **Đánh giá ở cỡ 160×100 dp:** Rất gọn, sạch, nhận diện ngay là ao nuôi thuỷ sản có màu nước xanh.

### Ứng viên 3 (Góc cận cảnh soi mẫu nước màu xanh tảo trong lọ — Public Domain)
- **Tên ảnh:** `File:Jar of Blue-Green Algae from Wolfske Bay Lake Menomin (5843103276).jpg`
- **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:Jar_of_Blue-Green_Algae_from_Wolfske_Bay_Lake_Menomin_(5843103276).jpg>
- **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/Jar_of_Blue-Green_Algae_from_Wolfske_Bay_Lake_Menomin_(5843103276).jpg>
- **Tác giả:** NOAA Great Lakes Environmental Research Laboratory (GLERL)
- **Giấy phép:** **Public Domain Mark** / Tác phẩm chính phủ Hoa Kỳ (đã xác nhận qua FlickreviewR, dùng thương mại tự do, không bắt buộc ghi công) — [Public Domain Mark 1.0](https://creativecommons.org/publicdomain/mark/1.0/)
- **Kích thước:** **640 × 480 px** (82 KB — vừa đủ cho ô ~160×100 dp, tỷ lệ 4:3 dễ cắt 16:10).
- **Mô tả ảnh thấy gì:** Lọ thuỷ tinh chứa mẫu nước màu xanh tảo lam rất đậm, thể hiện trực tiếp thao tác lấy mẫu nước để quan sát màu sắc/tảo; không logo, không mặt người.
- **Đánh giá ở cỡ 160×100 dp:** Khối màu xanh tảo trong lọ nổi rõ, dễ hiểu ngay là kiểm tra màu nước; chỉ cần lưu ý độ phân giải 640×480 ở mức vừa đủ, không nên cắt quá sâu.

> **Phương án bổ sung đã xác minh giấy phép sạch (nếu muốn cân nhắc thêm):**
> - **USDA ARS `D3918-1` — Quạt nước trong ao cá da trơn:** Link trực tiếp <https://agresearchmag.ars.usda.gov/media/10360/d3918-1.jpg>, tác giả Les Torrans (USDA ARS), **Public Domain** ([USDA ARS Copyright](https://www.ars.usda.gov/oc/images/copyright/)). Cảnh quạt nước sục khí chạy trên mặt ao cá da trơn.
> - **`File:Murky water, checking turbidity. (4606483974).jpg`:** <https://commons.wikimedia.org/wiki/File:Murky_water,_checking_turbidity._(4606483974).jpg>, tác giả Eric Vance / U.S. EPA, **Public Domain**, 4.288 × 2.848 px — cầm chai mẫu nước soi độ đục (lưu ý kiểm tra xem khuôn mặt người cầm chai có lộ rõ không để cắt gọn phần tay + chai nước).
> - **`File:Nuôi tôm công nghiệp.jpg`:** <https://commons.wikimedia.org/wiki/File:Nu%C3%B4i_t%C3%B4m_c%C3%B4ng_nghi%E1%BB%87p.jpg>, tác giả `vi:User:Goodmorninghpvn`, **CC BY 3.0** (<https://creativecommons.org/licenses/by/3.0/>), 1.920 × 1.001 px — ao nuôi tôm thẻ chân trắng tại Việt Nam.
>
> **Ảnh đã tìm thấy nhưng LOẠI vì vi phạm giấy phép CC BY-SA:**
> - `File:Shrimp pond with aerator.jpg` & `File:Shrimp pond with aerator 2.jpg` (**CC BY-SA 3.0**)
> - `File:CyanobacteriaFishpond.jpg` (**CC BY-SA 3.0**)
> - `File:Pond water (11169025303).jpg` (**CC BY-SA 2.0**)

### Ảnh khuyên dùng cho Ô 2
- **Khuyên dùng số 1:** **Ứng viên 1 (`File:Louisiana Catfish Ponds k4724-7.jpg`)** vì sự tương phản giữa nhiều màu nước ao (xanh đọt chuối, xanh lục, nâu) đọc được ngay ở cỡ 160×100 dp.
- Nếu muốn **tuyệt đối không cần ghi công** dù ở trang Giấy phép: chọn **Ứng viên 2 (`File:Fish Farming Ponds.jpg`, CC0)** hoặc **Ứng viên 3 (`Jar of Blue-Green Algae...`, Public Domain)**.

---

## 3. Ô "Hướng dẫn cho ăn"

**Yêu cầu hình ảnh:** Người nuôi đang rải thức ăn cho cá/tôm trên ao, hoặc sàng/nhá cho ăn; không lộ mặt rõ, không có logo/chữ.

### Ứng viên 1 (Khuyên dùng số 1 — Public Domain, khung ngang phân giải rất cao)
- **Tên ảnh:** `File:Fishery employee feeds fish.jpg`
- **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:Fishery_employee_feeds_fish.jpg>
- **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/Fishery_employee_feeds_fish.jpg>
- **Tác giả:** U.S. Fish and Wildlife Service (USFWS)
- **Giấy phép:** **Public Domain** (tác phẩm công vụ nhân viên liên bang Hoa Kỳ, dùng thương mại tự do, không bắt buộc ghi công) — [USFWS Policies / Public Domain](https://www.fws.gov/guidance/policies)
- **Kích thước:** **5.760 × 3.840 px** (3,87 MB, khung ngang 3:2 rất lý tưởng cho ô 16:10).
- **Mô tả ảnh thấy gì:** Nhân viên thuỷ sản đang cho cá ăn tại trại giống Bozeman National Fish Hatchery.
- **Lưu ý cắt khung cho ô 160×100 dp:** Vì ảnh gốc rất lớn (5.760×3.840 px), nên mở xem trực tiếp và cắt tập trung vào **động tác tay/xô rải cám xuống mặt nước có cá**, tránh lộ khuôn mặt nhân viên hoặc logo trên áo (nếu có).

### Ứng viên 2 (Public Domain — ảnh USFWS rải thức ăn cho cá)
- **Tên ảnh:** `File:Feeding fish (51250565367).jpg`
- **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:Feeding_fish_(51250565367).jpg>
- **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/Feeding_fish_(51250565367).jpg>
- **Tác giả:** USFWS Mountain-Prairie (U.S. Fish and Wildlife Service)
- **Giấy phép:** **Public Domain** (tác phẩm công vụ liên bang Hoa Kỳ, không bắt buộc ghi công) — [USFWS Policies / Public Domain](https://www.fws.gov/guidance/policies)
- **Kích thước:** **2.699 × 3.600 px** (1,73 MB — khung dọc 3:4, đủ độ phân giải để cắt khung ngang 16:10 lấy vùng tay rải cám và đàn cá nổi ăn).
- **Mô tả ảnh thấy gì:** Cảnh rải thức ăn cho cá tại trại giống thuỷ sản của USFWS. Cần kiểm tra khung hình khi tải để tránh lộ mặt người.

### Ứng viên 3 (Public Domain — khung ngang sẵn, hoặc máy cho ăn trên ao)
- **Phương án 3a — `File:Quilcene NFH feeding fish 13 September 2021.png`** *(và ảnh tương tự `File:Makah NFH feeding fish.png`)*
  - **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:Quilcene_NFH_feeding_fish_13_September_2021.png> *(Makah: <https://commons.wikimedia.org/wiki/File:Makah_NFH_feeding_fish.png>)*
  - **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/Quilcene_NFH_feeding_fish_13_September_2021.png>
  - **Tác giả:** U.S. Fish and Wildlife Service (USFWS)
  - **Giấy phép:** **Public Domain** (tác phẩm công vụ Hoa Kỳ, không bắt buộc ghi công)
  - **Kích thước:** **1.209 × 909 px** (1,85 MB, khung ngang 4:3; bản Makah: **1.134 × 911 px**, 1,77 MB).
  - **Mô tả ảnh thấy gì:** Nhân viên thuỷ sản đang rải thức ăn cho cá tại bể/ao ngoài trời (trại giống Quilcene / Makah National Fish Hatchery).
- **Phương án 3b — `File:Automatic Fish Feeder (51372009281).jpg`**
  - **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:Automatic_Fish_Feeder_(51372009281).jpg>
  - **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/Automatic_Fish_Feeder_(51372009281).jpg>
  - **Tác giả:** Sam Stukel / USFWS Mountain-Prairie
  - **Giấy phép:** **Public Domain** (tác phẩm công vụ Hoa Kỳ)
  - **Kích thước:** **6.000 × 4.000 px** (4,52 MB).
  - **Mô tả ảnh thấy gì:** Máy cho cá ăn tự động đặt bên bờ ao nuôi (hoàn toàn không có mặt người/chữ, nhưng ở cỡ 160×100 dp khó nhận ra hành động "cho ăn" bằng cảnh người rải thức ăn).

> **Ghi chú trung thực về ảnh "sàng/nhá cho ăn tôm" và các ảnh đã loại:**
> - **Chưa tìm được ảnh thật độ phân giải sạch của sàng/nhá cho ăn tôm ngoài ao đạt giấy phép thương mại không SA** trên Wikimedia Commons, USDA ARS, NOAA hay kho mở. Các hình nhá tôm trong bài báo CC BY 4.0 trên PMC đều là ảnh thí nghiệm trong bể có khung nhận diện AI/chữ hoặc sơ đồ.
> - **Đã loại vì CC BY-SA:** `File:Winthrop National Fish Hatchery 34 - feeding Rainbow Trout.jpg` (CC BY-SA 4.0), `File:Cyprinus carpio feeding frenzy 2007.jpg` (CC BY-SA 3.0), `File:Howietoun Fishery, worker feeding the fish.jpg` (CC BY-SA 2.0).
> - **Không dùng `USDA ARS D1228-11` (`d1228-11i.jpg`):** Chụp cận nhà nghiên cứu Marty Riche lộ mặt rõ trong phòng thí nghiệm bể kính.

### Ảnh khuyên dùng cho Ô 3
- **Khuyên dùng số 1:** **Ứng viên 1 (`File:Fishery employee feeds fish.jpg`, Public Domain)** — cắt khung ngang 16:10 tập trung vào tay/dụng cụ rải thức ăn và mặt nước (so sánh trực quan thêm với **Ứng viên 2** và **Ứng viên 3a** khi mở ảnh thực tế để chọn tấm có vệt cám/mặt nước rõ nhất và không lộ mặt).
- **Gợi ý dự phòng mang bối cảnh Việt Nam:** Nếu khi mở xem các ảnh USFWS thấy bối cảnh bể trại giống Mỹ ít giống ao nuôi Việt Nam, có thể mở duyệt trực quan trên [Pexels — Fish Feeding](https://www.pexels.com/search/fish%20feeding/) (không cần ghi công, nhưng công cụ tìm kiếm văn bản không trả về link từng ảnh lẻ sạch mặt/chữ) hoặc cắt lại rất sát góc trên-phải của `cho-an.webp` (chỉ giữ gáo đỏ + vệt cám bay trên nước, bỏ hoàn toàn người đàn ông ngồi và thùng xốp có chữ).

---

## 4. Ô "Tính lượng ăn"

**Yêu cầu hình ảnh:** Viên thức ăn (cám viên) **kèm cân / ca đong / xô**, gợi ý rõ việc cân đo khẩu phần cám ở cỡ 160×100 dp.

### Ứng viên 1 (Khuyên dùng số 1 — ĐÚNG CHÍNH XÁC chủ đề cân đo thức ăn cá)
- **Tên ảnh:** `File:Weighing fish food (39584560330).jpg`
- **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:Weighing_fish_food_(39584560330).jpg>
- **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/Weighing_fish_food_(39584560330).jpg>
- **Tác giả:** Sam Stukel / USFWS Mountain-Prairie (U.S. Fish and Wildlife Service)
- **Giấy phép:** **CC BY 2.0** trên Wikimedia Commons — [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (dùng thương mại hợp lệ; dù tác giả thuộc USFWS nhưng tệp nhập từ Flickr gắn thẻ CC BY 2.0 nên đặt ghi công ngắn ở trang **Giấy phép** của app để đảm bảo an toàn pháp lý).
- **Kích thước:** **3.456 × 5.184 px** (3,35 MB — khung dọc 2:3, độ phân giải rất cao nên cắt khung ngang 16:10 vào đúng cụm cân + thùng thức ăn vẫn rất sắc nét).
- **Mô tả ảnh thấy gì:** Các thùng/xô đựng thức ăn viên cho cá đang được **cân đo trọng lượng** (*"Tubs of fish food being weighed"*).
- **Đánh giá ở cỡ 160×100 dp:** Là ứng viên duy nhất tìm được trong kho giấy phép mở kết hợp đúng **thức ăn thuỷ sản + hành động cân/xô đong**. Cần mở xem trực tiếp để căn cắt sao cho cả cân lẫn xô cám đều nổi rõ và không dính mặt người hay chữ nhãn bao bì.

### Ứng viên 2 (Dự phòng — Chỉ có viên cám thuỷ sản, KHÔNG có cân/ca đong)
- **Tên ảnh:** `File:Fish Food pellets.jpg` *(hoặc dùng lại ảnh sẵn có **`cam-vien.webp`** từ USDA ARS `D776-1`, Peggy Greb, Public Domain)*
- **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:Fish_Food_pellets.jpg>
- **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/Fish_Food_pellets.jpg>
- **Tác giả:** Spencer Neuharth / USFWS Mountain-Prairie
- **Giấy phép:** **CC BY 2.0** — [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) *(nếu dùng `cam-vien.webp` / `D776-1` thì là **Public Domain**, không cần ghi công: <https://www.ars.usda.gov/oc/images/photos/apr07/d776-1/>)*.
- **Kích thước:** **960 × 720 px** (204 KB, tỷ lệ 4:3).
- **Mô tả ảnh thấy gì:** Cận cảnh hạt cám viên thuỷ sản (làm từ bột cá, dầu cá và nguyên liệu thực vật). Không có logo, không có chữ, không có người — **nhưng không có cân, ca đong hay xô**.

### Ứng viên 3 (Dự phòng — Public Domain, viên cám ép dạng khẩu phần, KHÔNG có cân/ca đong)
- **Tên ảnh:** `File:PelletRation.jpg`
- **Link trang ảnh gốc:** <https://commons.wikimedia.org/wiki/File:PelletRation.jpg>
- **Link tải trực tiếp file ảnh:** <https://commons.wikimedia.org/wiki/Special:FilePath/PelletRation.jpg>
- **Tác giả:** Montanabw (Wikimedia Commons)
- **Giấy phép:** **Public Domain** (tác giả phát hành vào phạm vi công cộng, không bắt buộc ghi công) — [Commons Licensing / Public Domain](https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain)
- **Kích thước:** **2.635 × 1.951 px** (khung ngang 4:3).
- **Mô tả ảnh thấy gì:** Cận cảnh viên thức ăn ép viên màu nâu xám (gốc là khẩu phần viên cho ngựa nhưng hình dạng rất giống viên cám cá); không chữ, không logo — **nhưng không có cân hay ca đong kèm theo**.

> **Ghi chú trung thực về khoảng trống ảnh cho Ô 4:**
> - Trong các kho ảnh mở cho phép thương mại và không `CC BY-SA` (Wikimedia Commons, USDA ARS, NOAA, USFWS), **chỉ tìm được duy nhất 1 ảnh thật chụp đúng cảnh cân đo thức ăn cho cá** là **`File:Weighing fish food (39584560330).jpg` (CC BY 2.0)**.
> - Nhiều ảnh cám viên khác trên Wikimedia Commons (`File:Fish Feed Pellets.jpg`, `File:Rice bran pellets.jpg`, `File:2mm feed pellets produced by richi machinery.jpg`, `File:Mezcla de pienso.jpg`, `File:Bush-based animal feed pellets.jpg`, `File:Pellets.jpg`) đều mang giấy phép **CC BY-SA** nên đã bị loại.
> - Nếu khi mở xem `File:Weighing fish food (39584560330).jpg` thấy góc chụp ở cỡ 160×100 dp chưa đủ rõ hình viên cám + cân/ca đong, phương án sạch bản quyền và trực quan nhất cho Ô 4 là **tự chụp 1 ảnh thật** (đặt ca đong nhựa đầy cám viên cá/tôm lên chiếc cân đồng hồ hoặc cân điện tử sạch không lộ thương hiệu — 100% bản quyền của dự án, không cần ghi công và cực gần gũi với bà con Việt Nam).

### Ảnh khuyên dùng cho Ô 4
- **Khuyên dùng số 1:** **Ứng viên 1 (`File:Weighing fish food (39584560330).jpg`, CC BY 2.0)** — cắt khung ngang 16:10 tập trung vào xô/thùng cám và chiếc cân.
- **Nếu ảnh trên không đạt khi thu nhỏ 160×100 dp:** ưu tiên tự chụp ảnh thật (cám viên + ca đong + cân) thay vì dùng ảnh chỉ có hạt cám rời như `cam-vien.webp`.

---

## 5. Tóm tắt bộ 4 ảnh khuyên dùng & yêu cầu ghi công

| Ô chức năng | Ảnh khuyên dùng | Giấy phép | Cần ghi công ở trang Giấy phép? |
| --- | --- | --- | --- |
| 1. **Chẩn đoán bệnh** | **USGS — Cá rô vàng xuất huyết VHS** (`HSLDiseaseVHSThumb.jpg`) *(hoặc chọn 1 ảnh cá trắm cỏ đốm đỏ từ bộ **MatsyaDx-BD** nếu muốn đúng loài cá ao Việt Nam)* | **Public Domain** *(MatsyaDx-BD: CC BY 4.0)* | **Không** *(Có, nếu chọn MatsyaDx-BD)* |
| 2. **Màu nước ao** | **`File:Louisiana Catfish Ponds k4724-7.jpg`** *(hoặc `File:Fish Farming Ponds.jpg` nếu muốn CC0 tuyệt đối)* | **CC BY 2.0** / USDA ARS *(Fish Farming Ponds: CC0 1.0)* | **Nên ghi 1 dòng ngắn** *(Không, nếu chọn Fish Farming Ponds)* |
| 3. **Hướng dẫn cho ăn** | **`File:Fishery employee feeds fish.jpg`** *(đối chiếu thêm `Quilcene NFH feeding fish 13 September 2021.png` và `Feeding fish (51250565367).jpg`)* | **Public Domain** (USFWS) | **Không** |
| 4. **Tính lượng ăn** | **`File:Weighing fish food (39584560330).jpg`** *(nếu thu nhỏ chưa rõ, nên tự chụp cám viên + ca đong + cân)* | **CC BY 2.0** (Sam Stukel / USFWS) | **Có** (1 dòng ngắn ở trang Giấy phép) |
