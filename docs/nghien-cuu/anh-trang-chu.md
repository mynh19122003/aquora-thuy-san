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

---

## 6. Vòng 2 — theo ảnh mẫu của khách

**Ngày bổ sung:** 08/12/2026  
**Yêu cầu vòng 2:** Tìm ảnh chụp **thật**, gần gũi bối cảnh ao nuôi **Việt Nam / châu Á** (cá hay tôm đều được), bám sát **4 ảnh mẫu** khách gửi (các ảnh mẫu gốc thuộc Tạp chí Thuỷ sản, Tép Bạc, Báo Hải Dương có logo chìm nên không dùng được).  
**Ràng buộc bản quyền nghiêm ngặt:** Ưu tiên **Pexels / Unsplash / Pixabay / CC0 / Public Domain** (không bắt buộc ghi công), chấp nhận **CC BY** (2.0 / 3.0 / 4.0); **loại tuyệt đối** `CC BY-SA`, `CC BY-NC`, `CC BY-ND`, ảnh AI, ảnh có logo/chữ/watermark.

> **Ghi chú xác minh nguồn trước khi chọn lọc:**
> - **Nguồn FAO (`fao.org`):** Đã kiểm tra điều khoản bản quyền chính thức của FAO — dù tài liệu văn bản của FAO áp dụng giấy phép mở, **toàn bộ ảnh chụp và video của FAO bị loại trừ riêng và CHỈ cho dùng phi thương mại (non-commercial only)**. Muốn dùng thương mại bắt buộc phải xin phép bằng văn bản qua `copyright@fao.org` / [FAO Licence Request Form](https://www.fao.org/contact-us/licence-request) → **không dùng ảnh FAO** ở vòng này.
> - **Ảnh rất giống mẫu trên Wikimedia Commons nhưng BẮT BUỘC LOẠI vì `CC BY-SA`:**
>   - Ô 1 (cá/tôm bệnh): `File:Hemorrhagic Septicemia.jpg` (CC BY-SA 4.0), `File:Litopenaeus vannamei specimen.jpg` (CC BY-SA 3.0).
>   - Ô 2 (ao tôm có quạt nước): `File:Shrimp pond with aerator.jpg` (Indonesia, CC BY-SA 3.0), `File:Paddlewheel aerator.jpg` & `File:Paddlewheel aerator 2hp.jpg` (CC BY-SA 3.0), `File:Paddle Wheel Aerator working.jpg` (CC BY-SA 4.0), `File:Nuôi tôm thẻ công nghiệp tại Đông Hải, Phan Rang.jpg` (Việt Nam, CC BY-SA 4.0).
>   - Ô 3 (người cho ăn ở ao châu Á): `File:Fish Pond Canoe.jpg` (Indonesia, CC BY-SA 4.0), `File:Bangkok Thailand Feeding Fish at Boat Stop on Chao Praya.JPG` (Thái Lan, CC BY-SA 4.0), `File:Fish farm in Vietnam.jpg` (Việt Nam, CC BY-SA 3.0).
>   - Ô 4 (tay cầm cám viên): `File:Bush-based animal feed.jpg` (GIZ — hai tay vốc cám viên rất giống mẫu nhưng **CC BY-SA 4.0**).
> - **Ảnh Pexels:** Chỉ đưa vào báo cáo các ảnh đã xác minh chắc chắn đúng mã ID, tiêu đề và tác giả trên Pexels (`12250553`, `7781984`).

---

### 6.1. Ô "Chẩn đoán bệnh" (Vòng 2)

**Ảnh mẫu của khách:** Tay người cầm con **cá chép** bị xuất huyết đỏ loang trên vảy, vây đỏ.  
**Mục tiêu:** Cá (chép, trắm, rô phi, tra) hoặc **tôm bệnh** (đỏ thân, đốm trắng, gan tụy nhạt) cầm trên tay hoặc đặt trên nền sạch, thấy rõ dấu hiệu bệnh.

#### Ứng viên 1 (Khuyên dùng số 1 — Đúng cá nuôi ao châu Á xuất huyết đỏ rực như mẫu)
- **Tên nguồn:** Bộ dữ liệu ***MatsyaDx-BD*** — thư mục **`Bacterial Red Disease`** (653 ảnh) & `Epizootic Ulcerative Syndrome (EUS)`
- **Link trang ảnh:** <https://data.mendeley.com/datasets/sxkynv9t7n/1> (DOI: `10.17632/sxkynv9t7n.1`)
- **Link tải trực tiếp:** Tải gói bộ dữ liệu từ nút Download trên trang Mendeley Data ở trên (ảnh nằm trong gói lưu trữ, không có URL từng file ảnh lẻ công khai); lọc chọn 1 ảnh đơn chụp cận cá trắm/trôi có mảng xuất huyết đỏ loang trên vảy và gốc vây rõ nhất trong thư mục `Bacterial Red Disease`.
- **Tác giả:** Md Abdus Salam, Rahat Khan, F M Javed Mehedi Shamrat, Farhana Akter và MD. Asraf Ali
- **Giấy phép:** **CC BY 4.0** ([creativecommons.org/licenses/by/4.0](https://creativecommons.org/licenses/by/4.0/)) — dùng thương mại hợp lệ, đặt ghi công ngắn ở trang **Giấy phép**.
- **Mô tả:** 2.137 ảnh màu RGB chụp thật ngay tại ao nuôi cá nước ngọt (Bangladesh) trên **cá trắm cỏ (*Grass Carp*), cá trôi (*Rohu*) và cá mè (*Silver Carp*)**; riêng nhóm *Bacterial Red Disease* có 653 ảnh chụp cận cá bị xuất huyết đỏ loang trên thân, vảy, bụng và vây (nhiều ảnh đặt nền sạch hoặc cầm tay ngay bờ ao).
- **Độ giống ảnh mẫu:** **Rất cao (~85–90%)** — đúng họ cá chép/trắm nuôi ao quen thuộc ở Việt Nam, đúng dấu hiệu xuất huyết đỏ loang trên vảy và vây như ảnh mẫu, ảnh ngoài ao thật không mang cảm giác phòng thí nghiệm phương Tây.

#### Ứng viên 2 (Khuyên dùng thay thế nếu chọn TÔM bệnh — đúng trại tôm châu Á thật)
- **Tên nguồn:** Bộ dữ liệu ***TigerShrimpBD: A Tiger Shrimp Image Dataset*** — thư mục **`WSSV` (đốm trắng, 978 ảnh)** & `Yellow Head` (đầu vàng, 896 ảnh)
- **Link trang ảnh:** <https://data.mendeley.com/datasets/9dj4sk5d55/1> (DOI: `10.17632/9dj4sk5d55.1`)
- **Link tải trực tiếp:** Tải gói `.jpg` từ trang Mendeley Data ở trên; lọc trong nhóm **1.001 ảnh chụp gốc** (*original images*, bỏ qua ảnh tăng cường/augmented) để chọn 1 tấm tôm sú bị đốm trắng/đỏ thân rõ nét nhất.
- **Tác giả:** Sarder Iftekhar Ahmed và Dewan Md. Farid
- **Giấy phép:** **CC BY 4.0** ([creativecommons.org/licenses/by/4.0](https://creativecommons.org/licenses/by/4.0/)) — dùng thương mại hợp lệ, ghi công ở trang **Giấy phép**.
- **Mô tả:** Ảnh màu `.jpg` chụp bằng điện thoại trực tiếp tại các trại tôm ở Bangladesh (Satkhira và Bagerhat) trên **tôm sú (*Penaeus monodon*)** mắc đốm trắng (WSSV), đầu vàng và đen mang.
- **Độ giống ảnh mẫu:** **Khá cao (~75%)** — gần gũi bối cảnh ao tôm châu Á (đáp ứng yêu cầu "tôm bệnh cũng được"); cần mở chọn tấm có nền sáng và đốm trắng/đỏ thân tương phản cao để khắc phục nhược điểm tối màu của `tom-benh.webp` (từ *ShrimpDiseaseImageBD*, DOI `10.17632/jhrtdj9txm`).

#### Ứng viên 3 (Đúng loài CÁ CHÉP *Cyprinus carpio* xuất huyết, nhưng cần cắt cẩn thận vì là hình ghép nghiên cứu)
- **Tên nguồn:** *Mixed Infection in Common Carp (Cyprinus carpio) Caused by Aeromonas veronii, Aeromonas hydrophila, Plesiomonas shigelloides, and Citrobacter freundii* — **Figure 1A** (cá chép nhiễm tự nhiên) và **Figure 3 (C1, D1, E1)** (cá chép xuất huyết vây & thân)
- **Link trang ảnh:** <https://www.mdpi.com/2076-2615/15/6/805> (bản PMC: <https://pmc.ncbi.nlm.nih.gov/articles/PMC11939569/>)
- **Link tải trực tiếp:** Tải trực tiếp ảnh gốc từ mục **Figure 1** / **Figure 3** ngay trên trang bài báo MDPI (`doi:10.3390/ani15060805`).
- **Tác giả:** Jinghang Zhang và cộng sự (*Animals* 2025, 15(6), 805)
- **Giấy phép:** **CC BY 4.0** ([creativecommons.org/licenses/by/4.0](https://creativecommons.org/licenses/by/4.0/)) — thương mại hợp lệ, ghi công ở trang **Giấy phép**.
- **Mô tả:** Ảnh chụp **đúng con cá chép (*Cyprinus carpio*)** bị xuất huyết đỏ trên thân, gốc vây và vùng bụng do vi khuẩn *Aeromonas* / nhiễm ghép.
- **Độ giống ảnh mẫu:** **Trung bình–Khá (~65–70%)** — đúng 100% loài cá chép và vết xuất huyết đỏ, nhưng nằm trong bảng hình ghép nhiều ô của bài báo khoa học (Figure 1A có mũi tên đen chỉ vết xuất huyết; Figure 3 gồm nhiều ô A1–E1), bắt buộc cắt sạch chữ/mũi tên và kiểm tra độ nét sau khi cắt.

- **Khuyên dùng cho Ô 1 (Vòng 2):** Chọn **Ứng viên 1 (*MatsyaDx-BD* — thư mục `Bacterial Red Disease`, CC BY 4.0)** nếu ưu tiên cá giống mẫu nhất; hoặc **Ứng viên 2 (*TigerShrimpBD* — ảnh gốc `WSSV`, CC BY 4.0)** nếu muốn dùng ảnh tôm bệnh. *(Nếu khách vẫn muốn đúng 1 tấm tay người cầm cá chép/tôm bệnh Việt Nam không cần ghi công: xin phép tác giả ảnh mẫu bản gốc không logo, hoặc tự chụp ngay khi có mẫu cá/tôm bệnh ở ao).*

---

### 6.2. Ô "Màu nước ao" (Vòng 2)

**Ảnh mẫu của khách:** Mặt **ao tôm** nước xanh rêu/xanh đọt chuối, có **quạt nước sục khí tạo bọt trắng**.  
**Mục tiêu:** Ao tôm/ao nuôi có quạt nước, màu nước nhìn rõ ở cỡ nhỏ.

#### Ứng viên 1 (Khuyên dùng số 1 — CC0 1.0, không cần ghi công, đúng quạt nước đánh bọt trắng trên mặt ao)
- **Tên ảnh:** `File:Paddlewheel Aerator at a Catfish Farm- Boligee, AL (Greene County).jpg`
- **Link trang ảnh:** <https://commons.wikimedia.org/wiki/File:Paddlewheel_Aerator_at_a_Catfish_Farm-_Boligee,_AL_(Greene_County).jpg>
- **Link tải trực tiếp:** <https://commons.wikimedia.org/wiki/Special:FilePath/Paddlewheel_Aerator_at_a_Catfish_Farm-_Boligee,_AL_(Greene_County).jpg>
- **Tác giả:** Alabama Extension (ACES / Mary Beck Knott)
- **Giấy phép:** **CC0 1.0 Universal** ([creativecommons.org/publicdomain/zero/1.0](https://creativecommons.org/publicdomain/zero/1.0/)) — dùng thương mại tự do, **không bắt buộc ghi công**.
- **Kích thước:** **4.272 × 2.848 px** (~2,92 MB, khung ngang 3:2 rất dễ cắt 16:10).
- **Mô tả:** Quạt nước guồng cánh (*paddlewheel aerator*) đang chạy sục khí tạo bọt trắng trên mặt ao nuôi thuỷ sản tại Boligee, Alabama. Không chữ, không logo, không mặt người.
- **Độ giống ảnh mẫu:** **Cao (~80–85%)** — đúng bố cục chủ đạo của mẫu (mặt ao nuôi rộng + quạt nước đang quay tung bọt trắng); khác biệt nhỏ là ao cá Mỹ thay vì ao tôm lót bạt Việt Nam, nhưng ở kích thước thẻ `160×100 dp` nhận diện ngay là ao nuôi đang chạy quạt. *(Cần mở xem trực tiếp kiểm tra sắc xanh của nước ao).*

#### Ứng viên 2 (Đúng AO TÔM VIỆT NAM thật từ người dùng Việt Nam trên Commons — CC BY 3.0)
- **Tên ảnh:** `File:Nuôi tôm công nghiệp.jpg` *(kèm phương án dự phòng cùng tác giả/nguồn Việt Nam: `File:Vùng nuôi tôm trên cát xã Tam Tiến - Núi Thành - Quảng Nam - panoramio.jpg`)*
- **Link trang ảnh:** <https://commons.wikimedia.org/wiki/File:Nu%C3%B4i_t%C3%B4m_c%C3%B4ng_nghi%E1%BB%87p.jpg> *(Tam Tiến: <https://commons.wikimedia.org/wiki/File:V%C3%B9ng_nu%C3%B4i_t%C3%B4m_tr%C3%AAn_c%C3%A1t_x%C3%A3_Tam_Ti%E1%BA%BFn_-_N%C3%BAi_Th%C3%A0nh_-_Qu%E1%BA%A3ng_Nam_-_panoramio.jpg>)*
- **Link tải trực tiếp:** <https://commons.wikimedia.org/wiki/Special:FilePath/Nu%C3%B4i_t%C3%B4m_c%C3%B4ng_nghi%E1%BB%87p.jpg> *(Tam Tiến: <https://commons.wikimedia.org/wiki/Special:FilePath/V%C3%B9ng_nu%C3%B4i_t%C3%B4m_tr%C3%AAn_c%C3%A1t_x%C3%A3_Tam_Ti%E1%BA%BFn_-_N%C3%BAi_Th%C3%A0nh_-_Qu%E1%BA%A3ng_Nam_-_panoramio.jpg>)*
- **Tác giả:** `vi:User:Goodmorninghpvn` *(Tam Tiến: Nghiem DangVi, nguồn Panoramio)*
- **Giấy phép:** **CC BY 3.0** ([creativecommons.org/licenses/by/3.0](https://creativecommons.org/licenses/by/3.0/)) — dùng thương mại hợp lệ, ghi công ngắn tại trang **Giấy phép**.
- **Kích thước:** **1.920 × 1.001 px** (~1,44 MB) *(Tam Tiến: **5.184 × 3.456 px**, ~6,18 MB)*.
- **Mô tả:** Ảnh thực tế **mô hình nuôi tôm thẻ chân trắng thâm canh công nghiệp tại Việt Nam** *(bản Tam Tiến chụp cụm ao nuôi tôm trên cát tại Quảng Nam)*.
- **Độ giống ảnh mẫu:** **Khá cao (~75–80%) về bối cảnh Việt Nam** — đúng ao tôm Việt Nam thật, gần gũi; cần mở ảnh kiểm tra trực quan xem dàn quạt nước đang chạy và sắc nước xanh rêu/đọt chuối có đủ gần và nổi bật khi thu nhỏ `160×100 dp` hay không.

#### Ứng viên 3 (Public Domain — không cần ghi công, đúng quạt nước chạy trên mặt ao nuôi)
- **Tên ảnh:** USDA ARS **`D3918-1`** — *Paddlewheel aerators in a catfish production pond*
- **Link trang ảnh:** Bài *"Advancing Aquaculture To Meet Growing Demand"* trên *AgResearch Magazine* (tháng 1/2018, <https://agresearchmag.ars.usda.gov/>)
- **Link tải trực tiếp:** <https://agresearchmag.ars.usda.gov/media/10360/d3918-1.jpg>
- **Tác giả:** Dr. Les Torrans / USDA Agricultural Research Service (ARS)
- **Giấy phép:** **Public Domain** ([USDA ARS Copyright](https://www.ars.usda.gov/oc/images/copyright/)) — thương mại tự do, **không bắt buộc ghi công**.
- **Mô tả:** Hệ thống quạt nước sục khí đang vận hành tạo vệt bọt trắng trên mặt ao nuôi cá da trơn tại Mississippi.
- **Độ giống ảnh mẫu:** **Cao (~75–80%)** — đúng quạt nước + bọt trắng + mặt ao nuôi, không cần ghi công; ít chất ao lót bạt Việt Nam hơn Ứng viên 2.

- **Khuyên dùng cho Ô 2 (Vòng 2):** Mở xem trực quan song song **Ứng viên 1 (`File:Paddlewheel Aerator at a Catfish Farm- Boligee, AL (Greene County).jpg`, CC0)** và **Ứng viên 2 (`File:Nuôi tôm công nghiệp.jpg`, CC BY 3.0)** — **ưu tiên Ứng viên 1** nếu sắc nước xanh và bọt quạt nổi rõ (vì CC0 không cần ghi công), hoặc **Ứng viên 2** nếu ảnh ao tôm VN này có sẵn quạt nước chạy rõ. *(Gợi ý bổ sung: nếu muốn chuẩn 100% ao tôm lót bạt nước xanh đọt chuối + dàn quạt nước Việt Nam mà không dính bản quyền, đây là cảnh **dễ tự chụp bằng điện thoại nhất** khi ghé bất kỳ ao tôm nào).*

---

### 6.3. Ô "Hướng dẫn cho ăn" (Vòng 2)

**Ảnh mẫu của khách:** Người nông dân đứng bờ ao (lót bạt) thả/rải thức ăn xuống nước.  
**Mục tiêu:** Người rải cám ở ao tôm/ao cá Việt Nam hoặc châu Á, mặt người không cần rõ.

> **Cảnh báo trung thực về khoảng trống nguồn mở cho Ô 3:** **Chưa tìm được ảnh hợp lệ nào (không `CC BY-SA`, không logo/chữ, không lộ mặt) khớp sát ảnh mẫu "nông dân Việt Nam/châu Á đứng bờ ao lót bạt rải cám".** Các ảnh đúng bối cảnh trên Wikimedia Commons đều là `CC BY-SA` (như `Fish Pond Canoe.jpg`, `Fish farm in Vietnam.jpg`, `Bangkok Thailand Feeding Fish...`); ảnh `cho-an.webp` sẵn có (HONG SON / Pexels) thì là lồng bè sông và dính mặt người ngồi rõ + chữ *"ỐC NHỒI 80K/KG"*; còn đa số ảnh nông dân rải cám bờ ao tôm/ao cá châu Á nằm trên kho trả phí (Shutterstock/Alamy/Dreamstime) hoặc báo Việt Nam.

#### Ứng viên 1 (Khuyên dùng tạm từ kho miễn phí — Pexels License, không cần ghi công, không lộ mặt)
- **Tên ảnh:** *A Person Feeding a Fish* (Pexels ID `12250553`)
- **Link trang ảnh:** <https://www.pexels.com/photo/a-person-feeding-a-fish-12250553/>
- **Link tải trực tiếp:** <https://images.pexels.com/photos/12250553/pexels-photo-12250553.jpeg>
- **Tác giả:** WIERZBA PH (Pexels)
- **Giấy phép:** **Pexels License** (dùng thương mại tự do, **không bắt buộc ghi công**).
- **Mô tả:** Cận cảnh bàn tay người giữ/thả thức ăn ngay sát mặt ao tĩnh khi cá trồi lên đớp mồi; không lộ mặt người, không logo, không chữ.
- **Độ giống ảnh mẫu:** **Thấp–Trung bình (~45–50%)** — thể hiện đúng thao tác cho cá ăn và rất sạch mặt/chữ, nhưng là góc cận tay bên mặt nước, **không có dáng người nông dân đứng bờ ao lót bạt vung rải cám** như mẫu.

#### Ứng viên 2 (Đúng bối cảnh bờ ao tôm châu Á, Public Domain — nhưng độ phân giải nhỏ)
- **Tên ảnh:** `File:Shrimp postlarvae stocking.jpg`
- **Link trang ảnh:** <https://commons.wikimedia.org/wiki/File:Shrimp_postlarvae_stocking.jpg>
- **Link tải trực tiếp:** <https://commons.wikimedia.org/wiki/Special:FilePath/Shrimp_postlarvae_stocking.jpg>
- **Tác giả:** U.S. National Oceanic and Atmospheric Administration (NOAA)
- **Giấy phép:** **Public Domain** (tác phẩm công vụ Hoa Kỳ, thương mại tự do, **không bắt buộc ghi công**).
- **Kích thước:** **410 × 290 px** (48 KB — **thấp**, hơi thiếu nét cho màn hình 3x ~480×300 px).
- **Mô tả:** Người nuôi đứng bên bờ ao tôm thương phẩm tại Hàn Quốc thao tác thả giống xuống mặt nước.
- **Độ giống ảnh mẫu:** **Trung bình (~55–60%)** — gần về khung cảnh bờ ao tôm châu Á và động tác thả xuống nước, nhưng là thả tôm giống (không thấy vệt cám rải) và độ phân giải 410×290 px hơi nhỏ.

#### Ứng viên 3 (Dự phòng từ vòng 1 — Public Domain, độ phân giải rất cao nhưng bối cảnh Mỹ)
- **Tên ảnh:** `File:Fishery employee feeds fish.jpg`
- **Link trang ảnh:** <https://commons.wikimedia.org/wiki/File:Fishery_employee_feeds_fish.jpg>
- **Link tải trực tiếp:** <https://commons.wikimedia.org/wiki/Special:FilePath/Fishery_employee_feeds_fish.jpg>
- **Tác giả:** U.S. Fish and Wildlife Service (USFWS)
- **Giấy phép:** **Public Domain** (không bắt buộc ghi công).
- **Kích thước:** **5.760 × 3.840 px** (3,87 MB).
- **Mô tả:** Nhân viên trại giống thuỷ sản rải thức ăn cho cá ngoài trời; cần cắt sâu vào vùng tay/xô rải cám và mặt nước để tránh lộ mặt.
- **Độ giống ảnh mẫu:** **Trung bình (~50–55%)** — đúng hành động rải thức ăn xuống ao nhưng là trại giống Mỹ, chưa gần gũi ao nuôi Việt Nam như khách muốn.

- **Khuyên dùng & Gợi ý xử lý cho Ô 3 (Vòng 2):**
  - **Không có ảnh kho mở nào đạt chuẩn giống mẫu Việt Nam.** Nếu cần ảnh sạch dùng tạm ngay: dùng **Ứng viên 1 (Pexels `12250553`)** (hoặc mở trình duyệt vào Pexels tìm trực tiếp ảnh *"Man Feeding Fish in Pond"* của tác giả **Ferdous Hasan** — ảnh nông dân Bangladesh cho cá ăn ngoài ao đất quê, nhưng cần mở trang Pexels trực tiếp để lấy đúng URL/ID và kiểm tra xem có lộ mặt không).
  - **Phương án khuyên dùng nhất cho bản chính thức:** **Tự chụp tại ao tôm/ao cá Việt Nam** (chụp từ sau lưng hoặc góc nghiêng 3/4 người nuôi đứng trên bờ ao lót bạt vung tay/gáo rải cám xuống mặt nước, không lộ mặt) **hoặc liên hệ xin phép tác giả/toà soạn ảnh mẫu** để lấy file gốc không logo chìm.

---

### 6.4. Ô "Tính lượng ăn" (Vòng 2)

**Ảnh mẫu của khách:** **Hai bàn tay** vốc đầy viên thức ăn (cám viên) trên bao cám.  
**Mục tiêu:** Tay vốc/cầm cám viên.

> **Lưu ý:** Ảnh trên Commons giống mẫu nhất (`File:Bush-based animal feed.jpg` của GIZ) mang giấy phép **`CC BY-SA 4.0`** nên đã bị loại. Trong các nguồn hợp lệ, hiện chưa tìm được ảnh miễn phí chụp đúng "hai tay vốc cám cá/tôm trên bao cám" mà không vướng bản quyền/trả phí; dưới đây là 3 ứng viên gần nhất đã xác minh:

#### Ứng viên 1 (Khuyên dùng số 1 nếu bám sát bố cục tay cầm tô đong viên cám — Pexels License, không cần ghi công)
- **Tên ảnh:** *A Person Holding Stainless Bowl* (Pexels ID `7781984`)
- **Link trang ảnh:** <https://www.pexels.com/photo/a-person-holding-stainless-bowl-7781984/>
- **Link tải trực tiếp:** <https://images.pexels.com/photos/7781984/pexels-photo-7781984.jpeg>
- **Tác giả:** RDNE Stock project (Pexels)
- **Giấy phép:** **Pexels License** (dùng thương mại tự do, **không bắt buộc ghi công**).
- **Mô tả:** Hai bàn tay cầm chiếc tô inox đầy hạt viên thức ăn màu nâu sẫm ngoài trời, hậu cảnh mờ sạch; không lộ mặt, không chữ/logo.
- **Độ giống ảnh mẫu:** **Khá (~70%)** — hạt viên màu nâu tròn gần với cám cá nổi, lại có tô inox gợi ý hành động đong/tính khẩu phần ăn; khác mẫu ở chỗ hai tay bưng tô thay vì hai bàn tay trần vốc cám trên miệng bao.

#### Ứng viên 2 (Giống bố cục "hai tay vốc đầy viên nén" nhất — Public Domain, nhưng gốc là viên nén gỗ)
- **Tên ảnh:** `File:Pellets hand.jpg`
- **Link trang ảnh:** <https://commons.wikimedia.org/wiki/File:Pellets_hand.jpg>
- **Link tải trực tiếp:** <https://commons.wikimedia.org/wiki/Special:FilePath/Pellets_hand.jpg>
- **Tác giả:** Tom Bruton
- **Giấy phép:** **Public Domain** (tác giả phát hành vào phạm vi công cộng toàn cầu, thương mại tự do, **không bắt buộc ghi công**).
- **Kích thước:** **1.051 × 972 px** (169 KB — đủ nét để cắt 16:10 cho thẻ 160×100 dp).
- **Mô tả:** Bàn tay/hai bàn tay vốc đầy viên nén hình trụ màu nâu. **Lưu ý trung thực:** nguyên bản là **viên nén gỗ (*wood pellets*)**, không phải cám thuỷ sản thật; ở kích thước nhỏ 160×100 dp nhìn rất giống cám viên ép đùn, nhưng người nuôi nhìn kỹ có thể nhận ra thanh viên hơi dài và bóng hơn cám tôm/cá.
- **Độ giống ảnh mẫu:** **Cao về bố cục (~80%)**, **Trung bình–Khá về độ chân thực (~65%)** do chất liệu là viên nén gỗ.

#### Ứng viên 3 (Dự phòng đúng 100% cám cá thật + cân đo — CC BY 2.0, từ vòng 1)
- **Tên ảnh:** `File:Weighing fish food (39584560330).jpg`
- **Link trang ảnh:** <https://commons.wikimedia.org/wiki/File:Weighing_fish_food_(39584560330).jpg>
- **Link tải trực tiếp:** <https://commons.wikimedia.org/wiki/Special:FilePath/Weighing_fish_food_(39584560330).jpg>
- **Tác giả:** Sam Stukel / USFWS Mountain-Prairie
- **Giấy phép:** **CC BY 2.0** (ghi công ngắn tại trang **Giấy phép**).
- **Kích thước:** **3.456 × 5.184 px** (3,35 MB).
- **Mô tả:** Các thùng/xô đựng cám viên cho cá đang được đặt lên cân để cân khẩu phần.
- **Độ giống ảnh mẫu:** **Thấp–Trung bình (~45%)** — đúng 100% cám cá thật và hành động cân đo, nhưng không có bố cục hai bàn tay vốc cám viên như mẫu khách thích.

- **Khuyên dùng & Gợi ý xử lý cho Ô 4 (Vòng 2):**
  - Nếu chọn ngay trong kho mở không cần ghi công: chọn **Ứng viên 1 (Pexels `7781984` — hai tay cầm tô inox đầy hạt viên)** vì hạt gần giống cám cá nổi hơn và không sợ bị soi là viên nén gỗ như `Pellets hand.jpg` (Ứng viên 2).
  - **Phương án khuyên dùng tốt nhất (rất dễ thực hiện, giống mẫu 100%):** **Tự chụp 1 ảnh hai bàn tay vốc đầy cám viên cá/tôm thật** ngay trên miệng bao cám (gấp mép che nhãn hiệu bao) — chỉ mất vài phút, chi phí gần như bằng 0, 100% bản quyền của dự án và đúng hệt cảm giác gần gũi khách muốn.

---

### 6.5. Tóm tắt Vòng 2 — So sánh độ giống mẫu & khuyến nghị chốt ảnh

| Ô chức năng | Ứng viên khuyên dùng từ kho mở | Giấy phép | Ghi công ở trang Giấy phép? | Mức khớp ảnh mẫu của khách | Gợi ý thực tế nếu muốn giống mẫu 100% |
| --- | --- | --- | --- | --- | --- |
| 1. **Chẩn đoán bệnh** | ***MatsyaDx-BD*** (`Bacterial Red Disease`) *(hoặc **TigerShrimpBD** `WSSV` bản gốc nếu chọn tôm)* | **CC BY 4.0** | **Có** (1 dòng ngắn) | **Rất cao (~85–90%)** | Khả thi dùng luôn từ bộ *MatsyaDx-BD* / *TigerShrimpBD*; hoặc xin phép tác giả ảnh mẫu / tự chụp cá-tôm bệnh tại ao |
| 2. **Màu nước ao** | **`File:Paddlewheel Aerator at a Catfish Farm- Boligee, AL (Greene County).jpg`** *(đối chiếu `File:Nuôi tôm công nghiệp.jpg` của `vi:User:Goodmorninghpvn`)* | **CC0 1.0** *(Nuôi tôm công nghiệp: CC BY 3.0)* | **Không** *(Có, nếu chọn ảnh VN)* | **Cao (~80–85%)** | Đủ dùng ngay nếu kiểm tra trực quan thấy nước xanh rõ; hoặc **tự chụp 1 tấm tại ao tôm VN đang chạy quạt** (rất nhanh) |
| 3. **Hướng dẫn cho ăn** | **Chưa có ảnh mở khớp sát mẫu** *(dùng tạm: Pexels `12250553` — WIERZBA PH)* | **Pexels License** | **Không** | **Thấp–Trung bình (~45–50%)** | **Nên tự chụp tại ao lót bạt VN** (góc sau lưng/nghiêng rải cám, không lộ mặt) hoặc **xin phép tác giả ảnh mẫu** |
| 4. **Tính lượng ăn** | **Pexels `7781984`** *(RDNE Stock project — hai tay cầm tô đầy viên thức ăn; dự phòng `File:Pellets hand.jpg` PD nhưng gốc là viên nén gỗ)* | **Pexels License** *(Pellets hand: PD)* | **Không** | **Khá (~70%)** | **Rất nên tự chụp** (hai tay vốc đầy cám viên cá/tôm thật trên miệng bao che logo — mất 2 phút, giống mẫu 100%) |
