# Kho Bệnh Thuỷ Sản Thông Dụng Tại Việt Nam (Nghiên Cứu Bổ Sung Cho `src/catalog.js`)

> **Mục tiêu:** Mở rộng danh mục bệnh trong app **Tôm Cá Khoẻ** từ 12 bệnh hiện có lên **54 bệnh** (bổ sung **42 bệnh mới**), phủ đủ các bệnh thông dụng nhất tại Việt Nam cho 12 loài hiện có và đề xuất thêm loài thứ 13 là **Cua biển (`cua-bien`, *Scylla* spp.)**.
>
> **Lưu ý kiểm duyệt chuyên môn & pháp lý:**
> 1. **Hoá chất và kháng sinh:** Toàn bộ phác đồ tuân thủ **Thông tư 10/2016/TT-BNNPTNT** (và các văn bản sửa đổi, bổ sung của Bộ NN&PTNT về Danh mục thuốc thú y được phép lưu hành, cấm sử dụng tại Việt Nam). **Tuyệt đối không khuyến nghị** 24 hoạt chất/nhóm chất cấm trong nuôi trồng thuỷ sản (như *Chloramphenicol, Nitrofuran/Furazolidone, Enrofloxacin, Ciprofloxacin, nhóm Fluoroquinolones, Malachite green, Trichlorfon/Dipterex, Cypermethrin, Deltamethrin, Trifluralin, Gentian Violet, Metronidazole/Nitroimidazole*...).
> 2. **Nguyên tắc dùng kháng sinh được phép:** Các kháng sinh được phép (như *Florfenicol, Oxytetracycline, Doxycycline, Amoxicillin* có số đăng ký dùng cho thuỷ sản) chỉ sử dụng cho bệnh do vi khuẩn khi cần thiết, dựa trên **kháng sinh đồ và chỉ định của cán bộ thú y**, đồng thời tuân thủ nghiêm **thời gian ngưng thuốc trước thu hoạch**.
> 3. **Khuôn dữ liệu:** Mỗi bệnh trong Phần 2 ở dạng khối JSON đúng khuôn `diseases` trong `src/catalog.js`, chuẩn hoá `group` về đúng 5 giá trị (`Virus`, `Vi khuẩn`, `Nấm`, `Ký sinh trùng`, `Môi trường-dinh dưỡng`), `severity` về 3 giá trị (`Rất nguy hiểm`, `Nguy hiểm`, `Trung bình`), có `symptoms` tập trung vào **3–5 dấu hiệu nhìn thấy bằng mắt** để hỗ trợ AI chẩn đoán qua ảnh, và kèm `productIds` chỉ tham chiếu các mã sản phẩm đã tồn tại trong `src/catalog.js` để Bin có thể chép vào code mà không gây lỗi tham chiếu.
> 4. **Thẩm định:** Nội dung được tổng hợp từ nguồn cơ quan chuyên môn (Bộ NN&PTNT/Cục Thuỷ sản, Viện NTTS I/II/III, ĐH Cần Thơ, ĐH Nha Trang, ĐH Nông Lâm, FAO, WOAH). Các điểm còn phụ thuộc vùng nuôi hoặc cần chốt liều chi tiết đều được đánh dấu rõ **(cần chuyên gia xác nhận)** để kỹ sư thuỷ sản / bác sĩ thú y rà soát trước khi phát hành chính thức.

---

## Đề Xuất Bổ Sung Loài Mới & Mở Rộng Nhẹ Danh Mục Cũ (Không Sửa Code Trong Tài Liệu Này)

1. **Đề xuất thêm loài `cua-bien` vào `SPECIES` và `GROUPS` trong `src/catalog.js`:**
   ```js
   // Trong SPECIES:
   "cua-bien": "Cua biển",

   // Trong GROUPS (thêm nhóm riêng hoặc ghép nhóm Giáp xác cùng Tôm):
   { id: "cua", name: "Cua", subgroups: [{ id: "cua", name: "Cua biển", species: ["cua-bien"] }] },
   ```
2. **Đề xuất mở rộng trường `species` cho 2 bệnh đã có trong `src/catalog.js`:**
   - `trung-banh-xe` (hiện chỉ `["ca-tra", "ca-ro-phi"]`) → đề xuất bổ sung thêm `"ca-chep"`, `"tram-co"` vì rất phổ biến ở 2 loài này.
   - `nam-thuy-mi` (hiện chỉ `["ca-tra", "ca-ro-phi"]`) → đề xuất bổ sung thêm `"ca-chep"`, `"tram-co"` vào mùa lạnh ở miền Bắc và miền Trung.
3. **Gợi ý nhóm sản phẩm có thể bổ sung sau (tuỳ chọn cho `products` trong `src/catalog.js`):**
   - `praziquantel` (trị sán lá đơn chủ được phép), `kmno4` (thuốc tím sát trùng/diệt ngoại ký sinh), `muoi-an` (tắm muối cho cá nước ngọt và ếch), `doxycycline-20` / `oxytetracycline-20` (kháng sinh được phép dùng theo kê đơn thú y).

---

## Phần 1: Bảng Tóm Tắt (Loài × Bệnh)

### 1.1. Tổng hợp độ phủ theo từng loài (13 loài)

| STT | Mã loài | Tên loài | Bệnh đã có trong `src/catalog.js` | Bệnh bổ sung mới trong tài liệu này | Tổng bệnh |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | `tom-the` | Tôm thẻ chân trắng | `dom-trang`, `hoai-tu-gan-tuy`, `phan-trang`, `dau-vang`, `mem-vo`, `den-mang`, `dong-rong` (7) | `vi-bao-tu-trung-ehp`, `hoai-tu-co-imnv`, `hoi-chung-taura-tsv`, `hoai-tu-duoi-vo-ihhnv`, `phat-sang-tom`, `cong-than-duc-co` (6) | **13** |
| 2 | `tom-su` | Tôm sú | `dom-trang`, `hoai-tu-gan-tuy`, `phan-trang`, `dau-vang`, `mem-vo`, `den-mang`, `dong-rong` (7) | `vi-bao-tu-trung-ehp`, `hoai-tu-duoi-vo-ihhnv`, `phat-sang-tom`, `cong-than-duc-co`, `benh-coi-mbv` (5) | **12** |
| 3 | `ca-tra` | Cá tra | `gan-than-mu`, `xuat-huyet`, `trung-banh-xe`, `nam-thuy-mi` (4) | `trang-gan-trang-mang-ca-tra`, `thoi-mang-vi-khuan`, `san-la-don-chu-ca-ngot`, `trung-qua-dua-ca-ngot` (4) | **8** |
| 4 | `ca-ro-phi` | Cá rô phi | `xuat-huyet`, `trung-banh-xe`, `nam-thuy-mi`, `lien-cau-khuan` (4) | `benh-tilv-ca-ro-phi`, `thoi-mang-vi-khuan`, `san-la-don-chu-ca-ngot`, `trung-qua-dua-ca-ngot` (4) | **8** |
| 5 | `ca-chep` | Cá chép | `xuat-huyet` (1) *(đề xuất mở rộng thêm `trung-banh-xe`, `nam-thuy-mi`)* | `benh-khv-ca-chep`, `thoi-mang-vi-khuan`, `viem-ruot-tram-co`, `san-la-don-chu-ca-ngot`, `trung-qua-dua-ca-ngot`, `trung-mo-neo` (6) | **7** |
| 6 | `tram-co` | Cá trắm cỏ | `xuat-huyet` (1) *(đề xuất mở rộng thêm `trung-banh-xe`, `nam-thuy-mi`)* | `xuat-huyet-virus-tram-co`, `thoi-mang-vi-khuan`, `viem-ruot-tram-co`, `san-la-don-chu-ca-ngot`, `trung-qua-dua-ca-ngot`, `trung-mo-neo` (6) | **7** |
| 7 | `ca-mu` | Cá mú | *(chưa có)* (0) | `hoai-tu-than-kinh-vnn`, `benh-iridovirus-ca-bien`, `lo-loet-vibrio-ca-bien`, `san-la-don-chu-ca-bien`, `trung-qua-dua-bien`, `ran-ca-bien` (6) | **6** |
| 8 | `ca-chem` | Cá chẽm (vược) | *(chưa có)* (0) | `hoai-tu-than-kinh-vnn`, `benh-iridovirus-ca-bien`, `lo-loet-vibrio-ca-bien`, `lien-cau-khuan-ca-bien`, `san-la-don-chu-ca-bien`, `ran-ca-bien` (6) | **6** |
| 9 | `ca-bop` | Cá bớp | *(chưa có)* (0) | `hoai-tu-than-kinh-vnn`, `lo-loet-vibrio-ca-bien`, `lien-cau-khuan-ca-bien`, `dom-trang-noi-tang-ca-bop`, `trung-qua-dua-bien`, `ran-ca-bien` (6) | **6** |
| 10 | `oc-buou` | Ốc bươu, ốc nhồi | *(chưa có)* (0) | `sung-voi-oc-buou`, `mon-dit-thoi-vo-oc-buou`, `benh-duong-ruot-oc-buou`, `dong-rong-ky-sinh-oc-buou` (4) | **4** |
| 11 | `oc-huong` | Ốc hương | *(chưa có)* (0) | `sung-voi-rung-voi-oc-huong`, `trang-than-thoi-thit-oc-huong`, `giun-duc-vo-polydora-oc-huong`, `mon-vo-oc-huong` (4) | **4** |
| 12 | `ech` | Ếch | *(chưa có)* (0) | `do-chan-lo-loet-ech`, `mu-mat-veo-co-xoe-tay-ech`, `chuong-bung-ech`, `gan-than-mu-ech`, `nam-da-ech` (5) | **5** |
| 13 | `cua-bien` | Cua biển *(đề xuất mới)* | *(chưa có loài)* (0) | `dom-trang-cua-bien`, `den-mang-cua-bien`, `mem-vo-lot-xac-cua-bien`, `benh-sua-duc-co-cua-bien`, `ky-sinh-trung-cua-bien` (5) | **5** |

---

### 1.2. Danh sách 42 bệnh bổ sung mới

| STT | Mã bệnh (`id`) | Tên bệnh | Nhóm (`group`) | Mức độ (`severity`) | Loài (`species`) | Nguồn chính |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `vi-bao-tu-trung-ehp` | Bệnh vi bào tử trùng (EHP) | Ký sinh trùng | Nguy hiểm | `tom-the`, `tom-su` | `[N2][N5][N7]` |
| 2 | `hoai-tu-co-imnv` | Bệnh hoại tử cơ (IMNV) | Virus | Rất nguy hiểm | `tom-the` | `[N2][N3][N7]` |
| 3 | `hoi-chung-taura-tsv` | Bệnh hội chứng Taura (TSV / đỏ đuôi) | Virus | Rất nguy hiểm | `tom-the` | `[N3][N4][N9]` |
| 4 | `hoai-tu-duoi-vo-ihhnv` | Bệnh hoại tử dưới vỏ và cơ quan tạo máu (IHHNV) | Virus | Nguy hiểm | `tom-the`, `tom-su` | `[N3][N4][N9]` |
| 5 | `phat-sang-tom` | Bệnh phát sáng trên tôm | Vi khuẩn | Nguy hiểm | `tom-the`, `tom-su` | `[N4][N7][N9]` |
| 6 | `cong-than-duc-co` | Bệnh cong thân, đục cơ | Môi trường-dinh dưỡng | Trung bình | `tom-the`, `tom-su` | `[N2][N9]` |
| 7 | `benh-coi-mbv` | Bệnh còi trên tôm sú (MBV) | Virus | Nguy hiểm | `tom-su` | `[N3][N4][N7]` |
| 8 | `trang-gan-trang-mang-ca-tra` | Bệnh trắng gan, trắng mang ở cá tra | Môi trường-dinh dưỡng | Nguy hiểm | `ca-tra` | `[N7][N9]` |
| 9 | `benh-tilv-ca-ro-phi` | Bệnh do virus TiLV ở cá rô phi | Virus | Rất nguy hiểm | `ca-ro-phi` | `[N2][N4][N6][N7]` |
| 10 | `benh-khv-ca-chep` | Bệnh virus herpes ở cá chép (KHV) | Virus | Rất nguy hiểm | `ca-chep` | `[N3][N6]` |
| 11 | `xuat-huyet-virus-tram-co` | Bệnh xuất huyết do virus ở cá trắm cỏ (GCRV) | Virus | Rất nguy hiểm | `tram-co` | `[N6][N12]` |
| 12 | `thoi-mang-vi-khuan` | Bệnh thối mang do vi khuẩn | Vi khuẩn | Nguy hiểm | `tram-co`, `ca-chep`, `ca-ro-phi`, `ca-tra` | `[N6][N9]` |
| 13 | `viem-ruot-tram-co` | Bệnh viêm ruột ở cá trắm cỏ, cá chép | Vi khuẩn | Nguy hiểm | `tram-co`, `ca-chep` | `[N6][N12]` |
| 14 | `san-la-don-chu-ca-ngot` | Bệnh sán lá đơn chủ ở cá nước ngọt | Ký sinh trùng | Trung bình | `ca-tra`, `ca-ro-phi`, `ca-chep`, `tram-co` | `[N6][N9]` |
| 15 | `trung-qua-dua-ca-ngot` | Bệnh đốm trắng / trùng quả dưa ở cá nước ngọt | Ký sinh trùng | Nguy hiểm | `ca-tra`, `ca-ro-phi`, `ca-chep`, `tram-co` | `[N6][N9]` |
| 16 | `trung-mo-neo` | Bệnh trùng mỏ neo | Ký sinh trùng | Trung bình | `ca-chep`, `tram-co` | `[N6][N9]` |
| 17 | `hoai-tu-than-kinh-vnn` | Bệnh hoại tử thần kinh (VNN) | Virus | Rất nguy hiểm | `ca-mu`, `ca-chem`, `ca-bop` | `[N3][N8][N10]` |
| 18 | `benh-iridovirus-ca-bien` | Bệnh do Iridovirus (cá mú ngủ) | Virus | Rất nguy hiểm | `ca-mu`, `ca-chem` | `[N3][N8][N10]` |
| 19 | `lo-loet-vibrio-ca-bien` | Bệnh xuất huyết, lở loét do Vibrio ở cá biển | Vi khuẩn | Nguy hiểm | `ca-mu`, `ca-chem`, `ca-bop` | `[N8][N10]` |
| 20 | `lien-cau-khuan-ca-bien` | Bệnh liên cầu khuẩn, mù mắt ở cá biển | Vi khuẩn | Nguy hiểm | `ca-chem`, `ca-bop` | `[N8][N10]` |
| 21 | `dom-trang-noi-tang-ca-bop` | Bệnh đốm trắng nội tạng ở cá bớp | Vi khuẩn | Rất nguy hiểm | `ca-bop` | `[N8][N10][N11]` |
| 22 | `san-la-don-chu-ca-bien` | Bệnh sán lá đơn chủ ở cá biển | Ký sinh trùng | Trung bình | `ca-mu`, `ca-chem` | `[N8][N10]` |
| 23 | `trung-qua-dua-bien` | Bệnh đốm trắng / trùng quả dưa biển | Ký sinh trùng | Nguy hiểm | `ca-mu`, `ca-bop` | `[N8][N10]` |
| 24 | `ran-ca-bien` | Bệnh rận cá biển | Ký sinh trùng | Trung bình | `ca-bop`, `ca-mu`, `ca-chem` | `[N8][N10]` |
| 25 | `sung-voi-oc-buou` | Bệnh sưng vòi ở ốc bươu, ốc nhồi | Vi khuẩn | Nguy hiểm | `oc-buou` | `[N2][N6]` |
| 26 | `mon-dit-thoi-vo-oc-buou` | Bệnh mòn đít, thối vỏ ở ốc bươu | Môi trường-dinh dưỡng | Trung bình | `oc-buou` | `[N2][N6]` |
| 27 | `benh-duong-ruot-oc-buou` | Bệnh đường ruột ở ốc bươu | Vi khuẩn | Nguy hiểm | `oc-buou` | `[N2][N6]` |
| 28 | `dong-rong-ky-sinh-oc-buou` | Bệnh đóng rong, ký sinh bám vỏ ở ốc bươu | Ký sinh trùng | Trung bình | `oc-buou` | `[N2][N6]` |
| 29 | `sung-voi-rung-voi-oc-huong` | Bệnh sưng vòi, đơ vòi, rụng vòi ở ốc hương | Vi khuẩn | Rất nguy hiểm | `oc-huong` | `[N8][N10]` |
| 30 | `trang-than-thoi-thit-oc-huong` | Bệnh trắng thân, thối thịt ở ốc hương | Vi khuẩn | Rất nguy hiểm | `oc-huong` | `[N8][N10]` |
| 31 | `giun-duc-vo-polydora-oc-huong` | Bệnh giun nhiều tơ đục vỏ ở ốc hương | Ký sinh trùng | Trung bình | `oc-huong` | `[N8][N10]` |
| 32 | `mon-vo-oc-huong` | Bệnh mòn vỏ, vỏ xù xì ở ốc hương | Môi trường-dinh dưỡng | Trung bình | `oc-huong` | `[N8][N10]` |
| 33 | `do-chan-lo-loet-ech` | Bệnh đỏ chân, đỏ đùi, lở loét ở ếch | Vi khuẩn | Nguy hiểm | `ech` | `[N9][N11][N12]` |
| 34 | `mu-mat-veo-co-xoe-tay-ech` | Bệnh mù mắt, vẹo cổ, xoè tay ở ếch | Vi khuẩn | Rất nguy hiểm | `ech` | `[N9][N12]` |
| 35 | `chuong-bung-ech` | Bệnh chướng bụng, đường ruột ở ếch | Vi khuẩn | Nguy hiểm | `ech` | `[N9][N12]` |
| 36 | `gan-than-mu-ech` | Bệnh gan thận mủ ở ếch | Vi khuẩn | Nguy hiểm | `ech` | `[N9][N12]` |
| 37 | `nam-da-ech` | Bệnh nấm da (nấm thuỷ mi) ở ếch | Nấm | Trung bình | `ech` | `[N2][N9]` |
| 38 | `dom-trang-cua-bien` | Bệnh đốm trắng ở cua biển | Virus | Rất nguy hiểm | `cua-bien` | `[N3][N7][N9]` |
| 39 | `den-mang-cua-bien` | Bệnh đen mang ở cua biển | Môi trường-dinh dưỡng | Trung bình | `cua-bien` | `[N7][N9]` |
| 40 | `mem-vo-lot-xac-cua-bien` | Bệnh mềm vỏ, lột xác không hoàn toàn ở cua biển | Môi trường-dinh dưỡng | Trung bình | `cua-bien` | `[N7][N9]` |
| 41 | `benh-sua-duc-co-cua-bien` | Bệnh sữa, đục cơ ở cua biển | Ký sinh trùng | Rất nguy hiểm | `cua-bien` | `[N7][N9]` |
| 42 | `ky-sinh-trung-cua-bien` | Bệnh ký sinh trùng bám mang và nội ký sinh ở cua biển | Ký sinh trùng | Nguy hiểm | `cua-bien` | `[N7][N9]` |

---

## Phần 2: Chi Tiết Từng Bệnh (Khối JSON Đúng Khuôn `src/catalog.js`)

### 2.1. Nhóm Tôm (`tom-the`, `tom-su`) — 7 bệnh bổ sung

#### 1. Bệnh vi bào tử trùng (EHP)
```json
{
  "id": "vi-bao-tu-trung-ehp",
  "name": "Bệnh vi bào tử trùng (EHP)",
  "agent": "Vi bào tử trùng Enterocytozoon hepatopenaei",
  "group": "Ký sinh trùng",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Ký sinh trong tế bào biểu mô ống gan tuỵ làm tôm chậm lớn rõ rệt, phân đàn mạnh dù vẫn ăn, gây thiệt hại kinh tế nặng và thường đi kèm bệnh phân trắng.",
  "symptoms": [
    "Đàn tôm phân cỡ rất lớn, nhiều con còi cọc dù nuôi lâu ngày",
    "Vỏ tôm mềm, màu sắc nhợt nhạt hoặc hơi đục",
    "Đường ruột rỗng, đứt khúc hoặc xoắn dạng lò xo, có thể kèm sợi phân trắng",
    "Gan tuỵ nhạt màu, teo nhỏ hoặc mềm nhũn"
  ],
  "causes": [
    "Tôm giống mang bào tử EHP từ trại giống (lây từ bố mẹ hoặc thức ăn tươi sống chưa xử lý)",
    "Bào tử EHP tồn lưu trong bùn đáy ao từ vụ trước chưa cải tạo kỹ",
    "Tôm ăn phải phân hoặc xác tôm nhiễm EHP trong ao nuôi"
  ],
  "protocol": [
    "Lấy mẫu tôm gửi xét nghiệm PCR để xác nhận EHP và định lượng mức độ nhiễm.",
    "Hiện chưa có thuốc đặc trị tiêu diệt hoàn toàn EHP trong cơ thể tôm; không lạm dụng kháng sinh.",
    "Nếu nhiễm nhẹ và tôm còn tăng trưởng: xi-phông đáy ao mỗi ngày để loại bỏ bào tử trong phân, tăng cường men tiêu hoá, bổ gan, Vitamin C và Beta-glucan vào thức ăn.",
    "Sát trùng nước định kỳ bằng Iodine, sau 48 giờ cấy lại men vi sinh xử lý đáy và nước.",
    "Nếu nhiễm nặng, tôm ngừng lớn kéo dài: cân nhắc thu tỉa/thu sớm để giảm lỗ thức ăn; sau thu hoạch dùng vôi sống (CaO) nâng pH nền đáy > 11 và phơi đáy kỹ để diệt bào tử (cần chuyên gia xác nhận quy trình khử trùng từng nền đất)."
  ],
  "prevention": [
    "Chọn tôm giống sạch bệnh, có kết quả xét nghiệm PCR âm tính EHP",
    "Cải tạo ao triệt để giữa các vụ: vét sạch bùn đen, bón vôi nung (CaO) khử đáy và phơi khô",
    "Không dùng thức ăn tươi sống chưa qua xử lý nhiệt hoặc chưa xét nghiệm EHP",
    "Duy trì xi-phông đáy và cấy vi sinh định kỳ để giảm tích tụ hữu cơ"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-day", "men-tieu-hoa", "bo-gan-plus", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N5]`, `[N7]`, `[N12]`.

#### 2. Bệnh hoại tử cơ (IMNV)
```json
{
  "id": "hoai-tu-co-imnv",
  "name": "Bệnh hoại tử cơ (IMNV)",
  "agent": "Virus IMNV (Infectious Myonecrosis Virus)",
  "group": "Virus",
  "species": ["tom-the"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus gây đục trắng rồi hoại tử đỏ ở cơ bụng và cơ đuôi tôm thẻ chân trắng, bùng phát mạnh khi sốc môi trường với tỷ lệ chết 40–70%.",
  "symptoms": [
    "Cơ phần bụng cuối và đốt đuôi chuyển màu trắng đục rõ rệt, mất độ trong suốt",
    "Vùng cơ đục chuyển sang màu đỏ cam như tôm chín khi bệnh tiến triển nặng",
    "Đuôi có thể sưng nhẹ, hoại tử cục bộ ở các đốt cuối",
    "Tôm bơi lờ đờ rồi chết rải rác kéo dài, tăng đột biến sau mưa lớn hoặc kéo lưới"
  ],
  "causes": [
    "Con giống mang mầm bệnh IMNV",
    "Sốc môi trường đột ngột (biến động độ mặn, nhiệt độ, oxy hoà tan thấp)",
    "Kéo chài, đánh bắt hoặc thay nước quá nhanh gây stress mạnh cho đàn tôm",
    "Tôm khoẻ ăn xác tôm bệnh trong ao"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus IMNV; lấy mẫu xét nghiệm RT-PCR để phân biệt với đục cơ do thiếu khoáng.",
    "Không xả nước ao bệnh chưa xử lý ra ngoài; tránh gây sốc thêm (hạn chế kéo lưới, thay nước đột ngột).",
    "Tăng cường chạy quạt đảm bảo oxy hoà tan ≥ 5 mg/L, ổn định độ mặn, pH và kiềm.",
    "Giảm 30–40% lượng thức ăn, trộn Vitamin C, Beta-glucan và khoáng ăn giúp hạn chế tôm chết rải rác; sát trùng nhẹ nước ao bằng Iodine.",
    "Nếu tôm đã đạt cỡ thương phẩm và tỷ lệ chết tăng nhanh: thu hoạch sớm, sau đó khử trùng nước bằng Chlorine 30 ppm trước khi xả thải."
  ],
  "prevention": [
    "Chọn giống sạch bệnh có xét nghiệm RT-PCR âm tính IMNV",
    "Quản lý môi trường ổn định, che chắn hoặc chuẩn bị nước dự trữ tránh sốc độ mặn khi mưa lớn",
    "Duy trì oxy hoà tan cao và bổ sung khoáng, Vitamin C định kỳ",
    "Sát trùng kỹ dụng cụ, ao lắng và hạn chế động vật trung gian vào ao"
  ],
  "productIds": ["iodine-90", "chlorine-70", "vitamin-c-25", "beta-glucan", "khoang-an", "oxy-vien"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N3]`, `[N7]`.

#### 3. Bệnh hội chứng Taura (TSV / đỏ đuôi)
```json
{
  "id": "hoi-chung-taura-tsv",
  "name": "Bệnh hội chứng Taura (TSV)",
  "agent": "Virus TSV (Taura Syndrome Virus)",
  "group": "Virus",
  "species": ["tom-the"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh do virus thường xuất hiện ở giai đoạn tôm thẻ 14–40 ngày tuổi, gây đỏ đuôi, mềm vỏ và chết cấp tính 40–90%; giai đoạn mạn tính để lại các đốm đen trên vỏ.",
  "symptoms": [
    "Quạt đuôi và chân bơi chuyển đỏ nhạt đến đỏ sậm, phồng nhẹ (giai đoạn cấp tính)",
    "Vỏ tôm mềm, đường ruột rỗng, tôm bơi lờ đờ tấp mé bờ",
    "Xuất hiện nhiều đốm đen nhỏ không đều trên vỏ thân ở tôm sống sót (giai đoạn mạn tính)",
    "Tôm chết tập trung vào thời điểm lột xác"
  ],
  "causes": [
    "Tôm giống mang virus TSV",
    "Lây lan ngang qua nguồn nước, chim ăn tôm hoặc côn trùng thuỷ sinh mang virus giữa các ao",
    "Môi trường ao biến động làm tôm suy yếu trong giai đoạn lột xác"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus; lấy mẫu gửi xét nghiệm RT-PCR để xác định chắc chắn.",
    "Cách ly ao bệnh, không xả nước sống ra kênh cấp chung, dùng lưới chắn chim và giáp xác.",
    "Nếu tôm đủ cỡ: thu hoạch sớm; nếu tôm nhỏ chết hàng loạt: xử lý Chlorine 30 ppm toàn ao trước khi xả bỏ.",
    "Với ao chưa nhiễm lân cận: sát trùng nước bằng Iodine, giữ kiềm 120–180 mg/L, bổ sung Vitamin C và Beta-glucan tăng sức đề kháng."
  ],
  "prevention": [
    "Thả tôm giống có kiểm dịch và xét nghiệm PCR âm tính TSV",
    "Cải tạo ao kỹ, diệt giáp xác tạp và chim cá tạp quanh ao",
    "Ổn định môi trường ao nuôi, đặc biệt trong 45 ngày đầu sau thả"
  ],
  "productIds": ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan", "voi-dolomite"]
}
```
*Nguồn tham chiếu:* `[N3]`, `[N4]`, `[N9]`.

#### 4. Bệnh hoại tử dưới vỏ và cơ quan tạo máu (IHHNV)
```json
{
  "id": "hoai-tu-duoi-vo-ihhnv",
  "name": "Bệnh còi, biến dạng chủy (IHHNV)",
  "agent": "Virus IHHNV (Infectious Hypodermal and Hematopoietic Necrosis Virus)",
  "group": "Virus",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Gây hội chứng còi cọc và dị hình chủy (RDS) phổ biến trên tôm thẻ chân trắng và tôm sú, làm đàn tôm phân cỡ rất lớn và giảm mạnh giá trị thương phẩm.",
  "symptoms": [
    "Chủy đầu tôm cong vẹo sang một bên hoặc ngắn bất thường",
    "Râu tôm bị quăn queo, gãy ngắn, vỏ đầu ngực gồ ghề hoặc nhăn nheo",
    "Đốt bụng thứ 6 có thể dị hình, thân tôm còi nhỏ không đồng đều",
    "Tôm sú nhiễm nặng có thể chuyển màu xanh đục, bơi lờ đờ rồi chìm đáy"
  ],
  "causes": [
    "Lây truyền dọc từ tôm bố mẹ nhiễm virus sang ấu trùng",
    "Tôm giống không qua xét nghiệm PCR",
    "Tồn lưu mầm bệnh từ giáp xác tự nhiên trong ao nuôi"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus IHHNV; gửi mẫu xét nghiệm PCR để khẳng định nguyên nhân còi.",
    "Không xả nước ao nhiễm sang các ao khác; vớt loại bỏ tôm dị hình, yếu để giảm lây lan qua ăn thịt lẫn nhau.",
    "Bổ sung men tiêu hoá, Vitamin C, Beta-glucan và khoáng ăn nhằm hỗ trợ các cá thể còn phát triển đạt cỡ thương phẩm.",
    "Duy trì chất lượng nước ổn định, cấy vi sinh định kỳ tránh bội nhiễm vi khuẩn Vibrio."
  ],
  "prevention": [
    "Bắt buộc chọn tôm giống có xét nghiệm PCR âm tính IHHNV từ cơ sở uy tín",
    "Xử lý nước cấp qua ao lắng và lưới lọc mịn ngăn giáp xác hoang dã",
    "Cải tạo, sát trùng đáy ao triệt để giữa các vụ nuôi"
  ],
  "productIds": ["iodine-90", "men-tieu-hoa", "vitamin-c-25", "beta-glucan", "khoang-an"]
}
```
*Nguồn tham chiếu:* `[N3]`, `[N4]`, `[N9]`.

#### 5. Bệnh phát sáng trên tôm
```json
{
  "id": "phat-sang-tom",
  "name": "Bệnh phát sáng trên tôm",
  "agent": "Vi khuẩn Vibrio harveyi (và một số loài Vibrio phát sáng)",
  "group": "Vi khuẩn",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Thường gặp ở giai đoạn tôm giống và tôm nuôi 1–2 tháng đầu khi ao giàu chất hữu cơ; thân tôm và nước ao phát ánh sáng xanh lục trong bóng tối.",
  "symptoms": [
    "Quan sát ban đêm (tắt đèn) thấy thân tôm hoặc mặt nước phát ánh sáng màu xanh lục",
    "Tôm giảm ăn, bơi lờ đờ tấp mé bờ, màu thân sậm hoặc nhợt nhạt",
    "Gan tuỵ nhợt màu, teo nhẹ, đường ruột ít thức ăn",
    "Tôm chết rải rác dưới đáy, tỷ lệ hao hụt cao ở tôm nhỏ"
  ],
  "causes": [
    "Đáy ao tích tụ nhiều bùn đen, thức ăn thừa và xác tảo tàn",
    "Độ mặn cao, nhiệt độ cao tạo điều kiện cho Vibrio harveyi phát triển mạnh",
    "Nguồn nước cấp chưa xử lý diệt khuẩn kỹ hoặc con giống đã nhiễm từ trại ương"
  ],
  "protocol": [
    "Giảm 30–50% lượng thức ăn trong 3–5 ngày, tăng sục khí và xi-phông đáy ao.",
    "Diệt khuẩn nước bằng Iodine vào buổi tối theo liều hướng dẫn.",
    "Sau 48 giờ diệt khuẩn, cấy men vi sinh xử lý nước và đáy liều cao để cạnh tranh mật độ Vibrio.",
    "Trộn bổ gan, men tiêu hoá và Vitamin C vào thức ăn liên tục 7 ngày.",
    "Nếu nhiễm nặng không giảm: kiểm tra mật độ Vibrio trên đĩa TCBS và tham vấn cán bộ thú y để dùng kháng sinh được phép theo kháng sinh đồ (không dùng kháng sinh cấm), tuân thủ thời gian ngưng thuốc."
  ],
  "prevention": [
    "Chọn tôm giống khoẻ, kiểm tra phát sáng trong tối trước khi thả",
    "Quản lý thức ăn chặt chẽ, tránh dư thừa gây bẩn đáy ao",
    "Định kỳ cấy men vi sinh 5–7 ngày/lần và theo dõi mật độ Vibrio (< 10³ CFU/mL)"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-nuoc", "men-vi-sinh-day", "bo-gan-plus", "men-tieu-hoa", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

#### 6. Bệnh cong thân, đục cơ
```json
{
  "id": "cong-than-duc-co",
  "name": "Bệnh cong thân, đục cơ",
  "agent": "Thiếu khoáng (Ca, Mg, K) và sốc môi trường (nhiệt độ, độ mặn, oxy thấp)",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su"],
  "severity": "Trung bình",
  "summary": "Thớ cơ bụng chuyển trắng đục và thân tôm co cong cứng không duỗi thẳng được, thường xảy ra sau nắng nóng gắt, thiếu oxy cục bộ hoặc kiểm tra nhá giữa trưa.",
  "symptoms": [
    "Phần cơ dọc lưng và bụng chuyển màu trắng đục thay vì trong suốt",
    "Thân tôm cong gập sát đuôi vào ngực, cứng đơ không tự duỗi thẳng được",
    "Xảy ra đồng loạt sau khi kéo nhá dưới nắng nóng hoặc khi quạt khí ngừng đột ngột",
    "Không có đốm đỏ hoại tử ở đuôi (điểm phân biệt ban đầu với IMNV)"
  ],
  "causes": [
    "Thiếu hụt khoáng thiết yếu (Canxi, Magie, Kali) trong nước ao hoặc thức ăn",
    "Oxy hoà tan thấp, nhiệt độ nước tăng cao bất thường hoặc chênh lệch nhiệt độ nước và không khí lớn",
    "Thao tác kéo lưới, nhấc nhá kiểm tra vào lúc trời nắng gắt làm tôm giật mình co cơ"
  ],
  "protocol": [
    "Kiểm tra ngay oxy hoà tan, độ kiềm, độ mặn và chạy tối đa hệ thống quạt khí; rải oxy viên nếu oxy thấp cấp tính.",
    "Tạt khoáng tổng hợp (giàu Ca, Mg, K) vào buổi tối liên tục 3–5 ngày.",
    "Trộn khoáng ăn và Vitamin C vào thức ăn 2 cữ/ngày trong 5–7 ngày.",
    "Hạn chế nhấc nhá, kéo lưới vào khung giờ nắng gắt (10–15 giờ); nếu tình trạng đục cơ kéo dài kèm chết tăng dần, gửi mẫu PCR loại trừ IMNV."
  ],
  "prevention": [
    "Duy trì oxy hoà tan ≥ 5 mg/L và độ kiềm 120–180 mg/L",
    "Bổ sung khoáng tạt và khoáng ăn định kỳ, nhất là giai đoạn tôm lột xác và khi nuôi độ mặn thấp",
    "Kiểm tra nhá nhẹ nhàng vào sáng sớm hoặc chiều mát"
  ],
  "productIds": ["khoang-tat", "khoang-an", "voi-dolomite", "vitamin-c-25", "oxy-vien"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N9]`.

#### 7. Bệnh còi trên tôm sú (MBV)
```json
{
  "id": "benh-coi-mbv",
  "name": "Bệnh còi trên tôm sú (MBV)",
  "agent": "Virus MBV (Monodon Baculovirus / Penaeus monodon nudivirus)",
  "group": "Virus",
  "species": ["tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Virus ký sinh trong nhân tế bào gan tuỵ tôm sú gây còi cọc mạn tính, phân đàn mạnh, dễ đóng rong và làm tăng cao hệ số thức ăn.",
  "symptoms": [
    "Tôm sú chậm lớn rõ rệt, kích cỡ đàn chênh lệch rất lớn sau 1–2 tháng nuôi",
    "Màu thân sậm tối hoặc xanh xám, vỏ dễ bám rong nhớt do ít lột xác",
    "Gan tuỵ teo nhỏ, nhạt màu hơn bình thường",
    "Tôm ăn yếu, hoạt động chậm chạp, chết rải rác khi môi trường xấu"
  ],
  "causes": [
    "Tôm giống nhiễm MBV truyền từ tôm bố mẹ (chất thải bám vỏ trứng trong trại giống)",
    "Lây ngang qua phân và xác tôm bệnh trong ao nuôi mật độ cao",
    "Môi trường nước xấu, thiếu oxy làm bệnh bùng phát rõ hơn"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus MBV; kiểm tra thể ẩn trong gan tuỵ dưới kính hiển vi hoặc gửi xét nghiệm PCR để khẳng định.",
    "Duy trì môi trường ao sạch, tăng sục khí và cấy men vi sinh định kỳ để tránh bội nhiễm vi khuẩn, ký sinh bám vỏ.",
    "Trộn men tiêu hoá, bổ gan, Vitamin C và Beta-glucan vào thức ăn giúp cải thiện tăng trưởng ở đàn nhiễm nhẹ.",
    "Nếu tỷ lệ còi quá cao không còn hiệu quả kinh tế: thu sớm và cải tạo, sát trùng ao bằng Chlorine 30 ppm trước khi thả vụ mới."
  ],
  "prevention": [
    "Chọn tôm sú giống có kiểm dịch và xét nghiệm PCR âm tính MBV",
    "Cơ sở sản xuất giống cần rửa trứng sạch bằng nước biển đã sát trùng đúng quy trình",
    "Cải tạo ao kỹ, nuôi mật độ hợp lý và tránh gây stress môi trường"
  ],
  "productIds": ["iodine-90", "chlorine-70", "bo-gan-plus", "men-tieu-hoa", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N3]`, `[N4]`, `[N7]`.

---

### 2.2. Nhóm Cá Nước Ngọt (`ca-tra`, `ca-ro-phi`, `ca-chep`, `tram-co`) — 9 bệnh bổ sung

#### 8. Bệnh trắng gan, trắng mang ở cá tra
```json
{
  "id": "trang-gan-trang-mang-ca-tra",
  "name": "Bệnh trắng gan, trắng mang ở cá tra",
  "agent": "Rối loạn môi trường (khí độc NH₃, NO₂, tảo độc), thiếu dinh dưỡng, có thể kết hợp ký sinh trùng hoặc nhiễm khuẩn kế phát",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra"],
  "severity": "Nguy hiểm",
  "summary": "Thường xảy ra trên cá tra nuôi thâm canh khi nước ao ô nhiễm khí độc hoặc thiếu sắt, vitamin; mang và gan cá chuyển trắng bệch do thiếu máu và tổn thương tế bào gan.",
  "symptoms": [
    "Mang cá chuyển màu hồng nhợt đến trắng bệch, có thể kèm nhiều nhớt",
    "Khi mổ khám thấy gan chuyển màu trắng nhạt hoặc vàng nhạt, dễ bở",
    "Cơ thịt cá có màu nhợt hoặc hơi vàng, cá giảm ăn và bơi lờ đờ gần mặt nước",
    "Cá chết rải rác tăng dần nếu không cải thiện nước kịp thời"
  ],
  "causes": [
    "Mật độ nuôi cao, đáy ao tích tụ bùn hữu cơ sinh khí độc NH₃, NO₂, H₂S",
    "Mật độ tảo dày, biến động pH mạnh hoặc thiếu oxy cục bộ",
    "Thức ăn kém chất lượng, thiếu khoáng vi lượng (sắt), vitamin hoặc bị nhiễm độc tố nấm mốc",
    "Ký sinh trùng bám mang (trùng bánh xe, sán lá đơn chủ) hoặc nhiễm khuẩn kế phát làm mất máu"
  ],
  "protocol": [
    "Kiểm tra ngay các chỉ tiêu nước (NH₃, NO₂, pH, oxy hoà tan) và soi tươi mang cá để loại trừ sán lá đơn chủ/trùng bánh xe.",
    "Thay 30–50% nước sạch từ từ, tăng cường sục khí/quạt nước; dùng Zeolite và men vi sinh xử lý đáy để giảm khí độc.",
    "Giảm 30–50% lượng thức ăn trong 3–5 ngày, kiểm tra loại bỏ thức ăn có dấu hiệu ẩm mốc.",
    "Trộn bổ gan, Vitamin C, men tiêu hoá và khoáng vi lượng (nhất là khoáng sắt/vitamin nhóm B — cần chuyên gia xác nhận liều theo cỡ cá) liên tục 7–10 ngày.",
    "Nếu phát hiện ký sinh trùng mang hoặc nhiễm khuẩn kế phát: xử lý sát trùng nước (Iodine/BKC) và điều trị theo hướng dẫn cán bộ thú y."
  ],
  "prevention": [
    "Thay nước định kỳ, hút bùn đáy và cấy men vi sinh giữ môi trường ao sạch",
    "Kiểm soát mật độ nuôi hợp lý, bảo quản thức ăn nơi khô ráo tránh nấm mốc",
    "Định kỳ bổ sung bổ gan và Vitamin C vào khẩu phần ăn, nhất là lúc giao mùa"
  ],
  "productIds": ["zeolite-hat", "men-vi-sinh-day", "bo-gan-plus", "vitamin-c-25", "men-tieu-hoa", "iodine-90"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 9. Bệnh do virus TiLV ở cá rô phi
```json
{
  "id": "benh-tilv-ca-ro-phi",
  "name": "Bệnh do virus TiLV ở cá rô phi",
  "agent": "Virus TiLV (Tilapia Lake Virus / Tilapia tilapinevirus)",
  "group": "Virus",
  "species": ["ca-ro-phi"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus nguy hiểm hàng đầu trên cá rô phi nuôi ao và lồng bè tại Việt Nam, gây lồi đục mắt, tróc vảy, xuất huyết da và tỷ lệ chết có thể lên tới 70–90%.",
  "symptoms": [
    "Cá bơi lờ đờ, tụ đàn trên mặt nước, mất phản xạ tránh người",
    "Mắt cá lồi, đục giác mạc hoặc teo lõm mắt, da sẫm màu",
    "Da xuất huyết, tróc vảy, xuất hiện các vết loét nông trên thân và gốc vây",
    "Bụng có thể chướng hơi hoặc tích dịch; mổ khám thấy gan nhạt màu, teo hoặc xuất huyết"
  ],
  "causes": [
    "Cá giống mang virus TiLV (lây dọc từ cá bố mẹ hoặc lây ngang trong trại ương)",
    "Biến động nhiệt độ nước mạnh (đặc biệt giai đoạn giao mùa hoặc nắng nóng trên 28–32 °C)",
    "Mật độ nuôi dày, chất lượng nước kém, vận chuyển gây stress"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus TiLV; tuyệt đối không lạm dụng kháng sinh nếu không có bội nhiễm vi khuẩn.",
    "Lấy mẫu cá bệnh gửi phòng xét nghiệm RT-PCR để khẳng định TiLV và loại trừ liên cầu khuẩn.",
    "Vớt bỏ ngay cá chết, cá yếu đem chôn với vôi hoặc tiêu huỷ đúng quy định; không xả nước ao bệnh chưa xử lý ra nguồn chung.",
    "Giảm 50% lượng thức ăn, tăng sục khí, sát trùng nước bằng Iodine và bổ sung Vitamin C, Beta-glucan cho đàn cá còn lại.",
    "Nếu đàn cá đủ cỡ thương phẩm: cân nhắc thu hoạch sớm để giảm thiệt hại; sát trùng kỹ ao/lồng bè trước vụ mới."
  ],
  "prevention": [
    "Chọn mua cá rô phi giống sạch bệnh từ trại uy tín, có kiểm tra PCR âm tính TiLV",
    "Giảm mật độ thả vào thời điểm nắng nóng và giao mùa",
    "Tăng cường an toàn sinh học: khử trùng dụng cụ, không dùng chung vợt giữa các ao/lồng bè",
    "Bổ sung định kỳ Vitamin C và Beta-glucan nâng cao miễn dịch không đặc hiệu"
  ],
  "productIds": ["iodine-90", "chlorine-70", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N4]`, `[N6]`, `[N7]`, `[N9]`.

#### 10. Bệnh virus herpes ở cá chép (KHV)
```json
{
  "id": "benh-khv-ca-chep",
  "name": "Bệnh virus herpes ở cá chép (KHV)",
  "agent": "Virus KHV (Koi Herpesvirus / Cyprinid herpesvirus 3)",
  "group": "Virus",
  "species": ["ca-chep"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus cực kỳ nguy hiểm trên cá chép thương phẩm và cá chép Koi, bùng phát mạnh ở nhiệt độ nước 22–27 °C với tỷ lệ chết 80–100% trong 1–2 tuần.",
  "symptoms": [
    "Mang cá có các mảng lốm đốm đỏ trắng xen kẽ, tơ mang hoại tử và tiết nhiều nhớt",
    "Mắt cá trũng sâu vào hốc mắt (dấu hiệu rất đặc trưng)",
    "Da mất nhớt trở nên thô ráp hoặc bong tróc từng mảng, màu thân sậm lại",
    "Cá bơi lờ đờ sát mặt nước, tách đàn, thở gấp rồi chết hàng loạt"
  ],
  "causes": [
    "Thả cá giống hoặc cá mới mang mầm bệnh KHV mà không cách ly kiểm dịch",
    "Nhiệt độ nước rơi vào ngưỡng thuận lợi cho virus (22–27 °C, mùa xuân và mùa thu ở miền Bắc)",
    "Lây lan nhanh qua nguồn nước chung, dụng cụ đánh bắt, lồng bè liền kề"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus KHV; báo ngay cơ quan thú y địa phương và lấy mẫu xét nghiệm PCR.",
    "Cách ly nghiêm ngặt ao/lồng bệnh, vớt xác cá tiêu huỷ bằng vôi sống hoặc chôn lấp an toàn, không vứt ra sông hồ.",
    "Không di chuyển cá từ ao/lồng bệnh sang nơi khác; khử trùng dụng cụ bằng Chlorine hoặc Iodine.",
    "Ngưng hoặc giảm mạnh thức ăn, tăng sục khí; sát trùng nước bằng Iodine để giảm bội nhiễm vi khuẩn.",
    "Nếu ổ dịch nặng: thu tiêu huỷ theo hướng dẫn cơ quan thú y, xử lý ao bằng Chlorine 30 ppm và phơi ao tối thiểu 2–3 tuần trước khi nuôi lại."
  ],
  "prevention": [
    "Mua cá chép giống sạch bệnh từ cơ sở uy tín, cách ly theo dõi ít nhất 2–3 tuần trước khi ghép đàn",
    "Vệ sinh, sát trùng ao và lưới lồng kỹ trước mỗi vụ nuôi",
    "Bổ sung Vitamin C và Beta-glucan tăng sức đề kháng trước các đợt chuyển mùa (nhiệt độ 20–28 °C)"
  ],
  "productIds": ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N3]`, `[N6]`.

#### 11. Bệnh xuất huyết do virus ở cá trắm cỏ (GCRV)
```json
{
  "id": "xuat-huyet-virus-tram-co",
  "name": "Bệnh xuất huyết do virus ở cá trắm cỏ (GCRV)",
  "agent": "Virus GCRV (Grass Carp Reovirus)",
  "group": "Virus",
  "species": ["tram-co"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus gây chết hàng loạt trên cá trắm cỏ giống và cá dưới 1 năm tuổi khi nhiệt độ nước 25–30 °C, đặc trưng bởi xuất huyết đỏ cơ thịt, gốc vây và ruột.",
  "symptoms": [
    "Xuất huyết đỏ ở quanh miệng, nắp mang, gốc các vây và hốc mắt",
    "Da chuyển sẫm đen, khi bóc da thấy cơ thịt xuất huyết đỏ từng điểm hoặc mảng đỏ sẫm",
    "Tơ mang nhạt màu hoặc có chấm xuất huyết",
    "Mổ khám thấy ruột viêm đỏ chứa dịch lẫn máu (không thối rữa như viêm ruột vi khuẩn), cá bỏ ăn chết nhanh"
  ],
  "causes": [
    "Cá giống mang virus GCRV từ vùng dịch",
    "Bùng phát mạnh vào mùa xuân–hè và mùa thu khi nhiệt độ nước 25–30 °C",
    "Ao nuôi kém vệ sinh, mật độ dày, cá bị xây xát hoặc stress thời tiết"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus GCRV; lấy mẫu xét nghiệm RT-PCR để phân biệt với xuất huyết do vi khuẩn Aeromonas.",
    "Vớt bỏ cá chết tiêu huỷ hợp vệ sinh, không xả nước ao bệnh chưa khử trùng ra môi trường.",
    "Giảm 50% lượng thức ăn, tăng cường sục khí và sát trùng nước ao bằng Iodine hoặc BKC để ngăn bội nhiễm vi khuẩn.",
    "Trộn Vitamin C, Beta-glucan và thảo dược tăng miễn dịch (cần chuyên gia xác nhận chế phẩm phù hợp) cho đàn cá còn ăn được.",
    "Chỉ sử dụng kháng sinh được phép khi có xác nhận bội nhiễm vi khuẩn từ cán bộ thú y."
  ],
  "prevention": [
    "Tiêm phòng vaccine xuất huyết cho cá trắm cỏ giống trước khi thả nuôi (nếu nguồn vaccine được cấp phép tại địa phương)",
    "Cải tạo ao kỹ bằng vôi bột, chọn giống khoẻ không mang mầm bệnh",
    "Định kỳ sát trùng nước và bổ sung Vitamin C vào các thời điểm giao mùa"
  ],
  "productIds": ["iodine-90", "bkc-80", "vitamin-c-25", "beta-glucan", "chlorine-70"]
}
```
*Nguồn tham chiếu:* `[N6]`, `[N12]`.

#### 12. Bệnh thối mang do vi khuẩn
```json
{
  "id": "thoi-mang-vi-khuan",
  "name": "Bệnh thối mang do vi khuẩn",
  "agent": "Vi khuẩn Flavobacterium columnare",
  "group": "Vi khuẩn",
  "species": ["tram-co", "ca-chep", "ca-ro-phi", "ca-tra"],
  "severity": "Nguy hiểm",
  "summary": "Vi khuẩn tấn công trực tiếp làm rách nát, thối rữa các tơ mang và bám nhiều bùn nhớt; cá ngạt thở, bơi tách đàn và chết rải rác đến hàng loạt.",
  "symptoms": [
    "Tơ mang bị thối rữa, xơ rách từng mảng, chuyển màu trắng nhợt hoặc nâu bẩn",
    "Nắp mang có thể xuất huyết nhẹ hoặc ăn mòn, mang bám nhiều bùn và dịch nhầy",
    "Trên da gần đầu và gốc vây đôi khi có mảng trắng xám hình yên ngựa",
    "Cá bơi lờ đờ sát mặt nước, tản đàn, đớp khí do thiếu oxy"
  ],
  "causes": [
    "Ao nuôi giàu chất hữu cơ, nhiều bùn lơ lửng và khí độc",
    "Nhiệt độ nước cao (> 25 °C) hoặc dao động mạnh lúc giao mùa",
    "Cá bị tổn thương mang do ký sinh trùng (trùng bánh xe, sán lá đơn chủ) hoặc đánh bắt xây xát"
  ],
  "protocol": [
    "Kiểm tra mang để loại trừ hoặc xử lý đồng thời ký sinh trùng bám mang.",
    "Sát trùng nước ao bằng Iodine hoặc BKC (2 lần cách nhau 2–3 ngày), kết hợp chạy quạt tăng oxy.",
    "Giảm 30–50% thức ăn; trộn kháng sinh được phép (như Florfenicol hoặc Oxytetracycline) theo kết quả kháng sinh đồ và hướng dẫn của cán bộ thú y trong 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
    "Sau đợt dùng thuốc: cấy lại men vi sinh xử lý nước và bổ sung Vitamin C, men tiêu hoá giúp cá hồi phục."
  ],
  "prevention": [
    "Cải tạo ao kỹ, quản lý lượng thức ăn và cỏ tươi (với cá trắm cỏ) tránh dư thừa gây thối nước",
    "Định kỳ dùng men vi sinh giữ nước sạch, hạn chế bùn lơ lửng",
    "Phòng trị kịp thời ngoại ký sinh trùng để không tạo vết thương hở ở mang"
  ],
  "productIds": ["iodine-90", "bkc-80", "florfenicol-10", "men-vi-sinh-nuoc", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N6]`, `[N9]`.

#### 13. Bệnh viêm ruột ở cá trắm cỏ, cá chép
```json
{
  "id": "viem-ruot-tram-co",
  "name": "Bệnh viêm ruột ở cá trắm cỏ, cá chép",
  "agent": "Vi khuẩn Aeromonas punctata / Aeromonas hydrophila",
  "group": "Vi khuẩn",
  "species": ["tram-co", "ca-chep"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh nhiễm khuẩn đường tiêu hoá phổ biến vào mùa xuân–hè ở cá trắm cỏ và cá chép, gây sưng đỏ hậu môn, bụng chướng dịch vàng và ruột xuất huyết thối rữa.",
  "symptoms": [
    "Hậu môn cá sưng đỏ lồi ra ngoài, ấn nhẹ vào bụng thấy dịch vàng lẫn máu chảy ra",
    "Bụng cá phình to, có chấm xuất huyết đỏ trên thân và gốc vây",
    "Cá bỏ ăn, thân chuyển màu đen sậm, bơi tách đàn lờ đờ sát bờ",
    "Mổ khám thấy thành ruột viêm đỏ tím, không có thức ăn, chứa nhiều dịch nhầy mùi hôi"
  ],
  "causes": [
    "Cho cá ăn cỏ bị dập nát, ôi thối hoặc thức ăn công nghiệp ẩm mốc",
    "Ao nuôi ô nhiễm hữu cơ, ít thay nước, bùn đáy dày",
    "Thời tiết nắng nóng kéo dài hoặc chuyển mùa làm giảm sức đề kháng"
  ],
  "protocol": [
    "Ngưng cho ăn 1–2 ngày đầu, vớt sạch cỏ thừa và rác hữu cơ trong ao.",
    "Thay 20–30% nước sạch, sát trùng nước ao bằng Iodine hoặc BKC.",
    "Trộn kháng sinh được phép (như Florfenicol hoặc Doxycycline) theo kháng sinh đồ và hướng dẫn của cán bộ thú y liên tục 5–7 ngày; tuân thủ thời gian ngưng thuốc trước thu hoạch.",
    "Kết hợp trộn men tiêu hoá, Vitamin C và tỏi xay (hoặc chế phẩm thảo dược được phép) giúp phục hồi niêm mạc ruột."
  ],
  "prevention": [
    "Rửa sạch cỏ tươi, không cho ăn thức ăn ôi thiu hay ẩm mốc; vớt bỏ thức ăn dư sau 2–3 giờ",
    "Định kỳ bón vôi, cấy men vi sinh làm sạch đáy ao và nước",
    "Bổ sung men tiêu hoá và Vitamin C định kỳ vào thức ăn"
  ],
  "productIds": ["iodine-90", "bkc-80", "florfenicol-10", "men-tieu-hoa", "vitamin-c-25", "men-vi-sinh-day"]
}
```
*Nguồn tham chiếu:* `[N6]`, `[N12]`.

#### 14. Bệnh sán lá đơn chủ ở cá nước ngọt
```json
{
  "id": "san-la-don-chu-ca-ngot",
  "name": "Bệnh sán lá đơn chủ ở cá nước ngọt",
  "agent": "Sán lá đơn chủ Dactylogyrus spp. (ký sinh mang) và Gyrodactylus spp. (ký sinh da)",
  "group": "Ký sinh trùng",
  "species": ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co"],
  "severity": "Trung bình",
  "summary": "Sán dùng móc bám vào tơ mang và da làm tổn thương biểu mô, tăng tiết nhớt khiến cá ngạt thở và mở đường cho vi khuẩn, nấm xâm nhập.",
  "symptoms": [
    "Mang cá sưng phồng, nhợt màu và phủ lớp nhớt dày; nắp mang khép không kín",
    "Cá thường xuyên nổi đầu, đớp khí trên mặt nước dù oxy không quá thấp",
    "Cá bơi giật cục, cọ thân vào thành ao hoặc lồng bè, da có thể trầy xước đục nhớt",
    "Cá giống chậm lớn, gầy yếu và chết rải rác"
  ],
  "causes": [
    "Mật độ nuôi dày, ao nuôi nhiều chất hữu cơ, ít thay nước",
    "Cá giống mang sẵn sán lá không được tắm sát trùng trước khi thả",
    "Nhiệt độ giao mùa tạo điều kiện cho trứng sán nở mạnh"
  ],
  "protocol": [
    "Soi tươi mẫu nhớt mang và da dưới kính hiển vi để xác định mật độ sán.",
    "Dùng hoạt chất diệt sán được phép tại Việt Nam như Praziquantel (trộn thức ăn hoặc tắm theo hướng dẫn thú y) hoặc chế phẩm diệt ký sinh được phép lưu hành; tuyệt đối không dùng Trichlorfon (Dipterex) hay Cypermethrin.",
    "Có thể tắm muối ăn 2–3% trong 10–15 phút cho cá giống/cá nuôi bể, luôn sục khí mạnh khi xử lý.",
    "Sau 2 ngày xử lý ký sinh: sát trùng nhẹ bằng Iodine để tránh nhiễm khuẩn vết bám, rồi cấy lại men vi sinh nước."
  ],
  "prevention": [
    "Tắm muối ăn 2–3% cho cá giống trước khi thả nuôi",
    "Tẩy dọn ao kỹ bằng vôi bột và phơi đáy để diệt trứng sán",
    "Quản lý mật độ hợp lý, kiểm tra định kỳ mang cá"
  ],
  "productIds": ["diet-ky-sinh", "iodine-90", "men-vi-sinh-nuoc", "oxy-vien"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N6]`, `[N9]`.

#### 15. Bệnh đốm trắng / trùng quả dưa ở cá nước ngọt
```json
{
  "id": "trung-qua-dua-ca-ngot",
  "name": "Bệnh đốm trắng / trùng quả dưa",
  "agent": "Trùng lông Ichthyophthirius multifiliis",
  "group": "Ký sinh trùng",
  "species": ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co"],
  "severity": "Nguy hiểm",
  "summary": "Ký sinh trùng bám sâu dưới lớp biểu bì da, vây và mang tạo các hạt trắng nhỏ như rắc muối; bùng phát mạnh mùa lạnh (18–25 °C) và gây chết nhanh ở cá giống.",
  "symptoms": [
    "Trên da, vây và mang xuất hiện nhiều đốm trắng tròn nhỏ 0,5–1 mm như hạt muối rắc",
    "Da và mang tiết nhiều nhớt trắng đục, màu thân nhợt nhạt",
    "Cá ngứa ngáy, cọ mình mạnh vào bờ ao, bơi lờ đờ rồi tụ thành đám trên mặt nước",
    "Cá giống bỏ ăn và chết hàng loạt nếu không xử lý sớm"
  ],
  "causes": [
    "Nhiệt độ nước hạ thấp vào mùa lạnh hoặc chuyển mùa (18–25 °C)",
    "Mật độ ương nuôi dày, chất lượng nước kém",
    "Lây lan qua cá giống nhiễm bệnh, nguồn nước hoặc dụng cụ chưa khử trùng"
  ],
  "protocol": [
    "Tuyệt đối không dùng Xanh Malachite (chất cấm tại Việt Nam).",
    "Dùng Formalin (liều được phép theo hướng dẫn kỹ thuật, chạy quạt sục khí mạnh vì Formalin làm giảm oxy) hoặc KMnO₄ / muối ăn (tắm 2–3% cho cá bể, lồng nhỏ) lặp lại 2–3 lần cách nhau 2–3 ngày để cắt vòng đời ấu trùng bơi tự do.",
    "Tăng cường sục khí trong suốt quá trình xử lý và thay 20–30% nước sạch sau 24 giờ dùng hoá chất.",
    "Trộn Vitamin C và Beta-glucan vào thức ăn 5–7 ngày để tăng đề kháng, tránh bội nhiễm nấm thuỷ mi."
  ],
  "prevention": [
    "Cải tạo ao kỹ bằng vôi và phơi đáy trước khi thả giống",
    "Tắm muối cho cá giống trước khi thả, tránh thả mật độ quá dày vào mùa lạnh",
    "Khử trùng vợt, lưới bằng thuốc tím hoặc Chlorine khi dùng qua nhiều ao"
  ],
  "productIds": ["diet-ky-sinh", "oxy-vien", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N6]`, `[N9]`.

#### 16. Bệnh trùng mỏ neo
```json
{
  "id": "trung-mo-neo",
  "name": "Bệnh trùng mỏ neo",
  "agent": "Giáp xác ký sinh Lernaea spp. (L. cyprinacea, L. ctenopharyngodontis)",
  "group": "Ký sinh trùng",
  "species": ["ca-chep", "tram-co"],
  "severity": "Trung bình",
  "summary": "Con cái dài 6–12 mm cắm đầu hình mỏ neo sâu vào da, gốc vây và mang cá để hút máu, gây sưng đỏ loét và tạo cửa ngõ cho nấm thuỷ mi, vi khuẩn xâm nhập.",
  "symptoms": [
    "Nhìn thấy bằng mắt thường các sợi ký sinh mảnh dài 6–12 mm màu trắng ngà hoặc xanh bám trên da, gốc vây, quanh mắt",
    "Vị trí ký sinh sưng đỏ, xuất huyết điểm hoặc hình thành vết loét nhỏ",
    "Cá ngứa ngáy, bơi bất thường, hay cọ thân vào thành ao",
    "Cá giống gầy yếu, chậm lớn, có thể cong vẹo thân nếu nhiễm nặng"
  ],
  "causes": [
    "Ao nuôi có nhiều chất hữu cơ, không tẩy dọn kỹ trước vụ",
    "Nhiệt độ nước ấm (25–30 °C) giúp ấu trùng trùng mỏ neo phát triển nhanh",
    "Nguồn nước cấp tự nhiên mang theo giáp xác ký sinh hoặc cá tạp mang mầm bệnh"
  ],
  "protocol": [
    "Tuyệt đối không dùng Trichlorfon (Dipterex), Cypermethrin hay Deltamethrin (đều thuộc danh mục chất cấm trong thuỷ sản tại Việt Nam).",
    "Dùng KMnO₄ (thuốc tím) hoặc chế phẩm diệt ký sinh được phép lưu hành theo liều hướng dẫn kỹ thuật, lặp lại sau 5–7 ngày để diệt lứa ấu trùng mới nở (cần chuyên gia xác nhận liều phù hợp theo độ cứng và pH nước).",
    "Với cá bố mẹ hoặc cá cảnh số lượng ít: có thể tắm thuốc tím/muối ăn kết hợp gắp trùng thủ công và chấm Iodine sát trùng vết bám.",
    "Sau xử lý ký sinh: tạt Iodine sát trùng nước ngừa bội nhiễm vi khuẩn/nấm, trộn Vitamin C vào thức ăn 5–7 ngày."
  ],
  "prevention": [
    "Tẩy vôi, phơi đáy ao kỹ để diệt ấu trùng và trứng trùng mỏ neo",
    "Lọc nước cấp qua lưới mịn ngăn cá tạp mang ký sinh trùng vào ao",
    "Kiểm tra cá giống kỹ trước khi thả, định kỳ kiểm tra thân cá trong vụ nuôi"
  ],
  "productIds": ["diet-ky-sinh", "iodine-90", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N6]`, `[N9]`.

---

### 2.3. Nhóm Cá Biển và Cá Nước Lợ (`ca-mu`, `ca-chem`, `ca-bop`) — 8 bệnh mới

#### 17. Bệnh hoại tử thần kinh (VNN)
```json
{
  "id": "hoai-tu-than-kinh-vnn",
  "name": "Bệnh hoại tử thần kinh (VNN)",
  "agent": "Virus Betanodavirus (họ Nodaviridae)",
  "group": "Virus",
  "species": ["ca-mu", "ca-chem", "ca-bop"],
  "severity": "Rất nguy hiểm",
  "summary": "Virus tấn công não và võng mạc mắt, cực kỳ nguy hiểm ở giai đoạn ấu trùng và cá giống (tỷ lệ chết 80–100%), làm cá bơi xoắn mất phương hướng và sẫm màu thân.",
  "symptoms": [
    "Cá bơi xoáy trôn ốc, quay tròn mất định hướng, đầu treo ngược hoặc nằm bẹp đáy lồng",
    "Thân cá chuyển màu đen sậm bất thường, mắt có thể đục nhẹ",
    "Bóng hơi căng phồng làm bụng trương nhẹ, cá không lặn xuống được",
    "Cá bỏ ăn đột ngột và chết hàng loạt trong vài ngày, nặng nhất ở cỡ cá giống"
  ],
  "causes": [
    "Lây dọc từ cá bố mẹ mang virus sang trứng và ấu trùng",
    "Cá giống không qua xét nghiệm PCR âm tính VNN",
    "Sốc nhiệt độ, độ mặn hoặc mật độ ương nuôi quá dày làm bùng phát virus tiềm ẩn"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus VNN; lấy mẫu não/mắt gửi xét nghiệm RT-PCR để khẳng định.",
    "Vớt ngay cá chết và cá bơi xoắn đem tiêu huỷ xa vùng nuôi, không vứt xuống biển/đầm.",
    "Giảm 50% lượng thức ăn hoặc tạm ngưng 1–2 ngày, tăng sục khí và giữ ổn định môi trường nước.",
    "Bổ sung Vitamin C và Beta-glucan cho đàn cá còn khoẻ; sát trùng dụng cụ nuôi bằng Chlorine hoặc Iodine.",
    "Khử trùng triệt để bể/ao nuôi bằng Chlorine trước khi thả lứa mới."
  ],
  "prevention": [
    "Chọn cá giống sạch bệnh từ trại uy tín có sàng lọc PCR âm tính VNN trên cá bố mẹ và cá giống",
    "Áp dụng vaccine phòng VNN cho cá giống nếu được cấp phép lưu hành tại địa phương",
    "Không ương nuôi mật độ quá dày, hạn chế sốc nhiệt độ và độ mặn khi vận chuyển"
  ],
  "productIds": ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N3]`, `[N8]`, `[N10]`.

#### 18. Bệnh do Iridovirus (cá mú ngủ)
```json
{
  "id": "benh-iridovirus-ca-bien",
  "name": "Bệnh do Iridovirus (cá mú ngủ)",
  "agent": "Virus Iridovirus / Megalocytivirus (như RSIV, ISKNV, SGIV)",
  "group": "Virus",
  "species": ["ca-mu", "ca-chem"],
  "severity": "Rất nguy hiểm",
  "summary": "Gây hội chứng \"cá mú ngủ\" và hoại tử lá lách, thận ở cá mú, cá chẽm giai đoạn giống đến thương phẩm; cá chết nhiều vào sáng sớm hoặc chiều tối mà bên ngoài ít vết thương.",
  "symptoms": [
    "Cá lờ đờ như đang ngủ, nằm ép sát đáy lồng hoặc bơi yếu tấp lưới, đôi khi co giật nhẹ",
    "Vây và đuôi sẫm màu đen, thân có thể tối màu hoặc nhợt nhạt, hầu như không có vết lở loét bên ngoài",
    "Mang nhợt màu rõ rệt do thiếu máu",
    "Mổ khám thấy lá lách sưng rất to màu đỏ sậm, thận sưng và gan tái nhợt"
  ],
  "causes": [
    "Cá giống nhiễm virus Iridovirus chưa qua kiểm dịch",
    "Nhiệt độ nước cao và biến động vào mùa nắng nóng hoặc giao mùa",
    "Mật độ nuôi lồng bè dày, nguồn nước vùng nuôi ô nhiễm, lây ngang giữa các lồng"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus; lấy mẫu lá lách/thận gửi xét nghiệm PCR để khẳng định Iridovirus.",
    "Vớt sạch cá chết và cá hấp hối hàng ngày đem tiêu huỷ hợp vệ sinh, tránh để phân huỷ trong lồng.",
    "Giảm 50% thức ăn, tránh vận chuyển hoặc phân cỡ làm cá sốc thêm.",
    "Trộn Vitamin C, Beta-glucan và bổ gan vào thức ăn cho đàn cá còn ăn được; vệ sinh lưới lồng thông thoáng.",
    "Nếu cá đã đạt cỡ thương phẩm và tỷ lệ chết tăng nhanh: thu hoạch sớm để giảm thiệt hại."
  ],
  "prevention": [
    "Tiêm phòng vaccine Iridovirus được phép lưu hành cho cá mú, cá chẽm giống theo hướng dẫn kỹ thuật",
    "Chọn cá giống khoẻ mạnh, có xét nghiệm PCR âm tính Iridovirus",
    "Bố trí khoảng cách lồng bè hợp lý, vệ sinh lưới định kỳ và tránh nuôi quá dày"
  ],
  "productIds": ["vitamin-c-25", "beta-glucan", "bo-gan-plus", "iodine-90"]
}
```
*Nguồn tham chiếu:* `[N3]`, `[N8]`, `[N10]`.

#### 19. Bệnh xuất huyết, lở loét do Vibrio ở cá biển
```json
{
  "id": "lo-loet-vibrio-ca-bien",
  "name": "Bệnh xuất huyết, lở loét do Vibrio ở cá biển",
  "agent": "Vi khuẩn Vibrio alginolyticus, V. harveyi, V. parahaemolyticus, V. anguillarum",
  "group": "Vi khuẩn",
  "species": ["ca-mu", "ca-chem", "ca-bop"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn phổ biến nhất trên cá biển nuôi ao và lồng bè tại Việt Nam, gây tróc vảy, vết loét đỏ ăn sâu vào cơ, rách vây và đục mắt.",
  "symptoms": [
    "Trên thân xuất hiện các mảng đỏ, tróc vảy rồi phát triển thành vết loét đỏ hoặc trắng xám ăn sâu vào thịt",
    "Gốc vây xuất huyết, tia vây bị xơ rách, đuôi mòn cụt",
    "Mắt có thể đục trắng hoặc lồi nhẹ, cá giảm ăn và bơi lờ đờ gần mặt nước",
    "Mổ khám thấy gan xuất huyết hoặc nhạt màu, xoang bụng có thể chứa dịch đỏ"
  ],
  "causes": [
    "Cá bị xây xát da do đánh bắt, phân cỡ, cọ lưới hoặc do ngoại ký sinh trùng (sán lá, rận cá) cắn",
    "Vùng nuôi lồng bè ô nhiễm hữu cơ do cá tạp thừa, mật độ lồng quá dày",
    "Thay đổi độ mặn đột ngột sau mưa lớn hoặc nắng nóng kéo dài"
  ],
  "protocol": [
    "Tách riêng cá bị loét nặng (nếu điều kiện lồng/ao cho phép) và loại bỏ cá chết khỏi khu nuôi.",
    "Kiểm tra ký sinh trùng bám da/mang vì Vibrio thường bội nhiễm từ vết cắn ký sinh; xử lý ký sinh đồng thời nếu có.",
    "Với ao đất/bể: sát trùng nước bằng Iodine theo liều hướng dẫn; với lồng bè: vệ sinh lưới lồng, có thể tắm Iodine ngắn cho cá (cần chuyên gia xác nhận nồng độ và thời gian tắm theo từng loài).",
    "Giảm 30–50% thức ăn; trộn kháng sinh được phép (như Florfenicol, Oxytetracycline hoặc Doxycycline) theo kháng sinh đồ và chỉ định của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
    "Bổ sung Vitamin C, Beta-glucan và bổ gan 7–10 ngày để lành vết loét và phục hồi sức khoẻ."
  ],
  "prevention": [
    "Thao tác nhẹ nhàng khi san thưa, vận chuyển; tắm sát trùng phòng nhiễm khuẩn sau khi phân cỡ",
    "Quản lý thức ăn cá tạp tươi sạch hoặc dùng thức ăn viên công nghiệp, tránh dư thừa gây ô nhiễm lồng",
    "Định kỳ kiểm soát ngoại ký sinh trùng và bổ sung Vitamin C vào thức ăn"
  ],
  "productIds": ["iodine-90", "florfenicol-10", "vitamin-c-25", "beta-glucan", "bo-gan-plus"]
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

#### 20. Bệnh liên cầu khuẩn, mù mắt ở cá biển
```json
{
  "id": "lien-cau-khuan-ca-bien",
  "name": "Bệnh liên cầu khuẩn, mù mắt ở cá biển",
  "agent": "Vi khuẩn Streptococcus iniae (và Streptococcus agalactiae)",
  "group": "Vi khuẩn",
  "species": ["ca-chem", "ca-bop"],
  "severity": "Nguy hiểm",
  "summary": "Gây đục mắt, lồi mắt dẫn đến mù một hoặc hai bên, kèm bơi xoay tròn mất phương hướng và xuất huyết nắp mang ở cá chẽm, cá bớp nuôi lồng mùa nắng nóng.",
  "symptoms": [
    "Mắt cá đục trắng, sưng lồi, xuất huyết quanh hốc mắt; nặng có thể vỡ nhãn cầu gây mù",
    "Cá bơi xoay tròn, nghiêng thân hoặc bơi vòng sát mặt nước do tổn thương thần kinh",
    "Xuất huyết đỏ ở gốc vây, nắp mang và vùng quanh hậu môn",
    "Thân cá chuyển sẫm màu, bụng có thể chướng nhẹ, cá bỏ ăn chết rải rác kéo dài"
  ],
  "causes": [
    "Nhiệt độ nước tăng cao (> 29–30 °C) kết hợp oxy hoà tan giảm vào mùa nắng nóng",
    "Mật độ nuôi dày trong lồng bè hoặc ao, dòng chảy kém",
    "Cho ăn cá tạp không đảm bảo vệ sinh mang mầm vi khuẩn"
  ],
  "protocol": [
    "Vớt bỏ cá đã mù hoàn toàn, cá bơi xoay nặng và cá chết để cắt nguồn lây trong lồng/ao.",
    "Giảm 40–50% lượng thức ăn, tăng thông thoáng lưới lồng hoặc tăng quạt khí trong ao.",
    "Lấy mẫu làm kháng sinh đồ; dùng kháng sinh được phép nhạy cảm với vi khuẩn Gram dương (như Amoxicillin, Florfenicol hoặc Doxycycline) theo chỉ định của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
    "Kết hợp trộn Vitamin C, Beta-glucan và men tiêu hoá; sát trùng nước ao nuôi bằng Iodine."
  ],
  "prevention": [
    "Sử dụng vaccine phòng Streptococcus được phép lưu hành cho cá chẽm, cá bớp giống (theo khuyến cáo chuyên môn)",
    "Giảm mật độ nuôi và vệ sinh lồng sạch sẽ trước mùa nắng nóng",
    "Sử dụng thức ăn công nghiệp chất lượng tốt hoặc cá tạp tươi sạch đã xử lý hợp vệ sinh"
  ],
  "productIds": ["iodine-90", "florfenicol-10", "vitamin-c-25", "beta-glucan", "men-tieu-hoa"]
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

#### 21. Bệnh đốm trắng nội tạng ở cá bớp
```json
{
  "id": "dom-trang-noi-tang-ca-bop",
  "name": "Bệnh đốm trắng nội tạng ở cá bớp",
  "agent": "Vi khuẩn Photobacterium damselae subsp. piscicida (và nhóm Nocardia sp. gây u hạt tương tự)",
  "group": "Vi khuẩn",
  "species": ["ca-bop"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn rất nguy hiểm trên cá bớp nuôi lồng tại miền Trung, đặc trưng bởi vô số nốt đốm trắng nhỏ như hạt tấm trong thận, lá lách và gan; có thể gây chết tới 80–100%.",
  "symptoms": [
    "Cá bỏ ăn, thân sậm màu, bơi lờ đờ tách đàn, có thể xuất hiện nốt sần hoặc vết loét trên da (đặc biệt nếu do Nocardia)",
    "Mổ khám thấy rất nhiều đốm trắng hoặc u hạt trắng xám kích thước 0,5–2 mm trên lá lách, thận và gan",
    "Lá lách và thận sưng to, mang nhợt màu",
    "Cá chết tăng nhanh khi nhiệt độ nước thay đổi vào mùa mưa hoặc mùa lạnh"
  ],
  "causes": [
    "Mùa mưa lạnh, nhiệt độ và độ mặn vùng nuôi lồng bè biến động mạnh",
    "Nguồn nước ô nhiễm, mật độ lồng nuôi quá dày, cá ăn cá tạp tươi không kiểm soát mầm bệnh",
    "Cá bị suy yếu sau nhiễm ký sinh trùng hoặc xây xát cơ học"
  ],
  "protocol": [
    "Chú ý an toàn khi mổ khám: mang găng tay vì Photobacterium damselae có thể gây nhiễm trùng qua vết thương hở ở người.",
    "Gửi mẫu phân lập vi khuẩn và làm kháng sinh đồ để phân biệt Photobacterium damselae với Nocardia sp. (vì Nocardia rất khó trị bằng kháng sinh).",
    "Vớt bỏ ngay cá chết và cá yếu đem tiêu huỷ xa vùng nuôi; giảm 50% lượng thức ăn.",
    "Nếu xác định do Photobacterium damselae ở giai đoạn sớm: dùng kháng sinh được phép (như Florfenicol hoặc Oxytetracycline/Doxycycline) theo kháng sinh đồ và hướng dẫn của cán bộ thú y 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
    "Bổ sung bổ gan, Vitamin C và Beta-glucan 7–10 ngày để hỗ trợ phục hồi."
  ],
  "prevention": [
    "Hạn chế tối đa cho ăn cá tạp ươn bẩn; ưu tiên thức ăn viên công nghiệp chất lượng cao",
    "Nuôi mật độ vừa phải, vệ sinh lưới lồng định kỳ và tránh di chuyển lồng vào vùng nước ô nhiễm",
    "Tăng cường Vitamin C và Beta-glucan trước mùa mưa lạnh"
  ],
  "productIds": ["florfenicol-10", "bo-gan-plus", "vitamin-c-25", "beta-glucan", "iodine-90"]
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`, `[N11]`.

#### 22. Bệnh sán lá đơn chủ ở cá biển
```json
{
  "id": "san-la-don-chu-ca-bien",
  "name": "Bệnh sán lá đơn chủ ở cá biển",
  "agent": "Sán lá đơn chủ Neobenedenia spp., Benedenia spp. (da, mắt) và Diplectanum / Pseudorhabdosynochus (mang)",
  "group": "Ký sinh trùng",
  "species": ["ca-mu", "ca-chem"],
  "severity": "Trung bình",
  "summary": "Sán ký sinh trên da, mắt và mang cá biển gây đục mắt, tróc vảy, cá cọ mình vào lưới lồng và dễ dẫn đến bội nhiễm lở loét do Vibrio.",
  "symptoms": [
    "Cá hay cọ thân vào thành lồng lưới, bơi giật cục, nhảy lên mặt nước",
    "Mắt cá có màng trắng đục; khi ngâm cá trong nước ngọt 3–5 phút thấy các phiến sán trắng đục dẹt rơi ra đáy thau",
    "Da tiết nhiều nhớt, có mảng trầy xước, tróc vảy hoặc đốm đỏ nhẹ",
    "Mang nhợt màu nhiều nhớt, cá giảm ăn và chậm lớn"
  ],
  "causes": [
    "Lưới lồng lâu ngày không vệ sinh tạo nơi bám cho trứng sán lá",
    "Mật độ nuôi dày, dòng chảy kém trong vịnh/đầm kín",
    "Cá giống mang sẵn sán lá không được tắm nước ngọt trước khi thả lồng"
  ],
  "protocol": [
    "Tắm nước ngọt sạch (không chứa chlorine) có sục khí mạnh trong 5–10 phút để sán bong rụng khỏi da và mắt (theo dõi sát phản ứng của cá, vớt ra ngay nếu cá ngửa bụng).",
    "Vệ sinh, phơi nắng lưới lồng sạch để loại bỏ trứng sán bám trên lưới.",
    "Trường hợp nhiễm nặng ở mang: có thể dùng Praziquantel trộn thức ăn hoặc tắm H₂O₂ / Formalin theo liều được phép và hướng dẫn của kỹ sư thuỷ sản (cần chuyên gia xác nhận nồng độ tắm phù hợp nhiệt độ và cỡ cá); tuyệt đối không dùng Trichlorfon hay Cypermethrin.",
    "Sau tắm ký sinh: trộn Vitamin C và theo dõi vết trầy xước để phòng bội nhiễm Vibrio."
  ],
  "prevention": [
    "Tắm nước ngọt định kỳ cho cá giống trước khi thả và định kỳ 2–4 tuần/lần trong mùa dịch",
    "Thay rửa, phơi khô lưới lồng thường xuyên để cắt vòng đời trứng sán",
    "Nuôi mật độ hợp lý tại vùng có dòng chảy lưu thông tốt"
  ],
  "productIds": ["diet-ky-sinh", "iodine-90", "vitamin-c-25", "oxy-vien"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N8]`, `[N10]`.

#### 23. Bệnh đốm trắng / trùng quả dưa biển
```json
{
  "id": "trung-qua-dua-bien",
  "name": "Bệnh đốm trắng / trùng quả dưa biển",
  "agent": "Trùng lông Cryptocaryon irritans",
  "group": "Ký sinh trùng",
  "species": ["ca-mu", "ca-bop"],
  "severity": "Nguy hiểm",
  "summary": "Ký sinh trùng đơn bào nước mặn tạo dày đặc chấm trắng li ti như hạt muối trên da, vây và mang; gây ngạt thở và chết nhanh ở cá giống, cá nuôi mật độ cao.",
  "symptoms": [
    "Trên da, vây và mang nổi nhiều đốm trắng nhỏ li ti 0,5–1 mm như rắc muối",
    "Da tiết nhiều nhớt đục, mắt có thể mờ đục, vây rách nhẹ",
    "Mang nhợt nhạt nhiều nhớt, cá thở gấp, nổi đầu sát dòng nước chảy",
    "Cá bỏ ăn, cọ mình vào lồng/thành bể và chết nhanh nếu nhiễm nặng"
  ],
  "causes": [
    "Nhiệt độ nước ấm (24–30 °C) kết hợp mật độ nuôi dày trong bể/ao/lồng vùng nước tù",
    "Đáy bể hoặc lưới lồng bẩn lưu giữ bào nang ký sinh trùng",
    "Lây lan nhanh qua nguồn nước và cá mới nhập không cách ly"
  ],
  "protocol": [
    "Với cá nuôi bể/ao: hạ thấp mật độ, chuyển cá sang bể sạch định kỳ 2–3 ngày/lần (phương pháp luân chuyển bể để cắt vòng đời bào nang) hoặc tắm Formalin / CuSO₄ được phép theo hướng dẫn kỹ thuật, chạy sục khí mạnh (cần chuyên gia xác nhận liều CuSO₄ theo độ kiềm nước biển).",
    "Với cá nuôi lồng bè: tắm nước ngọt 5–10 phút có sục khí mạnh kết hợp thay lưới sạch và di chuyển lồng ra khu vực nước lưu thông tốt hơn nếu có thể.",
    "Tuyệt đối không sử dụng Xanh Malachite (chất cấm tại Việt Nam).",
    "Trộn Vitamin C và Beta-glucan vào thức ăn 5–7 ngày để tăng sức đề kháng, phòng bội nhiễm Vibrio."
  ],
  "prevention": [
    "Cách ly và kiểm tra kỹ cá giống trước khi thả chung vùng nuôi",
    "Thay lưới lồng định kỳ, giữ đáy ao/bể sạch sẽ và mật độ nuôi vừa phải",
    "Tránh để nước nuôi biến động nhiệt độ đột ngột"
  ],
  "productIds": ["diet-ky-sinh", "oxy-vien", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N8]`, `[N10]`.

#### 24. Bệnh rận cá biển
```json
{
  "id": "ran-ca-bien",
  "name": "Bệnh rận cá biển",
  "agent": "Giáp xác ký sinh Caligus spp. (rận biển) và nhóm chân đều Isopoda",
  "group": "Ký sinh trùng",
  "species": ["ca-bop", "ca-mu", "ca-chem"],
  "severity": "Trung bình",
  "summary": "Giáp xác bám chặt lên da, vây, mang và khoang miệng cá để hút máu, gây xuất huyết điểm, gầy yếu và tạo vết thương cho vi khuẩn Vibrio tấn công.",
  "symptoms": [
    "Quan sát bằng mắt thường thấy các con rận dẹt màu trắng trong, nâu nhạt hoặc xám (dài 3–15 mm) bám trên da, đầu, gốc vây hoặc trong miệng cá",
    "Vị trí rận bám bị xuất huyết đỏ, tróc vảy hoặc loét nhỏ",
    "Cá ngứa ngáy, quẫy mạnh, nhảy lên mặt nước và cọ vào lưới lồng",
    "Cá gầy yếu, chậm lớn, mang nhợt màu khi nhiễm dày"
  ],
  "causes": [
    "Vùng nuôi lồng bè mật độ cao, dòng chảy yếu và nước giàu hữu cơ",
    "Lây từ cá biển hoang dã xung quanh lồng bè",
    "Không kiểm tra và vệ sinh lưới lồng định kỳ"
  ],
  "protocol": [
    "Tuyệt đối không dùng Trichlorfon (Dipterex), Cypermethrin hay Deltamethrin (đều bị cấm sử dụng trong thuỷ sản tại Việt Nam).",
    "Tắm nước ngọt sạch có sục khí mạnh trong 5–10 phút giúp rận Caligus bong rụng; với rận lớn Isopoda bám trong miệng/mang có thể kết hợp gắp cơ học nhẹ nhàng cho cá lớn.",
    "Hoặc tắm H₂O₂ / chế phẩm diệt ký sinh được phép lưu hành tại Việt Nam theo đúng hướng dẫn kỹ thuật (cần chuyên gia xác nhận liều theo nhiệt độ nước và loài cá).",
    "Vệ sinh lưới lồng ngay sau khi tắm cá; trộn Vitamin C và theo dõi ngừa bội nhiễm Vibrio tại vết cắn."
  ],
  "prevention": [
    "Vệ sinh, thay lưới lồng định kỳ để giảm nơi trú ẩn của ấu trùng rận",
    "Kiểm tra thân, mang và khoang miệng cá định kỳ hàng tuần",
    "Đảm bảo mật độ nuôi và khoảng cách giữa các lồng hợp lý"
  ],
  "productIds": ["diet-ky-sinh", "iodine-90", "vitamin-c-25", "oxy-vien"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N8]`, `[N10]`.

---

### 2.4. Nhóm Ốc (`oc-buou`, `oc-huong`) — 8 bệnh mới

#### 25. Bệnh sưng vòi ở ốc bươu, ốc nhồi
```json
{
  "id": "sung-voi-oc-buou",
  "name": "Bệnh sưng vòi ở ốc bươu, ốc nhồi",
  "agent": "Vi khuẩn cơ hội Aeromonas spp., Vibrio spp. trong bùn đáy ô nhiễm (cần chuyên gia xác nhận định danh chủng theo từng vùng nuôi)",
  "group": "Vi khuẩn",
  "species": ["oc-buou"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh rất hay gặp ở ao đất tù đọng và bể bạt nuôi ốc bươu đen; vòi ốc sưng phù, tấy đỏ hoặc lở loét khiến ốc không ăn được, nổi nghiêng và chết hàng loạt.",
  "symptoms": [
    "Vòi ốc sưng to bất thường, tấy đỏ hoặc có vết loét, không thụt gọn vào vỏ được",
    "Mài ốc khép không kín, tiết nhiều dịch nhớt trắng đục và có mùi hôi",
    "Ốc nổi nghiêng hoặc nổi lơ lửng trên mặt nước, dạt vào bờ, bỏ ăn",
    "Ốc chết rải rác rồi lan nhanh sang cả ao nếu nước không được thay xử lý"
  ],
  "causes": [
    "Đáy ao hoặc bể bạt tích tụ nhiều thức ăn thừa, phân ốc và bùn thối",
    "Nước ao tù đọng lâu ngày không thay, khí độc NH₃, H₂S cao",
    "Mật độ thả quá dày, mưa nắng thất thường làm sốc pH và nhiệt độ"
  ],
  "protocol": [
    "Vớt bỏ ngay toàn bộ ốc chết, ốc bệnh nặng nổi mặt nước đem tiêu huỷ xa ao.",
    "Ngưng cho ăn 1–2 ngày; thay từ từ 30–50% lượng nước sạch đã lắng lọc (tránh thay 100% gây sốc), hút bỏ bùn và thức ăn thừa dưới đáy bể/ao.",
    "Sát trùng nước bằng Iodine hoặc BKC liều nhẹ phù hợp cho nhuyễn thể theo hướng dẫn kỹ thuật (cần chuyên gia xác nhận liều an toàn cho ốc bươu ở từng mật độ).",
    "Sau 24–48 giờ sát trùng: cấy men vi sinh xử lý đáy và nước để phân huỷ hữu cơ.",
    "Khi ốc ăn trở lại: giảm 50% thức ăn trong 3–5 ngày, trộn Vitamin C và men tiêu hoá vào thức ăn mềm."
  ],
  "prevention": [
    "Cải tạo ao kỹ trước vụ, vét bùn và bón vôi bột khử đáy",
    "Thay nước định kỳ 20–30%/tuần, vớt sạch thức ăn thừa sau 3–4 giờ cho ăn",
    "Duy trì mật độ nuôi hợp lý, thả bèo tấm/bèo tây che mát 40–50% mặt ao và cấy vi sinh định kỳ"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-day", "men-vi-sinh-nuoc", "vitamin-c-25", "men-tieu-hoa"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N6]`.

#### 26. Bệnh mòn đít, thối vỏ ở ốc bươu
```json
{
  "id": "mon-dit-thoi-vo-oc-buou",
  "name": "Bệnh mòn đít, thối vỏ ở ốc bươu",
  "agent": "Thiếu khoáng (Canxi, Magie), pH thấp/nước phèn, kết hợp vi sinh vật ăn mòn vỏ",
  "group": "Môi trường-dinh dưỡng",
  "species": ["oc-buou"],
  "severity": "Trung bình",
  "summary": "Chóp đuôi (đít) vỏ ốc bị ăn mòn thành rãnh hoặc lỗ thủng, vỏ giòn mỏng và dễ vỡ; thường gặp ở bể bạt, bể xi măng hoặc ao vùng đất phèn thiếu khoáng.",
  "symptoms": [
    "Phần chóp đuôi vỏ ốc bị ăn mòn trắng bệch, có rãnh sâu hoặc thủng lỗ nhỏ",
    "Vỏ ốc mỏng, giòn, dễ sứt mẻ ở vành miệng, bề mặt vỏ xỉn màu",
    "Mài ốc mỏng yếu, ốc chậm lớn, còi cọc",
    "Trường hợp nặng, vết thủng ăn sâu vào thịt gây nhiễm khuẩn làm ốc chết rải rác"
  ],
  "causes": [
    "Nước nuôi có pH thấp (< 6,5), nhiễm phèn hoặc độ kiềm quá thấp",
    "Thiếu hụt Canxi, Magie trong nước và khẩu phần ăn (nhất là khi nuôi bể bạt không có nền đất)",
    "Đáy ao tích tụ hữu cơ phân huỷ sinh axit ăn mòn lớp vỏ canxi"
  ],
  "protocol": [
    "Đo pH và độ kiềm; bón vôi Dolomite hoặc CaCO₃ liều vừa phải để nâng và ổn định pH ở mức 7,0–8,0.",
    "Tạt khoáng tổng hợp giàu Canxi, Magie định kỳ 3–5 ngày/lần vào buổi chiều tối để ốc hấp thu tái tạo vỏ.",
    "Thay 20–30% nước sạch nếu nước nhiễm phèn hoặc giàu hữu cơ, cấy men vi sinh làm sạch đáy.",
    "Bổ sung bèo tấm, rau xanh giàu dinh dưỡng kết hợp trộn khoáng ăn và Vitamin C vào thức ăn trong 7–10 ngày."
  ],
  "prevention": [
    "Kiểm tra pH và kiềm hàng tuần, bón vôi định kỳ sau mưa lớn",
    "Tạt khoáng định kỳ (đặc biệt quan trọng với mô hình nuôi bể bạt, bể xi măng)",
    "Cung cấp thức ăn đa dạng (bèo tấm, lá sắn, bầu bí, cám bổ sung khoáng)"
  ],
  "productIds": ["voi-dolomite", "khoang-tat", "khoang-an", "vitamin-c-25", "men-vi-sinh-day"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N6]`.

#### 27. Bệnh đường ruột ở ốc bươu
```json
{
  "id": "benh-duong-ruot-oc-buou",
  "name": "Bệnh đường ruột ở ốc bươu",
  "agent": "Vi khuẩn đường ruột cơ hội (như Aeromonas spp.) do thức ăn ôi thiu, nấm mốc",
  "group": "Vi khuẩn",
  "species": ["oc-buou"],
  "severity": "Nguy hiểm",
  "summary": "Thường phát sinh khi cho ốc ăn thức ăn ôi thiu, dư thừa hoặc nước thay đổi đột ngột; ốc bỏ ăn, tiết nhớt nhiều, nổi nghiêng và chết rải rác đến hàng loạt.",
  "symptoms": [
    "Ốc bỏ ăn hoặc ăn rất ít, nằm nổi nghiêng trên mặt nước hoặc bám lờ đờ trên giá thể",
    "Tiết nhiều dịch nhớt trắng đục quanh miệng vỏ, phân lỏng hoặc đứt khúc",
    "Khi tách vỏ kiểm tra thấy ống ruột trống rỗng, đứt đoạn hoặc sưng nhão có mùi hôi",
    "Tỷ lệ hao hụt tăng dần sau các đợt mưa lớn hoặc sau khi đổi nguồn thức ăn"
  ],
  "causes": [
    "Cho ăn rau củ quả bị dập úng, lên men, thức ăn công nghiệp ẩm mốc hoặc tồn dư thuốc bảo vệ thực vật",
    "Thức ăn thừa phân huỷ ngay dưới đáy ao tạo ổ vi khuẩn đường ruột",
    "Thay nước hoặc chuyển đổi thức ăn quá đột ngột làm rối loạn tiêu hoá"
  ],
  "protocol": [
    "Ngưng cho ăn 1–2 ngày, vớt bỏ hoàn toàn thức ăn thừa và ốc chết nổi trên mặt nước.",
    "Thay 30% nước sạch từ từ, cấy men vi sinh xử lý đáy và nước; nếu ao quá bẩn có thể sát trùng nhẹ bằng Iodine trước khi cấy vi sinh 24–48 giờ.",
    "Khi cho ăn lại: dùng thức ăn tươi sạch (ưu tiên bèo tấm rửa sạch hoặc cám mịn) trộn men tiêu hoá và Vitamin C liên tục 5–7 ngày.",
    "Không tự ý dùng kháng sinh bừa bãi cho ốc; trường hợp chết hàng loạt cần lấy mẫu gửi cơ quan thú y xác định tác nhân (cần chuyên gia xác nhận)."
  ],
  "prevention": [
    "Chỉ cho ăn rau củ tươi sạch, không thuốc trừ sâu, không ẩm mốc",
    "Cho ăn lượng vừa đủ vào buổi sáng sớm và chiều mát, vớt bỏ thức ăn dư thừa",
    "Định kỳ trộn men tiêu hoá 2–3 lần/tuần và thay nước giữ môi trường sạch"
  ],
  "productIds": ["men-tieu-hoa", "vitamin-c-25", "men-vi-sinh-day", "iodine-90"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N6]`.

#### 28. Bệnh đóng rong, ký sinh bám vỏ ở ốc bươu
```json
{
  "id": "dong-rong-ky-sinh-oc-buou",
  "name": "Bệnh đóng rong, ký sinh bám vỏ ở ốc bươu",
  "agent": "Rong rêu, tảo sợi bám vỏ và ngoại ký sinh trùng (trùng lông, giun sán nhỏ)",
  "group": "Ký sinh trùng",
  "species": ["oc-buou"],
  "severity": "Trung bình",
  "summary": "Vỏ ốc phủ dày rong rêu và sinh vật bám, kèm các rãnh nhỏ li ti trên vỏ và mài mỏng do ký sinh trùng, làm ốc nặng nề, chậm lớn và suy yếu.",
  "symptoms": [
    "Vỏ ốc bị phủ lớp rong rêu, tảo xanh hoặc nhớt nâu dày đặc, sờ thấy nhám nặng",
    "Mép vỏ, nắp mài hoặc chóp vỏ có các đường rãnh li ti ăn mòn, nắp mài mỏng đi",
    "Ốc di chuyển chậm chạp, bám cụm một chỗ, giảm sức ăn",
    "Một số con thịt mềm nhão, nổi đầu chết rải rác khi nhiễm nặng"
  ],
  "causes": [
    "Ao nuôi tù đọng, ít thay nước, giàu chất hữu cơ và ánh nắng chiếu gắt trực tiếp",
    "Mật độ nuôi quá dày, không thả đủ bèo che bóng mát mặt nước",
    "Không cải tạo, rắc vôi diệt trứng ký sinh trùng trước khi thả giống"
  ],
  "protocol": [
    "Thay 30% nước sạch, vớt bớt rong tảo trôi nổi và điều chỉnh mật độ bèo che phủ khoảng 40–50% mặt ao.",
    "Sát trùng nước bằng Iodine hoặc BKC theo liều an toàn cho ốc (cần chuyên gia xác nhận liều cụ thể với từng cỡ ốc), sau 48 giờ cấy men vi sinh làm sạch nước.",
    "Bón vôi CaCO₃ hoặc Dolomite định kỳ để ổn định pH và hạn chế rong bám phát triển.",
    "Trộn Vitamin C và khoáng ăn vào thức ăn 5–7 ngày giúp ốc khoẻ và cứng vỏ."
  ],
  "prevention": [
    "Vét bùn, bón vôi và phơi đáy ao kỹ trước vụ để diệt mầm ký sinh trùng",
    "Thay nước định kỳ, tránh nuôi quá dày và giữ độ che phủ mặt nước hợp lý",
    "Quản lý lượng thức ăn không để dư thừa làm phú dưỡng nguồn nước"
  ],
  "productIds": ["iodine-90", "voi-dolomite", "men-vi-sinh-nuoc", "vitamin-c-25", "khoang-an"]
}
```
*Nguồn tham chiếu:* `[N2]`, `[N6]`.

#### 29. Bệnh sưng vòi, đơ vòi, rụng vòi ở ốc hương
```json
{
  "id": "sung-voi-rung-voi-oc-huong",
  "name": "Bệnh sưng vòi, đơ vòi, rụng vòi ở ốc hương",
  "agent": "Vi khuẩn Vibrio spp. (như V. alginolyticus, V. parahaemolyticus) kết hợp đáy cát ô nhiễm",
  "group": "Vi khuẩn",
  "species": ["oc-huong"],
  "severity": "Rất nguy hiểm",
  "summary": "Hội chứng bệnh nguy hiểm và phổ biến nhất trong nghề nuôi ốc hương tại Việt Nam; vòi ốc sưng phù, đơ cứng, chảy nhớt rồi hoại tử rụng vòi gây chết hàng loạt.",
  "symptoms": [
    "Vòi ốc sưng phồng bất thường, có chấm đỏ hoặc vết loét, đơ cứng không co rút vào vỏ được",
    "Giai đoạn nặng vòi mủn nát rồi rụng đứt khỏi thân, chảy nhiều dịch nhầy trắng có mùi hôi",
    "Ốc bỏ ăn, không vùi mình xuống cát, nằm lộ trên mặt cát hoặc bò lên thành bể/bạt",
    "Nắp mài mở hở không khép kín, ốc chết rải rác rồi lan nhanh thành hàng loạt"
  ],
  "causes": [
    "Nền cát đáy ao/bể tích tụ lâu ngày thức ăn cá tạp dư thừa, phân ốc sinh khí độc H₂S, NH₃",
    "Mật độ vi khuẩn Vibrio tăng cao trong nước và tầng cát đáy",
    "Nắng nóng kéo dài làm độ mặn tăng cao (> 35–37‰) hoặc mưa lớn giảm độ mặn đột ngột gây sốc"
  ],
  "protocol": [
    "Vớt bỏ ngay toàn bộ ốc chết, ốc đã rụng vòi hoặc mở mài đem tiêu huỷ xa vùng nuôi.",
    "Ngưng cho ăn 2–3 ngày (hoặc giảm 50% lượng ăn khi ốc mới chớm bệnh) để giảm ô nhiễm đáy cát.",
    "Thay 30–50% nước biển sạch đã lắng lọc, tăng sục khí và xới rửa nền cát nhẹ nhàng (với bể xi măng có thể chuyển ốc khoẻ sang bể cát sạch).",
    "Sát trùng nước bằng Iodine liều phù hợp cho nhuyễn thể; sau 24–48 giờ cấy men vi sinh xử lý đáy (Bacillus spp.) phân huỷ chất thải trong cát.",
    "Khi ốc bắt đầu ăn lại: rửa sạch thức ăn tươi, trộn Vitamin C, men tiêu hoá; chỉ dùng kháng sinh được phép (như Oxytetracycline/Doxycycline) khi có kết quả phân lập/kháng sinh đồ và chỉ định của cán bộ thú y (cần chuyên gia xác nhận liều và thời gian ngưng thuốc trên ốc hương)."
  ],
  "prevention": [
    "Rửa sạch, sát trùng và phơi kỹ nền cát trước mỗi vụ nuôi; định kỳ xới cát và cấy vi sinh đáy 5–7 ngày/lần",
    "Dùng thức ăn tươi sống (cá tạp, giáp xác) còn tươi sạch, vớt bỏ toàn bộ xương và thức ăn thừa sau 2–3 giờ",
    "Quản lý ổn định độ mặn (25–33‰) và nhiệt độ, không thả nuôi mật độ quá dày"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-day", "men-vi-sinh-nuoc", "vitamin-c-25", "men-tieu-hoa"]
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

#### 30. Bệnh trắng thân, thối thịt ở ốc hương
```json
{
  "id": "trang-than-thoi-thit-oc-huong",
  "name": "Bệnh trắng thân, thối thịt ở ốc hương",
  "agent": "Vi khuẩn Vibrio spp. bội nhiễm sau sốc môi trường (độ mặn, nhiệt độ, khí độc đáy)",
  "group": "Vi khuẩn",
  "species": ["oc-huong"],
  "severity": "Rất nguy hiểm",
  "summary": "Cơ chân và phần thịt ốc hương chuyển trắng bệch, mềm nhũn rồi thối rữa có mùi hôi nồng; thường bùng phát vào mùa mưa lũ hoặc nắng nóng gay gắt.",
  "symptoms": [
    "Phần cơ chân và thân mềm của ốc chuyển màu trắng bệch, mất hoa văn sắc nét bình thường",
    "Thịt ốc mềm nhũn, dễ rách nát, nặng thì thối rữa bốc mùi hôi thối",
    "Ốc nằm lộ trên mặt cát, không vùi đáy, phản xạ co rút rất yếu khi chạm vào",
    "Tỷ lệ chết tăng rất nhanh nếu đáy cát đen bẩn và độ mặn dao động mạnh"
  ],
  "causes": [
    "Mưa lớn kéo dài làm độ mặn giảm đột ngột dưới ngưỡng thích hợp của ốc hương",
    "Nền cát đáy đen hôi, tích tụ khí độc H₂S, NH₃ và vi khuẩn Vibrio mật độ cao",
    "Cho ăn thức ăn tươi ươn thối hoặc không vớt thức ăn thừa"
  ],
  "protocol": [
    "Thu gom sạch ốc chết và ốc thối thịt hàng ngày đem chôn vôi xa khu nuôi để tránh làm bùng phát vi khuẩn.",
    "Cắt giảm hoàn toàn thức ăn trong 2 ngày đầu, tăng cường chạy sục khí đáy.",
    "Điều chỉnh dần độ mặn về ngưỡng ổn định (25–33‰) bằng cách thay 30–50% nước biển sạch đã xử lý; với bể nuôi cần rửa hoặc thay lớp cát sạch.",
    "Sát trùng nước bằng Iodine, sau 24–48 giờ cấy men vi sinh xử lý đáy và Zeolite hấp thụ khí độc.",
    "Trộn Vitamin C và Beta-glucan vào thức ăn khi ốc hồi phục; trường hợp nhiễm khuẩn nặng tham vấn cán bộ thú y về kháng sinh đồ và thuốc được phép."
  ],
  "prevention": [
    "Dự trữ nước biển sạch độ mặn ổn định để cấp bổ sung khi mưa lớn kéo dài",
    "Kiểm soát chặt chất lượng thức ăn tươi, vệ sinh sàng ăn và vớt thức ăn thừa đúng giờ",
    "Cấy men vi sinh xử lý nền cát định kỳ và kiểm tra mật độ Vibrio trong nước"
  ],
  "productIds": ["iodine-90", "men-vi-sinh-day", "zeolite-hat", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

#### 31. Bệnh giun nhiều tơ đục vỏ ở ốc hương
```json
{
  "id": "giun-duc-vo-polydora-oc-huong",
  "name": "Bệnh giun nhiều tơ đục vỏ ở ốc hương",
  "agent": "Giun nhiều tơ đục vỏ Polydora spp. (nhóm Polychaeta)",
  "group": "Ký sinh trùng",
  "species": ["oc-huong"],
  "severity": "Trung bình",
  "summary": "Giun nhiều tơ đục các hang nhỏ li ti trên vỏ đá vôi của ốc hương làm vỏ giòn rỗ, dễ vỡ, khiến ốc chậm lớn và giảm mạnh giá trị thương phẩm.",
  "symptoms": [
    "Trên bề mặt vỏ ốc xuất hiện các lỗ nhỏ li ti, rãnh đục hình chữ U hoặc mảng rỗ xù xì",
    "Mặt trong vỏ có thể xuất hiện các túi bùn màu nâu đen tại vị trí giun đục xuyên sâu",
    "Vỏ ốc trở nên giòn, dễ nứt vỡ khi thu hoạch hoặc vận chuyển",
    "Ốc giảm tốc độ tăng trưởng, gầy yếu và dễ bị vi khuẩn xâm nhập nếu vỏ bị thủng"
  ],
  "causes": [
    "Nền cát đáy ao/bể lâu ngày nhiều bùn hữu cơ tạo môi trường cho giun nhiều tơ sinh sôi",
    "Nước cấp không được lọc kỹ để ấu trùng giun nhiều tơ từ biển vào ao",
    "Mật độ nuôi dày, không vệ sinh nền cát định kỳ giữa các giai đoạn nuôi"
  ],
  "protocol": [
    "Rửa sạch nền cát, thay nước biển đã lọc qua túi lọc mịn để loại bỏ ấu trùng giun lơ lửng.",
    "Áp dụng biện pháp ngâm/tắm nước muối ưu trương hoặc nước ngọt ngắn (cần chuyên gia xác nhận nồng độ và thời gian ngâm an toàn cho từng cỡ ốc hương để diệt Polydora mà không làm sốc chết ốc).",
    "Tuyệt đối không sử dụng hoá chất diệt giun/côn trùng nằm trong danh mục cấm (như Trichlorfon, Cypermethrin).",
    "Tạt khoáng bổ sung Canxi, Magie giúp ốc dày vỏ và cấy men vi sinh đáy giữ nền cát sạch."
  ],
  "prevention": [
    "Phơi khô, rửa sạch và xử lý cát đáy bằng Chlorine kỹ trước khi thả giống mới",
    "Lọc nước cấp qua hệ thống ao lắng và túi lọc vải mịn để ngăn ấu trùng sinh vật đục vỏ",
    "Kiểm tra định kỳ vỏ ốc và mật độ giun tạp trong nền cát"
  ],
  "productIds": ["chlorine-70", "khoang-tat", "men-vi-sinh-day"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N8]`, `[N10]`.

#### 32. Bệnh mòn vỏ, vỏ xù xì ở ốc hương
```json
{
  "id": "mon-vo-oc-huong",
  "name": "Bệnh mòn vỏ, vỏ xù xì ở ốc hương",
  "agent": "pH và độ kiềm thấp, thiếu khoáng (Ca, Mg), nền cát tích tụ H₂S/axit",
  "group": "Môi trường-dinh dưỡng",
  "species": ["oc-huong"],
  "severity": "Trung bình",
  "summary": "Lớp vỏ ngoài của ốc hương mất độ bóng, bị ăn mòn trắng bạc hoặc xù xì từ chóp vỏ, làm ốc yếu, giảm giá bán và dễ vỡ vỏ khi thu hoạch.",
  "symptoms": [
    "Bề mặt vỏ ốc mất độ bóng, chuyển màu trắng phấn, xù xì, đặc biệt rõ ở phần chóp vỏ",
    "Vành miệng vỏ mỏng, mềm hoặc sứt mẻ, ốc khó phát triển thêm vòng xoắn mới",
    "Màu hoa văn nâu đặc trưng của vỏ ốc bị mờ nhạt",
    "Ốc chậm lớn, tỷ lệ phân cỡ cao"
  ],
  "causes": [
    "Độ kiềm thấp (< 100 mg/L) và pH dao động thấp do mưa nhiều hoặc nền cát nhiễm phèn, tích tụ axit hữu cơ",
    "Thiếu khoáng Canxi, Magie trong nước nuôi mật độ cao",
    "Nền đáy nhiều chất hữu cơ phân huỷ yếm khí sinh H₂S"
  ],
  "protocol": [
    "Kiểm tra pH, độ kiềm và khí độc đáy; bón vôi Dolomite hoặc CaCO₃ để duy trì pH 7,8–8,3 và kiềm 120–160 mg/L.",
    "Tạt khoáng tổng hợp giàu Canxi, Magie định kỳ 3–5 ngày/lần vào buổi tối.",
    "Thay 30% nước biển sạch, kết hợp Zeolite và men vi sinh xử lý đáy cát để khử khí độc và chất hữu cơ.",
    "Bổ sung khoáng ăn và Vitamin C vào thức ăn trong 7–10 ngày."
  ],
  "prevention": [
    "Kiểm tra pH và kiềm định kỳ 2 lần/tuần, xử lý vôi ngay sau các trận mưa lớn",
    "Bổ sung khoáng tạt định kỳ trong suốt chu kỳ nuôi, nhất là giai đoạn ốc lớn nhanh",
    "Cải tạo nền cát sạch, không để bùn đen tích tụ dưới đáy"
  ],
  "productIds": ["voi-dolomite", "khoang-tat", "khoang-an", "zeolite-hat", "men-vi-sinh-day", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

---

### 2.5. Nhóm Ếch (`ech`) — 5 bệnh mới

#### 33. Bệnh đỏ chân, đỏ đùi, lở loét ở ếch
```json
{
  "id": "do-chan-lo-loet-ech",
  "name": "Bệnh đỏ chân, đỏ đùi, lở loét ở ếch",
  "agent": "Vi khuẩn Aeromonas hydrophila (và Pseudomonas spp.)",
  "group": "Vi khuẩn",
  "species": ["ech"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh nhiễm khuẩn huyết phổ biến nhất ở ếch nuôi vèo và bể xi măng, gây xuất huyết đỏ rực mặt trong đùi, cẳng chân và lở loét da sâu.",
  "symptoms": [
    "Mặt trong đùi, cẳng chân, kẽ ngón chân và vùng bụng xuất hiện các đốm đỏ hoặc mảng tụ huyết sưng tấy",
    "Trên da lưng, miệng, đùi xuất hiện các vết lở loét nông đến sâu, nặng có thể mòn cụt ngón chân",
    "Ếch bỏ ăn, nằm lì trên giá thể hoặc bơi yếu lờ đờ",
    "Mổ khám thấy gan, thận sưng xuất huyết, xoang bụng tích dịch vàng lẫn máu"
  ],
  "causes": [
    "Nước bể/vèo ô nhiễm nặng do phân ếch và thức ăn thừa lâu ngày không thay",
    "Mật độ nuôi quá dày, ếch cắn nhau hoặc nhảy va đập do tiếng động lớn gây trầy xước da",
    "Thay đổi thời tiết đột ngột, nắng mưa thất thường làm ếch bị sốc"
  ],
  "protocol": [
    "Vớt cách ly ngay những con bị lở loét nặng và loại bỏ ếch chết đem chôn vôi, không vứt ra nguồn nước chung.",
    "Thay nước sạch hoàn toàn (với bể) hoặc thay nước ao/giữ dòng chảy sạch (với vèo); sát trùng nước và giá thể bằng Iodine theo liều hướng dẫn.",
    "Giảm 30–50% lượng thức ăn; dùng kháng sinh được phép (như Florfenicol, Doxycycline hoặc Oxytetracycline) trộn thức ăn theo kháng sinh đồ và hướng dẫn của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc; tuyệt đối không dùng Enrofloxacin, Ciprofloxacin hay Chloramphenicol.",
    "Kết hợp trộn Vitamin C, bổ gan và men tiêu hoá 7–10 ngày giúp nhanh lành vết loét."
  ],
  "prevention": [
    "Thay nước bể/vèo hàng ngày hoặc định kỳ, vệ sinh sàn ăn và giá thể sạch sẽ",
    "Phân cỡ định kỳ để giảm tình trạng ếch lớn cắn ếch nhỏ, đặt vèo nơi yên tĩnh tránh ếch giật mình nhảy vèo",
    "Định kỳ sát trùng nước bằng Iodine và bổ sung Vitamin C vào thức ăn"
  ],
  "productIds": ["iodine-90", "florfenicol-10", "bo-gan-plus", "vitamin-c-25", "men-tieu-hoa"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N9]`, `[N11]`, `[N12]`.

#### 34. Bệnh mù mắt, vẹo cổ, xoè tay ở ếch
```json
{
  "id": "mu-mat-veo-co-xoe-tay-ech",
  "name": "Bệnh mù mắt, vẹo cổ, xoè tay ở ếch",
  "agent": "Vi khuẩn Elizabethkingia miricola / E. meningoseptica và Streptococcus agalactiae",
  "group": "Vi khuẩn",
  "species": ["ech"],
  "severity": "Rất nguy hiểm",
  "summary": "Hội chứng viêm màng não và tổn thương võng mạc rất nguy hiểm trên ếch nuôi tại ĐBSCL, làm ếch đục mù mắt, cổ vẹo nghiêng một bên, xoè tay co cứng và bơi xoay tròn.",
  "symptoms": [
    "Một hoặc cả hai mắt sưng lồi, có màng trắng đục hoặc mủ trong mắt dẫn đến mù, không bắt được mồi",
    "Cổ ếch vẹo nghiêng hẳn sang một bên (quẹo cổ/niễng), cột sống cong lệch",
    "Hai chi trước xoè rộng, co cứng bất thường (xoè tay), mất thăng bằng khi bơi",
    "Ếch bơi xoay tròn hoặc lật ngửa bụng, chết rải rác kéo dài với tỷ lệ hao hụt rất cao"
  ],
  "causes": [
    "Nước nuôi ô nhiễm hữu cơ, khí độc NH₃ cao, ít sát trùng vèo/bể",
    "Nuôi mật độ dày, thời tiết giao mùa nắng mưa thất thường gây sốc nhiệt",
    "Ếch giống yếu hoặc đồng huyết (cận huyết) từ trại giống kém chất lượng làm giảm miễn dịch"
  ],
  "protocol": [
    "Lọc loại bỏ ngay những con đã mù hai mắt, vẹo cổ nặng, xoè tay không còn khả năng bắt mồi đem tiêu huỷ hợp vệ sinh vì không thể hồi phục và là ổ phát tán vi khuẩn.",
    "Thay nước sạch, giảm mật độ vèo/bể và sát trùng môi trường nước, giá thể bằng Iodine hoặc BKC.",
    "Lấy mẫu ếch mới chớm bệnh gửi phòng thí nghiệm làm kháng sinh đồ (vi khuẩn Elizabethkingia rất dễ kháng thuốc); dùng kháng sinh được phép nhạy cảm (như Florfenicol, Doxycycline hoặc Amoxicillin) theo chỉ định của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
    "Giảm 30–50% thức ăn trong thời gian trị bệnh, trộn thêm Vitamin C, Beta-glucan, bổ gan và vitamin A/khoáng tổng hợp (cần chuyên gia xác nhận hàm lượng vitamin A phù hợp)."
  ],
  "prevention": [
    "Chọn mua ếch giống khoẻ từ cơ sở uy tín, tránh giống cận huyết",
    "Giữ nước sạch, thay nước và sát trùng bể/vèo định kỳ 5–7 ngày/lần",
    "Không nuôi quá dày, tăng cường Vitamin C và Beta-glucan vào lúc chuyển mùa"
  ],
  "productIds": ["iodine-90", "bkc-80", "florfenicol-10", "vitamin-c-25", "beta-glucan", "bo-gan-plus"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N9]`, `[N12]`.

#### 35. Bệnh chướng bụng, đường ruột ở ếch
```json
{
  "id": "chuong-bung-ech",
  "name": "Bệnh chướng bụng, đường ruột ở ếch",
  "agent": "Vi khuẩn đường ruột (Aeromonas hydrophila, Pseudomonas spp.) kết hợp trùng lông đường ruột (Balantidium spp., Cepedea spp.)",
  "group": "Vi khuẩn",
  "species": ["ech"],
  "severity": "Nguy hiểm",
  "summary": "Bụng ếch phình căng chứa đầy hơi hoặc dịch nước, hậu môn có thể lồi đỏ, ếch nổi lềnh bềnh mất khả năng lặn và chết hàng loạt nếu không xử lý sớm.",
  "symptoms": [
    "Bụng ếch căng phồng to tròn bất thường, sờ thấy mềm chứa hơi hoặc dịch lỏng",
    "Ếch nổi lềnh bềnh trên mặt nước hoặc nằm ngửa, khó lặn xuống đáy",
    "Đi phân lỏng, phân trắng hoặc phân sống; một số con bị lồi hậu môn, xuất huyết quanh hậu môn",
    "Mổ khám thấy ruột sưng đỏ, chứa nhiều dịch nhầy bọt khí và thức ăn không tiêu"
  ],
  "causes": [
    "Cho ếch ăn quá no, không đúng cử hoặc dùng thức ăn ẩm mốc, ôi thiu, hết hạn sử dụng",
    "Nước nuôi bẩn, nhiều thức ăn thừa phân huỷ làm vi khuẩn và ký sinh trùng đường ruột phát triển mạnh",
    "Nhiệt độ môi trường giảm đột ngột sau mưa làm rối loạn tiêu hoá của ếch"
  ],
  "protocol": [
    "Ngưng cho ăn hoàn toàn 1–2 ngày đầu để giảm áp lực tiêu hoá, sau đó chỉ cho ăn lại 50% khẩu phần.",
    "Vớt bỏ ếch chết, thay nước sạch và sát trùng bể/vèo bằng Iodine.",
    "Trộn men tiêu hoá liều cao, Vitamin C và tỏi xay/chế phẩm thảo dược đường ruột được phép vào thức ăn 5–7 ngày.",
    "Nếu đàn ếch tiếp tục chết và mổ khám có xuất huyết ruột nặng: dùng kháng sinh được phép theo kháng sinh đồ và chỉ định của cán bộ thú y (tuyệt đối KHÔNG dùng Enrofloxacin, Ciprofloxacin hay Metronidazole vì đều thuộc danh mục cấm tại Việt Nam)."
  ],
  "prevention": [
    "Cho ăn đúng nguyên tắc 4 định, không cho ăn quá no vào buổi tối lạnh hoặc khi trời mưa lớn",
    "Bảo quản thức ăn nơi khô ráo, tuyệt đối không dùng cám ẩm mốc",
    "Định kỳ trộn men tiêu hoá 2–3 lần/tuần và thay nước giữ vèo/bể sạch"
  ],
  "productIds": ["iodine-90", "men-tieu-hoa", "vitamin-c-25", "florfenicol-10"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N9]`, `[N12]`.

#### 36. Bệnh gan thận mủ ở ếch
```json
{
  "id": "gan-than-mu-ech",
  "name": "Bệnh gan thận mủ ở ếch",
  "agent": "Vi khuẩn Edwardsiella spp. (E. tarda / E. ictaluri — cần chuyên gia xác nhận chủng gây bệnh phổ biến theo từng vùng)",
  "group": "Vi khuẩn",
  "species": ["ech"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh nội tạng gây hao hụt lớn trên ếch nuôi thịt; bên ngoài ếch gầy yếu da nhợt nhạt, khi mổ khám thấy chi chít đốm mủ trắng li ti trên gan và thận.",
  "symptoms": [
    "Ếch bỏ ăn, da nhợt màu, gầy yếu, nằm tách đàn trên giá thể, bụng có thể chướng nhẹ",
    "Đôi khi có xuất huyết rải rác vùng bụng hoặc gốc đùi",
    "Mổ khám thấy gan sưng to, tái nhợt hoặc bầm sậm, trên gan và thận có nhiều đốm trắng nhỏ như hạt tấm",
    "Ếch chết rải rác tăng dần qua nhiều ngày nếu không phát hiện mổ khám sớm"
  ],
  "causes": [
    "Môi trường nước ao/vèo nuôi ô nhiễm, nuôi chung ao với cá da trơn nhiễm bệnh hoặc dùng nguồn nước sông bị nhiễm khuẩn",
    "Thức ăn kém chất lượng, dư thừa gây thối nước",
    "Thời tiết giao mùa, mưa lũ làm giảm sức đề kháng của đàn ếch"
  ],
  "protocol": [
    "Tách riêng đàn bệnh, vớt bỏ ếch chết đem chôn vôi và giảm 50% lượng thức ăn.",
    "Thay nước sạch, sát trùng nước và giá thể bằng Iodine hoặc BKC.",
    "Dùng kháng sinh được phép (như Florfenicol hoặc Oxytetracycline/Doxycycline) trộn thức ăn theo kháng sinh đồ và hướng dẫn của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
    "Sau đợt dùng thuốc: trộn bổ gan, men tiêu hoá và Vitamin C 7–10 ngày để phục hồi chức năng gan thận."
  ],
  "prevention": [
    "Không nuôi vèo ếch trong ao cá đang có dịch gan thận mủ; xử lý sạch nguồn nước cấp",
    "Quản lý tốt lượng thức ăn và vệ sinh bể/vèo thường xuyên",
    "Định kỳ bổ sung bổ gan, Vitamin C và men tiêu hoá vào khẩu phần ăn"
  ],
  "productIds": ["iodine-90", "bkc-80", "florfenicol-10", "bo-gan-plus", "men-tieu-hoa", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N9]`, `[N12]`.

#### 37. Bệnh nấm da (nấm thuỷ mi) ở ếch
```json
{
  "id": "nam-da-ech",
  "name": "Bệnh nấm da (nấm thuỷ mi) ở ếch",
  "agent": "Nấm Saprolegnia spp., Achlya spp.",
  "group": "Nấm",
  "species": ["ech"],
  "severity": "Trung bình",
  "summary": "Thường bùng phát vào mùa lạnh hoặc sau khi ếch bị xây xát da; trên lưng, đầu, bẹn và kẽ ngón chân mọc các búi sợi nấm trắng xám như bông gòn.",
  "symptoms": [
    "Trên da vùng đầu, lưng, bẹn, nách hoặc kẽ ngón chân mọc các búi sợi nấm trắng đục hoặc xám như bông gòn",
    "Các búi nấm thường bám ngay trên vết trầy xước hoặc vết cắn cũ",
    "Ếch ngứa ngáy, cọ quậy nhiều, bơi lội yếu và giảm ăn",
    "Nếu kéo dài có thể bội nhiễm vi khuẩn gây loét da và chết rải rác"
  ],
  "causes": [
    "Nhiệt độ nước xuống thấp vào mùa lạnh hoặc mưa kéo dài (< 22 °C)",
    "Ếch bị xây xát da do nuôi quá dày, cắn nhau hoặc thao tác vận chuyển mạnh tay",
    "Nước bể/vèo bẩn, ít ánh nắng và giá thể ẩm mốc"
  ],
  "protocol": [
    "Tuyệt đối không dùng Xanh Malachite hay Trifluralin (đều bị cấm trong thuỷ sản tại Việt Nam).",
    "Thay nước sạch, vệ sinh và phơi nắng giá thể/sàn nghỉ của ếch.",
    "Tắm cho ếch bị bệnh bằng dung dịch muối ăn 2–3% trong 5–10 phút (quan sát phản ứng của ếch, rút ngắn nếu ếch bị sốc) hoặc sát trùng bằng Iodine / KMnO₄ liều nhẹ theo hướng dẫn kỹ thuật (cần chuyên gia xác nhận liều tắm an toàn cho ếch non).",
    "Trộn Vitamin C và Beta-glucan vào thức ăn 5–7 ngày để hỗ trợ lành da và ngừa nhiễm khuẩn kế phát."
  ],
  "prevention": [
    "Tránh làm trầy xước ếch khi san thưa, phân cỡ; không nuôi mật độ quá dày",
    "Giữ bể/vèo sạch, có ánh nắng chiếu vừa phải và che chắn giữ ấm vào mùa lạnh",
    "Định kỳ sát trùng nước và sàn nghỉ bằng Iodine"
  ],
  "productIds": ["iodine-90", "bkc-80", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N2]`, `[N9]`.

---

### 2.6. Nhóm Cua Biển (`cua-bien` — *Scylla paramamosain*, Đề Xuất Thêm Loài Mới) — 5 bệnh mới

#### 38. Bệnh đốm trắng ở cua biển
```json
{
  "id": "dom-trang-cua-bien",
  "name": "Bệnh đốm trắng ở cua biển",
  "agent": "Virus WSSV (White Spot Syndrome Virus)",
  "group": "Virus",
  "species": ["cua-bien"],
  "severity": "Rất nguy hiểm",
  "summary": "Virus đốm trắng có khả năng lây truyền qua lại giữa tôm và cua biển trong cùng vuông nuôi quảng canh; cua bỏ ăn, xuất hiện đốm trắng dưới mai và chết nhanh trong 2–7 ngày.",
  "symptoms": [
    "Mặt trong vỏ mai đầu ngực xuất hiện các đốm trắng tròn kích thước 0,5–2 mm (rõ nhất khi tách mai kiểm tra)",
    "Cua bỏ ăn đột ngột, phản xạ kẹp yếu, bò lờ đờ lên bờ hoặc dạt mé vuông",
    "Vỏ mai có thể hơi đổi màu hồng nhạt hoặc sẫm bất thường",
    "Cua chết rải rác rồi tăng nhanh thành hàng loạt, nhất là khi nuôi ghép trong vuông tôm đang có dịch WSSV"
  ],
  "causes": [
    "Cua giống mang virus WSSV hoặc lây chéo từ tôm, giáp xác hoang dã trong cùng vuông nuôi",
    "Cua bị suy yếu do nhiễm đồng thời ký sinh trùng và biến động môi trường (mưa lớn, nhiệt độ giảm sâu)",
    "Cho ăn thức ăn tươi sống (tôm, còng, cua tạp) mang mầm bệnh WSSV"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus WSSV; gửi mẫu kiểm tra PCR để khẳng định và phân biệt với bệnh ký sinh trùng.",
    "Không xả nước vuông bệnh chưa xử lý ra kênh rạch chung; vớt bỏ cua chết đem chôn vôi.",
    "Nếu cua đạt kích cỡ thương phẩm: thu hoạch sớm để giảm thiệt hại.",
    "Với vuông/ao chưa nhiễm lân cận: hạn chế thay nước trong thời điểm vùng xung quanh có dịch, sát trùng nước cấp bằng Chlorine 30 ppm ở ao lắng trước khi cấp, ổn định pH và kiềm.",
    "Bổ sung Vitamin C và Beta-glucan (nếu nuôi bán thâm canh/nuôi hộp có cho ăn) để nâng sức đề kháng."
  ],
  "prevention": [
    "Chọn cua giống khoẻ từ trại sản xuất uy tín, có kiểm tra mầm bệnh PCR âm tính WSSV",
    "Không cho cua ăn tôm, cua tạp chết không rõ nguồn gốc từ vùng dịch",
    "Cải tạo, diệt giáp xác tạp và sát trùng vuông/ao kỹ giữa các vụ, tránh nuôi liên tục kiểu thu tỉa thả bù kéo dài"
  ],
  "productIds": ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"]
}
```
*Nguồn tham chiếu:* `[N3]`, `[N7]`, `[N9]`.

#### 39. Bệnh đen mang ở cua biển
```json
{
  "id": "den-mang-cua-bien",
  "name": "Bệnh đen mang ở cua biển",
  "agent": "Đáy ao ô nhiễm (bùn đen, H₂S, NH₃) kết hợp vi khuẩn Vibrio spp., nấm (Fusarium) hoặc ký sinh bám mang",
  "group": "Môi trường-dinh dưỡng",
  "species": ["cua-bien"],
  "severity": "Trung bình",
  "summary": "Lá mang cua chuyển từ trắng ngà sang xám nâu rồi đen toàn bộ do bám chất bẩn, nấm và vi khuẩn; cua khó thở, bò lên bờ, bị ốp thịt và chết rải rác.",
  "symptoms": [
    "Lật mai kiểm tra thấy các lá mang chuyển màu xám, nâu sậm hoặc đen đốm/đen toàn bộ",
    "Cua bò nhiều lên mé bờ hoặc tập trung chỗ nước nông, sủi bọt miệng do thiếu oxy",
    "Cua bỏ ăn, hoạt động chậm chạp, cầm lên thấy nhẹ tay (cua ốp)",
    "Chết rải rác, tăng mạnh vào những ngày thời tiết oi bức hoặc sau mưa lớn làm xáo trộn bùn đáy"
  ],
  "causes": [
    "Bùn đáy vuông/ao tích tụ lâu năm, yếm khí sinh khí độc H₂S, NH₃ cao",
    "Nước giàu chất hữu cơ, ít thay nước hoặc hàm lượng oxy hoà tan thấp",
    "Nấm, vi khuẩn và nguyên sinh động vật bám phát triển dày trên tơ mang"
  ],
  "protocol": [
    "Kiểm tra đáy ao và oxy hoà tan; thay 20–30% nước sạch đã lắng lọc nếu điều kiện vuông nuôi cho phép, tăng sục khí (với ao/hộp nuôi).",
    "Rải Zeolite hấp thụ khí độc và cấy men vi sinh xử lý đáy liên tục 3 ngày để phân huỷ bùn hữu cơ.",
    "Với ao/bể nuôi thâm canh: sát trùng nước bằng Iodine (hoặc tắm Formalin liều được phép theo hướng dẫn kỹ thuật cho cua nuôi bể — cần chuyên gia xác nhận liều tắm an toàn), sau 48 giờ cấy lại men vi sinh.",
    "Tuyệt đối không dùng Xanh Malachite hay Trifluralin; bổ sung Vitamin C vào thức ăn (nếu cho ăn) để cua phục hồi."
  ],
  "prevention": [
    "Sên vét bùn đáy, bón vôi và phơi đáy ao kỹ trước khi thả cua giống",
    "Định kỳ sử dụng men vi sinh xử lý đáy và duy trì chất lượng nước ổn định",
    "Không cho ăn cá tạp dư thừa gây thối đáy ao/hộp nuôi"
  ],
  "productIds": ["men-vi-sinh-day", "zeolite-hat", "iodine-90", "oxy-vien", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N7]`, `[N9]`.

#### 40. Bệnh mềm vỏ, lột xác không hoàn toàn ở cua biển
```json
{
  "id": "mem-vo-lot-xac-cua-bien",
  "name": "Bệnh mềm vỏ, lột xác không hoàn toàn ở cua biển",
  "agent": "Thiếu khoáng (Ca, Mg, P), pH và độ kiềm thấp, sốc độ mặn hoặc dinh dưỡng kém",
  "group": "Môi trường-dinh dưỡng",
  "species": ["cua-bien"],
  "severity": "Trung bình",
  "summary": "Cua sau lột xác có mai mềm nhũn kéo dài không cứng lại được hoặc bị dính vỏ cũ không thoát ra hết, rất dễ bị cua khác ăn thịt hoặc suy kiệt chết.",
  "symptoms": [
    "Vỏ mai cua mềm nhũn, bóp nhẹ lún sâu kéo dài quá 2–3 ngày sau khi lột xác",
    "Một số con bị kẹt vỏ cũ ở càng hoặc chân bò (lột xác không hoàn toàn), dễ rụng càng/chân",
    "Màu vỏ nhợt nhạt, cua nằm yếu một chỗ, dễ bị đồng loại tấn công",
    "Thường xuất hiện nhiều sau mưa lớn làm tụt độ mặn, tụt kiềm hoặc trong hệ thống nuôi cua hộp thiếu khoáng"
  ],
  "causes": [
    "Độ kiềm nước quá thấp (< 80 mg/L), pH thấp, thiếu Canxi và Magie hoà tan",
    "Độ mặn biến động đột ngột vào mùa mưa",
    "Thức ăn thiếu khoáng chất, vitamin (đặc biệt ở mô hình nuôi thâm canh/nuôi hộp tuần hoàn)"
  ],
  "protocol": [
    "Đo pH, độ kiềm và độ mặn; bón vôi Dolomite để nâng kiềm lên 120–160 mg/L và ổn định pH 7,5–8,5.",
    "Tạt khoáng tổng hợp giàu Canxi, Magie vào buổi tối liên tục 3–5 ngày để hỗ trợ cua cứng vỏ.",
    "Nếu nuôi hộp/thâm canh: trộn thêm khoáng ăn và Vitamin C vào thức ăn (hoặc bổ sung thức ăn tự nhiên giàu vỏ canxi như tép, ốc nghiền tươi sạch).",
    "Tăng nơi trú ẩn (chà, rong, ống nhựa) trong ao để hạn chế cua cứng vỏ ăn thịt cua mềm vỏ."
  ],
  "prevention": [
    "Kiểm tra độ kiềm, pH và độ mặn định kỳ, bón vôi và tạt khoáng ngay sau mưa lớn",
    "Cung cấp khẩu phần ăn đủ khoáng và đạm chất lượng tốt",
    "Tạo nhiều giá thể trú ẩn và tránh thả mật độ quá dày"
  ],
  "productIds": ["voi-dolomite", "khoang-tat", "khoang-an", "vitamin-c-25"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 41. Bệnh sữa, đục cơ ở cua biển
```json
{
  "id": "benh-sua-duc-co-cua-bien",
  "name": "Bệnh sữa, đục cơ ở cua biển",
  "agent": "Trùng roi ký sinh máu Hematodinium spp. (có thể đồng nhiễm vi khuẩn Vibrio spp.)",
  "group": "Ký sinh trùng",
  "species": ["cua-bien"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh gây chết hàng loạt cua biển ở Cà Mau và ĐBSCL vào mùa nắng nóng độ mặn cao; dịch máu cua chuyển trắng đục như sữa, cơ thịt bở nhũn và có vị đắng.",
  "symptoms": [
    "Khi bẻ khớp chân hoặc tách mai thấy dịch máu cua không trong mà chuyển màu trắng đục như sữa",
    "Các khớp chân và phần bụng (yếm) nhìn từ bên ngoài có ánh trắng đục bất thường, màu vỏ nhợt nhạt",
    "Cơ thịt cua bị đục, mềm nhũn, cua ốp nhẹ cân, mất phản xạ kẹp, bò lờ đờ lên bờ",
    "Cua chết rải rác tăng mạnh vào mùa khô (tháng 2–6) khi độ mặn cao (17–31‰)"
  ],
  "causes": [
    "Nhiễm trùng roi hai roi ký sinh trong máu (Hematodinium spp.) lây lan qua nước và qua ăn xác cua bệnh",
    "Độ mặn tăng cao và nhiệt độ nước nóng kéo dài trong mùa khô kích thích ký sinh trùng bùng phát",
    "Tập quán nuôi quảng canh \"thu tỉa, thả bù\" liên tục không ngắt vụ làm mầm bệnh tồn lưu quanh năm"
  ],
  "protocol": [
    "Hiện chưa có thuốc đặc trị hiệu quả trong ao nuôi đối với Hematodinium; gửi mẫu soi tươi dịch máu/PCR tại cơ quan thú y hoặc ĐH Cần Thơ để xác định chính xác.",
    "Vớt bỏ ngay cua chết và cua yếu bò bờ đem tiêu huỷ xa vuông nuôi để cắt nguồn lây qua tập tính ăn đồng loại.",
    "Thu hoạch sớm số cua khoẻ đã đạt cỡ thương phẩm; không thả bổ sung con giống mới khi vuông đang có cua chết.",
    "Sau thu hoạch: cải tạo triệt để, tháo cạn phơi đáy và sát trùng bằng Chlorine/vôi để ngắt vòng đời mầm bệnh (cần chuyên gia xác nhận thời gian ngắt vụ tối ưu tại từng địa phương).",
    "Nếu đang nuôi chưa thể thu: giữ mực nước sâu ổn định nhiệt độ, hạn chế độ mặn tăng quá cao và cấy vi sinh cải thiện đáy ao."
  ],
  "prevention": [
    "Áp dụng nuôi theo vụ rõ ràng, có thời gian cải tạo và ngắt vụ thay vì thu tỉa thả bù liên tục",
    "Chủ động điều tiết mực nước vuông nuôi vào mùa nắng nóng (tháng 2–6) để tránh độ mặn và nhiệt độ tăng sốc",
    "Chọn cua giống sạch bệnh từ trại giống có xử lý nước tốt (lọc, ozone/UV)"
  ],
  "productIds": ["chlorine-70", "men-vi-sinh-day", "men-vi-sinh-nuoc", "iodine-90"]
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 42. Bệnh ký sinh trùng bám mang và nội ký sinh ở cua biển
```json
{
  "id": "ky-sinh-trung-cua-bien",
  "name": "Bệnh ký sinh trùng bám mang và nội ký sinh ở cua biển",
  "agent": "Hà bám mang (Octolasmis spp.), nguyên sinh động vật (Epistylis, Acineta) và giáp xác nội ký sinh xoang thân (Portunion conformis, Sacculina spp.)",
  "group": "Ký sinh trùng",
  "species": ["cua-bien"],
  "severity": "Nguy hiểm",
  "summary": "Nhóm ký sinh trùng gây chết cua diện rộng tại Cà Mau: hà Octolasmis bám kín mang gây ngạt, còn nội ký sinh Portunion/Sacculina làm tiêu thịt (cua ốp bộp) và biến đổi hình thái yếm.",
  "symptoms": [
    "Lật mai thấy nhiều chùm sinh vật nhỏ màu trắng đục có cuống (hà Octolasmis) bám dày trên tơ mang",
    "Hoặc dưới yếm cua xuất hiện khối túi ký sinh màu vàng/nâu (Sacculina), hoặc mở mai thấy khối nội ký sinh mềm trong khoang thân (Portunion)",
    "Cua bị ốp bộp (thịt tiêu biến, rất nhẹ cân), màu vỏ nhợt nhạt, cua đực có thể bị biến đổi hình dạng yếm rộng gần giống cua cái",
    "Cua yếu ớt, hoạt động chậm, dạt bờ và chết rải rác đến hàng loạt vào mùa khô độ mặn cao"
  ],
  "causes": [
    "Độ mặn cao kéo dài (17–31‰, tháng 2–6) thuận lợi cho giáp xác ký sinh và vật chủ trung gian (giáp xác chân chèo) phát triển",
    "Vuông nuôi quảng canh ít cải tạo, thả nuôi nối tiếp không có thời gian ngắt vòng đời ký sinh trùng",
    "Nguồn nước cấp tự nhiên không qua lưới lọc mịn mang theo ấu trùng ký sinh"
  ],
  "protocol": [
    "Với nội ký sinh xoang thân (Portunion, Sacculina): chưa có thuốc điều trị đặc hiệu; vớt loại bỏ cua bệnh nặng đem tiêu huỷ, thu hoạch sớm cua khoẻ và ngắt vụ cải tạo vuông để cắt vòng đời vật chủ trung gian.",
    "Với ngoại ký sinh bám mang (Octolasmis, Epistylis) ở ao bán thâm canh/bể: cải thiện chất lượng nước, kích thích cua lột xác bằng khoáng tạt để rũ bỏ vỏ và ký sinh bám cũ; có thể sát trùng nước bằng Iodine hoặc chế phẩm diệt ký sinh được phép theo hướng dẫn kỹ thuật (cần chuyên gia xác nhận liều an toàn trên cua biển; tuyệt đối không dùng Trichlorfon, Cypermethrin hay Deltamethrin).",
    "Định kỳ cấy men vi sinh xử lý đáy và nước để giảm hữu cơ, giữ mực nước sâu mát trong mùa khô."
  ],
  "prevention": [
    "Cắt bỏ tập quán thu tỉa thả bù liên tục; tháo cạn, sên vét và bón vôi cải tạo vuông giữa các vụ",
    "Cấp nước qua lưới lọc mịn nhiều lớp để hạn chế vật chủ trung gian và ấu trùng ký sinh vào ao",
    "Chọn cua giống khoẻ từ trại ương sạch bệnh, không bám bẩn dị hình"
  ],
  "productIds": ["diet-ky-sinh", "iodine-90", "khoang-tat", "men-vi-sinh-day", "chlorine-70"]
}
```
*Nguồn tham chiếu:* `[N1]`, `[N7]`, `[N9]`.

---

## Phần 3: Nguồn Tài Liệu Tham Khảo

### 3.1. Danh mục nguồn uy tín

| Mã nguồn | Cơ quan / Tổ chức | Tài liệu / Nội dung tham chiếu |
| :---: | :--- | :--- |
| `[N1]` | **Bộ Nông nghiệp & Phát triển Nông thôn (Bộ NN&PTNT)** | *Thông tư số 10/2016/TT-BNNPTNT* ngày 01/6/2016 ban hành Danh mục thuốc thú y được phép lưu hành, cấm sử dụng tại Việt Nam (gồm 24 hoạt chất/nhóm hoá chất, kháng sinh cấm dùng trong nuôi trồng thuỷ sản; các kháng sinh được phép như Florfenicol, Oxytetracycline, Doxycycline, Amoxicillin và các hoá chất xử lý môi trường/ký sinh trùng được phép như Iodine, BKC, Chlorine, KMnO₄, Praziquantel, Formalin, CuSO₄, NaCl). |
| `[N2]` | **Bộ NN&PTNT / Cục Thuỷ sản / Cục Thú y & Trung tâm Khuyến nông Quốc gia** | Các công văn cảnh báo dịch bệnh thuỷ sản (EHP, IMNV, TiLV), quy trình phòng chống dịch bệnh động vật thuỷ sản (*Thông tư 04/2016/TT-BNNPTNT* và sửa đổi bổ sung) và tài liệu kỹ thuật khuyến nông về nuôi tôm, cá nước ngọt, ốc bươu đen, ếch thương phẩm. |
| `[N3]` | **WOAH (Tổ chức Thú y Thế giới — trước đây là OIE)** | *Manual of Diagnostic Tests for Aquatic Animals* & *Aquatic Animal Health Code* — các chương bệnh nguy hiểm trên giáp xác và cá (WSSV, IMNV, TSV, IHHNV, MBV, KHV, VNN/Betanodavirus, RSIV/Iridovirus). |
| `[N4]` | **FAO (Tổ chức Lương thực và Nông nghiệp Liên Hợp Quốc)** | Hướng dẫn an toàn sinh học và quản lý sức khoẻ động vật thuỷ sản: bệnh virus tôm (*TSV, IHHNV, MBV*), bệnh do *Vibrio*, cảnh báo toàn cầu về bệnh *Tilapia Lake Virus (TiLV)* trên cá rô phi. |
| `[N5]` | **Tạp chí Công nghệ Sinh học / Bộ KH&CN & Các đề tài cấp Bộ về EHP** | Tổng quan dịch tễ, chẩn đoán PCR và quản lý bệnh vi bào tử trùng *Enterocytozoon hepatopenaei* (EHP) trên tôm thẻ chân trắng tại Việt Nam. |
| `[N6]` | **Viện Nghiên cứu Nuôi trồng Thuỷ sản I (RIA 1)** | Nghiên cứu và hướng dẫn phòng trị bệnh cá nước ngọt phía Bắc: bệnh virus KHV trên cá chép, xuất huyết GCRV và viêm ruột trên cá trắm cỏ, thối mang *Flavobacterium columnare*, TiLV trên cá rô phi, ký sinh trùng cá nước ngọt (*Dactylogyrus, Ichthyophthirius, Lernaea*) và kỹ thuật phòng bệnh ốc nhồi/ốc bươu đen. |
| `[N7]` | **Viện Nghiên cứu Nuôi trồng Thuỷ sản II (RIA 2)** | Nghiên cứu và khuyến cáo dịch bệnh vùng ĐBSCL: bệnh tôm nước lợ (EHP, IMNV, MBV, *Vibrio harveyi*), bệnh cá tra (trắng gan trắng mang), cá rô phi (TiLV), và khảo sát nguyên nhân cua biển (*Scylla paramamosain*) chết hàng loạt tại Cà Mau (WSSV, *Hematodinium*, *Portunion*, đen mang, mềm vỏ). |
| `[N8]` | **Viện Nghiên cứu Nuôi trồng Thuỷ sản III (RIA 3)** | Nghiên cứu bệnh học và hướng dẫn kỹ thuật nuôi biển miền Trung: bệnh cá mú, cá chẽm, cá bớp (VNN, Iridovirus, *Vibrio*, *Streptococcus*, *Photobacterium damselae*, ký sinh trùng biển *Cryptocaryon*, *Caligus*, sán lá đơn chủ) và bệnh trên ốc hương (*Babylonia areolata*: sưng/rụng vòi, trắng thân thối thịt, giun *Polydora*, mòn vỏ). |
| `[N9]` | **Trường Thuỷ sản (Khoa Bệnh học Thuỷ sản) — Đại học Cần Thơ (CTU)** | Giáo trình & công bố khoa học (*Tạp chí Khoa học Đại học Cần Thơ*): bệnh tôm (TSV, IHHNV, *Vibrio harveyi*, cong thân đục cơ), bệnh cá tra/cá rô phi/cá nước ngọt (*Flavobacterium*, *Trichodina*, *Ichthyophthirius*, *Dactylogyrus*, *Lernaea*, trắng gan trắng mang, TiLV), bệnh ếch nuôi ĐBSCL (*Aeromonas*, *Elizabethkingia*, *Streptococcus*, *Edwardsiella*, nấm, đường ruột), và nghiên cứu ký sinh trùng cua biển Cà Mau (2024: *Hematodinium, Octolasmis, Portunion, Acineta, Epistylis*). |
| `[N10]` | **Viện Nuôi trồng Thuỷ sản — Trường Đại học Nha Trang (NTU)** | Công trình nghiên cứu bệnh học cá biển và ốc hương tại Khánh Hòa/Nam Trung Bộ: bệnh VNN, vaccine phòng Iridovirus (*cá mú ngủ*) trên cá mú và cá chẽm, vaccine phòng liên cầu khuẩn (*Streptococcus iniae*) gây mù mắt trên cá bớp, bệnh do *Vibrio*, *Photobacterium damselae*, *Cryptocaryon*, *Caligus*, và bệnh trên ốc hương (*Babylonia areolata*). |
| `[N11]` | **Trường Đại học Nông Lâm TP.HCM (NLU / HCMUAF)** | Nghiên cứu phân lập vi khuẩn *Nocardia* sp. gây bệnh u hạt/đốm trắng nội tạng trên cá biển nuôi lồng miền Trung và các tài liệu bệnh học trên ếch, động vật thuỷ sản nước ngọt. |
| `[N12]` | **Học viện Nông nghiệp Việt Nam (VNUA)** | Nghiên cứu và khuyến cáo về bệnh EHP trên tôm, bệnh cá nước ngọt (xuất huyết GCRV, viêm ruột cá trắm cỏ) và các bệnh nhiễm khuẩn trên ếch nuôi (*Streptococcus*, *Aeromonas*, *Edwardsiella*, đường ruột). |

### 3.2. Điểm cần chuyên gia thuỷ sản / bác sĩ thú y rà soát trước khi lên app

- **Liều lượng chi tiết hoá chất/tắm thuốc cho từng loài đặc thù** (ốc bươu đen, ốc hương, ếch non, cua biển và tắm H₂O₂/Formalin/CuSO₄ cho cá biển theo độ kiềm và nhiệt độ nước): đã đánh dấu rõ `(cần chuyên gia xác nhận)` trong các bước `protocol` tương ứng.
- **Định danh chủng vi khuẩn đặc thù vùng nuôi** cho một số bệnh đa tác nhân (`sung-voi-oc-buou`, `gan-than-mu-ech`): đã ghi chú `(cần chuyên gia xác nhận)`.
- **Ánh xạ `productIds`:** Toàn bộ 42 khối JSON hiện chỉ dùng các mã sản phẩm đã tồn tại trong `src/catalog.js` để đảm bảo an toàn khi Bin chép vào code; nếu đội ngũ bổ sung thêm sản phẩm mới vào `products` (như `praziquantel`, `kmno4`, `doxycycline-20`, `oxytetracycline-20`), có thể cập nhật lại `productIds` tương ứng cho nhóm ký sinh trùng và vi khuẩn.
