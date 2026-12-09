# Kho Bệnh & Vấn Đề Sức Khoẻ Thuỷ Sản Bổ Sung Tại Việt Nam (Đợt 2 — Nghiên Cứu Mở Rộng Cho `src/catalog.js`)

> **Mục tiêu:** Bổ sung thêm **50 bệnh và vấn đề sức khoẻ phổ biến** tại Việt Nam (không trùng lặp với 54 bệnh đã có trong `.phoi-hop/danh-sach-benh.txt` và `src/catalog.js`), nâng tổng quy mô kho tri thức từ **54 bệnh lên 104 bệnh**.
>
> **Phạm vi loài phủ sóng:** Mở rộng sâu cho các loài đã có (`tom-the`, `tom-su`, `ca-tra`, `ca-ro-phi`, `ca-chep`, `tram-co`, `ca-mu`, `ca-chem`, `ca-bop`, `oc-buou`, `oc-huong`, `ech`, `cua-bien`) và bổ sung **8 loài/nhóm loài nuôi phổ biến tại Việt Nam** (`tom-cang-xanh`, `ca-loc`, `ca-tre`, `ca-me`, `ca-dieu-hong`, `ca-keo`, `luon`, `ngheu-so`), phủ đủ cả 5 nhóm tác nhân: **Virus, Vi khuẩn, Nấm, Ký sinh trùng, Môi trường-dinh dưỡng** (bao gồm khí độc NH₃/NO₂⁻/H₂S, thiếu oxy cấp tính, sốc pH/độ mặn/nhiệt độ, tảo độc/sụp tảo, bệnh bọt khí, gan nhiễm mỡ/độc tố nấm mốc).
>
> **Lưu ý kiểm duyệt chuyên môn & pháp lý:**
> 1. **Tuân thủ danh mục thuốc thú y thuỷ sản Việt Nam:** Toàn bộ hướng xử lý (`protocol`) tuân thủ **Thông tư 10/2016/TT-BNNPTNT** và các văn bản sửa đổi, bổ sung của Bộ NN&PTNT. **Tuyệt đối không khuyến nghị** bất kỳ hoạt chất/nhóm chất cấm nào trong nuôi trồng thuỷ sản (*Chloramphenicol, Nitrofuran/Furazolidone, nhóm Fluoroquinolones như Enrofloxacin/Ciprofloxacin/Flumequine, Malachite green, Trichlorfon/Dipterex, Cypermethrin, Deltamethrin, Trifluralin, Gentian Violet, Metronidazole/Nitroimidazole*...).
> 2. **Nguyên tắc `protocol` an toàn (không ghi liều thuốc cụ thể):** Theo đúng yêu cầu đợt bổ sung, mục `protocol` chỉ nêu **hướng xử lý tổng quát** (ngừng/giảm ăn, quản lý nước, sục khí, sát trùng môi trường, bổ sung dinh dưỡng/vi sinh, gửi mẫu xét nghiệm, và chỉ sử dụng kháng sinh/thuốc thú y được phép khi có kết quả kháng sinh đồ hoặc chỉ định của cán bộ thú y, tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch). **Không ghi liều thuốc/hoá chất cụ thể** để tránh rủi ro áp dụng sai theo cỡ cá/độ mặn/pH từng ao.
> 3. **Khuôn dữ liệu tương thích `src/catalog.js`:** Mỗi bệnh được trình bày bằng khối JSON chuẩn với đầy đủ trường: `id` (không dấu, gạch nối), `name`, `agent`, `group` (chuẩn 5 giá trị: `Virus`, `Vi khuẩn`, `Nấm`, `Ký sinh trùng`, `Môi trường-dinh dưỡng`), `species`, `severity` (3 mức: `Rất nguy hiểm`, `Nguy hiểm`, `Trung bình`), `summary`, `symptoms` (3–5 dấu hiệu **nhìn thấy được bằng mắt thường** phục vụ nhận diện lâm sàng/AI qua ảnh), `causes`, `protocol`, `prevention`, `productIds` (chỉ tham chiếu các mã đã có trong `products` của `src/catalog.js`), kèm dẫn chiếu nguồn khoa học uy tín ngay dưới mỗi bệnh.

---

## Đề Xuất Bổ Sung Loài Mới & Mở Rộng `species` Cho Danh Mục Cũ (Chưa Sửa Code)

### 1. Đề xuất thêm 8 loài/nhóm loài mới vào `SPECIES` và `GROUPS` trong `src/catalog.js`

```js
// Bổ sung vào SPECIES:
"tom-cang-xanh": "Tôm càng xanh",
"ca-loc": "Cá lóc",
"ca-tre": "Cá trê",
"ca-me": "Cá mè (mè trắng, mè hoa)",
"ca-dieu-hong": "Cá điêu hồng",
"ca-keo": "Cá kèo",
"luon": "Lươn đồng",
"ngheu-so": "Nghêu, sò huyết",

// Đề xuất cập nhật GROUPS:
// - Nhóm "ca" -> subgroup "ca-nuoc-ngot": bổ sung "ca-loc", "ca-tre", "ca-me", "ca-dieu-hong"
// - Nhóm "ca" -> subgroup "ca-nuoc-man" (cá biển, cá nước lợ): bổ sung "ca-keo"
// - Nhóm "tom": bổ sung "tom-cang-xanh"
// - Nhóm mới "luon": { id: "luon", name: "Lươn", subgroups: [{ id: "luon", name: "Lươn đồng", species: ["luon"] }] }
// - Nhóm mới "nhuyen-the": { id: "nhuyen-the", name: "Nghêu, sò", subgroups: [{ id: "ngheu-so", name: "Nghêu, sò huyết", species: ["ngheu-so"] }] }
```

### 2. Đề xuất mở rộng trường `species` cho các bệnh đã có trong `src/catalog.js` (tránh tạo bản ghi trùng)

- `xuat-huyet` (*Aeromonas hydrophila*): mở rộng thêm `"ca-loc"`, `"ca-dieu-hong"`, `"ca-me"`.
- `lien-cau-khuan` (*Streptococcus agalactiae*): mở rộng thêm `"ca-dieu-hong"` (rất phổ biến trên cá điêu hồng nuôi lồng bè ĐBSCL).
- `benh-tilv-ca-ro-phi` (TiLV): mở rộng thêm `"ca-dieu-hong"`.
- `trung-banh-xe` (*Trichodina*): mở rộng thêm `"ca-chep"`, `"tram-co"`, `"ca-me"`, `"ca-dieu-hong"`, `"ca-loc"`, `"ca-tre"`, `"ca-keo"`.
- `nam-thuy-mi` (*Saprolegnia*): mở rộng thêm `"ca-chep"`, `"tram-co"`, `"ca-me"`, `"ca-dieu-hong"`, `"ca-loc"`, `"ca-tre"`, `"luon"`.
- `san-la-don-chu-ca-ngot` & `trung-qua-dua-ca-ngot`: mở rộng thêm `"ca-me"`, `"ca-dieu-hong"`, `"ca-loc"`, `"ca-tre"`.
- `thoi-mang-vi-khuan` (*Flavobacterium columnare*): mở rộng thêm `"ca-dieu-hong"`, `"ca-loc"`, `"ca-me"`.

---

## Phần 1: Bảng Tóm Tắt 50 Bệnh & Vấn Đề Sức Khoẻ Bổ Sung

### 1.1. Phân bố theo nhóm tác nhân (50 bệnh mới)

| Nhóm tác nhân (`group`) | Số lượng bổ sung | Tỷ lệ |
| :--- | :---: | :---: |
| **Vi khuẩn** | 19 | 38% |
| **Môi trường-dinh dưỡng** | 15 | 30% |
| **Ký sinh trùng** | 8 | 16% |
| **Virus** | 4 | 8% |
| **Nấm** | 4 | 8% |
| **Tổng cộng** | **50** | **100%** |

### 1.2. Danh sách chi tiết 50 bệnh bổ sung mới (0 trùng với 54 bệnh cũ)

| STT | Mã bệnh (`id`) | Tên bệnh | Nhóm (`group`) | Mức độ (`severity`) | Loài chính (`species`) | Nguồn |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `benh-mo-duc-tpd-tom` | Bệnh mờ đục hậu ấu trùng (TPD / tôm thuỷ tinh) | Vi khuẩn | Rất nguy hiểm | `tom-the` | `[N2][N7][N13]` |
| 2 | `benh-virus-anh-kim-div1` | Bệnh virus ánh kim (DIV1) | Virus | Rất nguy hiểm | `tom-the`, `tom-cang-xanh` | `[N2][N3][N13]` |
| 3 | `benh-dom-den-tom` | Bệnh đốm đen, ăn mòn vỏ trên tôm | Vi khuẩn | Trung bình | `tom-the`, `tom-su` | `[N7][N9]` |
| 4 | `benh-do-than-vi-khuan-tom` | Bệnh đỏ thân, hoại tử phụ bộ do vi khuẩn trên tôm | Vi khuẩn | Nguy hiểm | `tom-the`, `tom-su` | `[N4][N7][N9]` |
| 5 | `benh-nam-dong-tien-fusarium-tom` | Bệnh nấm đồng tiền, nấm mang (Fusarium) trên tôm | Nấm | Nguy hiểm | `tom-the`, `tom-su` | `[N4][N7][N9]` |
| 6 | `benh-nam-au-trung-lagenidium-tom` | Bệnh nấm ấu trùng (Lagenidium) trên tôm giống | Nấm | Rất nguy hiểm | `tom-the`, `tom-su` | `[N4][N8][N9]` |
| 7 | `benh-rot-cuc-thit-dinh-vo-tom` | Bệnh rớt cục thịt, lột xác dính vỏ trên tôm | Môi trường-dinh dưỡng | Nguy hiểm | `tom-the`, `tom-su` | `[N2][N7][N9]` |
| 8 | `benh-trang-duoi-duc-co-mrnv-tom-cang-xanh` | Bệnh trắng đuôi, đục cơ (MrNV/XSV) ở tôm càng xanh | Virus | Rất nguy hiểm | `tom-cang-xanh` | `[N3][N4][N9]` |
| 9 | `benh-duc-co-vi-khuan-lactococcus-tom-cang-xanh` | Bệnh đục cơ do vi khuẩn Lactococcus ở tôm càng xanh | Vi khuẩn | Nguy hiểm | `tom-cang-xanh` | `[N7][N9]` |
| 10 | `benh-dom-nau-hoai-tu-vo-tom-cang-xanh` | Bệnh đốm nâu, ăn mòn vỏ ở tôm càng xanh | Vi khuẩn | Nguy hiểm | `tom-cang-xanh` | `[N4][N7][N9]` |
| 11 | `benh-phong-mang-dong-voi-tom-cang-xanh` | Bệnh phồng mang do giáp xác ký sinh ở tôm càng xanh | Ký sinh trùng | Trung bình | `tom-cang-xanh` | `[N4][N9]` |
| 12 | `benh-vang-da-ca-tra` | Bệnh vàng da, vàng thịt ở cá tra | Môi trường-dinh dưỡng | Nguy hiểm | `ca-tra` | `[N7][N9]` |
| 13 | `benh-phu-dau-suong-bong-hoi-ca-tra` | Bệnh phù đầu, trương bóng hơi ở cá tra | Vi khuẩn | Nguy hiểm | `ca-tra` | `[N7][N9]` |
| 14 | `benh-bao-tu-soi-myxobolus-ca-ngot` | Bệnh bào tử sợi (bào nang trắng mang Myxobolus) | Ký sinh trùng | Nguy hiểm | `ca-tra`, `ca-chep`, `tram-co`, `ca-me` | `[N6][N9]` |
| 15 | `benh-francisella-ca-ro-phi` | Bệnh đốm trắng nội tạng (Francisellosis) ở cá rô phi, điêu hồng | Vi khuẩn | Rất nguy hiểm | `ca-ro-phi`, `ca-dieu-hong` | `[N6][N9][N14]` |
| 16 | `benh-xuat-huyet-edwardsiella-ca-ro-phi` | Bệnh xuất huyết, lồi mắt do Edwardsiella ở cá rô phi, điêu hồng | Vi khuẩn | Nguy hiểm | `ca-ro-phi`, `ca-dieu-hong` | `[N6][N9]` |
| 17 | `benh-trung-loa-ken-epistylis-ca-ngot` | Bệnh trùng loa kèn (đốm trắng sùi da) ở cá nước ngọt | Ký sinh trùng | Trung bình | `ca-ro-phi`, `ca-dieu-hong`, `ca-tra`, `ca-loc` | `[N6][N9]` |
| 18 | `dom-trang-noi-tang-ca-loc` | Bệnh đốm trắng nội tạng (gan thận mủ) ở cá lóc | Vi khuẩn | Rất nguy hiểm | `ca-loc` | `[N7][N9][N14]` |
| 19 | `hoi-chung-lo-loet-eus-ca-ngot` | Hội chứng lở loét (EUS) do nấm ở cá nước ngọt | Nấm | Rất nguy hiểm | `ca-loc`, `ca-tre`, `ca-chep`, `tram-co` | `[N2][N3][N6][N15]` |
| 20 | `benh-nam-mang-branchiomyces-ca-ngot` | Bệnh nấm mang (thối mang do nấm) ở cá nước ngọt | Nấm | Nguy hiểm | `ca-loc`, `ca-chep`, `tram-co`, `ca-me`, `ca-tra` | `[N6][N9]` |
| 21 | `benh-ran-ca-nuoc-ngot-argulus` | Bệnh rận cá (trùng hình đĩa Argulus) ở cá nước ngọt | Ký sinh trùng | Trung bình | `ca-chep`, `tram-co`, `ca-me`, `ca-loc` | `[N6][N9]` |
| 22 | `benh-dom-do-pseudomonas-ca-ngot` | Bệnh đốm đỏ, xù vảy do Pseudomonas ở cá trắm, chép, mè | Vi khuẩn | Nguy hiểm | `tram-co`, `ca-chep`, `ca-me` | `[N6][N12]` |
| 23 | `benh-san-day-bothriocephalus-ca-ngot` | Bệnh sán dây đường ruột ở cá chép, trắm, mè | Ký sinh trùng | Trung bình | `ca-chep`, `tram-co`, `ca-me` | `[N4][N6]` |
| 24 | `benh-virus-xuan-svc-ca-chep` | Bệnh xuất huyết mùa xuân (SVC) ở cá chép, mè, trắm | Virus | Rất nguy hiểm | `ca-chep`, `ca-me`, `tram-co` | `[N3][N6]` |
| 25 | `benh-nut-so-ca-tre` | Bệnh nứt sọ, vỡ sọ ở cá trê | Môi trường-dinh dưỡng | Nguy hiểm | `ca-tre` | `[N2][N9]` |
| 26 | `benh-trang-da-tuot-nhot-ca-tre` | Bệnh trắng da, tuột nhớt, thối đuôi ở cá trê | Vi khuẩn | Nguy hiểm | `ca-tre` | `[N2][N9]` |
| 27 | `benh-chuong-bung-xuat-huyet-ca-tre` | Bệnh chướng bụng, xuất huyết râu ở cá trê | Vi khuẩn | Nguy hiểm | `ca-tre` | `[N2][N9]` |
| 28 | `benh-xuat-huyet-do-bung-luon` | Bệnh xuất huyết, đỏ bụng, sưng hậu môn ở lươn | Vi khuẩn | Rất nguy hiểm | `luon` | `[N2][N9]` |
| 29 | `benh-lo-loet-thoi-duoi-luon` | Bệnh lở loét, thối đuôi, trắng thân ở lươn | Vi khuẩn | Nguy hiểm | `luon` | `[N2][N9]` |
| 30 | `benh-giun-tron-duong-ruot-luon` | Bệnh giun tròn, nội ký sinh đường ruột ở lươn | Ký sinh trùng | Trung bình | `luon` | `[N9]` |
| 31 | `benh-sot-nong-cuon-bay-luon` | Bệnh sốt nóng, ngóc đầu cuộn bầy ở lươn | Môi trường-dinh dưỡng | Nguy hiểm | `luon` | `[N2][N9]` |
| 32 | `benh-xuat-huyet-lien-cau-khuan-ca-keo` | Bệnh xuất huyết (đỏ thân) do liên cầu khuẩn ở cá kèo | Vi khuẩn | Rất nguy hiểm | `ca-keo` | `[N9][N11]` |
| 33 | `benh-lo-loet-rot-nhot-ca-keo` | Bệnh lở loét, rớt nhớt, thối đuôi ở cá kèo | Vi khuẩn | Nguy hiểm | `ca-keo` | `[N9]` |
| 34 | `benh-chuong-bung-duong-ruot-ca-keo` | Bệnh chướng bụng, đường ruột ở cá kèo | Vi khuẩn | Nguy hiểm | `ca-keo` | `[N9]` |
| 35 | `benh-phu-thung-bong-nuoc-ech` | Bệnh phù thũng, tích nước dưới da (bóng nước) ở ếch | Môi trường-dinh dưỡng | Nguy hiểm | `ech` | `[N2][N9][N12]` |
| 36 | `benh-giun-san-duong-ruot-ech` | Bệnh giun sán, ký sinh trùng đường ruột ở ếch | Ký sinh trùng | Trung bình | `ech` | `[N9][N12]` |
| 37 | `benh-run-chan-ngu-mcrv-cua-bien` | Bệnh run chân, ngủ lịm (Reovirus MCRV) ở cua biển | Virus | Rất nguy hiểm | `cua-bien` | `[N7][N9][N13]` |
| 38 | `benh-dom-nau-an-mon-vo-cua-bien` | Bệnh đốm nâu, rỉ sắt, ăn mòn vỏ mai ở cua biển | Vi khuẩn | Trung bình | `cua-bien` | `[N7][N9]` |
| 39 | `benh-soc-nuoc-phen-ph-oc-buou` | Bệnh sốc nước, ngộ độc phèn và pH thấp ở ốc bươu | Môi trường-dinh dưỡng | Nguy hiểm | `oc-buou` | `[N2][N6]` |
| 40 | `benh-phong-mang-ao-noi-dau-oc-huong` | Bệnh phồng màng áo, ngộ độc đáy cát ở ốc hương | Môi trường-dinh dưỡng | Nguy hiểm | `oc-huong` | `[N8][N10]` |
| 41 | `benh-ky-sinh-perkinsus-ngheu-so` | Bệnh ký sinh trùng Perkinsus ở nghêu, sò huyết | Ký sinh trùng | Rất nguy hiểm | `ngheu-so` | `[N2][N3][N7][N9]` |
| 42 | `benh-hoai-tu-vibrio-soc-nhiet-ngheu-so` | Bệnh hoại tử mô do Vibrio và sốc nhiệt – độ mặn ở nghêu, sò huyết | Vi khuẩn | Rất nguy hiểm | `ngheu-so` | `[N7][N9]` |
| 43 | `ngo-doc-khi-doc-nh3` | Ngộ độc khí độc Amoniac (NH₃) ở tôm, cá | Môi trường-dinh dưỡng | Rất nguy hiểm | `tom-the`, `tom-su`, `tom-cang-xanh`, `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-loc`, `ca-tre`, `ca-chep`, `tram-co`, `luon` | `[N2][N4][N9]` |
| 44 | `ngo-doc-khi-doc-no2` | Ngộ độc khí độc Nitrit (NO₂⁻ — bệnh máu nâu) ở tôm, cá | Môi trường-dinh dưỡng | Rất nguy hiểm | `tom-the`, `tom-su`, `tom-cang-xanh`, `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-loc`, `ca-chep`, `tram-co` | `[N2][N4][N9]` |
| 45 | `ngo-doc-khi-doc-h2s` | Ngộ độc khí độc Hydro sunfua (H₂S) ở tôm, cá, lươn, cua | Môi trường-dinh dưỡng | Rất nguy hiểm | `tom-the`, `tom-su`, `tom-cang-xanh`, `ca-tra`, `ca-keo`, `luon`, `cua-bien` | `[N2][N4][N9]` |
| 46 | `thieu-oxy-hoa-tan-cap-tinh` | Thiếu oxy hoà tan cấp tính (nổi đầu, ngạt thở) ở tôm, cá | Môi trường-dinh dưỡng | Rất nguy hiểm | `tom-the`, `tom-su`, `tom-cang-xanh`, `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-chep`, `tram-co`, `ca-me`, `ca-mu`, `ca-chem`, `ca-bop` | `[N2][N4][N9]` |
| 47 | `soc-moi-truong-ph-do-man-nhiet-do` | Sốc môi trường (sốc pH, độ mặn, nhiệt độ) ở tôm, cá | Môi trường-dinh dưỡng | Nguy hiểm | `tom-the`, `tom-su`, `tom-cang-xanh`, `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-loc`, `ca-keo`, `ca-mu`, `ca-chem`, `ca-bop` | `[N2][N4][N9]` |
| 48 | `ngo-doc-tao-doc-sup-tao` | Ngộ độc tảo độc (tảo lam, tảo giáp, tảo mắt) và sụp tảo | Môi trường-dinh dưỡng | Nguy hiểm | `tom-the`, `tom-su`, `tom-cang-xanh`, `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-chep`, `tram-co`, `ca-me` | `[N2][N7][N9]` |
| 49 | `benh-bot-khi-tom-ca` | Bệnh bọt khí (Gas Bubble Disease) ở tôm, cá giống | Môi trường-dinh dưỡng | Nguy hiểm | `tom-the`, `tom-su`, `tom-cang-xanh`, `ca-tra`, `ca-ro-phi`, `ca-chep`, `tram-co` | `[N4][N6][N9]` |
| 50 | `benh-gan-nhiem-mo-doc-to-nam-moc` | Bệnh gan nhiễm mỡ và ngộ độc độc tố nấm mốc (Aflatoxin) ở cá | Môi trường-dinh dưỡng | Nguy hiểm | `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-loc`, `ca-tre`, `ca-chep`, `tram-co` | `[N4][N7][N9]` |

---

## Phần 2: Chi Tiết 50 Bệnh & Vấn Đề Sức Khoẻ (Khối JSON Chuẩn `src/catalog.js`)

### 2.1. Nhóm Tôm Nước Lợ (`tom-the`, `tom-su`) — 7 bệnh mới

#### 1. Bệnh mờ đục hậu ấu trùng (TPD / tôm thuỷ tinh)
```json
{
  "id": "benh-mo-duc-tpd-tom",
  "name": "Bệnh mờ đục hậu ấu trùng (TPD / tôm thuỷ tinh)",
  "agent": "Vi khuẩn Vibrio parahaemolyticus mang gen độc tố Vhvp (chủng độc lực cao mới nổi)",
  "group": "Vi khuẩn",
  "species": ["tom-the"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh mới nổi nguy hiểm ở giai đoạn hậu ấu trùng (PL4–PL12) và tôm mới thả ao ương, làm gan tuỵ và đường ruột mất màu trở nên trong suốt như thuỷ tinh, gây chết 80–100% chỉ trong 1–3 ngày.",
  "symptoms": [
    "Thân tôm giống nhợt nhạt, trong suốt bất thường như thuỷ tinh khi soi dưới ánh sáng",
    "Gan tuỵ teo nhỏ, mất sắc tố vàng nâu chuyển sang trắng nhợt hoặc gần như trong suốt",
    "Đường ruột rỗng hoàn toàn không có thức ăn, tôm giảm bơi và chìm xuống đáy bể/ao ương",
    "Hao hụt tăng đột biến chỉ sau 24–72 giờ từ khi phát hiện dấu hiệu đầu tiên"
  ],
  "causes": [
    "Tôm giống nhiễm mầm bệnh từ trại sản xuất giống hoặc thức ăn tươi sống (Artemia, tảo, giun nhiều tơ) chưa kiểm dịch",
    "Nước ương và dụng cụ trại giống không được khử trùng triệt để giữa các đợt ương",
    "Nhiệt độ nước cao và mật độ ương dày làm vi khuẩn độc lực nhân lên nhanh"
  ],
  "protocol": [
    "Cách ly ngay bể ương hoặc ao gièo có tôm nghi nhiễm TPD, tuyệt đối không xả nước trực tiếp ra môi trường chung.",
    "Lấy mẫu tôm gửi phòng xét nghiệm thú y/viện nghiên cứu để xác định bằng PCR (phân biệt với AHPND và các bệnh đường ruột sớm).",
    "Nếu tỷ lệ hao hụt cao ở giai đoạn tôm giống mới thả: tiêu huỷ ổ dịch, khử trùng nước và dụng cụ bằng hoá chất sát trùng được phép theo hướng dẫn của cơ quan thú y địa phương trước khi xả thải.",
    "Với ao/bể lân cận chưa có dấu hiệu bệnh: siết chặt an toàn sinh học, tăng sục khí, giảm mật độ cho ăn tạm thời, bổ sung men vi sinh và tăng cường sức đề kháng bằng Vitamin C, Beta-glucan."
  ],
  "prevention": [
    "Chỉ mua tôm giống tại cơ sở uy tín, có kết quả xét nghiệm âm tính với TPD, AHPND, WSSV và EHP",
    "Kiểm dịch và khử trùng kỹ nguồn nước cấp, ao ương và thức ăn tươi sống trước khi sử dụng",
    "Vệ sinh, sát trùng toàn bộ dụng cụ ương nuôi riêng biệt cho từng bể/ao để tránh lây nhiễm chéo"
  ],
  "productIds": ["chlorine-70", "iodine-90", "men-vi-sinh-nuoc", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N7]`, `[N13]`.

#### 2. Bệnh virus ánh kim (DIV1)
```json
{
  "id": "benh-virus-anh-kim-div1",
  "name": "Bệnh virus ánh kim (DIV1)",
  "agent": "Virus ánh kim giáp xác Decapod Iridescent Virus 1 (DIV1 — họ Iridoviridae)",
  "group": "Virus",
  "species": ["tom-the", "tom-cang-xanh"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus nguy hiểm có thể lây trên cả tôm thẻ chân trắng và tôm càng xanh, gây tổn thương mô tạo máu và gan tuỵ, tỷ lệ chết luỹ tích có thể lên tới 80% nếu xâm nhập ao nuôi.",
  "symptoms": [
    "Tôm bơi lờ đờ, mất định hướng rồi chìm xuống đáy ao, bỏ ăn nhanh",
    "Thân tôm thẻ thường chuyển màu hơi đỏ nhạt, vỏ mềm, đường ruột rỗng",
    "Gan tuỵ teo nhỏ, chuyển màu vàng nhạt hoặc trắng bệch",
    "Ở tôm càng xanh thường thấy vùng tam giác trắng đục đặc trưng ở gốc chủy đầu ngực"
  ],
  "causes": [
    "Con giống mang mầm bệnh hoặc không rõ nguồn gốc kiểm dịch",
    "Cho ăn thức ăn tươi sống (giun nhiều tơ, giáp xác tạp, nhuyễn thể) chưa qua kiểm dịch hoặc xử lý nhiệt",
    "Nuôi ghép hoặc lấy chung nguồn nước giữa ao tôm thẻ và ao tôm càng xanh, cua, còng hoang dã mang virus"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị; lập tức khoanh vùng cách ly ao bệnh, không cấp thoát nước sang ao khác và báo cơ quan thú y địa phương.",
    "Lấy mẫu tôm sống có dấu hiệu bệnh gửi xét nghiệm PCR khẳng định DIV1.",
    "Nếu tôm đã đạt cỡ thương phẩm: thu hoạch sớm để giảm thiệt hại; trường hợp tôm nhỏ chết nhiều cần khử trùng toàn bộ nước ao bằng hoá chất sát trùng được phép theo hướng dẫn thú y trước khi xả bỏ.",
    "Ao lân cận chưa nhiễm: tăng cường an toàn sinh học, ổn định môi trường, bổ sung Vitamin C và Beta-glucan vào khẩu phần để nâng cao đề kháng."
  ],
  "prevention": [
    "Kiểm dịch PCR âm tính DIV1 đối với tôm giống và đàn tôm bố mẹ trước khi thả",
    "Không sử dụng thức ăn tươi sống chưa qua xử lý nhiệt hoặc chưa xét nghiệm sạch bệnh",
    "Rào lưới chắn giáp xác hoang dã, không nuôi ghép tôm thẻ với tôm càng xanh trong cùng hệ thống nước"
  ],
  "productIds": ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N3]`, `[N13]`.

#### 3. Bệnh đốm đen, ăn mòn vỏ trên tôm
```json
{
  "id": "benh-dom-den-tom",
  "name": "Bệnh đốm đen, ăn mòn vỏ trên tôm",
  "agent": "Vi khuẩn phân giải kitin (Vibrio spp., Aeromonas spp., Pseudomonas spp.) kết hợp tổn thương vỏ",
  "group": "Vi khuẩn",
  "species": ["tom-the", "tom-su"],
  "severity": "Trung bình",
  "summary": "Xuất hiện các đốm hoặc mảng màu nâu đen trên vỏ thân, phụ bộ và đuôi do vi khuẩn ăn mòn lớp kitin và phản ứng tạo sắc tố melanin, làm giảm mạnh giá trị thương phẩm và gây chết rải rác khi nhiễm nặng.",
  "symptoms": [
    "Trên vỏ đầu ngực, các đốt bụng, chân bơi hoặc đuôi có nhiều chấm hay mảng đen sậm không đều",
    "Râu tôm bị gãy ngắn, đuôi và chân bò mòn cụt có viền nâu đen",
    "Vết đốm đen ăn sâu vào lớp vỏ kitin, bề mặt vỏ thô ráp, tôm khó lột xác",
    "Tôm giảm ăn, hoạt động yếu, dễ chết rải rác khi môi trường đáy ao xấu"
  ],
  "causes": [
    "Mật độ nuôi quá dày làm tôm va chạm, cắn nhau gây trầy xước vỏ",
    "Đáy ao tích tụ nhiều bùn đen, chất hữu cơ, khí độc NH₃ và H₂S tạo điều kiện cho vi khuẩn ăn mòn vỏ phát triển",
    "Tôm thiếu khoáng chất và Vitamin C khiến vỏ mỏng, lâu hồi phục sau lột xác"
  ],
  "protocol": [
    "Kiểm tra các chỉ tiêu nước và nền đáy; tăng cường siphon đáy, thay một phần nước sạch đã lắng lọc nếu có điều kiện.",
    "Sát trùng nước ao bằng chế phẩm sát trùng được phép để giảm mật độ vi khuẩn ăn mòn vỏ, sau đó cấy lại men vi sinh xử lý nước và đáy.",
    "Bổ sung khoáng tạt và kích thích tôm lột xác đồng loạt để loại bỏ lớp vỏ cũ mang đốm đen (khi sức khoẻ tôm còn đảm bảo).",
    "Trộn Vitamin C, khoáng ăn và men tiêu hoá vào thức ăn để hỗ trợ tái tạo vỏ mới; chỉ cân nhắc kháng sinh được phép theo kháng sinh đồ và hướng dẫn thú y nếu bội nhiễm toàn thân nặng."
  ],
  "prevention": [
    "Duy trì mật độ thả hợp lý, hạn chế kéo lưới hoặc gây xây xát cơ học cho tôm",
    "Siphon đáy định kỳ, dùng men vi sinh giữ nền đáy sạch và kiểm soát mật độ Vibrio",
    "Bổ sung định kỳ khoáng chất và Vitamin C giúp vỏ tôm chắc khoẻ, lột xác đều"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-day", "khoang-tat", "khoang-an", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 4. Bệnh đỏ thân, hoại tử phụ bộ do vi khuẩn trên tôm
```json
{
  "id": "benh-do-than-vi-khuan-tom",
  "name": "Bệnh đỏ thân, hoại tử phụ bộ do vi khuẩn trên tôm",
  "agent": "Vi khuẩn Vibrio spp. (V. harveyi, V. alginolyticus, V. parahaemolyticus) gây nhiễm trùng huyết",
  "group": "Vi khuẩn",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Nhiễm khuẩn toàn thân do Vibrio làm thân và các phụ bộ tôm chuyển đỏ hồng, đuôi phồng rộp hoặc cụt dần, dễ nhầm với bệnh đốm trắng WSSV nhưng không có đốm trắng dưới vỏ.",
  "symptoms": [
    "Thân tôm, chân bơi và quạt đuôi chuyển màu hồng nhạt đến đỏ sậm nhưng không xuất hiện đốm trắng tròn dưới vỏ đầu ngực",
    "Phụ bộ (râu, chân bò, đuôi) bị sưng, phồng rộp hoặc mòn cụt dần",
    "Gan tuỵ sưng hoặc nhạt màu, đường ruột ít thức ăn hoặc rỗng",
    "Tôm bơi lờ đờ tấp mé bờ, giảm ăn rõ rệt và chết rải rác tăng dần"
  ],
  "causes": [
    "Mật độ vi khuẩn Vibrio trong nước và bùn đáy ao tăng cao vượt ngưỡng an toàn",
    "Tôm bị stress kéo dài do thời tiết nắng nóng, mưa lớn, sụp tảo hoặc thiếu oxy đáy",
    "Xây xát cơ học sau kéo lưới, san thưa mở đường cho vi khuẩn xâm nhập vào máu"
  ],
  "protocol": [
    "Lấy mẫu xét nghiệm PCR để loại trừ bệnh đốm trắng (WSSV) và hội chứng Taura (TSV) trước khi quyết định hướng xử lý.",
    "Giảm lượng thức ăn tạm thời, tăng cường quạt khí và siphon loại bỏ chất thải, tôm yếu/chết đáy ao.",
    "Sát trùng nước ao bằng chế phẩm được phép để hạ mật độ Vibrio, sau đó cấy lại men vi sinh phân huỷ hữu cơ.",
    "Bổ sung bổ gan, Vitamin C, Beta-glucan và men tiêu hoá vào thức ăn; trường hợp nặng cần làm kháng sinh đồ và dùng kháng sinh được phép theo hướng dẫn của cán bộ thú y, tuân thủ thời gian ngưng thuốc."
  ],
  "prevention": [
    "Kiểm soát chặt mật độ vi khuẩn Vibrio định kỳ trong nước ao nuôi",
    "Duy trì màu nước, pH, kiềm và oxy hoà tan ổn định, tránh để tảo tàn đột ngột",
    "Cải tạo phơi đáy kỹ trước vụ và sử dụng men vi sinh định kỳ"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-nuoc", "bo-gan-plus", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

#### 5. Bệnh nấm đồng tiền, nấm mang (Fusarium) trên tôm
```json
{
  "id": "benh-nam-dong-tien-fusarium-tom",
  "name": "Bệnh nấm đồng tiền, nấm mang (Fusarium) trên tôm",
  "agent": "Nấm sợi Fusarium spp. (chủ yếu Fusarium solani, Fusarium moniliforme)",
  "group": "Nấm",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Nấm phát triển thành từng mảng tròn màu trắng xám bám dày trên bạt ao, ống oxy (nấm đồng tiền) và xâm nhập mang, vỏ, đường ruột tôm khi tôm ăn phải mảng nấm bong tróc, gây đen mang, phân trắng và hao hụt kéo dài.",
  "symptoms": [
    "Trên bạt bờ ao, vỉ oxy và giá thể nổi nhiều mảng bám hình tròn như đồng tiền màu trắng ngà, xám hoặc nâu xanh, có mùi tanh đặc trưng",
    "Mang tôm chuyển màu nâu đen cục bộ, có vết tổn thương đen ở gốc chân hoặc khớp vỏ",
    "Đường ruột tôm đứt khúc, trống rỗng hoặc kèm phân lỏng, phân trắng do ngộ độc độc tố nấm",
    "Tôm ăn yếu, chậm lớn, ốp thân và chết rải rác nhất là sau khi lột xác"
  ],
  "causes": [
    "Ao bạt tích tụ nhiều chất hữu cơ, màng sinh học bám thành bạt, vệ sinh bạt không triệt để giữa các vụ",
    "Nước ao độ mặn cao, nhiều chất lơ lửng và ít thay nước",
    "Chà rửa mảng nấm trực tiếp trong ao đang nuôi làm bào tử nấm phát tán mạnh và tôm ăn phải"
  ],
  "protocol": [
    "Tuyệt đối không chà mạnh các mảng nấm đồng tiền trực tiếp xuống nước khi đang có tôm trong ao vì sẽ làm bào tử nấm lan rộng và tôm ăn phải gây ngộ độc ruột.",
    "Vớt bỏ nhẹ nhàng mảng nấm nổi, tăng cường siphon đáy và thay một phần nước sạch đã xử lý.",
    "Sử dụng chế phẩm sát trùng/diệt nấm được phép lưu hành trong thuỷ sản theo hướng dẫn kỹ thuật, sau đó cấy lại men vi sinh liều tăng cường để cạnh tranh dinh dưỡng trên bề mặt bạt.",
    "Trộn bổ gan, men tiêu hoá và Vitamin C vào thức ăn để hỗ trợ giải độc gan tuỵ và phục hồi đường ruột tôm."
  ],
  "prevention": [
    "Sau mỗi vụ nuôi: vệ sinh sạch bạt, xử lý vôi/sát trùng bề mặt bạt và phơi nắng kỹ để diệt triệt để bào tử nấm",
    "Hạn chế dư thừa thức ăn, siphon đáy hàng ngày và định kỳ đánh men vi sinh làm sạch nhớt bạt",
    "Giữ độ trong và hàm lượng oxy hoà tan ổn định, tránh để chất hữu cơ bám dày trên thiết bị quạt khí"
  ],
  "productIds": ["iodine-90", "bkc-80", "men-vi-sinh-day", "bo-gan-plus", "men-tieu-hoa"]
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

#### 6. Bệnh nấm ấu trùng (Lagenidium) trên tôm giống
```json
{
  "id": "benh-nam-au-trung-lagenidium-tom",
  "name": "Bệnh nấm ấu trùng (Lagenidium) trên tôm giống",
  "agent": "Nấm thuỷ sinh Oomycetes (Lagenidium callinectes, Sirolpidium spp., Haliphthoros spp.)",
  "group": "Nấm",
  "species": ["tom-the", "tom-su"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh nấm nguy hiểm bậc nhất ở giai đoạn ấu trùng (Zoea, Mysis) và hậu ấu trùng mới chuyển giai đoạn, sợi nấm phát triển rất nhanh lấp đầy khoang thân làm tôm giống chết hàng loạt trong 1–2 ngày.",
  "symptoms": [
    "Tôm giống bơi yếu, lơ lửng gần đáy bể, mất phản xạ hướng sáng và ngừng bắt mồi",
    "Cơ thể ấu trùng chuyển màu trắng đục bất thường, các phụ bộ dính bẩn và co cứng",
    "Quan sát qua kính lúp hoặc kính hiển vi thấy mạng lưới sợi nấm trong suốt lan dày trong cơ thịt và phần phụ",
    "Tỷ lệ chết tăng rất nhanh, có thể mất trắng cả bể ương chỉ trong 24–48 giờ"
  ],
  "causes": [
    "Tôm mẹ hoặc trứng mang bào tử nấm truyền dọc sang ấu trùng",
    "Nguồn nước biển cấp vào trại giống không được lọc và khử trùng kỹ",
    "Mật độ ương quá cao, nhiều thức ăn dư thừa và xác lột không được vệ sinh sạch"
  ],
  "protocol": [
    "Cách ly ngay bể ương có dấu hiệu nhiễm nấm, dùng riêng vợt, ống siphon và dụng cụ để tránh lây sang các bể khác.",
    "Loại bỏ ổ bệnh nặng nếu tỷ lệ nhiễm quá cao để bảo vệ toàn trại giống; khử trùng toàn bộ nước bể và thiết bị bằng chất sát trùng được phép trước khi xả bỏ.",
    "Tuyệt đối không sử dụng Trifluralin hay Malachite green vì là hoá chất cấm trong nuôi trồng thuỷ sản tại Việt Nam.",
    "Với các bể chưa nhiễm hoặc nghi ngờ rất nhẹ: thay nước sạch đã khử trùng kỹ, giảm thức ăn dư và tham khảo cán bộ kỹ thuật trại giống về biện pháp xử lý nước bằng chế phẩm được phép."
  ],
  "prevention": [
    "Rửa trứng và sát trùng Nauplius đúng quy trình kỹ thuật bằng chế phẩm được phép trước khi thả bể ương",
    "Xử lý nước cấp trại giống qua hệ thống lắng lọc, UV/Ozone và kiểm tra vi sinh định kỳ",
    "Khử trùng triệt để bể ương, đường ống khí và dụng cụ giữa các đợt sản xuất giống"
  ],
  "productIds": ["iodine-90", "chlorine-70", "men-vi-sinh-nuoc"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N4]`, `[N8]`, `[N9]`.

#### 7. Bệnh rớt cục thịt, lột xác dính vỏ trên tôm
```json
{
  "id": "benh-rot-cuc-thit-dinh-vo-tom",
  "name": "Bệnh rớt cục thịt, lột xác dính vỏ trên tôm",
  "agent": "Rối loạn lột xác do thiếu khoáng chất (Ca, Mg, K), độ kiềm thấp, sốc môi trường hoặc khí độc đáy ao",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Tôm không thể thoát hoàn toàn khỏi lớp vỏ cũ khi lột xác (dính vỏ ở đầu ngực, chân hoặc đuôi), bị suy kiệt và chết chìm đáy theo từng đợt lột xác (thường gọi là rớt cục thịt).",
  "symptoms": [
    "Vỏ cũ vẫn dính chặt ở vùng đầu ngực, chân bơi hoặc đốt đuôi sau khi tôm lột xác",
    "Thấy nhiều tôm chết mềm nhũn, vỏ nhăn nheo hoặc mất một phần thân (do đồng loại ăn) tập trung ở khu vực gom thải/rốn ao",
    "Tôm còn sống yếu ớt, màu vỏ xỉn, râu và chân dễ gãy, giảm sức ăn sau mỗi chu kỳ lột",
    "Thường bùng phát mạnh vào ban đêm, ngày rằm/mùng một hoặc sau mưa lớn kéo dài"
  ],
  "causes": [
    "Hàm lượng khoáng hoà tan (Canxi, Magie, Kali) và độ kiềm nước quá thấp, đặc biệt ở ao nuôi độ mặn thấp",
    "Thiếu oxy hoà tan ở tầng đáy vào ban đêm khi tôm lột xác cần nhu cầu oxy tăng gấp đôi",
    "Sốc pH, sốc độ mặn sau mưa lớn hoặc tôm bị nhiễm ký sinh bám vỏ/khí độc đáy ao cao làm cản trở quá trình tách vỏ"
  ],
  "protocol": [
    "Đo ngay pH, độ kiềm, độ mặn, oxy đáy và khí độc NH₃/NO₂⁻/H₂S để xác định yếu tố gây sốc.",
    "Tăng cường chạy quạt nước và sục khí đáy tối đa vào ban đêm và rạng sáng; rải oxy viên cấp cứu nếu oxy hoà tan thấp.",
    "Bón vôi Dolomite ổn định pH, nâng độ kiềm về ngưỡng thích hợp và tạt khoáng tổng hợp giàu Ca, Mg, K vào buổi tối trong nhiều ngày liên tiếp.",
    "Siphon loại bỏ xác tôm chết đáy ao ngay để tránh ô nhiễm nước và lây nhiễm khuẩn cơ hội; trộn thêm khoáng ăn và Vitamin C vào thức ăn."
  ],
  "prevention": [
    "Theo dõi độ kiềm, pH và khoáng định kỳ hàng tuần, chủ động bổ sung khoáng trước và trong các chu kỳ lột xác",
    "Giữ oxy tầng đáy luôn đầy đủ, đặc biệt từ nửa đêm đến sáng sớm",
    "Quản lý tốt nền đáy, không để rong nhớt bám vỏ làm cản trở quá trình lột xác"
  ],
  "productIds": ["khoang-tat", "khoang-an", "voi-dolomite", "oxy-vien", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N7]`, `[N9]`.

---

### 2.2. Nhóm Tôm Càng Xanh (`tom-cang-xanh`) — 4 bệnh mới

#### 8. Bệnh trắng đuôi, đục cơ (MrNV/XSV) ở tôm càng xanh
```json
{
  "id": "benh-trang-duoi-duc-co-mrnv-tom-cang-xanh",
  "name": "Bệnh trắng đuôi, đục cơ (MrNV/XSV) ở tôm càng xanh",
  "agent": "Macrobrachium rosenbergii nodavirus (MrNV) kết hợp virus vệ tinh Extra Small Virus (XSV)",
  "group": "Virus",
  "species": ["tom-cang-xanh"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus nguy hiểm nhất trên tôm càng xanh ở giai đoạn ấu trùng, hậu ấu trùng và tôm giống mới thả; cơ bụng và đuôi chuyển trắng sữa đục rồi lan ra toàn thân, có thể gây chết tới 100% đàn trong 2–5 ngày.",
  "symptoms": [
    "Phần cơ ở đốt bụng cuối và đuôi chuyển từ trong suốt sang màu trắng đục như sữa",
    "Vùng trắng đục lan dần từ đuôi lên toàn bộ cơ bụng và phần đầu ngực, đuôi có thể hoại tử cụt dần",
    "Một số con xuất hiện hiện tượng phồng đầu ngực hoặc nổi bóng nước bất thường",
    "Tôm bơi lờ đờ, mất thăng bằng, bỏ ăn và chết hàng loạt rất nhanh ở giai đoạn giống"
  ],
  "causes": [
    "Lây truyền dọc từ tôm bố mẹ mang virus MrNV/XSV sang ấu trùng",
    "Lây truyền ngang qua nguồn nước, dụng cụ trại giống hoặc ăn phải xác tôm bệnh",
    "Môi trường ương nuôi biến động mạnh (nhiệt độ, độ mặn, pH) kích hoạt bệnh bùng phát"
  ],
  "protocol": [
    "Hiện chưa có thuốc đặc trị virus MrNV/XSV; cách ly ngay bể ương hoặc ao giống có tôm bệnh, không xả nước trực tiếp ra kênh rạch chung.",
    "Lấy mẫu tôm gửi phòng xét nghiệm để chẩn đoán chính xác bằng RT-PCR (phân biệt với đục cơ do vi khuẩn Lactococcus hoặc sốc môi trường).",
    "Nếu tỷ lệ hao hụt cao ở giai đoạn giống: tiêu huỷ đàn bệnh, khử trùng triệt để nước ao/bể và toàn bộ dụng cụ bằng chất sát trùng được phép theo hướng dẫn cơ quan thú y.",
    "Với ao nuôi lân cận chưa nhiễm: tăng cường sục khí, giữ môi trường ổn định, bổ sung Vitamin C và Beta-glucan vào thức ăn để nâng sức đề kháng."
  ],
  "prevention": [
    "Sàng lọc RT-PCR âm tính với MrNV và XSV đối với cả tôm bố mẹ và tôm giống trước khi thả nuôi",
    "Áp dụng quy trình an toàn sinh học nghiêm ngặt tại trại giống, dùng riêng dụng cụ cho từng bể",
    "Ổn định nhiệt độ, pH và độ mặn trong suốt giai đoạn ương và mới thả giống"
  ],
  "productIds": ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N3]`, `[N4]`, `[N9]`.

#### 9. Bệnh đục cơ do vi khuẩn Lactococcus ở tôm càng xanh
```json
{
  "id": "benh-duc-co-vi-khuan-lactococcus-tom-cang-xanh",
  "name": "Bệnh đục cơ do vi khuẩn Lactococcus ở tôm càng xanh",
  "agent": "Vi khuẩn Gram dương Lactococcus garvieae (trước đây gọi là Enterococcus seriolicida)",
  "group": "Vi khuẩn",
  "species": ["tom-cang-xanh"],
  "severity": "Nguy hiểm",
  "summary": "Thường gặp trên tôm càng xanh giai đoạn nuôi thịt (tôm lớn) vào mùa nắng nóng hoặc giao mùa, làm cơ thân đục trắng, gan tuỵ sưng nhợt và gây chết rải rác kéo dài.",
  "symptoms": [
    "Cơ phần bụng và đuôi tôm chuyển màu trắng đục mờ, mất độ trong bình thường nhưng tiến triển chậm hơn so với virus MrNV",
    "Tôm kém ăn, phản xạ chậm chạp, bò tấp mé bờ hoặc nằm im dưới đáy ao",
    "Gan tuỵ sưng to hoặc chuyển màu vàng nhợt, cơ thịt mềm nhão",
    "Tôm chết rải rác kéo dài nhiều ngày, tăng mạnh khi nhiệt độ nước cao hoặc sau mưa lớn"
  ],
  "causes": [
    "Nước ao ô nhiễm hữu cơ, ít thay nước, nhiệt độ nước cao kéo dài trong mùa nắng nóng",
    "Mật độ nuôi dày, thiếu giá thể trú ẩn làm tôm cắn nhau gây vết thương cho vi khuẩn xâm nhập",
    "Thức ăn kém chất lượng hoặc môi trường pH, oxy biến động mạnh làm giảm miễn dịch của tôm"
  ],
  "protocol": [
    "Gửi mẫu tôm xét nghiệm phân biệt với bệnh trắng đuôi do virus MrNV và làm kháng sinh đồ nếu cần thiết.",
    "Giảm lượng thức ăn, vớt bỏ ngay tôm yếu/chết để tránh lây lan do tập tính ăn đồng loại.",
    "Thay một phần nước sạch, tăng cường quạt khí và sát trùng nước ao bằng chế phẩm được phép, sau đó cấy lại men vi sinh xử lý đáy.",
    "Trộn Vitamin C, bổ gan và men tiêu hoá vào thức ăn; trường hợp nhiễm nặng có thể cân nhắc sử dụng kháng sinh được phép theo kết quả kháng sinh đồ và chỉ định của cán bộ thú y, tuân thủ thời gian ngưng thuốc."
  ],
  "prevention": [
    "Giữ mực nước ao đủ sâu vào mùa nắng nóng để tránh sốc nhiệt, bố trí đủ giá thể trú ẩn cho tôm lột xác",
    "Quản lý mật độ nuôi hợp lý và không cho ăn dư thừa gây thối đáy",
    "Định kỳ dùng men vi sinh làm sạch đáy ao và bổ sung Vitamin C, khoáng chất"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-day", "bo-gan-plus", "vitamin-c-25", "men-tieu-hoa"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 10. Bệnh đốm nâu, ăn mòn vỏ ở tôm càng xanh
```json
{
  "id": "benh-dom-nau-hoai-tu-vo-tom-cang-xanh",
  "name": "Bệnh đốm nâu, ăn mòn vỏ ở tôm càng xanh",
  "agent": "Vi khuẩn phân giải kitin (Aeromonas spp., Vibrio spp., Pseudomonas spp., Benekea spp.)",
  "group": "Vi khuẩn",
  "species": ["tom-cang-xanh"],
  "severity": "Nguy hiểm",
  "summary": "Xuất hiện các vết đốm nâu đến đen ăn mòn lớp vỏ kitin ở càng, râu, đuôi và thân tôm càng xanh, làm tôm mất giá trị thương phẩm, khó lột xác và dễ chết do bội nhiễm.",
  "symptoms": [
    "Trên vỏ giáp đầu ngực, các đốt bụng, càng lớn và quạt đuôi xuất hiện các đốm hoặc mảng màu nâu rỉ sắt đến đen",
    "Càng, chân bò và râu bị ăn mòn, gãy cụt đầu mút, có viền thâm đen quanh vết loét",
    "Vết ăn mòn nặng có thể thủng lớp vỏ làm lộ phần cơ bên dưới dễ bội nhiễm nấm và vi khuẩn",
    "Tôm giảm ăn, hoạt động yếu, khó lột xác và dễ bị con khoẻ hơn tấn công"
  ],
  "causes": [
    "Mật độ nuôi dày, thiếu chà/giá thể trú ẩn khiến tôm càng xanh (vốn có tập tính lãnh thổ cao) đánh nhau gây trầy xước vỏ và gãy càng",
    "Nền đáy ao hoặc ruộng tôm-lúa tích tụ nhiều bùn hữu cơ, chất thải thối rữa",
    "Sát thương cơ học khi kéo lưới san thưa, thu tỉa không cẩn thận"
  ],
  "protocol": [
    "Cải thiện chất lượng nước bằng cách thay một phần nước sạch đã lắng lọc và tăng cường sục khí.",
    "Sát trùng nước ao bằng chế phẩm sát trùng được phép để giảm mật độ vi khuẩn phân giải kitin, sau đó cấy lại men vi sinh xử lý đáy.",
    "Bổ sung khoáng tạt để hỗ trợ tôm lột xác, thay lớp vỏ tổn thương; trộn thêm Vitamin C và khoáng ăn vào thức ăn.",
    "Bổ sung thêm giá thể trú ẩn (bó chà, lưới, ống nhựa) và hạn chế kéo lưới xáo trộn đàn tôm trong giai đoạn đang bệnh."
  ],
  "prevention": [
    "Thả mật độ vừa phải, bố trí nhiều giá thể trú ẩn và phân cỡ hợp lý để giảm tôm cắn nhau",
    "Sên vét, phơi đáy ao kỹ trước vụ nuôi và duy trì men vi sinh đáy định kỳ",
    "Thao tác nhẹ nhàng khi kiểm tra, thu tỉa để tránh làm trầy xước vỏ và gãy càng"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-day", "khoang-tat", "khoang-an", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

#### 11. Bệnh phồng mang do giáp xác ký sinh ở tôm càng xanh
```json
{
  "id": "benh-phong-mang-dong-voi-tom-cang-xanh",
  "name": "Bệnh phồng mang do giáp xác ký sinh ở tôm càng xanh",
  "agent": "Giáp xác chân đều họ Bopyridae ký sinh trong khoang mang (Probopyrus spp., như Probopyrus buitendijki)",
  "group": "Ký sinh trùng",
  "species": ["tom-cang-xanh"],
  "severity": "Trung bình",
  "summary": "Giáp xác ký sinh bám trong một bên khoang mang làm vỏ đầu ngực tôm càng xanh phồng lệch rõ rệt, chèn ép tơ mang, hút dịch máu khiến tôm còi cọc, chậm lớn và giảm giá bán.",
  "symptoms": [
    "Một bên vỏ giáp đầu ngực phồng to bất thường, nhìn rõ khối u lệch hẳn so với bên còn lại",
    "Khi vạch nắp mang bên bị phồng thấy một cá thể ký sinh màu trắng ngà hoặc vàng xám bám chặt trên tơ mang",
    "Tôm còi cọc, chậm phát triển hơn hẳn đàn cùng lứa, thịt kém chắc",
    "Tôm dễ mệt, nổi đầu hoặc dạt bờ khi hàm lượng oxy hoà tan trong ao giảm"
  ],
  "causes": [
    "Cấp nước trực tiếp từ sông, rạch tự nhiên không qua lưới lọc mịn mang theo vật chủ trung gian (giáp xác chân chèo copepod) và ấu trùng ký sinh",
    "Thu gom tôm giống đánh bắt tự nhiên hoặc tôm giống từ nguồn không kiểm soát kỹ",
    "Ao nuôi ít cải tạo, tồn lưu vật chủ trung gian và tôm tép hoang dã mang mầm bệnh"
  ],
  "protocol": [
    "Hiện chưa có thuốc diệt trực tiếp giáp xác bopyrid an toàn trong ao thương phẩm mà không ảnh hưởng đến tôm nuôi; tuyệt đối không dùng hoá chất diệt giáp xác bị cấm (Trichlorfon, Cypermethrin, Deltamethrin).",
    "Vớt loại bỏ những con tôm bị phồng mang nặng khi kiểm tra sàng ăn hoặc thu tỉa để giảm nguồn phát tán ấu trùng ký sinh trong ao.",
    "Tăng cường sục khí để bù đắp khả năng hô hấp bị suy giảm và bổ sung dinh dưỡng (Vitamin C, khoáng chất) hỗ trợ đàn tôm khoẻ tăng trưởng.",
    "Sau khi kết thúc vụ nuôi: tháo cạn, vét bùn, bón vôi và phơi đáy ao kỹ để cắt đứt vòng đời vật chủ trung gian."
  ],
  "prevention": [
    "Lọc kỹ nước cấp qua túi lọc vải mịn nhiều lớp để ngăn giáp xác chân chèo và tép tạp vào ao",
    "Chọn mua tôm giống sản xuất nhân tạo sạch bệnh, kiểm tra kỹ không bị phồng mang trước khi thả",
    "Cải tạo, diệt tạp và khử trùng ao triệt để giữa các vụ nuôi"
  ],
  "productIds": ["chlorine-70", "voi-dolomite", "vitamin-c-25", "khoang-an"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N4]`, `[N9]`.

---

### 2.3. Nhóm Cá Tra (`ca-tra`) — 3 bệnh mới

#### 12. Bệnh vàng da, vàng thịt ở cá tra
```json
{
  "id": "benh-vang-da-ca-tra",
  "name": "Bệnh vàng da, vàng thịt ở cá tra",
  "agent": "Rối loạn gan mật và tán huyết do nội ký sinh trùng đường mật, nhiễm khuẩn thứ cấp, độc tố nấm mốc thức ăn hoặc khí độc đáy ao",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra"],
  "severity": "Nguy hiểm",
  "summary": "Sắc tố mật tích tụ trong máu và mô làm da bụng, vây, mắt và cơ thịt cá tra chuyển màu vàng nghệ; không chỉ gây hao hụt mà còn làm cá bị loại khỏi tiêu chuẩn chế biến xuất khẩu phi lê trắng.",
  "symptoms": [
    "Vùng da bụng, gốc các vây, viền mắt và niêm mạc miệng chuyển sang màu vàng nhạt đến vàng nghệ rõ rệt",
    "Khi mổ khám thấy cơ thịt ngả vàng, mỡ nội tạng vàng sậm, túi mật sưng to và ống dẫn mật có thể tắc hoặc viêm",
    "Gan cá đổi màu vàng nhạt, bở hoặc sưng bất thường; mang nhợt màu",
    "Cá giảm ăn, bơi lờ đờ gần mặt nước và chết rải rác kéo dài"
  ],
  "causes": [
    "Nội ký sinh trùng (sán lá, giun tròn, thích bào tử trùng) làm tắc nghẽn và viêm ống dẫn mật",
    "Lạm dụng kháng sinh kéo dài gây tổn thương tế bào gan nặng hoặc dùng thức ăn chứa sắc tố carotenoid cao, thức ăn bị ôi dầu, nhiễm độc tố nấm mốc",
    "Nền đáy ao ô nhiễm nặng tích tụ khí độc NH₃, H₂S và tảo độc nở hoa gây suy giảm chức năng gan mật"
  ],
  "protocol": [
    "Ngừng ngay các loại kháng sinh đang sử dụng (nếu có) để giảm gánh nặng cho gan; kiểm tra lại chất lượng thức ăn, loại bỏ lô thức ăn ẩm mốc hoặc ôi dầu.",
    "Thu mẫu cá kiểm tra ký sinh trùng đường mật/nội tạng và vi khuẩn tại cơ sở chuyên môn để xử lý đúng nguyên nhân gốc.",
    "Cải thiện mạnh môi trường nước: thay nước sạch định kỳ, hút bùn đáy, sử dụng Zeolite và men vi sinh xử lý đáy để giảm khí độc.",
    "Trộn các chế phẩm hỗ trợ chức năng gan mật (Sorbitol, Methionine, Betaine), Vitamin C và men tiêu hoá vào thức ăn để hỗ trợ phục hồi tế bào gan và thải sắc tố mật."
  ],
  "prevention": [
    "Không lạm dụng kháng sinh bừa bãi; định kỳ bổ sung sản phẩm bổ gan và giải độc gan trong quá trình nuôi",
    "Bảo quản thức ăn nơi khô thoáng, kiểm tra chất lượng nguyên liệu không ẩm mốc, không chứa sắc tố vàng cao",
    "Quản lý tốt nền đáy, kiểm soát khí độc và tẩy xổ nội ký sinh trùng định kỳ theo khuyến cáo kỹ thuật"
  ],
  "productIds": ["bo-gan-plus", "vitamin-c-25", "men-tieu-hoa", "men-vi-sinh-day", "zeolite-hat"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 13. Bệnh phù đầu, trương bóng hơi ở cá tra
```json
{
  "id": "benh-phu-dau-suong-bong-hoi-ca-tra",
  "name": "Bệnh phù đầu, trương bóng hơi ở cá tra",
  "agent": "Vi khuẩn cơ hội (Aeromonas spp., Edwardsiella spp.) kết hợp rối loạn áp suất khí và stress môi trường nước ô nhiễm",
  "group": "Vi khuẩn",
  "species": ["ca-tra"],
  "severity": "Nguy hiểm",
  "summary": "Thường xảy ra trên cá tra giai đoạn giống lớn và cá thịt nuôi mật độ cao khi thời tiết giao mùa; cá sưng phù vùng đầu, bụng phồng căng nổi ngửa mất thăng bằng không lặn xuống được.",
  "symptoms": [
    "Vùng đầu và quanh mắt cá sưng phù bất thường, mắt có thể lồi nhẹ hoặc xuất huyết",
    "Bụng cá phồng căng, cá bơi nghiêng hoặc nổi lờ đờ sát mặt nước không tự lặn xuống đáy được",
    "Khi mổ khám thấy bóng hơi căng phồng quá mức, thành bóng hơi xuất huyết đỏ hoặc có dịch đục, xoang bụng tích dịch",
    "Cá bỏ ăn, tấp mé bờ và chết rải rác tăng mạnh vào thời điểm giao mùa hoặc nắng nóng gay gắt"
  ],
  "causes": [
    "Nước ao nuôi ô nhiễm hữu cơ nặng, phân tầng nhiệt độ và khí độc đáy ao cao",
    "Vi khuẩn xâm nhập gây viêm nhiễm hệ tuần hoàn và bóng hơi sau khi cá bị sốc môi trường hoặc xây xát khi kéo lưới",
    "Cho ăn dư thừa, thức ăn kém tiêu hoá làm rối loạn tiêu hoá kết hợp bội nhiễm vi khuẩn"
  ],
  "protocol": [
    "Giảm mạnh lượng thức ăn hoặc tạm ngưng cho ăn trong 1–2 ngày đầu; vớt bỏ cá chết để tránh ô nhiễm nước.",
    "Thay dần một phần nước sạch từ nguồn nước đã lắng lọc, tăng cường sục khí/quạt nước để phá phân tầng nước.",
    "Sát trùng nước ao bằng chế phẩm được phép, sau đó cấy lại men vi sinh phân huỷ hữu cơ và giảm khí độc đáy.",
    "Gửi mẫu cá làm kháng sinh đồ; nếu xác định nhiễm khuẩn nặng thì sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuân thủ thời gian ngưng thuốc), kết hợp bổ gan, men tiêu hoá và Vitamin C."
  ],
  "prevention": [
    "Quản lý mật độ nuôi phù hợp, thay nước định kỳ và hút bùn đáy để giảm tải hữu cơ",
    "Tránh kéo lưới, đánh bắt gây sốc trong những ngày nắng gắt hoặc giao mùa",
    "Bổ sung định kỳ Vitamin C, men tiêu hoá và chế phẩm hỗ trợ gan để tăng sức đề kháng"
  ],
  "productIds": ["bkc-80", "iodine-90", "men-vi-sinh-day", "bo-gan-plus", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 14. Bệnh bào tử sợi (bào nang trắng mang Myxobolus)
```json
{
  "id": "benh-bao-tu-soi-myxobolus-ca-ngot",
  "name": "Bệnh bào tử sợi (bào nang trắng mang Myxobolus)",
  "agent": "Thích bào tử trùng ngành Myxozoa (Myxobolus spp., Henneguya spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-tra", "ca-chep", "tram-co", "ca-me"],
  "severity": "Nguy hiểm",
  "summary": "Ký sinh trùng tạo ra các bào nang tròn màu trắng đục như hạt gạo bám trên tơ mang, da, gốc vây hoặc nội tạng, làm cá khó thở, gầy yếu và gây hao hụt lớn ở giai đoạn cá giống.",
  "symptoms": [
    "Trên tơ mang xuất hiện nhiều hạt/bào nang màu trắng đục kích thước 0,5–3 mm (trông như hạt gạo hoặc hạt tấm, khác với đốm li ti đều của trùng quả dưa)",
    "Nắp mang cá sưng phồng, khép không kín, tơ mang nhợt màu hoặc hoại tử xung quanh bào nang",
    "Một số loài còn tạo khối u trắng nhỏ trên da, quanh miệng, hốc mắt hoặc trong cơ thịt, thận",
    "Cá thường xuyên nổi đầu đớp khí, bơi lờ đờ, gầy yếu và chết rải rác tăng dần ở cá giống"
  ],
  "causes": [
    "Đáy ao nhiều bùn tích tụ là nơi sinh sống của giun ít tơ (Tubifex) — vật chủ trung gian bắt buộc phát tán bào tử ký sinh",
    "Không tẩy dọn, sên vét và phơi đáy ao kỹ giữa các vụ nuôi",
    "Thả mật độ dày, nguồn nước cấp mang theo bào tử từ ao bệnh hoặc thuỷ vực tự nhiên"
  ],
  "protocol": [
    "Bào nang Myxobolus có lớp vỏ bảo vệ rất dày nên hoá chất tạt thông thường khó diệt triệt để bào tử bên trong bào nang; trọng tâm là cắt nguồn lây, cải thiện môi trường và ngăn bội nhiễm vi khuẩn.",
    "Vớt bỏ ngay cá bệnh nặng và cá chết đem tiêu huỷ xa ao để ngăn bào tử giải phóng trở lại nền đáy.",
    "Tăng cường sục khí cứu cá khó thở, sát trùng nước bằng chế phẩm được phép để ngăn vi khuẩn xâm nhập vào các vết vỡ bào nang trên mang.",
    "Bổ sung Vitamin C, Beta-glucan và khoáng chất vào thức ăn nâng sức đề kháng; tham khảo cán bộ thú y thuỷ sản về chế phẩm hỗ trợ diệt ký sinh được phép theo thực tế ao nuôi."
  ],
  "prevention": [
    "Cải tạo ao triệt để trước mỗi vụ: tháo cạn, sên vét sạch lớp bùn đáy, bón vôi và phơi khô nứt đáy để tiêu diệt giun ít tơ (vật chủ trung gian)",
    "Kiểm tra kỹ cá giống (đặc biệt phần mang) trước khi thả, không lấy giống từ ao có tiền sử bệnh",
    "Quản lý tốt nền đáy bằng men vi sinh và tránh thả mật độ quá dày"
  ],
  "productIds": ["diet-ky-sinh", "iodine-90", "voi-dolomite", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N6]`, `[N9]`.

---

### 2.4. Nhóm Cá Rô Phi & Cá Điêu Hồng (`ca-ro-phi`, `ca-dieu-hong`) — 3 bệnh mới

#### 15. Bệnh đốm trắng nội tạng (Francisellosis) ở cá rô phi, điêu hồng
```json
{
  "id": "benh-francisella-ca-ro-phi",
  "name": "Bệnh đốm trắng nội tạng (Francisellosis) ở cá rô phi, điêu hồng",
  "agent": "Vi khuẩn nội bào Francisella noatunensis subsp. orientalis (Fno)",
  "group": "Vi khuẩn",
  "species": ["ca-ro-phi", "ca-dieu-hong"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh nhiễm khuẩn nội bào nguy hiểm thường bùng phát mạnh vào mùa lạnh hoặc thời điểm giao mùa ở cả ao đất và lồng bè; đặc trưng bởi rất nhiều nốt u hạt trắng trên lá lách và thận, rất dễ nhầm với liên cầu khuẩn hoặc Edwardsiella.",
  "symptoms": [
    "Bên ngoài cá có thể sậm màu, bơi lờ đờ tách đàn, giảm ăn; một số con lồi mắt, phù đầu hoặc xuất huyết nhẹ quanh gốc vây",
    "Mổ khám thấy lá lách và thận sưng rất to, trên bề mặt chi chít các nốt trắng xám (u hạt) kích thước 0,5–2 mm",
    "Gan cá biến màu tái nhợt hoặc có chấm trắng rải rác, mang nhợt màu do thiếu máu",
    "Cá chết lai rai kéo dài rồi tăng mạnh thành hàng loạt khi nhiệt độ nước hạ thấp hoặc dao động lớn"
  ],
  "causes": [
    "Nhiệt độ nước giảm thấp vào mùa đông/giao mùa (đặc biệt khoảng 20–25 °C) là điều kiện lý tưởng để vi khuẩn Fno bùng phát",
    "Con giống mang mầm bệnh ở thể ẩn không biểu hiện triệu chứng",
    "Mật độ nuôi lồng bè hoặc ao đất quá dày, chất lượng nước kém gây stress kéo dài"
  ],
  "protocol": [
    "Gửi mẫu cá sống có dấu hiệu bệnh đến phòng xét nghiệm chẩn đoán PCR để phân biệt chính xác với bệnh liên cầu khuẩn (Streptococcus) và virus TiLV.",
    "Giảm lượng thức ăn, vớt bỏ cá chết và cá yếu hàng ngày để hạn chế lây lan qua đường nước.",
    "Tăng cường sục khí, sát trùng nước ao (hoặc treo túi sát trùng nơi đầu dòng với lồng bè) bằng chế phẩm được phép.",
    "Vì là vi khuẩn nội bào khó điều trị dứt điểm, chỉ sử dụng kháng sinh được phép theo kết quả kháng sinh đồ và chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc), đồng thời bổ sung Vitamin C, Beta-glucan và bổ gan."
  ],
  "prevention": [
    "Chọn mua cá giống khoẻ từ trại giống kiểm soát tốt bệnh Francisellosis và TiLV",
    "Chủ động giảm mật độ thả, nâng mực nước giữ ấm ao và tăng cường bổ sung Vitamin C, Beta-glucan trước đợt lạnh/giao mùa",
    "Vệ sinh lồng lưới thông thoáng, cải tạo ao kỹ giữa các vụ nuôi"
  ],
  "productIds": ["florfenicol-10", "iodine-90", "vitamin-c-25", "beta-glucan", "bo-gan-plus"]
}
```
*Nguồn tham chiếu:* `[N6]`, `[N9]`, `[N14]`.

#### 16. Bệnh xuất huyết, lồi mắt do Edwardsiella ở cá rô phi, điêu hồng
```json
{
  "id": "benh-xuat-huyet-edwardsiella-ca-ro-phi",
  "name": "Bệnh xuất huyết, lồi mắt do Edwardsiella ở cá rô phi, điêu hồng",
  "agent": "Vi khuẩn Edwardsiella tarda (và Edwardsiella piscicida)",
  "group": "Vi khuẩn",
  "species": ["ca-ro-phi", "ca-dieu-hong"],
  "severity": "Nguy hiểm",
  "summary": "Nhiễm khuẩn toàn thân phổ biến trên cá rô phi và cá điêu hồng nuôi ao và lồng bè khi nước ô nhiễm hữu cơ, gây lồi đục mắt, áp-xe cơ, xuất huyết hậu môn và nốt trắng nội tạng.",
  "symptoms": [
    "Cá bị lồi một hoặc cả hai mắt, giác mạc đục trắng, quanh hốc mắt xuất huyết đỏ",
    "Trên thân xuất hiện vết loét hoặc ổ áp-xe mềm dưới da, khi rạch có dịch đục mùi hôi thối đặc trưng",
    "Bụng cá chướng to tích dịch, hậu môn sưng đỏ lồi ra ngoài, cá bơi mất thăng bằng",
    "Mổ khám thấy gan, thận, lá lách sưng và có thể xuất hiện các đốm trắng nhỏ dạng hoại tử"
  ],
  "causes": [
    "Nước ao hoặc khu vực đặt lồng bè giàu chất hữu cơ, bùn đáy bẩn và nhiệt độ nước cao",
    "Cá bị xây xát trong quá trình sang lồng, phân cỡ hoặc bị ngoại ký sinh trùng tấn công trước đó",
    "Mật độ nuôi cao kết hợp thiếu oxy cục bộ làm cá giảm sức đề kháng"
  ],
  "protocol": [
    "Giảm lượng thức ăn tạm thời, vớt bỏ cá chết và vệ sinh sạch lưới lồng/thay một phần nước sạch đối với ao đất.",
    "Sát trùng môi trường nước bằng chế phẩm được phép và xử lý ngoại ký sinh trùng nếu phát hiện đồng nhiễm.",
    "Lấy mẫu làm kháng sinh đồ và sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y, tuân thủ đúng thời gian ngưng thuốc trước thu hoạch.",
    "Sau đợt điều trị, bổ sung bổ gan, men tiêu hoá và Vitamin C để hỗ trợ phục hồi chức năng gan thận."
  ],
  "prevention": [
    "Giữ chất lượng nước ao sạch, hút bùn định kỳ và vệ sinh lồng bè đảm bảo dòng chảy thông thoáng",
    "Hạn chế tối đa xây xát khi vận chuyển, phân cỡ cá giống",
    "Quản lý thức ăn vừa đủ và tăng cường miễn dịch định kỳ bằng Vitamin C, Beta-glucan"
  ],
  "productIds": ["florfenicol-10", "bkc-80", "iodine-90", "bo-gan-plus", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N6]`, `[N9]`.

#### 17. Bệnh trùng loa kèn (đốm trắng sùi da) ở cá nước ngọt
```json
{
  "id": "benh-trung-loa-ken-epistylis-ca-ngot",
  "name": "Bệnh trùng loa kèn (đốm trắng sùi da) ở cá nước ngọt",
  "agent": "Nguyên sinh động vật có cuống Epistylis spp. (thường bội nhiễm vi khuẩn Aeromonas hydrophila)",
  "group": "Ký sinh trùng",
  "species": ["ca-ro-phi", "ca-dieu-hong", "ca-tra", "ca-loc"],
  "severity": "Trung bình",
  "summary": "Tạo thành các búi trắng đục hoặc xám nhạt sùi lên trên vảy, gốc vây, đầu và nắp mang cá; khi bám dày làm tróc vảy, xuất huyết đỏ xung quanh và mở đường cho vi khuẩn gây lở loét nặng.",
  "symptoms": [
    "Trên da, đầu, nắp mang và các tia vây xuất hiện các mảng hay búi trắng xám dạng sùi, sờ thấy nhám (khác sợi bông mềm dài của nấm thuỷ mi)",
    "Vùng da dưới búi bám thường bị tấy đỏ, tróc vảy hoặc xuất huyết điểm",
    "Cá ngứa ngáy hay cọ thân vào thành lồng/bờ ao, giảm ăn và bơi lờ đờ",
    "Khi bội nhiễm vi khuẩn, các điểm trắng nhanh chóng chuyển thành vết loét đỏ gây hao hụt rải rác"
  ],
  "causes": [
    "Nước nuôi giàu chất hữu cơ lơ lửng, mật độ vi khuẩn trong nước cao là nguồn thức ăn cho trùng loa kèn phát triển",
    "Cá bị xây xát vảy, da do vận chuyển, san thưa hoặc cọ xát vào lưới lồng bẩn",
    "Mật độ nuôi dày, ít thay nước hoặc dòng chảy qua lồng bị tắc nghẽn do rong rêu bám lưới"
  ],
  "protocol": [
    "Cải thiện ngay môi trường nước: thay một phần nước sạch (ao đất) hoặc vệ sinh lưới lồng thông thoáng, tăng cường sục khí.",
    "Sử dụng chế phẩm diệt ngoại ký sinh trùng được phép lưu hành trong thuỷ sản theo hướng dẫn kỹ thuật, sau đó sát trùng nước nhẹ để ngăn vi khuẩn Aeromonas bội nhiễm vào vết thương da.",
    "Cấy lại men vi sinh xử lý nước nhằm giảm hàm lượng chất hữu cơ lơ lửng trong ao.",
    "Trộn Vitamin C và Beta-glucan vào thức ăn để hỗ trợ cá mau lành tổn thương da vảy."
  ],
  "prevention": [
    "Giữ nước nuôi sạch, giảm chất hữu cơ lơ lửng bằng men vi sinh định kỳ và quản lý thức ăn hợp lý",
    "Vệ sinh lưới lồng thường xuyên, thao tác nhẹ nhàng tránh trầy xước vảy khi phân cỡ cá",
    "Kiểm tra cá định kỳ và tắm sát trùng đúng kỹ thuật trước khi thả giống"
  ],
  "productIds": ["diet-ky-sinh", "iodine-90", "men-vi-sinh-nuoc", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N6]`, `[N9]`.

---

### 2.5. Nhóm Cá Lóc (`ca-loc`) — 3 bệnh mới

#### 18. Bệnh đốm trắng nội tạng (gan thận mủ) ở cá lóc
```json
{
  "id": "dom-trang-noi-tang-ca-loc",
  "name": "Bệnh đốm trắng nội tạng (gan thận mủ) ở cá lóc",
  "agent": "Vi khuẩn Aeromonas schubertii",
  "group": "Vi khuẩn",
  "species": ["ca-loc"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh nguy hiểm nhất trong nghề nuôi cá lóc thâm canh tại ĐBSCL; gây rất nhiều u hạt trắng như hạt tấm trên gan, thận và lá lách (thường bị nhầm với gan thận mủ cá tra do Edwardsiella ictaluri) và gây hao hụt rất cao.",
  "symptoms": [
    "Cá bơi lờ đờ tách đàn, hay treo mình sát mặt nước hoặc dạt góc ao, giảm ăn rồi bỏ ăn",
    "Da thân chuyển màu sậm đen, có thể xuất hiện các mảng trắng nhạt hoặc vết loét nông trên da và gốc vây",
    "Mổ khám thấy gan, thận và lá lách sưng to, chi chít các đốm trắng nhỏ (u hạt) kích thước 0,5–2 mm",
    "Cá chết rải rác rồi tăng nhanh thành hàng loạt, đặc biệt ở giai đoạn cá giống lớn và cá thịt"
  ],
  "causes": [
    "Nuôi thâm canh mật độ quá cao, ít thay nước làm tích tụ chất hữu cơ và khí độc đáy ao",
    "Cho ăn cá tạp tươi sống chưa xử lý sạch hoặc thức ăn dư thừa gây ô nhiễm nước",
    "Nhiệt độ nước biến động mạnh vào mùa mưa, giao mùa làm cá sốc và giảm miễn dịch"
  ],
  "protocol": [
    "Giảm mạnh lượng thức ăn hoặc tạm ngưng cho ăn trong vài ngày đầu; vớt bỏ ngay cá chết đem tiêu huỷ xa ao.",
    "Lấy mẫu cá bệnh gửi phòng xét nghiệm định danh PCR (Aeromonas schubertii) và làm kháng sinh đồ vì chủng vi khuẩn này thường kháng nhiều loại kháng sinh thông dụng.",
    "Thay một phần nước sạch đã xử lý, tăng sục khí và sát trùng nước ao bằng chế phẩm được phép, sau đó cấy lại men vi sinh xử lý đáy.",
    "Chỉ sử dụng kháng sinh được phép theo đúng kết quả kháng sinh đồ và chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch); kết hợp bổ gan, men tiêu hoá và Vitamin C để hỗ trợ phục hồi."
  ],
  "prevention": [
    "Cải tạo ao kỹ, vét bùn và sát trùng đáy giữa các vụ nuôi; kiểm soát mật độ thả vừa phải",
    "Chuyển sang thức ăn viên công nghiệp chất lượng tốt hoặc xử lý vệ sinh kỹ nguồn thức ăn tươi",
    "Định kỳ thay nước, dùng men vi sinh đáy và bổ sung Vitamin C, Beta-glucan lúc giao mùa"
  ],
  "productIds": ["florfenicol-10", "iodine-90", "bkc-80", "bo-gan-plus", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`, `[N14]`.

#### 19. Hội chứng lở loét (EUS) do nấm ở cá nước ngọt
```json
{
  "id": "hoi-chung-lo-loet-eus-ca-ngot",
  "name": "Hội chứng lở loét (EUS) do nấm ở cá nước ngọt",
  "agent": "Nấm thuỷ sinh Aphanomyces invadans (thường bội nhiễm vi khuẩn Aeromonas hydrophila và ký sinh trùng)",
  "group": "Nấm",
  "species": ["ca-loc", "ca-tre", "ca-chep", "tram-co"],
  "severity": "Rất nguy hiểm",
  "summary": "Dịch bệnh truyền nhiễm nguy hiểm thuộc danh mục giám sát quốc gia (TCVN 8710-14); bào tử nấm đâm sâu vào cơ thịt tạo vết loét sâu đỏ thẫm đến hoại tử lộ xương, nặng nhất ở cá lóc và cá trê vào mùa lạnh, giao mùa.",
  "symptoms": [
    "Giai đoạn đầu xuất hiện các chấm đỏ hoặc mảng xám nhạt trên đầu, thân, gốc vây và đuôi, vảy bong tróc",
    "Giai đoạn nặng phát triển thành vết loét tròn sâu ăn thủng vào cơ thịt, tâm vết loét màu xám đen, viền đỏ sậm, nặng có thể lộ xương",
    "Cá bỏ ăn, bơi lờ đờ sát mặt nước, tách đàn, phản ứng chậm chạp",
    "Bùng phát mạnh vào cuối mùa mưa và mùa lạnh khi nhiệt độ nước hạ thấp và dao động lớn"
  ],
  "causes": [
    "Bào tử nấm Aphanomyces invadans xâm nhập qua các vết xây xát da do kéo lưới, vận chuyển hoặc do ký sinh trùng bám hút",
    "Nước ao ô nhiễm, mưa lớn rửa trôi phèn làm tụt pH đột ngột và nhiệt độ nước xuống thấp",
    "Nguồn nước cấp từ sông rạch có cá tự nhiên đang mang mầm bệnh EUS"
  ],
  "protocol": [
    "Cách ly ao bệnh, tuyệt đối không xả nước ao bệnh trực tiếp ra hệ thống kênh mương chung và báo cơ quan thú y địa phương kiểm tra theo quy trình chẩn đoán EUS.",
    "Vớt bỏ ngay cá bệnh nặng và cá chết đem chôn vôi tiêu huỷ xa nguồn nước để cắt nguồn phát tán bào tử nấm.",
    "Cải thiện môi trường nước: ổn định pH bằng vôi, sát trùng nước ao bằng chế phẩm sát trùng được phép lưu hành; tuyệt đối không dùng Xanh Malachite.",
    "Bổ sung Vitamin C, Beta-glucan và chế phẩm tăng đề kháng vào thức ăn; nếu có bội nhiễm vi khuẩn nặng cần tham khảo cán bộ thú y về hướng xử lý kháng sinh được phép theo kháng sinh đồ và thời gian ngưng thuốc."
  ],
  "prevention": [
    "Cải tạo ao triệt để (tát cạn, vét bùn, bón vôi, phơi đáy) và lọc nước cấp ngăn cá tạp hoang dã mang mầm bệnh",
    "Hạn chế tối đa kéo lưới đánh bắt gây xây xát da vào mùa lạnh/giao mùa",
    "Ổn định pH và kiềm sau các đợt mưa lớn, chủ động phòng ngoại ký sinh trùng để tránh tạo vết thương hở trên da cá"
  ],
  "productIds": ["iodine-90", "bkc-80", "voi-dolomite", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N2]`, `[N3]`, `[N6]`, `[N15]`.

#### 20. Bệnh nấm mang (thối mang do nấm) ở cá nước ngọt
```json
{
  "id": "benh-nam-mang-branchiomyces-ca-ngot",
  "name": "Bệnh nấm mang (thối mang do nấm) ở cá nước ngọt",
  "agent": "Nấm mang Branchiomyces sanguinis và Branchiomyces demigrans",
  "group": "Nấm",
  "species": ["ca-loc", "ca-chep", "tram-co", "ca-me", "ca-tra"],
  "severity": "Nguy hiểm",
  "summary": "Sợi nấm xâm nhập trực tiếp vào mạch máu tơ mang gây tắc mạch và hoại tử tơ mang từng mảng (tạo hình loang lổ đỏ – trắng xám), làm cá ngạt thở cấp tính và chết nhanh trong mùa nắng nóng.",
  "symptoms": [
    "Tơ mang loang lổ xen kẽ vùng đỏ sẫm và vùng trắng bệch hoặc xám nâu (hiện tượng mang vân đá)",
    "Một số đoạn tơ mang bị hoại tử rụng cụt, tiết nhiều nhớt đục và dính cặn bẩn",
    "Cá thường xuyên nổi đầu, đớp khí dồn dập trên mặt nước, tập trung nơi có dòng nước chảy hoặc máy sục khí",
    "Cá bỏ ăn, bơi yếu và chết nhanh vào thời điểm nắng nóng khi hàm lượng hữu cơ ao cao"
  ],
  "causes": [
    "Ao nuôi tích tụ nhiều phân hữu cơ, thức ăn thừa phân huỷ và tảo nở hoa dày đặc",
    "Nhiệt độ nước cao kéo dài kết hợp pH thấp cục bộ và thiếu oxy đáy ao",
    "Không dọn đáy kỹ khiến bào tử nấm tồn lưu từ xác cá bệnh vụ trước phát triển mạnh"
  ],
  "protocol": [
    "Ngừng cho ăn tạm thời để giảm tải chất hữu cơ và giảm nhu cầu tiêu thụ oxy của cá.",
    "Tăng cường sục khí, quạt nước tối đa và thay dần một phần nước sạch giàu oxy để cấp cứu cá đang ngạt thở.",
    "Vớt bỏ cá chết đem tiêu huỷ xa ao; sát trùng nước ao bằng chế phẩm diệt nấm/sát trùng được phép trong thuỷ sản (tuyệt đối không dùng Xanh Malachite), sau đó cấy lại men vi sinh xử lý đáy và nước.",
    "Khi cá bắt đầu ăn lại, trộn Vitamin C và Beta-glucan để hỗ trợ hồi phục mô mang."
  ],
  "prevention": [
    "Không bón phân chuồng tươi chưa ủ hoai xuống ao nuôi cá; quản lý chặt lượng thức ăn tránh dư thừa",
    "Sên vét bùn đáy, bón vôi và phơi khô ao kỹ giữa các vụ nuôi",
    "Duy trì oxy hoà tan đầy đủ và định kỳ sử dụng men vi sinh phân huỷ hữu cơ trong mùa nắng nóng"
  ],
  "productIds": ["iodine-90", "bkc-80", "oxy-vien", "men-vi-sinh-day", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N6]`, `[N9]`.

---

### 2.6. Nhóm Cá Chép, Cá Trắm Cỏ, Cá Mè (`ca-chep`, `tram-co`, `ca-me`) — 4 bệnh mới

#### 21. Bệnh rận cá (trùng hình đĩa Argulus) ở cá nước ngọt
```json
{
  "id": "benh-ran-ca-nuoc-ngot-argulus",
  "name": "Bệnh rận cá (trùng hình đĩa Argulus) ở cá nước ngọt",
  "agent": "Giáp xác ký sinh hình đĩa tròn Argulus spp. (Argulus foliaceus, Argulus japonicus)",
  "group": "Ký sinh trùng",
  "species": ["ca-chep", "tram-co", "ca-me", "ca-loc"],
  "severity": "Trung bình",
  "summary": "Rận cá nhìn thấy rõ bằng mắt thường bám hút máu trên da, vây và khoang miệng cá nước ngọt; gây ngứa ngáy dữ dội, xuất huyết tại điểm chích và mở đường cho vi khuẩn, nấm xâm nhập gây lở loét.",
  "symptoms": [
    "Nhìn thấy bằng mắt thường các con rận dẹt hình đĩa tròn đường kính 3–8 mm, màu trắng trong đến xanh xám bám bò trên da, gốc vây và đầu cá",
    "Tại vị trí rận bám xuất hiện các chấm xuất huyết đỏ, sưng tấy, tróc vảy hoặc vết loét nhỏ",
    "Cá ngứa ngáy dữ dội, hay phóng nhảy lên khỏi mặt nước, cọ mình mạnh vào bờ ao hoặc giá thể",
    "Cá giảm ăn, gầy yếu, mang nhợt màu do mất máu và dễ bội nhiễm nấm thuỷ mi hoặc xuất huyết vi khuẩn"
  ],
  "causes": [
    "Nước ao tù đọng, giàu chất hữu cơ, nhiều giá thể cứng/cây cỏ là nơi rận cá đẻ trứng",
    "Nguồn nước cấp tự nhiên hoặc cá giống mới thả mang theo rận cá chưa qua kiểm tra, xử lý",
    "Không cải tạo, phơi đáy ao kỹ giữa các vụ khiến trứng rận cá tồn lưu"
  ],
  "protocol": [
    "Cải thiện chất lượng nước ao, phát quang bớt cỏ rác, cành cây ngập nước ven bờ nơi rận thường bám đẻ trứng.",
    "Sử dụng chế phẩm diệt ngoại ký sinh trùng được phép lưu hành trong thuỷ sản theo đúng hướng dẫn kỹ thuật (lặp lại chu kỳ để cắt lớp ấu trùng mới nở từ trứng); tuyệt đối không sử dụng các hoá chất cấm như Trichlorfon/Dipterex, Cypermethrin hay Deltamethrin.",
    "Sau xử lý ký sinh, sát trùng nước nhẹ bằng chế phẩm được phép để ngăn vi khuẩn và nấm xâm nhập vào các vết rận chích trên da cá.",
    "Bổ sung Vitamin C và khoáng chất vào thức ăn giúp cá nhanh hồi phục sức khoẻ."
  ],
  "prevention": [
    "Tát cạn, bón vôi và phơi khô đáy ao giữa các vụ để tiêu diệt trứng rận cá",
    "Kiểm tra kỹ và tắm sát trùng/tẩy ngoại ký sinh cho cá giống bằng phương pháp được phép trước khi thả",
    "Lọc nước cấp qua lưới mịn để hạn chế cá tạp và ấu trùng rận cá xâm nhập ao"
  ],
  "productIds": ["diet-ky-sinh", "iodine-90", "voi-dolomite", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N6]`, `[N9]`.

#### 22. Bệnh đốm đỏ, xù vảy do Pseudomonas ở cá trắm, chép, mè
```json
{
  "id": "benh-dom-do-pseudomonas-ca-ngot",
  "name": "Bệnh đốm đỏ, xù vảy do Pseudomonas ở cá trắm, chép, mè",
  "agent": "Vi khuẩn Pseudomonas fluorescens (thường kết hợp Pseudomonas putida và Aeromonas spp.)",
  "group": "Vi khuẩn",
  "species": ["tram-co", "ca-chep", "ca-me"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn rất phổ biến ở miền Bắc và miền Trung vào mùa xuân và mùa thu (nhiệt độ mát); làm thân cá xuất huyết đỏ từng mảng, vảy dựng xù lên như trái thông, rụng vảy và vây rách xơ.",
  "symptoms": [
    "Trên hai bên thân, vùng bụng và gốc vây xuất hiện các mảng xuất huyết màu đỏ tươi, ranh giới không đều",
    "Vảy cá dựng đứng xù lên (như trái thông), gốc vảy phù nề chứa dịch hồng, chạm nhẹ vảy rất dễ bong tróc",
    "Các tia vây lưng, vây ngực và vây đuôi bị xuất huyết ở gốc, rìa vây trắng đục rồi rách xơ dần",
    "Cá bơi lờ đờ sát bờ, bỏ ăn, bụng có thể chướng nhẹ và chết rải rác tăng nhanh khi trời trở mát"
  ],
  "causes": [
    "Nhiệt độ nước mát mẻ dao động vào mùa xuân hoặc cuối thu (khoảng 18–25 °C) thuận lợi cho Pseudomonas phát triển",
    "Cá bị xây xát vảy trong quá trình kéo lưới, vận chuyển, chuyển ao hoặc bị ký sinh trùng (trùng mỏ neo, rận cá) gây tổn thương da",
    "Ao nuôi tích tụ bùn đáy bẩn, mật độ nuôi cao và thiếu dinh dưỡng"
  ],
  "protocol": [
    "Giảm lượng thức ăn tạm thời, vớt bỏ cá chết và hạn chế tuyệt đối việc kéo lưới gây bong tróc thêm vảy cá.",
    "Kiểm tra đồng nhiễm ký sinh trùng (trùng mỏ neo, rận cá, sán lá); nếu có cần xử lý ngoại ký sinh bằng chế phẩm được phép trước.",
    "Sát trùng nước ao bằng chế phẩm sát trùng được phép, sau đó cấy lại men vi sinh xử lý nước và đáy.",
    "Trộn Vitamin C, bổ gan và Beta-glucan vào thức ăn; trường hợp bệnh tiến triển nặng cần gửi mẫu làm kháng sinh đồ và dùng kháng sinh được phép theo hướng dẫn cán bộ thú y, tuân thủ thời gian ngưng thuốc."
  ],
  "prevention": [
    "Thao tác thật nhẹ nhàng khi đánh bắt, sang ao, tránh làm trầy xước vảy cá nhất là trước mùa xuân – thu",
    "Cải tạo ao kỹ, bón vôi định kỳ ổn định pH và duy trì chất lượng nước sạch",
    "Bổ sung định kỳ Vitamin C và chế phẩm tăng cường miễn dịch vào các thời điểm giao mùa"
  ],
  "productIds": ["bkc-80", "iodine-90", "florfenicol-10", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N6]`, `[N12]`.

#### 23. Bệnh sán dây đường ruột ở cá chép, trắm, mè
```json
{
  "id": "benh-san-day-bothriocephalus-ca-ngot",
  "name": "Bệnh sán dây đường ruột ở cá chép, trắm, mè",
  "agent": "Sán dây Châu Á Bothriocephalus acheilognathi (và các loài sán dây Khawia spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-chep", "tram-co", "ca-me"],
  "severity": "Trung bình",
  "summary": "Sán dây dài màu trắng ngà ký sinh thành búi lớn trong ruột cá, hút chất dinh dưỡng gây tắc ruột, thủng ruột và làm cá giống gầy tóp đầu to đuôi nhỏ, chết rải rác kéo dài.",
  "symptoms": [
    "Cá giống gầy còm rõ rệt, phần đầu to còn thân teo tóp (dáng đầu to đuôi nhỏ), chậm lớn dù vẫn bắt mồi",
    "Bụng cá có thể phình bất thường ở đoạn ruột trước do búi sán làm căng tắc ruột",
    "Khi mổ khám tách ống ruột thấy nhiều dải sán dẹt phân đốt màu trắng đục dài vài cm đến hơn chục cm cuộn kín lòng ruột",
    "Thành ruột mỏng đi, viêm đỏ hoặc xuất huyết, cá bơi yếu tấp bờ và hao hụt nhiều ở cỡ cá hương, cá giống"
  ],
  "causes": [
    "Vật chủ trung gian là giáp xác chân chèo (Cyclops) trong ao ăn trứng sán, sau đó cá hương/cá giống ăn phải giáp xác nhiễm ấu trùng",
    "Không tẩy dọn, phơi đáy ao kỹ giữa các vụ nuôi làm tồn lưu trứng sán và vật chủ trung gian",
    "Thả ghép hoặc cấp nước từ ao có cá bố mẹ/cá thịt mang sán dây trưởng thành"
  ],
  "protocol": [
    "Kiểm tra mổ khám đại diện để xác định mức độ nhiễm sán dây trước khi can thiệp.",
    "Tham khảo cán bộ thú y thuỷ sản để sử dụng thuốc tẩy xổ nội ký sinh trùng được phép lưu hành (như nhóm Praziquantel theo hướng dẫn kỹ thuật và thời gian ngưng thuốc) trộn vào thức ăn.",
    "Sau khi tẩy xổ sán, kết hợp vệ sinh nước ao, cấy men vi sinh và trộn men tiêu hoá, Vitamin C để phục hồi niêm mạc ruột cho cá.",
    "Với ao giống bị nhiễm nặng: sau thu hoạch bắt buộc tháo cạn, rắc vôi và phơi đáy kỹ để diệt trứng sán và giáp xác trung gian."
  ],
  "prevention": [
    "Cải tạo, bón vôi và phơi đáy ao thật kỹ trước mỗi vụ ương cá giống",
    "Tẩy xổ nội ký sinh định kỳ cho đàn cá bố mẹ và kiểm tra cá giống trước khi thả nuôi",
    "Lọc nước cấp và không dùng chung dụng cụ giữa ao cá thịt và ao ương cá giống"
  ],
  "productIds": ["diet-ky-sinh", "men-tieu-hoa", "vitamin-c-25", "voi-dolomite"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N4]`, `[N6]`.

#### 24. Bệnh xuất huyết mùa xuân (SVC) ở cá chép, mè, trắm
```json
{
  "id": "benh-virus-xuan-svc-ca-chep",
  "name": "Bệnh xuất huyết mùa xuân (SVC) ở cá chép, mè, trắm",
  "agent": "Virus xuất huyết mùa xuân cá chép Spring Viraemia of Carp Virus (SVCV — họ Rhabdoviridae)",
  "group": "Virus",
  "species": ["ca-chep", "ca-me", "tram-co"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus nguy hiểm thuộc danh mục báo cáo của WOAH, thường bùng phát vào mùa xuân hoặc cuối đông khi nhiệt độ nước 10–20 °C (miền Bắc Việt Nam), gây xuất huyết lan toả, phù bụng và chết hàng loạt ở cá chép, cá mè.",
  "symptoms": [
    "Da cá chuyển màu sẫm tối, bụng căng chướng to do tích nhiều dịch trong xoang bụng, mắt lồi rõ",
    "Xuất huyết điểm hoặc mảng đỏ ở da, gốc vây, mang và quanh hậu môn; hậu môn sưng đỏ lồi và thường kéo theo sợi phân nhầy trắng dài",
    "Mang nhợt màu kèm các chấm xuất huyết; khi mổ khám thấy bóng hơi và nội tạng có nhiều điểm xuất huyết đỏ tươi",
    "Cá bơi lờ đờ mất thăng bằng, tụ đàn gần bờ hoặc cống nước và chết hàng loạt khi thời tiết mát lạnh"
  ],
  "causes": [
    "Cá giống hoặc cá bố mẹ mang virus ở thể ẩn, kích hoạt bùng phát khi nhiệt độ nước xuống thấp cuối đông – đầu xuân",
    "Lây truyền ngang qua nguồn nước, phân cá bệnh và qua các vật trung gian hút máu như rận cá (Argulus), đỉa cá",
    "Sức đề kháng cá giảm sút sau mùa đông kéo dài, nuôi mật độ dày và chất lượng nước kém"
  ],
  "protocol": [
    "Hiện chưa có thuốc đặc trị virus SVC; lập tức cách ly ao bệnh, không xả nước trực tiếp ra kênh rạch chung và báo cơ quan thú y địa phương.",
    "Gửi mẫu cá sống có dấu hiệu bệnh xét nghiệm RT-PCR để phân biệt với bệnh virus KHV và bệnh xuất huyết vi khuẩn Aeromonas/Pseudomonas.",
    "Vớt bỏ cá chết hàng ngày đem tiêu huỷ đúng quy định; kiểm soát ký sinh trùng hút máu (rận cá, đỉa cá) để cắt đường truyền virus cơ học.",
    "Ổn định môi trường, tăng cường Vitamin C và Beta-glucan cho ao lân cận chưa nhiễm; sau khi xử lý ổ dịch phải khử trùng toàn bộ ao và dụng cụ bằng chất sát trùng được phép."
  ],
  "prevention": [
    "Chọn cá giống sạch bệnh từ cơ sở được kiểm dịch, không nhập giống từ vùng đang có dịch SVC",
    "Phòng trị triệt để rận cá và ngoại ký sinh trùng hút máu để ngăn vật trung gian truyền virus",
    "Chăm sóc dinh dưỡng tốt, bổ sung Vitamin C và nâng mực nước ổn định nhiệt độ qua mùa đông – xuân"
  ],
  "productIds": ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N3]`, `[N6]`.

---

### 2.7. Nhóm Cá Trê (`ca-tre`) — 3 bệnh mới

#### 25. Bệnh nứt sọ, vỡ sọ ở cá trê
```json
{
  "id": "benh-nut-so-ca-tre",
  "name": "Bệnh nứt sọ, vỡ sọ ở cá trê",
  "agent": "Thiếu hụt Vitamin C và khoáng chất (Canxi, Phốt pho) kéo dài, có thể kế phát nhiễm khuẩn Edwardsiella hoặc Aeromonas",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tre"],
  "severity": "Nguy hiểm",
  "summary": "Hội chứng đặc trưng rất hay gặp trên cá trê nuôi thâm canh mật độ cao; vùng đỉnh đầu giữa hai mắt xuất hiện khe nứt đỏ chạy dọc xương sọ, cá bơi treo đứng đầu hướng lên mặt nước rồi chết rải rác đến hàng loạt.",
  "symptoms": [
    "Trên đỉnh đầu giữa hai mắt xuất hiện vết lõm hoặc khe nứt đỏ dọc theo đường khớp xương sọ (nhìn rõ như đầu bị tách đôi)",
    "Vùng vết nứt có thể tấy đỏ, xuất huyết hoặc loét trắng nếu bị vi khuẩn bội nhiễm",
    "Cá thường xuyên bơi thẳng đứng (đầu ngóc lên mặt nước, đuôi chúi xuống đáy), bơi quay tròn mất định hướng",
    "Cá giảm ăn, một số con có biểu hiện cong vẹo cột sống hoặc mềm xương đầu và chết rải rác tăng dần"
  ],
  "causes": [
    "Khẩu phần thức ăn tự chế (cá tạp, phụ phẩm lò mổ, cám gạo) mất cân đối dinh dưỡng, thiếu nghiêm trọng Vitamin C, Canxi và Phốt pho",
    "Thức ăn công nghiệp bảo quản lâu ngày ở nơi nóng ẩm làm phân huỷ Vitamin C",
    "Mật độ nuôi quá dày, nước ao ô nhiễm gây stress làm tăng nhu cầu Vitamin C và tạo điều kiện cho vi khuẩn Edwardsiella/Aeromonas xâm nhập vùng sọ yếu"
  ],
  "protocol": [
    "Rà soát ngay nguồn thức ăn hiện tại; ngưng dùng thức ăn bảo quản quá hạn hoặc tự chế thiếu cân đối, chuyển sang thức ăn đủ dưỡng chất.",
    "Bổ sung ngay Vitamin C bền nhiệt, khoáng ăn (giàu Ca, P) và vitamin tổng hợp trộn vào thức ăn liên tục nhiều ngày để phục hồi quá trình tạo xương sụn.",
    "Thay một phần nước sạch, sát trùng nhẹ nước ao bằng chế phẩm được phép để ngăn vi khuẩn xâm nhập vào vết nứt hở trên đầu cá.",
    "Nếu mổ khám thấy nội tạng có dấu hiệu nhiễm khuẩn bội nhiễm, tham khảo cán bộ thú y để xử lý kháng sinh được phép theo hướng dẫn và tuân thủ thời gian ngưng thuốc."
  ],
  "prevention": [
    "Sử dụng thức ăn cân đối dinh dưỡng, bảo quản nơi khô mát và bổ sung định kỳ Vitamin C, khoáng chất (đặc biệt khi dùng thức ăn tự chế)",
    "Không nuôi mật độ quá dày và quản lý chất lượng nước ao ổn định tránh gây stress kéo dài",
    "Thường xuyên quan sát vùng đỉnh đầu của cá giống và cá đang lớn để phát hiện sớm dấu hiệu lõm sọ"
  ],
  "productIds": ["vitamin-c-25", "khoang-an", "iodine-90", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N9]`.

#### 26. Bệnh trắng da, tuột nhớt, thối đuôi ở cá trê
```json
{
  "id": "benh-trang-da-tuot-nhot-ca-tre",
  "name": "Bệnh trắng da, tuột nhớt, thối đuôi ở cá trê",
  "agent": "Vi khuẩn Flavobacterium columnare (và vi khuẩn cơ hội Aeromonas spp.)",
  "group": "Vi khuẩn",
  "species": ["ca-tre"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh ngoài da rất phổ biến ở cá trê giống và cá trê thương phẩm; da mất nhớt chuyển thành các mảng khoang trắng bạc quanh lưng, đầu và đuôi, vây đuôi mòn rách cụt, dễ bội nhiễm nấm thuỷ mi.",
  "symptoms": [
    "Trên da vùng đầu, lưng, gốc vây hoặc cuống đuôi xuất hiện các mảng trắng xám, mất độ trơn bóng (tuột nhớt, trắng mình)",
    "Vây lưng, vây ngực và vây đuôi bị rách xơ, đầu tia vây trắng đục rồi ăn mòn cụt dần",
    "Râu cá trê có thể bị xoăn, mòn ngắn hoặc xuất huyết đỏ ở gốc râu",
    "Cá bơi lờ đờ gần mặt nước, tụ đám nơi góc ao, bỏ ăn và chết nhanh ở giai đoạn cá giống"
  ],
  "causes": [
    "Đáy ao tích tụ nhiều bùn hữu cơ, nước tù đọng, khí độc NH₃ và H₂S cao",
    "Cá bị xây xát lớp nhớt bảo vệ da khi kéo lưới phân cỡ, vận chuyển hoặc do nuôi quá dày cắn nhau",
    "Thời tiết giao mùa, pH và nhiệt độ nước dao động mạnh"
  ],
  "protocol": [
    "Giảm lượng thức ăn tạm thời, vớt bỏ cá chết và thay dần một phần nước sạch đã xử lý để cải thiện môi trường ao.",
    "Sát trùng nước ao bằng chế phẩm sát trùng được phép (hoặc tắm muối/chế phẩm sát trùng được phép đối với cá giống nuôi bể theo hướng dẫn kỹ thuật), sau đó cấy lại men vi sinh xử lý đáy.",
    "Kiểm tra đồng nhiễm nấm thuỷ mi hoặc ký sinh trùng ngoài da để xử lý đồng bộ.",
    "Nếu bệnh lan rộng và cá chết tăng: gửi mẫu làm kháng sinh đồ và sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuân thủ thời gian ngưng thuốc), kết hợp bổ sung Vitamin C và men tiêu hoá."
  ],
  "prevention": [
    "Hạn chế tối đa xây xát lớp nhớt bảo vệ da cá trê trong quá trình bắt giống, phân cỡ và vận chuyển",
    "Quản lý mật độ nuôi phù hợp, thay nước định kỳ và dùng men vi sinh xử lý nền đáy",
    "Bổ sung định kỳ Vitamin C và Beta-glucan giúp tăng sức đề kháng da và niêm mạc"
  ],
  "productIds": ["bkc-80", "iodine-90", "men-vi-sinh-day", "vitamin-c-25", "florfenicol-10"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N9]`.

#### 27. Bệnh chướng bụng, xuất huyết râu ở cá trê
```json
{
  "id": "benh-chuong-bung-xuat-huyet-ca-tre",
  "name": "Bệnh chướng bụng, xuất huyết râu ở cá trê",
  "agent": "Vi khuẩn Aeromonas hydrophila và Edwardsiella tarda",
  "group": "Vi khuẩn",
  "species": ["ca-tre"],
  "severity": "Nguy hiểm",
  "summary": "Nhiễm khuẩn đường ruột và toàn thân phổ biến trên cá trê nuôi ao đất hoặc bể bạt cho ăn phụ phẩm tươi sống kém vệ sinh; bụng cá căng tròn chứa dịch vàng/máu, gốc râu và hậu môn xuất huyết đỏ.",
  "symptoms": [
    "Bụng cá trê phình to căng tròn bất thường, sờ vào mềm nhão do tích dịch hoặc hơi trong xoang bụng và ruột",
    "Gốc các râu, quanh miệng, mặt bụng và gốc vây xuất huyết đỏ rõ rệt; râu dễ bị ăn mòn cụt",
    "Hậu môn sưng đỏ lồi ra ngoài, ấn nhẹ vào bụng chảy dịch vàng đục hoặc lẫn máu mùi hôi",
    "Cá bỏ ăn, bơi ngửa hoặc treo đầu sát mặt nước rồi chết rải rác tăng dần"
  ],
  "causes": [
    "Sử dụng thức ăn tươi sống (phụ phẩm gia cầm, cá tạp) bị ôi thiu, nhiễm khuẩn nặng hoặc cho ăn quá dư thừa",
    "Môi trường nước ao tù đọng, bùn đáy dày tích tụ khí độc và mật độ vi khuẩn cao",
    "Không vệ sinh đáy ao/bể định kỳ, thả nuôi mật độ quá dày"
  ],
  "protocol": [
    "Ngừng cho ăn ngay trong 1–2 ngày để làm sạch đường ruột và kiểm tra lại toàn bộ nguồn thức ăn; loại bỏ thức ăn ôi thiu.",
    "Thay một phần nước sạch đã lắng lọc, siphon chất thải (nếu nuôi bể) và sát trùng nước bằng chế phẩm được phép.",
    "Trộn men tiêu hoá, bổ gan và Vitamin C vào thức ăn khi cá ăn trở lại; với trường hợp nhiễm khuẩn nặng cần tham khảo cán bộ thú y để sử dụng kháng sinh được phép theo kháng sinh đồ và tuân thủ thời gian ngưng thuốc.",
    "Cấy lại men vi sinh xử lý đáy sau khi sát trùng để ổn định hệ vi sinh ao nuôi."
  ],
  "prevention": [
    "Ưu tiên thức ăn viên công nghiệp chất lượng tốt; nếu dùng phụ phẩm tươi phải rửa sạch, nấu chín hoặc xử lý vệ sinh kỹ trước khi cho ăn",
    "Quản lý lượng thức ăn vừa đủ, không để tồn đọng dưới đáy ao",
    "Định kỳ bổ sung men tiêu hoá, bổ gan và thay nước giữ môi trường nuôi sạch"
  ],
  "productIds": ["bkc-80", "iodine-90", "men-tieu-hoa", "bo-gan-plus", "florfenicol-10"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N9]`.

---

### 2.8. Nhóm Lươn Đồng (`luon`) — 4 bệnh mới

#### 28. Bệnh xuất huyết, đỏ bụng, sưng hậu môn ở lươn
```json
{
  "id": "benh-xuat-huyet-do-bung-luon",
  "name": "Bệnh xuất huyết, đỏ bụng, sưng hậu môn ở lươn",
  "agent": "Vi khuẩn Aeromonas hydrophila (và Edwardsiella tarda)",
  "group": "Vi khuẩn",
  "species": ["luon"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn nguy hiểm và gây hao hụt lớn nhất trong mô hình nuôi lươn không bùn tại ĐBSCL; gây xuất huyết đỏ dọc bụng, sưng lồi hậu môn, sình bụng và chết nhanh hàng loạt nếu không xử lý sớm.",
  "symptoms": [
    "Mặt bụng, quanh miệng, mang và dọc thân lươn xuất hiện nhiều chấm hoặc vệt xuất huyết đỏ rõ rệt",
    "Hậu môn lươn sưng đỏ, lồi ra ngoài, bụng có thể chướng to mềm nhũn",
    "Lươn bỏ ăn, rời giá thể bơi lờ đờ trên mặt nước hoặc treo đầu bám góc bể, phản xạ yếu",
    "Mổ khám thấy gan, thận và lá lách sưng to, đỏ bầm hoặc mềm nhũn, ruột viêm đỏ chứa dịch nhầy"
  ],
  "causes": [
    "Nước bể nuôi ô nhiễm do thức ăn dư thừa, phân lươn không được thay rửa sạch kịp thời",
    "Lươn bị trầy xước da do phân cỡ, vận chuyển hoặc giá thể (dây nilon, vỉ tre) sắc cạnh bẩn nhớt",
    "Nhiệt độ nước thay đổi đột ngột, mật độ nuôi quá dày gây stress kéo dài"
  ],
  "protocol": [
    "Cách ly ngay những con lươn yếu, tách riêng bể bệnh và vớt bỏ lươn chết để tránh lây lan qua nguồn nước.",
    "Ngừng hoặc giảm mạnh lượng thức ăn trong 1–2 ngày đầu; thay nước sạch đã lắng lọc (đảm bảo cùng nhiệt độ để tránh sốc nhiệt) và vệ sinh sạch giá thể.",
    "Sát trùng nước bể nuôi bằng chế phẩm sát trùng được phép lưu hành, tăng cường sục khí nhẹ tạo dòng nước thoáng.",
    "Gửi mẫu làm kháng sinh đồ để chọn kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuyệt đối không dùng các kháng sinh cấm nhóm Fluoroquinolones như Enrofloxacin, Ciprofloxacin, Flumequine), tuân thủ thời gian ngưng thuốc và kết hợp bổ sung Vitamin C, men tiêu hoá, bổ gan."
  ],
  "prevention": [
    "Thay nước sạch hàng ngày đúng giờ, vệ sinh giá thể định kỳ và không cho ăn dư thừa",
    "Phân cỡ nhẹ nhàng, chọn giống đồng đều khoẻ mạnh và tắm sát trùng nhẹ đúng kỹ thuật trước khi thả",
    "Định kỳ bổ sung Vitamin C, men tiêu hoá và Beta-glucan giúp lươn tăng sức đề kháng"
  ],
  "productIds": ["iodine-90", "florfenicol-10", "men-tieu-hoa", "bo-gan-plus", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N2]`, `[N9]`.

#### 29. Bệnh lở loét, thối đuôi, trắng thân ở lươn
```json
{
  "id": "benh-lo-loet-thoi-duoi-luon",
  "name": "Bệnh lở loét, thối đuôi, trắng thân ở lươn",
  "agent": "Vi khuẩn Aeromonas spp., Flavobacterium spp. và Pseudomonas spp. (thường bội nhiễm nấm thuỷ mi)",
  "group": "Vi khuẩn",
  "species": ["luon"],
  "severity": "Nguy hiểm",
  "summary": "Thường gặp ở cả lươn giống và lươn nuôi thương phẩm trong bể xi măng/bể bạt; trên thân và đuôi hình thành các mảng trắng tuột nhớt rồi phát triển thành vết loét đỏ ăn sâu, cụt đuôi.",
  "symptoms": [
    "Trên lưng, hai bên thân hoặc phần đuôi xuất hiện các mảng trắng đục mất nhớt, sau đó tấy đỏ thành vết loét tròn hoặc bầu dục",
    "Đoạn đuôi lươn bị trắng bệch, hoại tử mềm rữa rồi mòn cụt dần (thối đuôi)",
    "Vết loét nặng ăn sâu vào lớp cơ thịt, dễ có thêm sợi nấm trắng bám xung quanh",
    "Lươn yếu ớt, nằm tách khỏi giá thể, ít ăn hoặc bỏ ăn và chết rải rác kéo dài"
  ],
  "causes": [
    "Lươn cắn nhau do không đồng cỡ hoặc bị trầy xước khi thu hoạch, phân loại, vận chuyển",
    "Đáy bể và giá thể bám nhiều nhớt bẩn, chất thải hữu cơ làm vi khuẩn cơ hội bùng phát",
    "Nước cấp không sạch hoặc nguồn nước giếng khoan chứa nhiều sắt/phèn gây kích ứng tuột nhớt da lươn"
  ],
  "protocol": [
    "Tách riêng những con lươn bị lở loét nặng sang bể riêng để dễ chăm sóc và tránh lây nhiễm sang đàn khoẻ.",
    "Vệ sinh sạch đáy bể, giặt rửa và sát trùng giá thể; thay nước sạch đã được xử lý lắng lọc và ổn định pH.",
    "Sát trùng nước bể bằng chế phẩm sát trùng được phép theo hướng dẫn kỹ thuật để làm sạch vết loét và ngăn nấm bội nhiễm.",
    "Giảm lượng thức ăn tạm thời, bổ sung Vitamin C và Beta-glucan; trường hợp lở loét nặng lan rộng cần tham khảo cán bộ thú y về hướng dùng kháng sinh được phép theo kháng sinh đồ và thời gian ngưng thuốc."
  ],
  "prevention": [
    "Định kỳ phân cỡ lươn đồng đều để hạn chế cắn nhau gây vết thương ngoài da",
    "Xử lý nước cấp sạch (khử phèn, ổn định pH) và giữ bề mặt bể, giá thể nhẵn mịn không gây trầy xước",
    "Vệ sinh giá thể thường xuyên và không nuôi mật độ quá dày"
  ],
  "productIds": ["iodine-90", "bkc-80", "vitamin-c-25", "beta-glucan", "florfenicol-10"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N9]`.

#### 30. Bệnh giun tròn, nội ký sinh đường ruột ở lươn
```json
{
  "id": "benh-giun-tron-duong-ruot-luon",
  "name": "Bệnh giun tròn, nội ký sinh đường ruột ở lươn",
  "agent": "Giun tròn (Camallanus spp.), giun đầu gai (Pallisentis spp.) và sán dây đường ruột (Caryophyllaeus spp.)",
  "group": "Ký sinh trùng",
  "species": ["luon"],
  "severity": "Trung bình",
  "summary": "Khảo sát tại ĐBSCL cho thấy lươn nuôi thương phẩm rất hay nhiễm giun tròn và sán đường ruột; ký sinh trùng hút máu và dinh dưỡng làm lươn ăn nhiều nhưng còi cọc, hậu môn đỏ, dễ kế phát viêm ruột vi khuẩn.",
  "symptoms": [
    "Lươn gầy ốm rõ rệt, phần đầu to còn thân teo nhỏ, chậm lớn kéo dài dù vẫn ăn bình thường",
    "Đôi khi thấy sợi giun nhỏ màu đỏ hồng thò ra ở lỗ hậu môn (đặc trưng của giun tròn Camallanus)",
    "Phân lươn lỏng, màu bất thường hoặc lẫn chất nhầy trắng; hậu môn hơi sưng đỏ",
    "Khi mổ khám ống ruột thấy nhiều giun tròn mảnh màu đỏ/trắng hoặc sán bám chặt vào niêm mạc ruột gây viêm xuất huyết"
  ],
  "causes": [
    "Sử dụng lươn giống đánh bắt tự nhiên hoặc lươn chưa được tẩy xổ ký sinh trước khi đưa vào nuôi thương phẩm",
    "Cho ăn thức ăn tươi sống (trùn quế, cá tạp, ốc bươu, tép tươi) chưa qua xử lý vệ sinh mang theo ấu trùng ký sinh",
    "Không vệ sinh đáy bể thường xuyên tạo điều kiện tái nhiễm trứng giun sán qua phân"
  ],
  "protocol": [
    "Kiểm tra mổ khám vài cá thể còi cọc đại diện để xác định nhóm giun sán đường ruột đang nhiễm.",
    "Tham khảo cán bộ thú y thuỷ sản lựa chọn thuốc tẩy xổ nội ký sinh trùng được phép lưu hành phù hợp để trộn thức ăn theo đúng liệu trình và tuân thủ thời gian ngưng thuốc.",
    "Sau mỗi cử tẩy xổ, xả thay sạch nước đáy bể và rửa giá thể ngay để loại bỏ giun sán và trứng bị đào thải ra ngoài, tránh lươn ăn lại tái nhiễm.",
    "Trộn men tiêu hoá, Vitamin C và bổ gan vào thức ăn trong nhiều ngày tiếp theo để làm lành tổn thương niêm mạc ruột."
  ],
  "prevention": [
    "Ưu tiên dùng lươn giống sản xuất nhân tạo sạch bệnh và nuôi bằng thức ăn viên công nghiệp hoàn toàn",
    "Nếu sử dụng thức ăn tươi sống cần rửa sạch, xử lý nhiệt/vệ sinh kỹ trước khi phối trộn",
    "Thực hiện tẩy xổ nội ký sinh định kỳ theo hướng dẫn chuyên môn trong giai đoạn đầu vụ nuôi"
  ],
  "productIds": ["diet-ky-sinh", "men-tieu-hoa", "bo-gan-plus", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N9]`.

#### 31. Bệnh sốt nóng, ngóc đầu cuộn bầy ở lươn
```json
{
  "id": "benh-sot-nong-cuon-bay-luon",
  "name": "Bệnh sốt nóng, ngóc đầu cuộn bầy ở lươn",
  "agent": "Sốc sinh lý do nước bể ô nhiễm, mật độ quá dày và nhiệt độ cao làm lươn tiết nhớt ồ ạt gây lên men nóng cục bộ và ngạt oxy",
  "group": "Môi trường-dinh dưỡng",
  "species": ["luon"],
  "severity": "Nguy hiểm",
  "summary": "Hội chứng cấp tính đặc thù trong mô hình nuôi lươn không bùn mật độ cao khi thời tiết nắng nóng hoặc chậm thay nước; lươn tiết nhớt đặc quánh, quấn chặt thành búi nóng cục bộ, sưng đầu và chết dồn rất nhanh.",
  "symptoms": [
    "Lươn bị kích động bất thường, quấn chặt vào nhau thành từng búi lớn ở góc bể, sờ vào nước trong búi thấy nhớt đặc và ấm nóng hơn bình thường",
    "Cơ thể lươn tiết rất nhiều dịch nhầy trắng đục rồi tuột nhớt từng mảng, nước bể đục và có bọt mùi tanh nồng",
    "Lươn liên tục ngóc đầu cao lên khỏi mặt nước để đớp khí, phần đầu có biểu hiện sưng phồng",
    "Nếu không giải cứu kịp, lươn kiệt sức chết dồn hàng loạt chỉ trong vòng 1–2 ngày"
  ],
  "causes": [
    "Nuôi mật độ quá dày trong bể nhỏ, thiếu che mát vào những ngày nắng nóng oi bức kéo dài",
    "Chậm thay nước khiến thức ăn thừa, chất thải và khí độc NH₃, H₂S tích tụ kích thích lươn tiết nhớt ồ ạt",
    "Lớp dịch nhầy phân huỷ mạnh tiêu thụ cạn oxy và làm nhiệt độ trong búi lươn tăng vọt tạo vòng xoắn bệnh lý"
  ],
  "protocol": [
    "Ngừng cho ăn ngay lập tức và tiến hành thay nước sạch mát dần dần nhiều lần (tránh xả nước lạnh đột ngột gây sốc nhiệt) để rửa trôi lớp dịch nhầy đặc quánh và khí độc.",
    "San thưa mật độ sang bể sạch dự phòng nếu bể đang nuôi quá chật; tăng cường sục khí nhẹ và bổ sung lưới che mát giảm nhiệt độ bể.",
    "Sát trùng nhẹ nước bể bằng chế phẩm được phép để ngăn vi khuẩn Aeromonas tấn công vùng da đã bị tuột nhớt.",
    "Khi lươn ổn định và ăn trở lại, trộn Vitamin C chống sốc, Beta-glucan và men tiêu hoá để giúp lươn hồi phục lớp nhớt bảo vệ."
  ],
  "prevention": [
    "Duy trì mật độ nuôi hợp lý theo cỡ lươn và bố trí đủ diện tích giá thể để lươn không bị dồn cục",
    "Che mát bể nuôi tốt trong mùa nắng nóng, thay nước sạch đều đặn sau mỗi cữ cho ăn",
    "Trộn bổ sung Vitamin C định kỳ vào những đợt thời tiết nắng nóng oi bức hoặc giao mùa"
  ],
  "productIds": ["iodine-90", "oxy-vien", "vitamin-c-25", "beta-glucan", "men-tieu-hoa"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N9]`.

---

### 2.9. Nhóm Cá Kèo (`ca-keo`) — 3 bệnh mới

#### 32. Bệnh xuất huyết (đỏ thân) do liên cầu khuẩn ở cá kèo
```json
{
  "id": "benh-xuat-huyet-lien-cau-khuan-ca-keo",
  "name": "Bệnh xuất huyết (đỏ thân) do liên cầu khuẩn ở cá kèo",
  "agent": "Vi khuẩn Streptococcus dysgalactiae (thường đồng nhiễm Vibrio spp., Aeromonas spp.)",
  "group": "Vi khuẩn",
  "species": ["ca-keo"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh phổ biến và gây thiệt hại nặng nhất trên cá bống kèo nuôi thâm canh ở Bạc Liêu, Sóc Trăng, Cà Mau (thường bùng phát mạnh từ tháng nuôi thứ 2); làm xuất huyết đỏ toàn thân, bụng, vây và gây tỷ lệ hao hụt rất cao.",
  "symptoms": [
    "Trên da thân, vùng bụng, nắp mang, gốc các vây và quanh hậu môn xuất hiện nhiều đốm và mảng xuất huyết màu đỏ tươi đến đỏ sậm",
    "Thân cá mất nhớt, màu da sậm tối hoặc loang lổ, cá bơi lờ đờ dạt mé bờ, phản ứng chậm",
    "Khi mổ khám thấy xoang bụng chứa dịch có mùi hôi, gan xuất huyết hoặc trắng nhợt, lá lách sưng to, thận mềm nhũn",
    "Cá giảm ăn rõ rệt và chết rải rác tăng nhanh thành hàng loạt khi nắng nóng hoặc giao mùa"
  ],
  "causes": [
    "Mật độ thả nuôi thâm canh rất cao làm áp lực chất thải hữu cơ và khí độc đáy ao tăng mạnh",
    "Ít thay nước mà chỉ cấp bù nước khiến mầm bệnh vi khuẩn tích tụ dày đặc trong ao",
    "Sốc môi trường sau mưa lớn, nắng nóng kéo dài hoặc cá bị xây xát khi kiểm tra, sang ao"
  ],
  "protocol": [
    "Giảm lượng thức ăn tạm thời, vớt bỏ cá chết và thay một phần nước sạch đã lắng lọc có độ mặn tương đương để tránh sốc.",
    "Tăng cường sục khí/quạt nước và sát trùng nước ao bằng chế phẩm được phép, sau đó cấy lại men vi sinh xử lý đáy.",
    "Lấy mẫu cá gửi làm kháng sinh đồ và sử dụng kháng sinh được phép theo chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc trước khi thu hoạch).",
    "Kết hợp bổ sung Vitamin C, bổ gan và men tiêu hoá vào thức ăn để hỗ trợ phục hồi nội tạng."
  ],
  "prevention": [
    "Thả mật độ vừa phải, không thả quá dày vượt khả năng tự làm sạch của ao đất",
    "Cải tạo phơi đáy kỹ giữa các vụ, định kỳ thay nước và sử dụng men vi sinh xử lý nền đáy",
    "Bổ sung Vitamin C và Beta-glucan vào các thời điểm giao mùa hoặc nắng nóng gay gắt"
  ],
  "productIds": ["florfenicol-10", "iodine-90", "men-vi-sinh-day", "bo-gan-plus", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N9]`, `[N11]`.

#### 33. Bệnh lở loét, rớt nhớt, thối đuôi ở cá kèo
```json
{
  "id": "benh-lo-loet-rot-nhot-ca-keo",
  "name": "Bệnh lở loét, rớt nhớt, thối đuôi ở cá kèo",
  "agent": "Vi khuẩn Vibrio spp. và Aeromonas spp. (có thể kế phát nấm và ngoại ký sinh trùng)",
  "group": "Vi khuẩn",
  "species": ["ca-keo"],
  "severity": "Nguy hiểm",
  "summary": "Thường gặp trên cá kèo nuôi ao nước lợ mật độ cao khi nền đáy bùn đen bẩn; da cá bị tuột nhớt, nổi mảng trắng xám rồi ăn sâu thành vết loét đỏ và thối cụt vây đuôi.",
  "symptoms": [
    "Da cá bị mất lớp nhớt trơn bóng (rớt nhớt), sờ nhám tay, xuất hiện các mảng trắng đục hoặc xám trên thân",
    "Các mảng tổn thương phát triển thành vết loét đỏ ăn sâu vào cơ thịt, viền vết loét thâm đen",
    "Vây lưng, vây ngực và đặc biệt là vây đuôi bị rách xơ, trắng đục và ăn mòn cụt dần",
    "Cá bơi yếu sát mặt nước hoặc chui dạt vào mé bờ, giảm ăn và chết rải rác kéo dài"
  ],
  "causes": [
    "Bùn đáy ao tích tụ dày, phân huỷ yếm khí sinh khí độc H₂S, NH₃ làm tổn thương trực tiếp lớp nhớt da cá kèo (vốn sống sát đáy)",
    "Ngoại ký sinh trùng (trùng bánh xe, sán lá) bám đốt tạo vết thương hở cho vi khuẩn Vibrio/Aeromonas xâm nhập",
    "Độ mặn và pH biến động đột ngột vào mùa mưa"
  ],
  "protocol": [
    "Kiểm tra mẫu da và mang để loại trừ hoặc xử lý đồng thời ngoại ký sinh trùng bằng chế phẩm được phép nếu phát hiện nhiễm kèm.",
    "Cải thiện đáy ao: thay một phần nước sạch, rải Zeolite hấp thụ khí độc và tăng cường chạy quạt nước.",
    "Sát trùng nước ao bằng chế phẩm sát trùng được phép, sau đó cấy lại men vi sinh xử lý đáy để phân huỷ bùn hữu cơ.",
    "Trộn Vitamin C, Beta-glucan vào thức ăn; trường hợp lở loét lan rộng cần tham khảo cán bộ thú y về hướng sử dụng kháng sinh được phép theo kháng sinh đồ và thời gian ngưng thuốc."
  ],
  "prevention": [
    "Sên vét sạch bùn đen, bón vôi và phơi đáy ao kỹ trước mỗi vụ thả giống",
    "Định kỳ sử dụng men vi sinh đáy và giữ ổn định độ mặn, pH ao nuôi",
    "Kiểm tra cá định kỳ nhằm phát hiện sớm ngoại ký sinh trùng trước khi bội nhiễm lở loét"
  ],
  "productIds": ["iodine-90", "bkc-80", "zeolite-hat", "men-vi-sinh-day", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N9]`.

#### 34. Bệnh chướng bụng, đường ruột ở cá kèo
```json
{
  "id": "benh-chuong-bung-duong-ruot-ca-keo",
  "name": "Bệnh chướng bụng, đường ruột ở cá kèo",
  "agent": "Vi khuẩn đường ruột (Vibrio spp., Aeromonas spp.) kết hợp thức ăn kém chất lượng và đáy ao ô nhiễm",
  "group": "Vi khuẩn",
  "species": ["ca-keo"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh đường tiêu hoá rất hay gặp trên cá kèo nuôi công nghiệp (ghi nhận tới khoảng 50% ao nuôi khảo sát tại ĐBSCL); bụng cá trương phồng to chứa dịch và hơi, hậu môn đỏ, cá nổi ngửa chết rải rác.",
  "symptoms": [
    "Bụng cá kèo phình căng to bất thường, da bụng mỏng có thể thấy ánh dịch vàng hoặc hơi bên trong",
    "Hậu môn sưng đỏ lồi ra, ấn nhẹ vào bụng chảy dịch nhầy lỏng màu vàng đục hoặc có bọt khí",
    "Cá bơi lờ đờ mất thăng bằng, hay nằm nghiêng hoặc nổi bụng lên mặt nước, bỏ ăn",
    "Mổ khám thấy ống ruột sưng đỏ, thành ruột mỏng dễ đứt, không có thức ăn mà chứa dịch nhầy mùi hôi"
  ],
  "causes": [
    "Cho ăn thức ăn dư thừa tích tụ dưới đáy ao bị ôi thiu hoặc thức ăn bảo quản ẩm mốc",
    "Tảo tàn, đáy ao nhiều bùn đen làm cá ăn phải thức ăn lẫn chất bẩn chứa mật độ vi khuẩn Vibrio cao",
    "Thay đổi loại thức ăn hoặc kích cỡ viên thức ăn đột ngột gây rối loạn tiêu hoá"
  ],
  "protocol": [
    "Ngừng cho ăn ngay trong 1–2 ngày để đường ruột cá nghỉ ngơi, đồng thời kiểm tra chất lượng thức ăn và điều chỉnh lại khẩu phần.",
    "Thay một phần nước sạch, tăng cường quạt khí và xử lý đáy ao bằng men vi sinh, Zeolite.",
    "Sát trùng nước ao bằng chế phẩm được phép để hạ mật độ vi khuẩn gây hại trong nước.",
    "Khi cá bắt đầu ăn lại, cho ăn ít một kèm men tiêu hoá, bổ gan và Vitamin C; nếu viêm ruột vi khuẩn nặng cần tham khảo cán bộ thú y dùng kháng sinh được phép theo hướng dẫn và tuân thủ thời gian ngưng thuốc."
  ],
  "prevention": [
    "Quản lý chặt lượng thức ăn theo sức ăn thực tế, không để thức ăn thừa chìm lâu dưới đáy ao",
    "Bảo quản thức ăn khô thoáng, không dùng thức ăn ẩm mốc hoặc quá hạn",
    "Trộn bổ sung men tiêu hoá định kỳ và giữ nền đáy ao sạch bằng men vi sinh"
  ],
  "productIds": ["men-tieu-hoa", "bo-gan-plus", "iodine-90", "men-vi-sinh-day", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N9]`.

---

### 2.10. Nhóm Ếch (`ech`) — 2 bệnh mới

#### 35. Bệnh phù thũng, tích nước dưới da (bóng nước) ở ếch
```json
{
  "id": "benh-phu-thung-bong-nuoc-ech",
  "name": "Bệnh phù thũng, tích nước dưới da (bóng nước) ở ếch",
  "agent": "Suy giảm chức năng thận và gan do nước nuôi ô nhiễm khí độc NH₃, độc tố thức ăn, hoặc kế phát nhiễm khuẩn/virus (Ranavirus)",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ech"],
  "severity": "Nguy hiểm",
  "summary": "Chất dịch tích tụ nhiều trong khoang dưới da lưng, đùi và bụng làm thân ếch phồng tròn như quả bóng nước, di chuyển nặng nề; khác với bệnh chướng hơi đường ruột ở chỗ dịch nằm ngay dưới lớp da mỏng.",
  "symptoms": [
    "Toàn thân ếch (đặc biệt là vùng bụng, hai bên hông, đùi và dưới cằm) sưng phồng tròn mọng như túi nước",
    "Da ếch căng mỏng bóng láng, khi chạm nhẹ thấy mềm bùng nhùng và rung dịch bên dưới da",
    "Ếch di chuyển chậm chạp, nằm lì trên vèo/giá thể, khó bơi lặn và giảm ăn rõ rệt",
    "Trường hợp nặng, dịch tích dưới da có thể chuyển đục hoặc lẫn máu, ếch chết rải rác kéo dài"
  ],
  "causes": [
    "Nguồn nước nuôi ô nhiễm kéo dài, tích tụ khí độc NH₃ và chất thải gây suy giảm chức năng lọc của thận",
    "Lạm dụng kháng sinh hoặc dùng thức ăn ẩm mốc gây tổn thương gan thận mãn tính",
    "Nhiễm trùng máu do vi khuẩn hoặc virus Ranavirus làm tăng tính thấm thành mạch gây thoát dịch dưới da"
  ],
  "protocol": [
    "Tách riêng những con ếch bị phù nước sang vèo/bể cách ly riêng có nước sạch, mực nước nông vừa phải và giá thể khô ráo.",
    "Cải thiện triệt để môi trường nước: thay nước sạch định kỳ, vệ sinh đáy bể/vèo, sát trùng nhẹ nước bằng chế phẩm được phép và rải Zeolite/cấy men vi sinh nếu nuôi ao đất.",
    "Ngừng các loại kháng sinh không cần thiết, kiểm tra loại bỏ thức ăn ẩm mốc; trộn bổ gan, men tiêu hoá và Vitamin C để hỗ trợ phục hồi chức năng gan thận.",
    "Nếu tỷ lệ phù thũng kèm xuất huyết tăng nhanh, gửi mẫu ếch kiểm tra tại cơ quan thú y để loại trừ nhiễm khuẩn hoặc virus Ranavirus."
  ],
  "prevention": [
    "Giữ nguồn nước bể/vèo nuôi ếch luôn sạch, thay nước đều đặn hàng ngày và hạn chế khí độc NH₃",
    "Bảo quản thức ăn khô thoáng, không lạm dụng kháng sinh dài ngày gây hại thận gan",
    "Bổ sung định kỳ chế phẩm bổ gan, Vitamin C và khoáng chất vào khẩu phần ăn của ếch"
  ],
  "productIds": ["bo-gan-plus", "vitamin-c-25", "men-tieu-hoa", "iodine-90", "zeolite-hat"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N9]`, `[N12]`.

#### 36. Bệnh giun sán, ký sinh trùng đường ruột ở ếch
```json
{
  "id": "benh-giun-san-duong-ruot-ech",
  "name": "Bệnh giun sán, ký sinh trùng đường ruột ở ếch",
  "agent": "Giun tròn (Oswaldocruzia spp., Rhabdias spp.), sán lá đường ruột và nguyên sinh động vật ký sinh",
  "group": "Ký sinh trùng",
  "species": ["ech"],
  "severity": "Trung bình",
  "summary": "Ký sinh trùng bám trong đường tiêu hoá và phổi làm ếch ăn nhiều nhưng gầy rộc, chậm lớn, phân sống hoặc lỏng kéo dài và dễ bội nhiễm vi khuẩn đường ruột.",
  "symptoms": [
    "Ếch gầy ốm rõ rệt, xương sống và xương chậu nhô cao, chậm lớn dù vẫn bắt mồi đều",
    "Đàn ếch phân cỡ rất mạnh, nhiều con còi cọc, da xỉn màu và kém linh hoạt",
    "Phân ếch lỏng, có lẫn thức ăn chưa tiêu hoặc dịch nhầy trắng",
    "Khi mổ khám ống ruột (hoặc phổi) thấy giun tròn mảnh hay sán nhỏ bám trên niêm mạc gây viêm đỏ nhẹ"
  ],
  "causes": [
    "Cho ếch ăn thức ăn tươi sống (cá tạp, tép, côn trùng) hoặc ốc chưa xử lý mang theo ấu trùng giun sán",
    "Bể nuôi, vèo lưới không được vệ sinh sạch phân thải làm trứng ký sinh tái nhiễm liên tục",
    "Không định kỳ tẩy xổ giun sán trong quá trình nuôi từ giai đoạn ếch giống đến ếch thịt"
  ],
  "protocol": [
    "Mổ khám kiểm tra vài con ếch gầy còi đại diện để xác nhận có nhiễm giun sán đường ruột.",
    "Tham khảo cán bộ thú y thuỷ sản lựa chọn thuốc tẩy xổ nội ký sinh trùng được phép lưu hành trộn vào thức ăn theo đúng liệu trình và tuân thủ thời gian ngưng thuốc trước thu hoạch.",
    "Sau mỗi đợt tẩy xổ, xả thay sạch nước bể và vệ sinh kỹ vèo lưới/giá thể để loại bỏ giun sán cùng trứng bị thải ra ngoài.",
    "Trộn bổ sung men tiêu hoá, Vitamin C và khoáng ăn trong nhiều ngày tiếp theo để phục hồi niêm mạc ruột và giúp ếch tăng trọng trở lại."
  ],
  "prevention": [
    "Sử dụng thức ăn viên công nghiệp sạch, hạn chế cho ăn mồi sống chưa qua kiểm soát vệ sinh",
    "Vệ sinh vèo lưới, thay nước thường xuyên để loại bỏ phân thải tích tụ",
    "Định kỳ kiểm tra và tẩy xổ ký sinh trùng đường ruột theo khuyến cáo kỹ thuật ở đầu chu kỳ nuôi"
  ],
  "productIds": ["diet-ky-sinh", "men-tieu-hoa", "vitamin-c-25", "khoang-an"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N9]`, `[N12]`.

---

### 2.11. Nhóm Cua Biển (`cua-bien`) — 2 bệnh mới

#### 37. Bệnh run chân, ngủ lịm (Reovirus MCRV) ở cua biển
```json
{
  "id": "benh-run-chan-ngu-mcrv-cua-bien",
  "name": "Bệnh run chân, ngủ lịm (Reovirus MCRV) ở cua biển",
  "agent": "Virus Mud Crab Reovirus (MCRV — họ Reoviridae; đôi khi liên quan tác nhân nội bào giống Rickettsia)",
  "group": "Virus",
  "species": ["cua-bien"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus nguy hiểm gây chết hàng loạt cua biển (Scylla paramamosain) tại các vùng nuôi ĐBSCL vào mùa nắng nóng; cua mất phản xạ như đang ngủ lịm, các chân bò run rẩy và không tự lật lại được khi bị lật ngửa.",
  "symptoms": [
    "Cua lờ đờ như đang ngủ lịm, nằm im bất động hoặc bò yếu lên mé bờ vuông, mất phản xạ giơ càng tự vệ khi chạm vào",
    "Các chân bò run rẩy không kiểm soát; khi đặt cua nằm ngửa thì cua không thể tự lật sấp lại được",
    "Cua bỏ ăn, mai và thịt bên trong nhợt nhạt, cầm lên nhẹ tay; gan tuỵ teo nhạt màu hoặc có màu xám đục khi tách mai",
    "Cua chết rải rác rồi tăng rất nhanh thành hàng loạt (tỷ lệ hao hụt rất cao) khi thời tiết nắng nóng kéo dài hoặc môi trường biến động mạnh"
  ],
  "causes": [
    "Cua giống mang virus MCRV từ nguồn giống tự nhiên hoặc trại sản xuất giống không kiểm soát dịch bệnh",
    "Lây lan nhanh qua nước và tập tính ăn thịt cua yếu/cua chết trong vuông nuôi",
    "Nhiệt độ nước tăng cao mùa khô, độ mặn và pH biến động đột ngột làm bùng phát virus"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus MCRV; vớt bỏ ngay cua yếu bò bờ và cua chết đem tiêu huỷ xa vuông nuôi để cắt đường lây qua tập tính ăn đồng loại.",
    "Lấy mẫu cua sống có triệu chứng run chân gửi phòng xét nghiệm chẩn đoán PCR (phân biệt với WSSV và bệnh sữa Hematodinium).",
    "Thu hoạch sớm số cua khoẻ đã đạt cỡ thương phẩm; không xả nước vuông đang có dịch trực tiếp sang vuông lân cận và không thả bổ sung con giống mới khi dịch chưa dứt.",
    "Sau thu hoạch: tháo cạn, sên vét bùn, bón vôi và khử trùng kỹ bằng hoá chất sát trùng được phép, ngắt vụ cải tạo vuông trước khi thả lứa mới."
  ],
  "prevention": [
    "Chọn cua giống khoẻ, phản xạ kẹp mạnh, không lờ đờ từ trại giống có kiểm soát an toàn sinh học",
    "Giữ mực nước vuông nuôi đủ sâu vào mùa nắng nóng để hạn chế tăng nhiệt và sốc độ mặn",
    "Nuôi theo vụ rõ ràng có giai đoạn cải tạo ngắt vụ, tránh nuôi liên tục thu tỉa thả bù quanh năm"
  ],
  "productIds": ["chlorine-70", "iodine-90", "men-vi-sinh-day", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`, `[N13]`.

#### 38. Bệnh đốm nâu, rỉ sắt, ăn mòn vỏ mai ở cua biển
```json
{
  "id": "benh-dom-nau-an-mon-vo-cua-bien",
  "name": "Bệnh đốm nâu, rỉ sắt, ăn mòn vỏ mai ở cua biển",
  "agent": "Vi khuẩn phân giải kitin (Vibrio spp., Aeromonas spp., Pseudomonas spp.)",
  "group": "Vi khuẩn",
  "species": ["cua-bien"],
  "severity": "Trung bình",
  "summary": "Hội chứng đốm vỏ rất hay gặp trên cua nuôi thâm canh, cua nuôi vỗ gạch hoặc cua nuôi hộp tuần hoàn; mai, yếm và càng cua xuất hiện nhiều đốm nâu rỉ sắt ăn mòn thủng vỏ làm giảm giá trị thương phẩm và gây chết khi bội nhiễm.",
  "symptoms": [
    "Trên mai, yếm bụng và mặt trong các càng cua xuất hiện nhiều chấm hoặc mảng màu nâu rỉ sắt, vàng nâu đến đen",
    "Bề mặt vết đốm bị ăn mòn lõm xuống, thô ráp; nặng có thể thủng xuyên lớp vỏ kitin để lộ màng mềm bên dưới",
    "Cua giảm sức ăn, khó lột xác (dễ dính vỏ cũ tại vị trí loét), cua thương phẩm bị thương lái đánh rớt loại",
    "Khi bội nhiễm sâu vào khoang thân, cua yếu dần, dễ rụng càng và chết rải rác"
  ],
  "causes": [
    "Vỏ cua bị trầy xước do đánh bắt, buộc dây, vận chuyển hoặc cua cắn nhau khi nuôi mật độ dày",
    "Đáy ao/hệ thống nuôi hộp ô nhiễm chất hữu cơ, thức ăn tươi (cá tạp, ốc) dư thừa làm mật độ vi khuẩn ăn mòn vỏ tăng cao",
    "Nước nuôi ít thay, tích tụ khí độc H₂S và NH₃ kéo dài"
  ],
  "protocol": [
    "Tách riêng cua bị loét vỏ nặng (đặc biệt trong mô hình nuôi hộp/nuôi vỗ) để tránh lây lan và giảm nguy cơ cắn nhau.",
    "Cải thiện chất lượng nước: thay một phần nước sạch đã lắng lọc, siphon sạch chất thải hữu cơ đáy hộp/ao và cấy men vi sinh xử lý đáy.",
    "Sát trùng nước bằng chế phẩm sát trùng được phép để hạ mật độ vi khuẩn phân giải kitin trong môi trường nuôi.",
    "Với cua nuôi còn chu kỳ lột xác: bổ sung khoáng tạt, khoáng ăn và Vitamin C để hỗ trợ cua lột xác thay lớp vỏ mới lành lặn."
  ],
  "prevention": [
    "Thao tác nhẹ nhàng khi thu gom, vận chuyển và nuôi vỗ để tránh làm trầy xước vỏ mai",
    "Không cho ăn cá tạp dư thừa gây thối nước; định kỳ xử lý vi sinh làm sạch đáy ao và hệ thống lọc",
    "Thả mật độ hợp lý, tạo nhiều chà/giá thể trú ẩn trong vuông nuôi để giảm cua cắn nhau"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-day", "khoang-tat", "khoang-an", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

---

### 2.12. Nhóm Ốc Bươu & Ốc Hương (`oc-buou`, `oc-huong`) — 2 bệnh mới

#### 39. Bệnh sốc nước, ngộ độc phèn và pH thấp ở ốc bươu
```json
{
  "id": "benh-soc-nuoc-phen-ph-oc-buou",
  "name": "Bệnh sốc nước, ngộ độc phèn và pH thấp ở ốc bươu",
  "agent": "Nước mưa rửa trôi phèn (ion Fe²⁺, Al³⁺), pH và độ kiềm tụt thấp đột ngột kết hợp khí độc đáy ao",
  "group": "Môi trường-dinh dưỡng",
  "species": ["oc-buou"],
  "severity": "Nguy hiểm",
  "summary": "Vấn đề môi trường cực kỳ phổ biến vào đầu mùa mưa ở các ao nuôi ốc bươu đen trên đất phèn hoặc ao mới đào; làm ốc khép mài bỏ ăn, nổi nghiêng hàng loạt, vỏ bị bám vàng phèn và chết rộ sau mưa lớn.",
  "symptoms": [
    "Ốc đồng loạt nổi nghiêng hoặc nổi lờ đờ trên mặt nước, dạt vào mép bờ ngay sau các cơn mưa lớn hoặc sau khi thay nước mới",
    "Nắp mài ốc đóng kín kéo dài hoặc mở hé yếu ớt, ốc ngừng bám ăn bèo/thức ăn và tiết nhiều dịch nhớt trắng quanh miệng vỏ",
    "Vỏ ốc bị bám lớp cặn màu vàng cam (phèn sắt), bề mặt vỏ xỉn màu, lâu ngày dễ dẫn đến mòn vỏ, thủng đít",
    "Nước ao chuyển trong đột ngột hoặc có váng vàng nâu, đo pH tụt sâu dưới ngưỡng thích hợp cho ốc"
  ],
  "causes": [
    "Mưa lớn đầu mùa rửa trôi phèn từ bờ ao xuống làm tụt pH đột ngột và giải phóng ion sắt, nhôm gây độc cho mang ốc",
    "Bơm cấp trực tiếp nước giếng khoan chứa nhiều phèn sắt hoặc nước sông bị ô nhiễm thuốc bảo vệ thực vật vào ao/bể nuôi ốc",
    "Ao mới đào không được thau rửa phèn kỹ trước khi thả ốc giống"
  ],
  "protocol": [
    "Ngừng cho ăn ngay và xả bớt lớp nước mưa tầng mặt (nếu trời vừa mưa to); không cấp thêm nước chưa qua xử lý lắng lọc.",
    "Đo ngay pH và độ kiềm; bón vôi Dolomite hoặc vôi nông nghiệp từng bước để nâng và ổn định pH về ngưỡng thích hợp cho ốc (tránh nâng pH quá đột ngột trong một lần).",
    "Rải Zeolite hoặc chế phẩm lắng tụ phèn/giải độc nước được phép kết hợp tăng cường sục khí nhẹ và bổ sung khoáng tạt giàu Canxi.",
    "Vớt bỏ ốc chết ngay để tránh thối nước gây kế phát bệnh sưng vòi; sau khi nước ổn định thì cấy lại men vi sinh làm sạch đáy."
  ],
  "prevention": [
    "Thau rửa phèn, bón vôi và gây màu nước kỹ trước khi thả giống; rắc vôi trên bờ ao trước dự báo mưa lớn để trung hoà nước mưa chảy tràn",
    "Xây dựng ao/bể lắng xử lý khử phèn nước giếng khoan trước khi cấp vào bể nuôi ốc",
    "Theo dõi pH định kỳ hàng tuần và duy trì thực vật thuỷ sinh (bèo tấm, lục bình) che mát ổn định môi trường nước"
  ],
  "productIds": ["voi-dolomite", "zeolite-hat", "khoang-tat", "men-vi-sinh-day", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N6]`.

#### 40. Bệnh phồng màng áo, ngộ độc đáy cát ở ốc hương
```json
{
  "id": "benh-phong-mang-ao-noi-dau-oc-huong",
  "name": "Bệnh phồng màng áo, ngộ độc đáy cát ở ốc hương",
  "agent": "Nền đáy cát ô nhiễm yếm khí sinh khí độc H₂S, NH₃ kết hợp sốc độ mặn và vi khuẩn cơ hội Vibrio spp.",
  "group": "Môi trường-dinh dưỡng",
  "species": ["oc-huong"],
  "severity": "Nguy hiểm",
  "summary": "Thường gặp trong các ao đất lót cát hoặc bể xi măng nuôi ốc hương lâu ngày không vệ sinh cát đáy; lớp cát chuyển đen bốc mùi trứng thối làm ốc không vùi đáy, phồng màng áo, yếu sức và chết rải rác tăng dần.",
  "symptoms": [
    "Ốc đồng loạt ngoi lên nằm lộ trên mặt cát hoặc bò dạt lên thành bạt/thành bể, không chịu vùi mình xuống lớp cát đáy",
    "Phần màng áo quanh vành miệng vỏ sưng phồng nhợt nhạt, tiết nhiều dịch nhầy dính hạt cát, nắp mài không khép chặt",
    "Khi cào lớp cát đáy thấy cát chuyển màu đen sậm và bốc mùi hôi thối đặc trưng của khí H₂S",
    "Ốc bỏ ăn, phản xạ co rút vào vỏ chậm khi chạm tay vào, chết rải rác tăng nhanh nếu không cải tạo đáy kịp thời"
  ],
  "causes": [
    "Cho ăn cá tạp, giáp xác tươi dư thừa phân huỷ ngay trong lớp cát đáy làm đáy cát bị đen, yếm khí sinh H₂S và NH₃ cao",
    "Mật độ nuôi quá dày, hệ thống sục khí đáy yếu khiến oxy không thấm xuống được lớp cát",
    "Mưa lớn làm phân tầng độ mặn kết hợp đáy cát bẩn gây sốc toàn diện cho ốc hương"
  ],
  "protocol": [
    "Ngừng cho ăn ngay và vớt sạch toàn bộ thức ăn thừa, vỏ ốc chết trên mặt cát.",
    "Thay nước sạch đã lắng lọc có độ mặn tương đương, tăng cường sục khí mạnh để giải phóng khí độc và nâng oxy tầng đáy.",
    "Rải Zeolite hấp thụ khí độc kết hợp cấy men vi sinh xử lý đáy liên tục trong nhiều ngày để phân giải chất hữu cơ trong lớp cát; với bể xi măng nên xịt rửa/siphon sạch nền cát hoặc chuyển ốc sang bể cát sạch dự phòng nếu nền đáy đã quá đen bẩn.",
    "Nếu ốc có dấu hiệu bội nhiễm vi khuẩn (nhớt mùi hôi, loét vòi), sát trùng nhẹ nước bằng chế phẩm được phép theo hướng dẫn kỹ thuật, sau đó cấy lại men vi sinh."
  ],
  "prevention": [
    "Kiểm soát chặt khẩu phần ăn, thu gom sạch xương và thức ăn thừa sau mỗi cữ cho ăn",
    "Định kỳ cào xới nhẹ làm thoáng lớp cát đáy kết hợp dùng men vi sinh xử lý đáy suốt vụ nuôi",
    "Thay rửa, phơi khô và khử trùng triệt để toàn bộ cát đáy giữa các vụ nuôi ốc hương"
  ],
  "productIds": ["zeolite-hat", "men-vi-sinh-day", "oxy-vien", "iodine-90"]
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

---

### 2.13. Nhóm Nghêu & Sò Huyết (`ngheu-so`) — 2 bệnh mới

#### 41. Bệnh ký sinh trùng Perkinsus ở nghêu, sò huyết
```json
{
  "id": "benh-ky-sinh-perkinsus-ngheu-so",
  "name": "Bệnh ký sinh trùng Perkinsus ở nghêu, sò huyết",
  "agent": "Trùng bào tử nội bào Perkinsus olseni (và các loài Perkinsus spp.)",
  "group": "Ký sinh trùng",
  "species": ["ngheu-so"],
  "severity": "Rất nguy hiểm",
  "summary": "Tác nhân ký sinh trùng nguy hiểm hàng đầu nằm trong danh mục phải giám sát/công bố dịch, liên quan trực tiếp đến nhiều đợt nghêu trắng (Meretrix lyrata) và sò huyết chết hàng loạt tại Bến Tre, Trà Vinh, Tiền Giang, Cần Giờ.",
  "symptoms": [
    "Nghêu, sò trồi lên nằm lộ trên mặt bãi cát/bùn, há miệng yếu ớt, vỏ khép chậm hoặc không khép kín khi chạm vào",
    "Khi tách vỏ thấy cơ thịt gầy teo rạc (nhiều nước, không đầy vỏ), xoang cơ thể ngậm nhiều cát bẩn",
    "Trên màng áo và mang xuất hiện các đốm hoặc mảng nhỏ màu trắng kem dạng nốt viêm; tuyến tiêu hoá chuyển vàng nhợt",
    "Tỷ lệ chết rải rác tăng vọt thành hàng loạt (có thể lên rất cao) vào mùa nắng nóng khi độ mặn và nhiệt độ bãi nuôi tăng cao"
  ],
  "causes": [
    "Nhiễm trùng bào tử nội bào Perkinsus olseni lây truyền trực tiếp qua nguồn nước vùng bãi triều khi nghêu, sò chết phân huỷ giải phóng bào tử",
    "Nuôi thả mật độ quá dày ở vùng bãi cạn, thời gian phơi bãi nắng nóng kéo dài và độ mặn tăng cao vào mùa khô",
    "Con giống mang mầm bệnh di chuyển giữa các vùng nuôi mà không qua kiểm dịch"
  ],
  "protocol": [
    "Hiện chưa có thuốc điều trị đặc hiệu đối với Perkinsus ở quy mô bãi nuôi ngoài tự nhiên; tuyệt đối không xả hoá chất bừa bãi ra vùng bãi triều ven biển.",
    "Gửi mẫu nghêu/sò sống yếu đến cơ quan thú y hoặc Viện nghiên cứu (xét nghiệm RFTM/PCR) để khẳng định mức độ nhiễm Perkinsus và báo cáo địa phương.",
    "Thu gom sạch toàn bộ nghêu, sò chết trên bãi đem xử lý xa vùng nuôi để cắt nguồn phát tán bào tử ký sinh qua thuỷ triều.",
    "Nếu nghêu, sò đã đạt kích cỡ thương phẩm: chủ động thu hoạch sớm chạy dịch; với cỡ nhỏ cần san thưa mật độ và di dời ra vùng bãi sâu hơn có dòng nước lưu thông tốt."
  ],
  "prevention": [
    "Kiểm dịch chọn con giống khoẻ, sạch mầm bệnh Perkinsus và không lấy giống từ bãi đang có dịch",
    "Thả nuôi mật độ hợp lý, định kỳ san thưa và bố trí phân vùng bãi nuôi theo độ sâu tránh phơi bãi nắng gắt kéo dài",
    "Quan trắc định kỳ chất lượng nước và mẫu nghêu/sò trước cao điểm mùa khô để chủ động kế hoạch thu hoạch"
  ],
  "productIds": ["men-vi-sinh-day"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N3]`, `[N7]`, `[N9]`.

#### 42. Bệnh hoại tử mô do Vibrio và sốc nhiệt – độ mặn ở nghêu, sò huyết
```json
{
  "id": "benh-hoai-tu-vibrio-soc-nhiet-ngheu-so",
  "name": "Bệnh hoại tử mô do Vibrio và sốc nhiệt – độ mặn ở nghêu, sò huyết",
  "agent": "Vi khuẩn Vibrio spp. (V. parahaemolyticus, V. alginolyticus, V. vulnificus) bội nhiễm khi sốc nhiệt độ, độ mặn hoặc ô nhiễm đáy bãi",
  "group": "Vi khuẩn",
  "species": ["ngheu-so"],
  "severity": "Rất nguy hiểm",
  "summary": "Hội chứng gây chết hàng loạt trên nghêu bãi triều và sò huyết nuôi ao/vuông quảng canh khi nắng nóng gay gắt, phơi bãi lâu, mưa trái mùa tụt độ mặn đột ngột hoặc tiếp nhận nước thải giàu hữu cơ làm mật độ Vibrio tăng vọt.",
  "symptoms": [
    "Nghêu, sò trồi hẳn lên mặt bùn/cát, há vỏ, phản xạ khép vỏ rất yếu hoặc không còn phản xạ khi gõ nhẹ",
    "Khi mở vỏ thấy cơ thịt mềm nhão, nhợt màu, mang và màng áo bị hoại tử dễ rách nát, chảy dịch đục có mùi hôi thối",
    "Tuyến tiêu hoá nhũn nát đổi màu bất thường; mặt bãi nuôi có nhiều vỏ trống mới chết đồng loạt",
    "Thường bùng phát đột ngột sau các đợt nắng nóng kéo dài, thuỷ triều rút cạn lâu hoặc sau mưa lớn làm độ mặn giảm mạnh"
  ],
  "causes": [
    "Sốc nhiệt độ cao (nhiệt độ mặt bãi cát/bùn tăng cao lúc triều kiệt) hoặc sốc giảm độ mặn đột ngột sau mưa lớn, xả lũ",
    "Nền bãi/đáy ao sò huyết tích tụ nhiều bùn hữu cơ đen, yếm khí sinh H₂S từ nước thải vùng nuôi lân cận",
    "Mật độ vi khuẩn Vibrio tăng rất cao xâm nhập vào mô mang và ống tiêu hoá khi nhuyễn thể bị suy yếu"
  ],
  "protocol": [
    "Nhanh chóng thu gom toàn bộ xác nghêu, sò chết đem tiêu huỷ xa vùng nuôi để ngăn phân huỷ làm bùng phát thêm vi khuẩn Vibrio và khí độc.",
    "Với mô hình sò huyết nuôi ao/vuông: điều tiết giữ mực nước sâu ổn định nhiệt độ và độ mặn, không cấp nước lúc nguồn nước ngoài kênh đang ô nhiễm hoặc độ mặn chênh lệch lớn; có thể dùng men vi sinh xử lý đáy và Zeolite cải thiện nền bùn.",
    "Với bãi nuôi nghêu ngoài tự nhiên: san thưa khu vực mật độ dày, di chuyển nghêu sang bãi sâu ngập nước ổn định hơn và thu hoạch sớm đối với cỡ đã đạt thương phẩm.",
    "Lấy mẫu nước và mẫu nhuyễn thể gửi cơ quan chuyên môn kiểm tra mật độ Vibrio và loại trừ đồng nhiễm Perkinsus."
  ],
  "prevention": [
    "Cải tạo mặt bãi/đáy ao sò huyết bằng cách cày xới làm thoáng bùn, phơi đáy và bón vôi giữa các vụ nuôi",
    "Bố trí mật độ thả phù hợp sức tải của bãi nuôi hoặc vuông nuôi, tránh thả dày ở khu vực bãi cao phơi nắng lâu",
    "Theo dõi sát diễn biến thuỷ triều, thời tiết và độ mặn để chủ động điều tiết nước (vuông sò) hoặc thu hoạch trước đợt thời tiết cực đoan"
  ],
  "productIds": ["men-vi-sinh-day", "zeolite-hat", "voi-dolomite"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

---

### 2.14. Nhóm Vấn Đề Môi Trường & Dinh Dưỡng Đa Loài (`Môi trường-dinh dưỡng`) — 8 vấn đề phổ biến nhất tại Việt Nam

#### 43. Ngộ độc khí độc Amoniac (NH₃) ở tôm, cá
```json
{
  "id": "ngo-doc-khi-doc-nh3",
  "name": "Ngộ độc khí độc Amoniac (NH₃) ở tôm, cá",
  "agent": "Khí độc Amoniac không ion hoá (NH₃) tích tụ từ phân huỷ thức ăn thừa, phân thải và tảo tàn trong điều kiện pH và nhiệt độ nước cao",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-tre", "ca-chep", "tram-co", "luon"],
  "severity": "Rất nguy hiểm",
  "summary": "Vấn đề môi trường phổ biến bậc nhất trong ao nuôi thâm canh giai đoạn giữa và cuối vụ; NH₃ tự do thấm trực tiếp qua mang làm tổn thương tơ mang, rối loạn thần kinh, giảm miễn dịch và gây chết hàng loạt khi pH buổi chiều tăng cao.",
  "symptoms": [
    "Cá, tôm nổi đầu tập trung gần mặt nước hoặc sát dòng quạt khí, thở gấp dù đo oxy hoà tan không quá thấp",
    "Mang cá sưng đỏ sậm hoặc chuyển màu tím tái, tiết rất nhiều nhớt; mang tôm sưng, đổi màu xỉn",
    "Cá có thể bơi hỗn loạn, giật cục, mất thăng bằng; tôm nhảy tấp bờ, bỏ ăn đột ngột",
    "Nước ao thường có màu xanh đậm, nhiều bọt lâu tan, mùi khai/hôi nhẹ; tôm cá chết tăng mạnh vào buổi chiều khi pH và nhiệt độ nước lên đỉnh"
  ],
  "causes": [
    "Cho ăn dư thừa kéo dài, mật độ nuôi cao làm tích tụ lượng lớn đạm hữu cơ từ phân và thức ăn thừa dưới đáy ao",
    "Hệ vi khuẩn nitrat hoá yếu do lạm dụng chất sát trùng diệt mất vi sinh có lợi hoặc thiếu oxy đáy ao",
    "pH buổi chiều tăng cao và nhiệt độ nước nóng làm tỷ lệ khí độc NH₃ tự do tăng vọt so với dạng NH₄⁺ ít độc"
  ],
  "protocol": [
    "Giảm mạnh hoặc ngừng cho ăn ngay trong 1–2 ngày để cắt nguồn phát sinh chất thải giàu đạm mới.",
    "Tăng cường chạy quạt nước, sục khí tối đa và thay dần một phần nước sạch đã lắng lọc có pH phù hợp.",
    "Sử dụng Zeolite hoặc chế phẩm hấp thụ khí độc (như chiết xuất Yucca được phép) kết hợp điều chỉnh giảm pH buổi chiều về ngưỡng an toàn; tuyệt đối không bón vôi sống/vôi nung khi NH₃ đang cao vì tăng pH sẽ làm độc tính NH₃ tăng mạnh hơn.",
    "Bổ sung men vi sinh xử lý nước và đáy chứa nhóm vi khuẩn nitrat hoá, đồng thời trộn Vitamin C chống sốc và bổ gan khi tôm cá ăn trở lại."
  ],
  "prevention": [
    "Quản lý chặt khẩu phần ăn, kiểm tra sàng/nhá thường xuyên để không dư thừa thức ăn",
    "Siphon đáy định kỳ, duy trì men vi sinh phân huỷ hữu cơ và kiểm soát mật độ tảo ổn định pH",
    "Đo kiểm tra chỉ tiêu NH₃ và pH định kỳ nhiều lần mỗi tuần, đặc biệt từ giữa vụ nuôi trở đi"
  ],
  "productIds": ["zeolite-hat", "men-vi-sinh-day", "men-vi-sinh-nuoc", "oxy-vien", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N4]`, `[N9]`.

#### 44. Ngộ độc khí độc Nitrit (NO₂⁻ — bệnh máu nâu) ở tôm, cá
```json
{
  "id": "ngo-doc-khi-doc-no2",
  "name": "Ngộ độc khí độc Nitrit (NO₂⁻ — bệnh máu nâu) ở tôm, cá",
  "agent": "Khí độc Nitrit (NO₂⁻) tích tụ do quá trình nitrat hoá bị gián đoạn ở ao nuôi mật độ cao, thiếu oxy đáy hoặc ít vi sinh chuyển hoá",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-chep", "tram-co"],
  "severity": "Rất nguy hiểm",
  "summary": "Nitrit xâm nhập vào máu biến đổi sắc tố vận chuyển oxy khiến tôm cá bị ngạt thở từ bên trong (ở cá tạo dấu hiệu máu và mang chuyển màu nâu sô-cô-la rất đặc trưng), gây rớt đáy ở tôm và chết ngạt kéo dài ở cá.",
  "symptoms": [
    "Ở cá: tơ mang và máu chuyển từ đỏ tươi sang màu nâu sậm như màu sô-cô-la (bệnh máu nâu), cá nổi đầu đớp khí kéo dài dù oxy trong nước vẫn đủ",
    "Ở tôm: tôm nổi đầu, bơi lờ đờ tấp mé bờ, chậm lớn, vỏ mềm kéo dài và chết rải rác tăng mạnh vào thời điểm lột xác",
    "Tôm, cá giảm ăn rõ rệt, phản xạ chậm và dễ bùng phát đồng thời các bệnh vi khuẩn cơ hội",
    "Thường xuất hiện vào giữa và cuối vụ nuôi thâm canh, đặc biệt tại các ao nước ngọt hoặc ao tôm độ mặn thấp (ít ion Cl⁻)"
  ],
  "causes": [
    "Chu trình nitrat hoá bị tắc nghẽn ở bước chuyển NO₂⁻ sang NO₃⁻ do thiếu oxy đáy ao, kiềm thấp hoặc mật độ vi khuẩn Nitrobacter yếu",
    "Chất thải hữu cơ, bùn đáy tích tụ nhiều và thường xuyên đánh chất diệt khuẩn mạnh làm chết hệ vi sinh có lợi",
    "Ao nuôi nước ngọt hoặc độ mặn thấp thiếu ion Clorua (Cl⁻) cạnh tranh hấp thu với NO₂⁻ qua mang làm độc tính Nitrit tăng gấp nhiều lần"
  ],
  "protocol": [
    "Giảm lượng thức ăn ngay lập tức và tăng cường chạy quạt khí, sục khí đáy tối đa để bổ sung oxy cho tôm cá và thúc đẩy quá trình oxy hoá NO₂⁻ thành NO₃⁻.",
    "Thay dần một phần nước sạch giàu oxy và siphon sạch bùn thải hữu cơ đáy ao.",
    "Với ao cá nước ngọt hoặc tôm độ mặn thấp: tham khảo kỹ sư thuỷ sản bổ sung muối ăn (NaCl) ở ngưỡng an toàn theo loài để ion Cl⁻ cạnh tranh giảm hấp thu NO₂⁻ qua mang; bổ sung khoáng tạt và giữ kiềm ổn định.",
    "Cấy tăng cường men vi sinh chuyên xử lý khí độc (chứa nhóm vi khuẩn chuyển hoá Nitrit) kết hợp Vitamin C chống sốc vào thức ăn."
  ],
  "prevention": [
    "Đảm bảo oxy tầng đáy luôn đầy đủ suốt ngày đêm và duy trì độ kiềm ổn định giúp vi khuẩn nitrat hoá hoạt động mạnh",
    "Siphon đáy thường xuyên, không lạm dụng chất sát trùng mạnh phá vỡ hệ vi sinh ao nuôi",
    "Kiểm tra định kỳ chỉ tiêu NO₂⁻ bằng bộ test nước để can thiệp ngay khi có xu hướng tăng"
  ],
  "productIds": ["men-vi-sinh-day", "men-vi-sinh-nuoc", "oxy-vien", "khoang-tat", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N4]`, `[N9]`.

#### 45. Ngộ độc khí độc Hydro sunfua (H₂S) ở tôm, cá, lươn, cua
```json
{
  "id": "ngo-doc-khi-doc-h2s",
  "name": "Ngộ độc khí độc Hydro sunfua (H₂S) ở tôm, cá, lươn, cua",
  "agent": "Khí độc Hydro sunfua (H₂S) sinh ra từ phân huỷ yếm khí bùn đáy, chất hữu cơ và đất phèn giàu sunfat trong điều kiện pH thấp và thiếu oxy đáy",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-keo", "luon", "cua-bien"],
  "severity": "Rất nguy hiểm",
  "summary": "Cực độc ngay cả ở nồng độ rất nhỏ, ức chế hô hấp tế bào cực nhanh; đặc biệt nguy hiểm với các loài sống sát đáy như tôm, cua biển, cá kèo, lươn khi xáo trộn bùn đáy đen hoặc sau mưa lớn tụt pH.",
  "symptoms": [
    "Bùn đáy ao chuyển màu đen kịt, khi khuấy lên hoặc lúc quạt nước chạy thấy sủi bọt khí đen bốc mùi trứng thối rất đặc trưng",
    "Tôm, cá, cua đột ngột bỏ ăn, ngoi lên tầng mặt hoặc bò dạt lên mé bờ; tôm chết rải rác đến hàng loạt ngay dưới đáy ao (tôm mềm vỏ, mang đen/xám)",
    "Cá có biểu hiện mang tím sậm hoặc nhợt màu, bơi cuống cuồng rồi lật ngửa chết nhanh",
    "Thường xảy ra đột ngột vào rạng sáng, sau mưa lớn làm tụt pH đột ngột hoặc ngay sau khi kéo lưới/siphon làm xáo trộn mạnh lớp bùn đen"
  ],
  "causes": [
    "Lớp bùn đáy ao tích tụ quá dày, thiếu oxy tạo vùng yếm khí cho vi khuẩn khử sunfat sinh khí H₂S",
    "Ao đào trên vùng đất phèn tiềm tàng giàu hợp chất lưu huỳnh, cải tạo và phơi đáy không kỹ",
    "pH nước tụt thấp (nhất là dưới 7,5) làm phần lớn sunfua chuyển sang dạng khí H₂S tự do cực độc"
  ],
  "protocol": [
    "Ngừng cho ăn ngay; bật toàn bộ quạt nước, sục khí tầng đáy hết công suất và rải oxy viên cấp cứu để nhanh chóng oxy hoá khí H₂S và cứu thuỷ sản ngạt thở.",
    "Tuyệt đối không khuấy đảo mạnh lớp bùn đáy đen khi đang có tôm cá bị ngộ độc vì sẽ giải phóng thêm lượng lớn khí H₂S.",
    "Kiểm tra pH ngay: nếu pH thấp cần bón vôi nâng ổn định pH về ngưỡng an toàn (vì pH cao hơn làm giảm tỷ lệ dạng H₂S độc); kết hợp rải Zeolite hấp thụ khí độc và thay dần nước sạch tầng đáy.",
    "Cấy men vi sinh xử lý đáy (chứa nhóm vi khuẩn quang dưỡng/phân giải đáy) đều đặn và bổ sung Vitamin C chống sốc cho đàn nuôi."
  ],
  "prevention": [
    "Sên vét sạch bùn đen, bón vôi và phơi khô kỹ nền đáy giữa các vụ nuôi để oxy hoá hoàn toàn các hợp chất sunfua",
    "Bố trí hệ thống quạt khí và sục khí đáy hợp lý không để góc chết yếm khí; siphon đáy thường xuyên",
    "Giữ ổn định pH nước ao (nhất là sau mưa lớn) và sử dụng men vi sinh xử lý đáy định kỳ"
  ],
  "productIds": ["oxy-vien", "zeolite-hat", "men-vi-sinh-day", "voi-dolomite", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N4]`, `[N9]`.

#### 46. Thiếu oxy hoà tan cấp tính (nổi đầu, ngạt thở) ở tôm, cá
```json
{
  "id": "thieu-oxy-hoa-tan-cap-tinh",
  "name": "Thiếu oxy hoà tan cấp tính (nổi đầu, ngạt thở) ở tôm, cá",
  "agent": "Hàm lượng oxy hoà tan (DO) giảm sâu đột ngột do mật độ nuôi dày, tảo quá dày/sụp tảo, thời tiết âm u đứng gió hoặc sự cố hệ thống quạt khí",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-me", "ca-mu", "ca-chem", "ca-bop"],
  "severity": "Rất nguy hiểm",
  "summary": "Tình huống cấp cứu thường gặp nhất vào khoảng 2–6 giờ sáng, những ngày trời âm u không gió hoặc ngay sau khi tảo tàn/mất điện; nếu không xử lý trong thời gian ngắn có thể gây chết trắng toàn bộ ao hoặc lồng bè.",
  "symptoms": [
    "Toàn đàn cá đồng loạt nổi đầu lên sát mặt nước, há miệng đớp không khí liên tục (đớp bóng nước) và tụ dày quanh máy quạt nước hoặc đầu ống cấp nước",
    "Tôm nổi đầu, bơi lờ đờ sát mặt nước hoặc dạt kín mép bờ, phản ứng chậm khi soi đèn hay gõ nhẹ",
    "Cá lớn và tôm lớn (nhu cầu oxy cao nhất) thường có biểu hiện mệt và chết trước tiên; cá chết thường há rộng miệng và nắp mang banh rộng",
    "Thường xuất hiện rõ nhất lúc rạng sáng (2–6 giờ), sau cơn mưa rào chiều tối, ngày âm u kéo dài hoặc khi mất điện ngừng quạt khí"
  ],
  "causes": [
    "Mật độ tảo trong ao quá dày tiêu thụ lượng lớn oxy vào ban đêm hoặc tảo tàn đột ngột phân huỷ cạn oxy",
    "Mật độ thả nuôi vượt quá khả năng cung cấp oxy của hệ thống quạt/sục khí, hoặc mất điện/hỏng máy sục khí đột ngột",
    "Nuôi lồng bè đặt quá dày trên sông/vịnh lúc nước đứng (triều kiệt, không có dòng chảy) hoặc sau mưa lớn nước phân tầng đảo lộn đáy"
  ],
  "protocol": [
    "Ngừng cho ăn hoàn toàn ngay lập tức vì quá trình tiêu hoá làm tăng mạnh nhu cầu tiêu thụ oxy của tôm cá.",
    "Vận hành ngay toàn bộ quạt nước, máy sục khí, máy thổi khí dự phòng (hoặc dùng máy bơm phun mưa tạo bọt trên mặt ao) để cấp oxy khẩn cấp.",
    "Rải ngay oxy viên giải phóng oxy nhanh (Sodium percarbonate) tại khu vực tôm cá đang tụ dày để cứu đàn kịp thời.",
    "Cấp bổ sung nước mới sạch giàu oxy nếu có nguồn nước sẵn sàng; sau khi qua cơn nguy kịch cần kiểm tra nguyên nhân gốc (mật độ tảo, bùn đáy, khí độc) để xử lý triệt để tránh tái diễn đêm hôm sau."
  ],
  "prevention": [
    "Luôn có máy phát điện dự phòng, oxy viên dự trữ và kiểm tra hệ thống quạt khí trước mỗi tối",
    "Kiểm soát mật độ tảo hợp lý (giữ độ trong nước chuẩn), không nuôi mật độ quá dày và tăng quạt khí từ nửa đêm đến sáng sớm",
    "Đo oxy hoà tan (DO) định kỳ vào rạng sáng và điều chỉnh giảm cữ ăn chiều trong những ngày thời tiết âm u kéo dài"
  ],
  "productIds": ["oxy-vien", "men-vi-sinh-nuoc", "zeolite-hat", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N4]`, `[N9]`.

#### 47. Sốc môi trường (sốc pH, độ mặn, nhiệt độ) ở tôm, cá
```json
{
  "id": "soc-moi-truong-ph-do-man-nhiet-do",
  "name": "Sốc môi trường (sốc pH, độ mặn, nhiệt độ) ở tôm, cá",
  "agent": "Biến động đột ngột các yếu tố thuỷ lý hoá (pH, độ mặn, nhiệt độ nước) sau mưa lớn, nắng gắt, xả lũ, thay nước quá mức hoặc giao mùa",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-keo", "ca-mu", "ca-chem", "ca-bop"],
  "severity": "Nguy hiểm",
  "summary": "Sự thay đổi đột ngột của môi trường vượt ngưỡng thích nghi làm tôm cá rối loạn điều hoà áp suất thẩm thấu, tụt miễn dịch nhanh, gây chết sốc tức thời (nhất là con giống) và là ngòi nổ kích hoạt hàng loạt dịch bệnh virus, vi khuẩn.",
  "symptoms": [
    "Tôm, cá đột ngột bỏ ăn hoặc giảm ăn rõ rệt ngay sau mưa lớn, nắng gắt bất thường, gió lạnh tràn về hoặc sau khi thay nước lượng lớn",
    "Tôm bơi tấp mé bờ, nhảy loạn xạ, một số con bị cong thân, đục cơ hoặc lột xác rộ đồng loạt rồi mềm vỏ, rớt đáy",
    "Cá bơi lờ đờ tụ đàn ở góc ao/góc lồng, màu thân chuyển sẫm hoặc nhợt nhạt bất thường, da tiết nhiều nhớt đục",
    "Đo nước thấy biên độ pH sáng – chiều chênh lệch lớn (> 0,5 đơn vị), hoặc độ mặn/nhiệt độ thay đổi đột ngột trong thời gian ngắn"
  ],
  "causes": [
    "Mưa lớn kéo dài làm nước tầng mặt ngọt hoá và tụt pH nhanh, tạo phân tầng nhiệt độ – độ mặn trong ao nuôi",
    "Thay nước quá nhiều trong một lần bằng nguồn nước có pH, nhiệt độ hoặc độ mặn chênh lệch lớn so với ao đang nuôi",
    "Thuần hoá con giống quá nhanh khi thả giống mà không cân bằng nhiệt độ, độ mặn và pH"
  ],
  "protocol": [
    "Giảm hoặc ngừng cho ăn trong thời điểm thời tiết biến động mạnh để tránh gây thêm áp lực chuyển hoá cho tôm cá.",
    "Bật quạt nước, sục khí liên tục để phá phân tầng nước (trộn đều tầng nước mưa trên mặt với tầng nước đáy) và xả bớt nước mưa tầng mặt nếu ao có ống tràn.",
    "Đo ngay pH, độ kiềm, độ mặn và nhiệt độ: bón vôi Dolomite hoặc khoáng tạt để ổn định hệ đệm kiềm và khoáng chất; tạt Vitamin C chống sốc xuống nước hoặc trộn thức ăn khi đàn ăn lại.",
    "Theo dõi sát dấu hiệu bệnh truyền nhiễm trong 3–5 ngày sau đợt sốc để can thiệp sớm nếu vi khuẩn cơ hội bùng phát."
  ],
  "prevention": [
    "Giữ mực nước ao đủ sâu để tăng sức đệm nhiệt độ và hạn chế pha loãng độ mặn khi mưa lớn; duy trì độ kiềm ổn định giúp pH ít dao động",
    "Rắc vôi quanh bờ trước khi mưa lớn và chạy quạt nước ngay trong cơn mưa để chống phân tầng nước",
    "Thay nước từ từ từng phần với nguồn nước đã lắng xử lý tương đồng chỉ tiêu; thuần hoá giống cẩn thận trước khi thả"
  ],
  "productIds": ["voi-dolomite", "khoang-tat", "vitamin-c-25", "beta-glucan", "oxy-vien"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N4]`, `[N9]`.

#### 48. Ngộ độc tảo độc (tảo lam, tảo giáp, tảo mắt) và sụp tảo
```json
{
  "id": "ngo-doc-tao-doc-sup-tao",
  "name": "Ngộ độc tảo độc (tảo lam, tảo giáp, tảo mắt) và sụp tảo",
  "agent": "Tảo lam (Microcystis, Anabaena, Oscillatoria), tảo giáp (Dinoflagellates), tảo mắt (Euglena) nở hoa tiết độc tố và phân huỷ gây sụp tảo đột ngột",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-me"],
  "severity": "Nguy hiểm",
  "summary": "Tảo độc phát triển dày đặc tiết độc tố gây hại gan tuỵ, tắc ruột (kèm phân trắng ở tôm, mùi hôi bùn ở cá); khi tảo chết hàng loạt (sụp tảo) làm nước đục đột ngột, tụt oxy cấp tính và giải phóng khí độc hàng loạt.",
  "symptoms": [
    "Mặt nước ao nổi váng dày đặc màu xanh lam như sơn (tảo lam), màu nâu đỏ/trà đậm (tảo giáp) hoặc váng xanh rêu/đỏ gạch (tảo mắt), dạt nhiều cuối hướng gió kèm mùi tanh nồng",
    "Khi sụp tảo: màu nước chuyển đột ngột từ xanh đậm sang xám đục hoặc trong vắt kèm nhiều bọt trắng lâu tan và xác tảo nổi từng mảng",
    "Tôm giảm ăn, ruột đứt khúc hoặc chuyển xanh đen, dễ xuất hiện sợi phân trắng, gan tuỵ nhạt màu; cá nổi đầu sớm, mang dính bọt xanh và thịt cá có mùi hôi bùn",
    "pH nước dao động rất mạnh giữa sáng sớm và buổi chiều, tôm cá yếu và chết rải rác tăng mạnh sau khi tảo tàn"
  ],
  "causes": [
    "Ao nuôi dư thừa dinh dưỡng (đặc biệt là phốt pho và đạm từ thức ăn thừa, phân thải) dưới điều kiện nắng nóng kéo dài",
    "Tỷ lệ N:P mất cân đối, ít thay nước và không kiểm soát mật độ tảo bằng men vi sinh định kỳ",
    "Dùng hoá chất cắt tảo quá mạnh một lần làm toàn bộ tảo chết đồng loạt gây sụp tảo và ô nhiễm thứ cấp"
  ],
  "protocol": [
    "Giảm mạnh lượng thức ăn và vớt bỏ bớt váng tảo dày gom ở cuối hướng gió vào buổi sáng.",
    "Tăng cường chạy quạt nước, sục khí (đặc biệt ban đêm) và thay dần một phần nước sạch tầng mặt nếu có ao lắng sẵn sàng.",
    "Ưu tiên cắt tảo sinh học bằng men vi sinh đánh vào ban đêm (kết hợp mật rỉ đường theo hướng dẫn kỹ thuật) để tảo giảm từ từ mà không gây sụp tảo đột ngột; tránh đánh hoá chất diệt tảo mạnh khi tảo đang quá dày.",
    "Nếu đã xảy ra sụp tảo: rải oxy viên cứu nổi đầu, rải Zeolite lắng tụ xác tảo, siphon sạch xác tảo đáy ao và trộn bổ gan, men tiêu hoá, Vitamin C giải độc cho tôm cá."
  ],
  "prevention": [
    "Quản lý tốt lượng thức ăn, siphon đáy định kỳ để không tích tụ dinh dưỡng dư thừa kích thích tảo độc",
    "Theo dõi màu nước, độ trong và biên độ pH sáng – chiều hàng ngày; sử dụng men vi sinh ổn định hệ tảo có lợi (tảo khuê, tảo lục)",
    "Gây màu nước đúng kỹ thuật ngay từ đầu vụ và giữ độ kiềm ổn định"
  ],
  "productIds": ["men-vi-sinh-nuoc", "men-vi-sinh-day", "zeolite-hat", "oxy-vien", "bo-gan-plus"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N7]`, `[N9]`.

#### 49. Bệnh bọt khí (Gas Bubble Disease) ở tôm, cá giống
```json
{
  "id": "benh-bot-khi-tom-ca",
  "name": "Bệnh bọt khí (Gas Bubble Disease) ở tôm, cá giống",
  "agent": "Nước bị quá bão hoà khí hoà tan (O₂, N₂, CO₂) do nước giếng khoan bơm trực tiếp, tảo quang hợp quá mạnh lúc nắng gắt hoặc rò rỉ đường ống bơm hút khí",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-chep", "tram-co"],
  "severity": "Nguy hiểm",
  "summary": "Các bọt khí li ti hình thành dưới da, trong vây, mắt, tơ mang và hệ tuần hoàn của tôm giống, cá hương/cá giống khi khí trong nước vượt mức bão hoà, gây tắc mạch máu, nổi bụng và chết nhanh với tỷ lệ cao.",
  "symptoms": [
    "Trên vây, dưới lớp da mỏng, quanh mắt hoặc trên tơ mang cá giống thấy xuất hiện nhiều bóng/bọt khí nhỏ trong suốt li ti; mắt cá có thể lồi bất thường do tụ khí sau nhãn cầu",
    "Trên tôm giống: các bọt khí li ti bám ở mang, đầu ngực và phụ bộ; một số vùng cơ bụng có vệt trắng sáng do bọt khí tích tụ bên trong",
    "Cá giống bơi mất thăng bằng, nổi ngửa bụng hoặc bơi dạt mặt nước không lặn được; tôm giống nổi lơ lửng tấp bờ",
    "Thường bùng phát vào buổi trưa – chiều nắng gắt ở ao tảo rất dày hoặc ngay sau khi cấp nước giếng khoan trực tiếp vào bể ương"
  ],
  "causes": [
    "Bơm trực tiếp nước ngầm (giếng khoan) giàu khí N₂ và CO₂ áp suất cao vào bể/ao ương mà không qua giàn mưa hay bể sục khí đuổi khí",
    "Tảo trong ao ương phát triển quá dày, quang hợp mạnh dưới nắng gắt làm oxy hoà tan vượt xa ngưỡng bão hoà vào buổi chiều",
    "Đường ống hút của máy bơm bị hở hút lẫn không khí tạo áp suất cao hoà tan khí quá mức, hoặc đóng túi oxy vận chuyển cá giống sai áp suất"
  ],
  "protocol": [
    "Ngừng ngay việc cấp trực tiếp nước giếng khoan chưa qua xử lý vào bể/ao; kiểm tra và khắc phục ngay các điểm rò rỉ khí ở đường ống hút máy bơm.",
    "Với bể ương: chuyển dần tôm cá sang bể có nguồn nước sạch đã sục khí đuổi khí ổn định, kết hợp che lưới lan giảm bức xạ nắng gắt.",
    "Với ao đất quá bão hoà oxy do tảo dày buổi trưa: thay một phần nước sạch từ ao lắng, giảm mật độ tảo bằng men vi sinh và vận hành quạt nước vừa phải để giải phóng bớt khí dư ra khỏi mặt nước.",
    "Trộn bổ sung Vitamin C chống sốc và sát trùng nhẹ nước ao/bể sau đó để phòng vi khuẩn cơ hội xâm nhập vào các vị trí mô bị tổn thương do bọt khí."
  ],
  "prevention": [
    "Nước giếng khoan bắt buộc phải qua giàn mưa làm thoáng và bể lắng sục khí đủ thời gian trước khi cấp vào bể ương giống",
    "Kiểm soát mật độ tảo trong ao ương cá hương/tôm giống, giữ mực nước đủ sâu để thuỷ sản có tầng nước áp suất ổn định tránh nắng gắt",
    "Kiểm tra định kỳ độ kín của hệ thống ống hút máy bơm và tuân thủ kỹ thuật đóng bao oxy vận chuyển giống"
  ],
  "productIds": ["men-vi-sinh-nuoc", "iodine-90", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N4]`, `[N6]`, `[N9]`.

#### 50. Bệnh gan nhiễm mỡ và ngộ độc độc tố nấm mốc (Aflatoxin) ở cá
```json
{
  "id": "benh-gan-nhiem-mo-doc-to-nam-moc",
  "name": "Bệnh gan nhiễm mỡ và ngộ độc độc tố nấm mốc (Aflatoxin) ở cá",
  "agent": "Rối loạn chuyển hoá dinh dưỡng (thức ăn mất cân đối đạm/chất béo, thiếu Choline, Vitamin E/C) và độc tố nấm mốc (Aflatoxin từ nấm Aspergillus) trong thức ăn bảo quản ẩm mốc",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-tre", "ca-chep", "tram-co"],
  "severity": "Nguy hiểm",
  "summary": "Hội chứng dinh dưỡng rất phổ biến ở ao nuôi cá thâm canh cho ăn cường độ cao hoặc dùng thức ăn bảo quản ẩm nóng; gan cá sưng to chuyển vàng nhạt bở nhũn, miễn dịch suy sụp khiến đàn cá dễ chết rộ khi gặp mầm bệnh thứ cấp.",
  "symptoms": [
    "Khi mổ khám thấy gan cá sưng rất to, chuyển từ màu nâu đỏ sang màu vàng nhạt, trắng bệch hoặc loang lổ, mô gan rất bở dễ nát và có ánh mỡ khi cắt",
    "Lượng mỡ tích tụ dày đặc bao quanh ống ruột và xoang bụng, túi mật có thể sưng to dịch mật đổi màu",
    "Mang cá nhợt màu do thiếu máu, cá chậm lớn, hệ số chuyển đổi thức ăn (FCR) tăng cao bất thường",
    "Cá ăn yếu dần, bơi lờ đờ và chết rải rác kéo dài, đặc biệt chết tăng vọt khi thời tiết chuyển mùa hoặc có tác nhân vi khuẩn nhẹ"
  ],
  "causes": [
    "Thức ăn công nghiệp hoặc nguyên liệu tự chế (bắp, cám, khô dầu) bị ẩm mốc sinh độc tố Aflatoxin, hoặc dầu cá bị oxy hoá ôi khét",
    "Cho cá ăn khẩu phần quá dư năng lượng, chất béo cao kéo dài vượt khả năng chuyển hoá của gan",
    "Khẩu phần thiếu các yếu tố hướng mỡ và chống oxy hoá (Choline, Methionine, Inositol, Vitamin E, Vitamin C)"
  ],
  "protocol": [
    "Kiểm tra ngay kho thức ăn: loại bỏ hoàn toàn các bao thức ăn có dấu hiệu ẩm, vón cục, mốc xanh/trắng hoặc có mùi dầu ôi khét; chuyển sang lô thức ăn mới chất lượng tốt.",
    "Giảm tạm thời khẩu phần cho ăn hoặc cho ăn giãn cữ vài ngày để giảm tải chuyển hoá cho gan cá.",
    "Trộn đều các chế phẩm hỗ trợ chức năng gan và giải độc gan (chứa Sorbitol, Methionine, Betaine, Choline), kết hợp Vitamin C, Vitamin E và men tiêu hoá vào thức ăn trong thời gian phục hồi.",
    "Cải thiện môi trường nước (thay một phần nước, đánh men vi sinh đáy) để giảm stress và hạn chế vi khuẩn cơ hội tấn công đàn cá đang suy giảm miễn dịch."
  ],
  "prevention": [
    "Bảo quản thức ăn trên kệ kê cao cách ẩm, nơi khô thoáng, tuân thủ nguyên tắc nhập trước – xuất trước và không tích trữ thức ăn quá lâu trong mùa mưa ẩm",
    "Cho ăn đúng định lượng theo cỡ cá và nhiệt độ nước, tránh ép ăn quá mức làm tích mỡ nội tạng",
    "Định kỳ bổ sung sản phẩm bổ gan, giải độc gan và Vitamin C trong suốt chu kỳ nuôi thâm canh"
  ],
  "productIds": ["bo-gan-plus", "vitamin-c-25", "men-tieu-hoa", "men-vi-sinh-day"]
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

---

## Phần 3: Nguồn Tài Liệu Tham Khảo & Ghi Chú Rà Soát Chuyên Môn

### 3.1. Danh mục nguồn tham khảo uy tín

| Mã nguồn | Cơ quan / Tổ chức / Tạp chí | Tài liệu / Nội dung tham chiếu chính |
| :---: | :--- | :--- |
| `[N1]` | **Bộ Nông nghiệp & Phát triển Nông thôn (Bộ NN&PTNT)** | *Thông tư số 10/2016/TT-BNNPTNT* ngày 01/6/2016 (và các văn bản sửa đổi, bổ sung) ban hành Danh mục thuốc thú y được phép lưu hành, cấm sử dụng tại Việt Nam trong nuôi trồng thuỷ sản. |
| `[N2]` | **Bộ NN&PTNT / Cục Thuỷ sản / Cục Thú y & Trung tâm Khuyến nông Quốc gia** | Các công văn cảnh báo và hướng dẫn giám sát dịch bệnh thuỷ sản mới nổi (*TPD, DIV1, Perkinsus, EUS*), *Thông tư 04/2016/TT-BNNPTNT* quy định phòng chống dịch bệnh động vật thuỷ sản, và tài liệu khuyến nông về nuôi cá trê, lươn không bùn, ếch, ốc bươu đen, quản lý môi trường ao nuôi. |
| `[N3]` | **WOAH (Tổ chức Thú y Thế giới — trước đây là OIE)** | *Manual of Diagnostic Tests for Aquatic Animals* & *Aquatic Animal Health Code* — các chương bệnh bắt buộc khai báo/nguy hiểm: *DIV1, MrNV/XSV (WTD), EUS (Aphanomyces invadans), SVCV, Perkinsus olseni*. |
| `[N4]` | **FAO (Tổ chức Lương thực và Nông nghiệp Liên Hợp Quốc)** | Hướng dẫn an toàn sinh học, quản lý môi trường nước (NH₃, NO₂⁻, H₂S, DO, sốc môi trường, bệnh bọt khí), dinh dưỡng/độc tố nấm mốc (Aflatoxin) và bệnh học tôm nước lợ (*Vibrio, Fusarium, Lagenidium*), tôm càng xanh (*Macrobrachium rosenbergii*) và cá nước ngọt (*Bothriocephalus*). |
| `[N6]` | **Viện Nghiên cứu Nuôi trồng Thuỷ sản I (RIA 1)** | Nghiên cứu và hướng dẫn phòng trị bệnh cá nước ngọt phía Bắc: *Francisella noatunensis* subsp. *orientalis* trên cá rô phi, hội chứng lở loét EUS, nấm mang *Branchiomyces*, *Pseudomonas fluorescens*, virus SVC, *Myxobolus*, *Epistylis*, rận cá *Argulus*, sán dây *Bothriocephalus*, bệnh bọt khí và kỹ thuật môi trường ốc bươu đen. |
| `[N7]` | **Viện Nghiên cứu Nuôi trồng Thuỷ sản II (RIA 2)** | Khảo sát dịch tễ và khuyến cáo kỹ thuật vùng ĐBSCL: bệnh tôm nước lợ (*TPD, đốm đen, đỏ thân Vibrio, nấm đồng tiền Fusarium, rớt cục thịt*), bệnh cá tra (*vàng da vàng thịt, phù đầu bóng hơi*), cá lóc (*Aeromonas schubertii*), cua biển (*MCRV, đốm nâu vỏ*), và điều tra nghêu *Meretrix lyrata* / sò huyết chết hàng loạt (*Perkinsus olseni*, *Vibrio*, sốc môi trường). |
| `[N8]` | **Viện Nghiên cứu Nuôi trồng Thuỷ sản III (RIA 3)** | Nghiên cứu bệnh học trại giống tôm (*Lagenidium*) và kỹ thuật nuôi, quản lý đáy cát trên ốc hương (*Babylonia areolata*) tại Nam Trung Bộ. |
| `[N9]` | **Trường Thuỷ sản (Khoa Bệnh học Thuỷ sản) — Đại học Cần Thơ (CTU)** | Giáo trình bệnh học thuỷ sản và các công bố trên *Tạp chí Khoa học Đại học Cần Thơ*: bệnh đốm trắng nội tạng cá lóc (*Aeromonas schubertii*), bệnh xuất huyết cá kèo (*Streptococcus dysgalactiae*), bệnh trên lươn đồng (*Aeromonas hydrophila*, giun tròn *Camallanus*, sán dây *Caryophyllaeus*, sốt nóng), bệnh tôm càng xanh (*MrNV/XSV, Lactococcus garvieae, Probopyrus*), bệnh cá tra (*vàng da, Myxobolus*), bệnh cá trê, ếch, cua biển (*MCRV, đốm vỏ*), nghêu *Perkinsus* và quản lý chất lượng nước ao nuôi. |
| `[N10]` | **Viện Nuôi trồng Thuỷ sản — Trường Đại học Nha Trang (NTU)** | Nghiên cứu bệnh học và quản lý môi trường đáy cát trong nuôi thương phẩm ốc hương (*Babylonia areolata*) tại Khánh Hoà và miền Trung. |
| `[N11]` | **Trường Đại học Nông Lâm TP.HCM (NLU / HCMUAF)** | Các nghiên cứu bệnh học thuỷ sản phía Nam về vi khuẩn gây bệnh trên cá kèo (*Streptococcus dysgalactiae*) và cá nuôi nước ngọt/lợ. |
| `[N12]` | **Học viện Nông nghiệp Việt Nam (VNUA)** | Nghiên cứu và tài liệu hướng dẫn phòng trị bệnh cá nước ngọt (*Pseudomonas* đốm đỏ cá trắm/chép) và bệnh trên ếch thương phẩm (*phù thũng, giun sán đường ruột*). |
| `[N13]` | **Tạp chí Thuỷ sản Việt Nam & Bài báo khoa học quốc tế (*Aquaculture / JFD*)** | Các công bố cập nhật về dịch tễ học bệnh mới nổi trên giáp xác tại châu Á và Việt Nam: *Translucent Post-larva Disease (TPD — Vibrio parahaemolyticus Vhvp)*, *Decapod Iridescent Virus 1 (DIV1)* và *Mud Crab Reovirus (MCRV)*. |
| `[N14]` | **Tạp chí Khoa học và Công nghệ Việt Nam (`vjst.vn`) & Đề tài nghiên cứu cấp Bộ/Trường** | Các công bố trong nước về phân lập, chẩn đoán PCR vi khuẩn *Francisella noatunensis* subsp. *orientalis* trên cá rô phi/điêu hồng và *Aeromonas schubertii* trên cá lóc tại Việt Nam. |
| `[N15]` | **Tiêu chuẩn Quốc gia Việt Nam (TCVN)** | *TCVN 8710-14:2015* — Bệnh thuỷ sản — Quy trình chẩn đoán hội chứng lở loét (EUS) ở cá do nấm *Aphanomyces invadans*. |

### 3.2. Ghi chú cho bước tích hợp vào `src/catalog.js` & rà soát chuyên gia

- **Không có liều thuốc cụ thể trong `protocol`:** Toàn bộ 50 khối JSON đều trình bày hướng xử lý tổng quát, an toàn; khi triển khai thực tế, người nuôi và kỹ sư thuỷ sản căn cứ hướng dẫn trên nhãn sản phẩm được phép lưu hành và kết quả xét nghiệm/kháng sinh đồ của cán bộ thú y.
- **Tương thích `productIds`:** Toàn bộ 50 bệnh chỉ dùng các `productIds` đã tồn tại trong `src/catalog.js` (`iodine-90`, `bkc-80`, `chlorine-70`, `men-vi-sinh-nuoc`, `men-vi-sinh-day`, `men-tieu-hoa`, `bo-gan-plus`, `vitamin-c-25`, `beta-glucan`, `khoang-tat`, `khoang-an`, `voi-dolomite`, `zeolite-hat`, `oxy-vien`, `florfenicol-10`, `diet-ky-sinh`).
- **Mở rộng loài:** Nếu đưa toàn bộ 50 bệnh vào `src/catalog.js`, cần bổ sung 8 mã loài mới (`tom-cang-xanh`, `ca-loc`, `ca-tre`, `ca-me`, `ca-dieu-hong`, `ca-keo`, `luon`, `ngheu-so`) vào `SPECIES` và `GROUPS` như gợi ý ở đầu tài liệu để giao diện lọc theo loài hiển thị đầy đủ.
