# Kho Bệnh & Vấn Đề Sức Khoẻ Thuỷ Sản Bổ Sung Đợt 4 — Ấu Trùng/Trại Giống, Dinh Dưỡng, Loài Chưa Phủ & Hội Chứng Thực Tế Ở Ao (Mây)

> **Mục tiêu đợt 4:** Bổ sung thêm **60 bệnh và hội chứng sức khoẻ thuỷ sản có tài liệu khoa học và khuyến nông uy tín** (vượt mục tiêu ≥ 50), hoàn toàn **không trùng lặp** với 104 bệnh trong `.phoi-hop/danh-sach-benh.txt`, 50 bệnh trong `docs/nghien-cuu/benh-thuy-san-dot-3-may.md` và 18 bệnh trong `docs/nghien-cuu/benh-thuy-san-dot-3-claude.md`.
>
> **4 trọng tâm đợt 4:**
> 1. **Giai đoạn ấu trùng / trại giống (12 bệnh):** Tôm giống Zoea – Mysis – Postlarvae (hội chứng *Bolitas*, *Baculovirus penaei* BP, nấm *Sirolpidium/Haliphthoros*, lột xác dính vỏ ấu trùng), cá bột/cá hương nước ngọt & cá biển (phù túi noãn hoàng, nhiễm khuẩn túi noãn hoàng, không phồng bóng hơi, trùng lông ăn thịt *Uronema*), nòng nọc ếch (thối đuôi xuất huyết, virus *Ranavirus*), ốc hương/nhuyễn thể giống (tuột màng bơi ấu trùng *Veliger*) và ốc bươu giống giai đoạn ương vèo.
> 2. **Bệnh dinh dưỡng cụ thể (8 bệnh):** Thiếu Vitamin C cấp tính gãy cột sống (*Broken Back Syndrome*), thiếu Vitamin E & Selen (thoái hoá cơ trắng, tích dịch), ngộ độc thức ăn ôi dầu/chất béo oxy hoá (*Ceroidosis*), mất cân đối tỷ lệ khoáng (Ca, Mg, K) ở tôm nuôi độ mặn thấp, mất cân đối đạm – năng lượng và thiếu acid amin thiết yếu, thiếu Vitamin B1 do cá tạp chứa men *Thiaminase*, hội chứng sốc thiếu axit béo thiết yếu HUFA (EPA/DHA), viêm ruột kháng dinh dưỡng từ thức ăn thực vật (*SBMIE*).
> 3. **Loài chưa phủ & bổ sung sâu loài đặc sản (34 bệnh):** Phủ đầy đủ toàn bộ các loài mới gồm **ghẹ xanh** (`ghe-xanh`), **cua đồng** (`cua-dong`), **bào ngư** (`bao-ngu`), **sò điệp** (`so-diep`), **vẹm xanh** (`vem-xanh`), **cá tầm** (`ca-tam`), **cá hồi vân** (`ca-hoi-van` — Sa Pa/Lâm Đồng), **cá thát lát** (`ca-that-lat`), **cá chạch** (`ca-chach`), **cá hồng** (`ca-hong`), **cá tráp** (`ca-trap`), **cá giò / cá bớp** (`ca-bop`), cùng các bệnh bổ sung không trùng lặp cho **cá rô đồng** (`ca-ro-dong`), **cá bống tượng** (`ca-bong-tuong`), **cá chình** (`ca-chinh`), **cá sặc rằn** (`ca-sac-ran`).
> 4. **Hội chứng / vấn đề thực tế ở ao và vùng nuôi (6 hội chứng):** Phân tầng nước và lật đáy sau mưa lớn/trở trời, tôm chạy đàn tấp bờ kéo dài (*Running Mortality Syndrome* — RMS), sốc lạnh chết rét mùa đông ở cá nước ấm và tôm, pH tăng cao đột biến (> 9,0) gây cháy mang, nghẹt mang do nước đục phù sa mùa lũ, và thuỷ triều đỏ ven biển (*HABs*).
>
> **Lưu ý chuyên môn & pháp lý:**
> - **Tuân thủ Thông tư 10/2016/TT-BNNPTNT** (và các văn bản sửa đổi, bổ sung của Bộ NN&PTNT): Tuyệt đối không khuyến nghị bất kỳ hoá chất, kháng sinh cấm sử dụng nào trong nuôi trồng thuỷ sản.
> - **An toàn `protocol`:** Chỉ nêu hướng xử lý tổng quát, **không ghi liều lượng thuốc/hoá chất cụ thể**; mọi trường hợp dùng thuốc thú y, kháng sinh được phép phải dựa trên xét nghiệm/kháng sinh đồ, chỉ dẫn của cán bộ thú y thuỷ sản và tuân thủ thời gian ngưng thuốc trước thu hoạch.
> - **Chuẩn khối JSON:** Mỗi bệnh đầy đủ 13 trường: `id`, `name`, `agent`, `group` (5 nhóm chuẩn: `Virus`, `Vi khuẩn`, `Nấm`, `Ký sinh trùng`, `Môi trường-dinh dưỡng`), `species`, `severity` (`Rất nguy hiểm`, `Nguy hiểm`, `Trung bình`), `summary`, `symptoms` (4 dấu hiệu nhìn thấy rõ bằng mắt thường / mổ khám lâm sàng), `causes`, `protocol`, `prevention`, `productIds: []`, `sources`.
> - **Ghi chú tên gọi địa phương:** **Cá giò** là tên gọi phổ biến ở miền Bắc của **cá bớp** (*Rachycentron canadum*, mã `ca-bop` đã có trong `src/catalog.js`); các bệnh liên quan được gắn mã `ca-bop` và ghi rõ cả hai tên "cá giò (cá bớp)" để thuận tiện tra cứu.

---

## Đề Xuất Bổ Sung 11 Mã Loài Mới Vào `src/catalog.js` (Chưa Sửa Code)

```js
// Bổ sung vào SPECIES trong src/catalog.js (ngoài các mã loài đã đề xuất ở đợt 3):
"ghe-xanh": "Ghẹ xanh",
"cua-dong": "Cua đồng",
"bao-ngu": "Bào ngư",
"so-diep": "Sò điệp",
"vem-xanh": "Vẹm xanh",
"ca-tam": "Cá tầm",
"ca-hoi-van": "Cá hồi vân",
"ca-that-lat": "Cá thát lát",
"ca-chach": "Cá chạch (chạch lấu, chạch bùn)",
"ca-hong": "Cá hồng (hồng Mỹ, hồng bạc)",
"ca-trap": "Cá tráp",

// Gợi ý sắp xếp vào GROUPS:
// - Nhóm "ca" -> "ca-nuoc-ngot": thêm "ca-tam", "ca-hoi-van", "ca-that-lat", "ca-chach"
// - Nhóm "ca" -> "ca-nuoc-man": thêm "ca-hong", "ca-trap" (và ghi chú "ca-bop": "Cá bớp (cá giò)")
// - Nhóm "cua": thêm "ghe-xanh", "cua-dong"
// - Nhóm "nhuyen-the": thêm "bao-ngu", "so-diep", "vem-xanh"
```

---

## Phần 1: Bảng Tóm Tắt 60 Bệnh & Hội Chứng Đợt 4 (Mây)

### 1.1. Phân bố theo 4 trọng tâm

| Trọng tâm đợt 4 | Số lượng | Tỷ lệ |
| :--- | :---: | :---: |
| **1. Giai đoạn ấu trùng / trại giống** | 12 | 20,0% |
| **2. Bệnh dinh dưỡng cụ thể** | 8 | 13,3% |
| **3. Loài chưa phủ & loài đặc sản** | 34 | 56,7% |
| **4. Hội chứng / vấn đề thực tế ở ao & vùng nuôi** | 6 | 10,0% |
| **Tổng cộng** | **60** | **100%** |

### 1.2. Phân bố theo nhóm tác nhân (`group`)

| Nhóm tác nhân (`group`) | Số lượng | Tỷ lệ |
| :--- | :---: | :---: |
| **Vi khuẩn** | 21 | 35,0% |
| **Môi trường-dinh dưỡng** | 19 | 31,7% |
| **Ký sinh trùng** | 10 | 16,7% |
| **Virus** | 7 | 11,7% |
| **Nấm** | 3 | 5,0% |
| **Tổng cộng** | **60** | **100%** |

---

## Phần 2: Chi Tiết 60 Bệnh & Hội Chứng (Khối JSON Chuẩn)

### 2.1. Nhóm 1: Bệnh Giai Đoạn Ấu Trùng & Trại Giống (12 bệnh)

#### 1. Hội chứng Bolitas (hoại tử bong tế bào gan tuỵ) ở ấu trùng tôm giống
```json
{
  "id": "hoi-chung-bolitas-au-trung-tom",
  "name": "Hội chứng Bolitas (hoại tử bong tế bào gan tuỵ) ở ấu trùng tôm giống",
  "agent": "Vi khuẩn Vibrio spp. cơ hội (như Vibrio harveyi, V. alginolyticus) gây hoại tử bong tế bào biểu mô ống gan tuỵ",
  "group": "Vi khuẩn",
  "species": ["tom-the", "tom-su"],
  "severity": "Rất nguy hiểm",
  "summary": "Hội chứng điển hình tại trại sản xuất giống tôm giai đoạn Zoea – Mysis (còn gọi là Las Bolitas Syndrome), đặc trưng bởi các tế bào gan tuỵ bong tróc vo thành hạt cầu nhỏ trong đường ruột, làm ấu trùng ngừng ăn và chết rất nhanh.",
  "symptoms": [
    "Ấu trùng Zoea và Mysis đột ngột giảm hoặc ngừng bắt mồi, đường ruột trống rỗng và mất dây phân kéo dài ở đuôi",
    "Ấu trùng bơi yếu, giảm hoặc mất phản xạ hướng sáng, tụ lơ lửng gần đáy bể và phát sáng nhẹ trong bóng tối nếu đồng nhiễm Vibrio phát sáng",
    "Gan tuỵ ấu trùng nhợt màu, teo nhỏ và mất các giọt dầu dự trữ khi kiểm tra nhanh trên đĩa kính",
    "Soi kính hiển vi thấy nhiều hạt cầu sáng nhỏ (bolitas) là tế bào gan tuỵ bong tróc di chuyển dọc ống ruột; tỷ lệ chết có thể tăng vọt chỉ sau 1–2 ngày"
  ],
  "causes": [
    "Sự bùng phát vi khuẩn Vibrio cơ hội trong bể ương, đường ống sục khí hoặc nguồn tảo tươi và Artemia nhiễm bẩn",
    "Tôm bố mẹ suy yếu hoặc chất lượng Nauplii kém làm ấu trùng thiếu sức đề kháng ngay giai đoạn bắt đầu ăn ngoài",
    "Quy trình vệ sinh, cắt vụ và sát trùng bể ương giữa các đợt sản xuất giống không triệt để"
  ],
  "protocol": [
    "Cách ly ngay bể ương có dấu hiệu hội chứng Bolitas, tách riêng vợt, ống xi-phông và dụng cụ để tránh lây lan sang toàn trại.",
    "Kiểm tra mẫu ấu trùng, nước bể, bể tảo tươi và nguồn Artemia dưới kính hiển vi và đĩa thạch để xác định mật độ Vibrio.",
    "Nếu tỷ lệ ấu trùng có hạt bolitas cao và chết nhanh: loại thải toàn bộ bể bệnh, sát trùng kỹ nước và bể bằng hoá chất được phép lưu hành trước khi xả thải.",
    "Với bể mới chớm nhẹ hoặc bể kế cận: thay một phần nước sạch đã lọc tinh – xử lý, đổi sang lô tảo tươi sạch khuẩn, bổ sung chế phẩm vi sinh đường ruột chuyên dùng cho trại giống và Vitamin C."
  ],
  "prevention": [
    "Chọn nguồn Nauplii sạch bệnh từ tôm bố mẹ khoẻ mạnh, rửa và sát trùng trứng/Nauplii đúng quy trình sinh học",
    "Kiểm soát nghiêm ngặt độ sạch khuẩn của hệ thống nuôi sinh khối tảo tươi và ấp nở Artemia",
    "Bổ sung chế phẩm vi sinh đối kháng Vibrio ngay từ đầu chu kỳ ương và định kỳ phơi khô, sát trùng toàn bộ hệ thống bể giữa các đợt giống"
  ],
  "productIds": [],
  "sources": [
    "FAO — Improving Penaeus monodon Hatchery Practices: Manual Based on Experience in India (FAO Fisheries Technical Paper 446 / 500)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Trường Đại học Nha Trang — Tài liệu quản lý sức khoẻ ấu trùng tôm trong trại giống",
    "Lightner D.V. — A Handbook of Shrimp Pathology and Diagnostic Procedures for Diseases of Cultured Penaeid Shrimp"
  ]
}
```

#### 2. Bệnh virus Baculovirus penaei (BP) ở ấu trùng và hậu ấu trùng tôm thẻ
```json
{
  "id": "benh-virus-baculovirus-penaei-tom-giong",
  "name": "Bệnh virus Baculovirus penaei (BP) ở ấu trùng và hậu ấu trùng tôm thẻ",
  "agent": "Virus Baculovirus penaei (PvSNPV — Penaeus vannamei singly enveloped nuclear polyhedrosis virus)",
  "group": "Virus",
  "species": ["tom-the"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh virus đường ruột – gan tuỵ đặc trưng ở giai đoạn ấu trùng Mysis và đầu Postlarvae của tôm thẻ chân trắng trong trại giống, gây chậm biến thái, ruột trắng đục và hao hụt cao (khác với MBV trên tôm sú).",
  "symptoms": [
    "Đoạn ruột giữa và vùng gan tuỵ của ấu trùng Mysis và Postlarvae chuyển màu trắng đục rõ rệt khi quan sát dưới ánh sáng",
    "Ấu trùng giảm sức ăn, phân không thành sợi đều, bơi lờ đờ và chậm chuyển giai đoạn biến thái",
    "Tỷ lệ phân cỡ trong đàn Postlarvae tăng cao, nhiều con còi nhỏ và dễ bị sinh vật bám phủ vỏ",
    "Soi tươi mô gan tuỵ hoặc phân dưới kính hiển vi thấy các thể vùi hình tứ diện (tam giác) đặc trưng; chết tăng mạnh khi môi trường bể biến động"
  ],
  "causes": [
    "Lây truyền từ tôm bố mẹ mang virus thải qua phân bám vào trứng trong quá trình sinh sản",
    "Lây ngang rất nhanh trong bể ương mật độ cao khi ấu trùng ăn phải phân hoặc xác ấu trùng nhiễm bệnh",
    "Không rửa trứng và Nauplii kỹ bằng nước sạch đã tiệt trùng trước khi đưa vào bể ương"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus BP; lập tức cách ly bể nghi nhiễm, lấy mẫu ấu trùng kiểm tra soi tươi tìm thể vùi tứ diện và xét nghiệm PCR khẳng định.",
    "Trường hợp tỷ lệ nhiễm nặng ở giai đoạn Mysis – PL sớm: huỷ bỏ lô giống và khử trùng triệt để bể, đường ống, dụng cụ trước khi xả thải để bảo vệ các bể còn lại.",
    "Tuyệt đối không xuất bán lô Postlarvae dương tính BP cho người nuôi thương phẩm vì đàn tôm thả ra ao sẽ chậm lớn và dễ đồng nhiễm bệnh khác.",
    "Kiểm tra, sàng lọc lại toàn bộ đàn tôm bố mẹ và siết chặt khâu rửa trứng, tách phân trong khu sinh sản."
  ],
  "prevention": [
    "Sử dụng đàn tôm thẻ bố mẹ sạch bệnh (SPF) đã kiểm tra PCR âm tính với BP và các virus đường ruột khác",
    "Tách nhanh tôm mẹ sau khi đẻ, rửa trứng và Nauplii nhiều lần bằng nước biển lọc tinh đã tiệt trùng",
    "Thực hiện nguyên tắc cùng vào – cùng ra, sát trùng triệt để toàn trại giống giữa các chu kỳ sản xuất"
  ],
  "productIds": [],
  "sources": [
    "WOAH (OIE) — Manual of Diagnostic Tests for Aquatic Animals (Chương bệnh virus giáp xác)",
    "FAO — Health Management and Biosecurity Maintenance in White Shrimp (Penaeus vannamei) Hatcheries (FAO Fisheries Technical Paper 450)",
    "Lightner D.V. — A Handbook of Shrimp Pathology and Diagnostic Procedures"
  ]
}
```

#### 3. Bệnh nấm Sirolpidium và Haliphthoros ở ấu trùng tôm giống
```json
{
  "id": "benh-nam-sirolpidium-haliphthoros-au-trung-tom",
  "name": "Bệnh nấm Sirolpidium và Haliphthoros ở ấu trùng tôm giống",
  "agent": "Nấm thuỷ sinh nhóm Oomycetes gồm Sirolpidium spp. và Haliphthoros spp.",
  "group": "Nấm",
  "species": ["tom-the", "tom-su"],
  "severity": "Rất nguy hiểm",
  "summary": "Nhóm nấm ấu trùng nguy hiểm khác với Lagenidium, có thể xâm nhập từ trứng, Nauplii đến Zoea, Mysis và Postlarvae sớm; sợi nấm ăn rỗng toàn bộ mô cơ thể ấu trùng và lây lan cực nhanh qua bào tử động trong bể ương.",
  "symptoms": [
    "Ấu trùng ngừng ăn đột ngột, mất phản xạ hướng sáng, cơ thể chuyển màu trắng đục mờ và chìm dần xuống đáy bể",
    "Tỷ lệ nở của trứng giảm mạnh, nhiều trứng ung đục và có sợi nấm mảnh xuyên qua vỏ trứng",
    "Ấu trùng ở giai đoạn Zoea – Mysis không lột xác chuyển giai đoạn được, phụ bộ cứng đơ và dính cặn",
    "Kiểm tra dưới kính hiển vi thấy sợi nấm phân nhánh ít, thô và có các túi bào tử kèm ống phóng xuyên ra ngoài vỏ ấu trùng (điểm phân biệt với Lagenidium)"
  ],
  "causes": [
    "Nguồn nước biển cấp vào trại giống không được lọc tinh, tiệt trùng kỹ bằng tia UV/Ozone hoặc hoá chất sát trùng được phép",
    "Tôm bố mẹ mang bào tử nấm từ biển tự nhiên hoặc ao nuôi vỗ lây trực tiếp vào bể đẻ và bể ấp trứng",
    "Mật độ ấu trùng quá cao và dư thừa thức ăn hữu cơ làm bào tử động của nấm phát tán nhanh khắp bể"
  ],
  "protocol": [
    "Khoanh vùng cách ly ngay các bể ương có nấm ấu trùng, không dùng chung dụng cụ vợt, cốc lấy mẫu hay ống xi-phông giữa các bể.",
    "Lấy mẫu ấu trùng soi kính hiển vi để phân biệt chính xác nhóm nấm Sirolpidium/Haliphthoros với Lagenidium và bệnh vi khuẩn.",
    "Với bể ương nhiễm nấm nặng (tỷ lệ chết nhanh): tiến hành huỷ bỏ toàn bộ bể, khử trùng nước bằng hoá chất sát trùng được phép lưu hành trước khi thải ra ngoài; tuyệt đối không dùng xanh malachite hay Trifluralin thuộc danh mục cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Tổng vệ sinh, sát trùng đường ống dẫn nước, hệ thống lọc và kiểm tra lại quy trình rửa trứng đối với đàn tôm bố mẹ."
  ],
  "prevention": [
    "Xử lý nước cấp trại giống qua hệ thống lắng lọc tinh và tiệt trùng kỹ (Ozone/UV hoặc chất sát trùng được phép) trước khi bơm vào bể ương",
    "Vệ sinh, sát trùng nhẹ tôm bố mẹ trước khi đẻ và rửa sạch trứng, Nauplii bằng nước sạch tiệt trùng",
    "Giữ vệ sinh nền đáy bể, quản lý lượng thức ăn hợp lý và phơi khô bể giữa các vụ sản xuất giống"
  ],
  "productIds": [],
  "sources": [
    "FAO — Manual on Seed Production and Larval Health Management of Marine Shrimp",
    "Bộ NN&PTNT — Thông tư 10/2016/TT-BNNPTNT về Danh mục thuốc thú y được phép lưu hành, cấm sử dụng",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Đại học Nha Trang — Giáo trình Bệnh học giáp xác và quản lý trại giống tôm"
  ]
}
```

#### 4. Hội chứng lột xác dính vỏ (Molt Death Syndrome) ở ấu trùng tôm, cua giống
```json
{
  "id": "hoi-chung-dinh-vo-lot-xac-au-trung-tom",
  "name": "Hội chứng lột xác dính vỏ (Molt Death Syndrome) ở ấu trùng tôm, cua giống",
  "agent": "Thiếu hụt dinh dưỡng thiết yếu (Phospholipid/Lecithin, Cholesterol, khoáng) kết hợp sốc môi trường khi ấu trùng biến thái",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ghe-xanh"],
  "severity": "Nguy hiểm",
  "summary": "Hội chứng phổ biến tại các trại giống tôm, cua vào thời điểm ấu trùng chuyển giai đoạn biến thái (Zoea sang Mysis, Mysis sang Postlarvae hoặc Megalopa sang cua con), khiến ấu trùng không rút được thân khỏi lớp vỏ cũ và chết hàng loạt.",
  "symptoms": [
    "Ấu trùng bị kẹt một phần vỏ cũ dính chặt ở vùng đầu ngực, chân bơi, càng hoặc đốt đuôi sau khi lột xác",
    "Nhiều ấu trùng dị dạng phụ bộ (râu cong xoắn, chân bơi xoăn dính, đuôi cong gập) và bơi xoay tròn mất thăng bằng",
    "Ấu trùng kiệt sức nằm rải rác dưới đáy bể ngay vào thời điểm đàn bước vào cao điểm biến thái",
    "Tỷ lệ chuyển giai đoạn chậm và không đồng đều rõ rệt giữa các cá thể trong cùng một bể ương"
  ],
  "causes": [
    "Khẩu phần thức ăn tổng hợp hoặc Artemia chưa được làm giàu thiếu Phospholipid (Lecithin), Cholesterol và axit béo không no đa nối đôi cần thiết cho quá trình tách vỏ",
    "Độ mặn, nhiệt độ, pH hoặc độ kiềm nước bể ương dao động mạnh ngay lúc ấu trùng chuẩn bị lột xác",
    "Nước bể ương thiếu khoáng chất đa – vi lượng hoặc tồn dư kim loại nặng, chất sát trùng gây ức chế quá trình biến thái"
  ],
  "protocol": [
    "Kiểm tra ngay các chỉ số nước bể ương (nhiệt độ, độ mặn, pH, độ kiềm, NH3, độ cứng) và điều chỉnh ổn định từ từ, tránh thay nước gây sốc đột ngột.",
    "Cải thiện tức thì chất lượng khẩu phần: tăng cường Artemia đã được làm giàu dinh dưỡng (giàu Phospholipid, HUFA, Vitamin C) và sử dụng thức ăn tổng hợp chất lượng cao phù hợp cỡ miệng ấu trùng.",
    "Bổ sung khoáng chất chuyên dùng cho trại giống và EDTA (nếu nghi nguồn nước có kim loại nặng) theo hướng dẫn kỹ thuật.",
    "Điều chỉnh sục khí êm dịu, xi-phông nhẹ xác ấu trùng chết để ngăn vi khuẩn Vibrio cơ hội bội nhiễm vào các cá thể đang yếu."
  ],
  "prevention": [
    "Sử dụng thức ăn nhân tạo cân đối Phospholipid, Cholesterol, khoáng và làm giàu Artemia/luân trùng trước khi cho ăn",
    "Duy trì ổn định tuyệt đối nhiệt độ, độ mặn và độ kiềm trong suốt các giai đoạn chuyển pha biến thái của ấu trùng",
    "Kiểm tra nguồn nước cấp, loại bỏ kim loại nặng và tồn dư chất sát trùng trước khi cấp vào bể ương"
  ],
  "productIds": [],
  "sources": [
    "NRC — Nutrient Requirements of Fish and Shrimp (Chương nhu cầu Phospholipid, Sterol và dinh dưỡng ấu trùng giáp xác)",
    "FAO — Hatchery Production and Health Management of Penaeid Shrimp and Mud/Blue Swimming Crab",
    "Trường Thuỷ sản — Đại học Cần Thơ: Tài liệu kỹ thuật sản xuất giống tôm càng xanh, tôm nước lợ và giáp xác biển"
  ]
}
```

#### 5. Bệnh phù túi noãn hoàng (Blue Sac / Yolk-sac Edema) ở cá bột mới nở
```json
{
  "id": "benh-phu-tui-noan-hoang-ca-bot",
  "name": "Bệnh phù túi noãn hoàng (Blue Sac / Yolk-sac Edema) ở cá bột mới nở",
  "agent": "Rối loạn sinh lý – môi trường ấp nở (thiếu oxy, tích tụ NH3/CO2, sốc nhiệt độ, dòng chảy quá mạnh hoặc tồn dư hoá chất)",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-chep", "tram-co", "ca-hoi-van", "ca-tam", "ca-ro-phi"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh lý rất thường gặp ở cá bột mới nở (giai đoạn còn noãn hoàng) trong các trại ấp giống cá nước ngọt và cá nước lạnh; túi noãn hoàng tích dịch phồng to có ánh mờ xanh hoặc trắng đục khiến cá không hấp thu được noãn hoàng và chết trước khi biết bơi ăn mồi.",
  "symptoms": [
    "Túi noãn hoàng của cá bột sưng phồng căng bất thường, chứa dịch lỏng màu trắng đục hoặc ánh xanh nhạt (hiện tượng túi xanh)",
    "Bên trong túi noãn hoàng có thể thấy các vệt đục trắng do đông tụ chất dinh dưỡng hoặc chấm xuất huyết nhỏ quanh tim",
    "Cá bột nằm nghiêng hoặc nằm bẹp dưới đáy máng/bể ấp, không thể bơi vươn lên tầng nước mặt khi đến tuổi tiêu noãn hoàng",
    "Tỷ lệ hao hụt tăng dần trong vài ngày đầu sau nở, nhiều con chết trước khi chuyển sang giai đoạn ăn thức ăn ngoài"
  ],
  "causes": [
    "Nước ấp trứng thiếu oxy hoà tan, tích tụ khí độc Amoniac (NH3) hoặc CO2 cao do mật độ ấp quá dày và lưu lượng nước thay yếu",
    "Nhiệt độ nước ấp dao động mạnh, quá nóng (nhất là ở cá hồi vân, cá tầm) hoặc quá lạnh so với ngưỡng sinh lý của loài",
    "Trứng bị va đập cơ học trong khâu thụ tinh/vận chuyển, hoặc bị ngộ độc do tồn dư hoá chất sát trùng trứng, kim loại nặng trong nước ấp"
  ],
  "protocol": [
    "Kiểm tra ngay nhiệt độ, oxy hoà tan, pH, NH3 và lưu lượng dòng chảy trong hệ thống bình/máng ấp; điều chỉnh ngay về ngưỡng tối ưu của từng loài cá.",
    "Tăng cường cấp nước sạch đã lọc kỹ, khử khí và giàu oxy nhưng đảm bảo dòng chảy êm dịu để không gây chấn thương cơ học cho cá bột.",
    "Nhẹ nhàng hút bỏ trứng ung, vỏ trứng và cá bột đã chết dưới đáy máng ấp để ngăn nấm thuỷ mi và vi khuẩn cơ hội bùng phát thứ phát.",
    "Giảm mật độ cá bột trong bể giữ giống và theo dõi sát thời điểm cá tiêu gần hết noãn hoàng để tập ăn thức ăn khởi đầu đúng lúc."
  ],
  "prevention": [
    "Duy trì nguồn nước ấp trứng thật sạch, ổn định nhiệt độ, giàu oxy hoà tan và không nhiễm phèn, kim loại nặng hay khí độc",
    "Không ấp trứng quá dày, thao tác nhẹ nhàng khi vuốt trứng, thụ tinh và di chuyển trứng ở giai đoạn nhạy cảm",
    "Quản lý tốt dinh dưỡng đàn cá bố mẹ trước mùa sinh sản để đảm bảo chất lượng trứng và túi noãn hoàng khoẻ mạnh"
  ],
  "productIds": [],
  "sources": [
    "FAO — Hatchery Management and Larval Rearing of Freshwater and Coldwater Fish",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Kỹ thuật sản xuất giống và phòng trị bệnh cá nước ngọt, cá hồi vân, cá tầm",
    "Roberts R.J. — Fish Pathology (Chương bệnh lý giai đoạn phôi và cá bột)"
  ]
}
```

#### 6. Bệnh nhiễm khuẩn túi noãn hoàng (Omphalitis) ở cá bột nước ngọt và cá biển
```json
{
  "id": "benh-nhiem-khuan-tui-noan-hoang-ca-bot",
  "name": "Bệnh nhiễm khuẩn túi noãn hoàng (Omphalitis) ở cá bột nước ngọt và cá biển",
  "agent": "Vi khuẩn cơ hội (Aeromonas spp., Pseudomonas spp., Flavobacterium spp. ở cá nước ngọt; Vibrio spp. ở cá biển)",
  "group": "Vi khuẩn",
  "species": ["ca-tra", "ca-chep", "ca-ro-phi", "ca-mu", "ca-chem", "ca-hoi-van"],
  "severity": "Nguy hiểm",
  "summary": "Tình trạng vi khuẩn xâm nhập trực tiếp qua màng mỏng túi noãn hoàng của cá bột mới nở trong bể ấp ô nhiễm, gây đục rữa noãn hoàng, xuất huyết và hao hụt hàng loạt ngay tuần đầu tiên của chu kỳ ương giống.",
  "symptoms": [
    "Túi noãn hoàng cá bột bị sưng phồng, chuyển màu trắng đục hoặc vàng xám bất thường thay vì trong đều",
    "Quan sát kỹ thấy các chấm xuất huyết đỏ nhỏ trên màng túi noãn hoàng, một số con bị vỡ hoặc rữa màng túi",
    "Cá bột mất sức bơi, tụ từng đám dưới đáy bể ấp, phản ứng yếu và không kịp tiêu noãn hoàng",
    "Nước bể ấp có nhiều vỏ trứng phân huỷ, bọt mịn và mùi tanh nhẹ; cá bột chết hàng loạt sau nở 1–4 ngày"
  ],
  "causes": [
    "Trứng cá mang vi khuẩn từ cá bố mẹ hoặc từ nguồn nước ấp chưa được lọc và tiệt trùng kỹ",
    "Vỏ trứng nở và trứng chết không được tách loại kịp thời trở thành môi trường giàu dinh dưỡng cho vi khuẩn bùng phát",
    "Cá bột bị sây sát túi noãn hoàng do sục khí quá mạnh hoặc nền bể nhám, mở đường cho vi khuẩn xâm nhập"
  ],
  "protocol": [
    "Tách nhanh vỏ trứng, trứng chết và cá bột chết khỏi bể ấp để giảm tức thì tải lượng hữu cơ và vi khuẩn trong nước.",
    "Tăng cường thay nước sạch đã qua lọc tinh và tiệt trùng (UV/Ozone) với lưu lượng nhẹ nhàng, giữ ổn định nhiệt độ và độ mặn.",
    "Lấy mẫu cá bột kiểm tra tại phòng xét nghiệm để xác định đúng nhóm vi khuẩn gây hại và tham vấn cán bộ thú y thuỷ sản về biện pháp sát trùng nước an toàn bằng sản phẩm được phép lưu hành.",
    "Với bể cá bột hao hụt quá nặng do nhiễm khuẩn: cân nhắc huỷ bỏ lô yếu và tổng vệ sinh, sát trùng bể, giá thể và đường ống trước khi ấp đợt mới."
  ],
  "prevention": [
    "Tiệt trùng bề mặt trứng cá sau thụ tinh đúng quy trình kỹ thuật bằng hoạt chất sát trùng được phép cho trại giống",
    "Lọc tinh và tiệt trùng hoàn toàn nguồn nước cấp cho khu vực ấp nở cá bột",
    "Điều chỉnh sục khí êm dịu, giữ mật độ ấp hợp lý và vệ sinh bể, dụng cụ sạch sẽ giữa các đợt ấp"
  ],
  "productIds": [],
  "sources": [
    "FAO — Biosecurity and Health Management in Finfish Hatcheries",
    "Trường Thuỷ sản — Đại học Cần Thơ & Viện NTTS I: Giáo trình Sản xuất giống và Bệnh học cá nuôi",
    "Noga E.J. — Fish Disease: Diagnosis and Treatment"
  ]
}
```

#### 7. Hội chứng không phồng bóng hơi ở cá bột, cá hương cá biển và cá nước ngọt
```json
{
  "id": "hoi-chung-khong-phong-bong-hoi-ca-bot",
  "name": "Hội chứng không phồng bóng hơi ở cá bột, cá hương cá biển và cá nước ngọt",
  "agent": "Váng dầu/màng hữu cơ trên mặt bể cản trở cá bột nuốt bọt khí trong tuần đầu sau nở, kết hợp sục khí hoặc ánh sáng không phù hợp",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-mu", "ca-chem", "ca-bop", "ca-trap", "ca-hong", "ca-tra"],
  "severity": "Nguy hiểm",
  "summary": "Hội chứng kinh điển trong trại sản xuất giống cá biển (cá mú, cá chẽm, cá giò/bớp, cá tráp, cá hồng) và một số loài cá nước ngọt: cá bột không nuốt được không khí ở giai đoạn cửa sổ sinh lý (3–10 ngày tuổi) làm bóng hơi xẹp vĩnh viễn, dẫn đến gù lưng vẹo cột sống và hao hụt nặng giai đoạn cá hương.",
  "symptoms": [
    "Khi soi cá bột/cá hương trong cốc thuỷ tinh sáng thấy không có chấm bóng khí sáng tròn ở vùng giữa thân (bóng hơi xẹp hoàn toàn)",
    "Cá hương phải quạt đuôi liên tục mới nổi được; khi ngừng bơi cá lập tức chìm chúi xuống đáy bể",
    "Sau 2–4 tuần, cá không có bóng hơi bị cong vẹo cột sống rõ rệt (lưng võng hoặc gù hình chữ V/S), lớn rất chậm so với cá bình thường",
    "Tỷ lệ hao hụt âm ỉ kéo dài khi cá chuyển sang bể ương giống và tỷ lệ cá dị hình loại thải rất cao"
  ],
  "causes": [
    "Bề mặt nước bể ương hình thành lớp váng dầu mỏng (từ thức ăn nhân tạo, luân trùng làm giàu dầu cá hoặc chất thải) khiến cá bột không thể xuyên qua màng mặt nước để nuốt không khí",
    "Sục khí bề mặt quá mạnh tạo sóng xáo trộn liên tục hoặc ánh sáng quá yếu làm cá bột không định hướng lên mặt nước đúng thời điểm",
    "Độ mặn, nhiệt độ không tối ưu hoặc nhiễm khuẩn sớm làm cá bột yếu ớt không đủ sức ngoi lên tầng mặt"
  ],
  "protocol": [
    "Lắp đặt ngay hệ thống hớt váng mặt nước (surface skimmer dùng khung nổi và sục khí gom dầu) để giữ mặt nước bể ương luôn trong sạch, không còn váng dầu.",
    "Điều chỉnh cường độ sục khí ở mức êm dịu vừa đủ oxy và đảm bảo cường độ ánh sáng đồng đều trên mặt bể trong suốt giai đoạn cá bột mở bóng hơi.",
    "Ở giai đoạn cá hương đã lớn (qua cửa sổ mở bóng hơi không thể hồi phục): tiến hành phân loại tách bỏ cá không có bóng hơi (có thể áp dụng phương pháp tách bằng nước có độ mặn phù hợp dưới hướng dẫn kỹ thuật trại giống) để không tốn thức ăn nuôi cá dị hình.",
    "Bổ sung dinh dưỡng chất lượng cao và quản lý nước tốt giúp đàn cá bình thường phát triển đồng đều."
  ],
  "prevention": [
    "Vận hành bộ hớt váng mặt nước liên tục ngay từ trước khi cá bột bước vào giai đoạn nuốt khí mở bóng hơi",
    "Rửa sạch dầu thừa khỏi luân trùng và Artemia sau khi làm giàu dinh dưỡng trước khi cấp vào bể ương",
    "Kiểm tra tỷ lệ cá có bóng hơi dưới kính lúp vào giai đoạn kết thúc cửa sổ mở bóng hơi để đánh giá và điều chỉnh kịp thời quy trình kỹ thuật"
  ],
  "productIds": [],
  "sources": [
    "FAO — Marine Finfish Hatchery Production Manual (Seabass, Grouper, Seabream)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Viện NTTS — Đại học Nha Trang: Quy trình kỹ thuật sản xuất giống cá biển (cá mú, cá chẽm, cá giò, cá tráp)",
    "Chatain B. — Abnormal swimbladder development and lordosis in sea bass and sea bream (Aquaculture)"
  ]
}
```

#### 8. Bệnh trùng lông ăn thịt (Uronema / Scuticociliatosis) ở cá hương, cá giống cá biển
```json
{
  "id": "benh-trung-long-uronema-ca-bien-giong",
  "name": "Bệnh trùng lông ăn thịt (Uronema / Scuticociliatosis) ở cá hương, cá giống cá biển",
  "agent": "Trùng lông ký sinh cơ hội nhóm Scuticociliatida (Uronema marinum, Miamiensis avidus, Philasterides dicentrarchi)",
  "group": "Ký sinh trùng",
  "species": ["ca-mu", "ca-chem", "ca-bop", "ca-trap", "ca-hong"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh ký sinh trùng cực kỳ nguy hiểm trong trại sản xuất giống và bể ương cá biển; khác với trùng bám ngoài da thông thường, trùng lông Uronema có khả năng đục xuyên qua da, cơ thịt vào tới não và nội tạng, gây loét đỏ sâu và chết hàng loạt rất nhanh.",
  "symptoms": [
    "Trên da, đầu và gốc vây cá giống xuất hiện các mảng trắng xám mất sắc tố, sau đó nhanh chóng chuyển thành vết loét đỏ sẫm ăn sâu vào cơ thịt",
    "Vây lưng và vây đuôi bị rách xơ, mang nhợt màu tiết nhiều nhớt; một số con sậm đen toàn thân và mắt đục nhẹ",
    "Cá giống bơi xoay tròn, co giật hoặc mất thăng bằng rồi nằm bẹp dưới đáy bể khi trùng đã xâm nhập hệ thần kinh",
    "Tỷ lệ hao hụt tăng đột biến trong vài ngày; soi tươi dịch cạo vết loét dưới kính hiển vi thấy rất nhiều trùng lông hình giọt nước bơi xoáy rất nhanh"
  ],
  "causes": [
    "Nước bể ương giàu chất hữu cơ, thức ăn thừa và xác cá chết tích tụ tạo điều kiện cho trùng sống tự do chuyển sang ký sinh xâm lấn",
    "Cá giống bị xây xước da trong quá trình phân cỡ, san bể hoặc do mật độ ương quá dày",
    "Hệ thống lọc nước tuần hoàn hoặc giá thể trong trại giống không được khử trùng kỹ giữa các đợt ương"
  ],
  "protocol": [
    "Cách ly ngay bể cá giống có dấu hiệu loét đỏ, lấy mẫu nhớt da và mô vết loét soi kính hiển vi để phân biệt chính xác Uronema với bệnh loét do Vibrio hoặc Tenacibaculum.",
    "Vớt bỏ ngay cá chết và cá loét sâu (vì trùng bên trong cơ thịt và não rất khó tiêu diệt bằng tắm ngoài) để cắt nguồn trùng phát tán vào nước.",
    "Thay nước sạch đã lọc tinh – tiệt trùng, giảm tải hữu cơ đáy bể; áp dụng biện pháp tắm nước ngọt ngắn hoặc xử lý bằng hoạt chất diệt ký sinh được phép lưu hành theo chỉ dẫn của cán bộ thú y thuỷ sản cho những cá thể mới chớm nhiễm ngoài da.",
    "Tổng vệ sinh, khử trùng triệt để bể, đường ống và vợt lưới sau khi kết thúc xử lý để ngăn tái nhiễm."
  ],
  "prevention": [
    "Lọc tinh và tiệt trùng nguồn nước biển cấp vào trại giống bằng tia UV/Ozone trước khi sử dụng",
    "Xi-phông sạch đáy bể hằng ngày, không để dư thừa thức ăn tươi sống hoặc xác Artemia trong bể ương",
    "Thao tác nhẹ nhàng khi phân cỡ, san thưa cá giống để tránh gây xây xước da mở đường cho trùng xâm nhập"
  ],
  "productIds": [],
  "sources": [
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Đại học Nha Trang — Nghiên cứu ký sinh trùng trên cá biển nuôi tại Việt Nam",
    "FAO — Health Management in Marine Finfish Hatcheries and Cage Culture",
    "Jung S.J. & Woo P.T.K. — Scuticociliatosis in marine fish (Fish Parasites: Pathobiology and Protection)"
  ]
}
```

#### 9. Bệnh xuất huyết, thối đuôi do vi khuẩn ở nòng nọc ếch
```json
{
  "id": "benh-thoi-duoi-xuat-huyet-nong-noc-ech",
  "name": "Bệnh xuất huyết, thối đuôi do vi khuẩn ở nòng nọc ếch",
  "agent": "Vi khuẩn Aeromonas hydrophila, Pseudomonas spp. và Flavobacterium spp.",
  "group": "Vi khuẩn",
  "species": ["ech"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn rất phổ biến tại các trại sản xuất ếch giống trong giai đoạn ương nòng nọc mật độ cao, làm rách nát màng đuôi, xuất huyết vùng bụng và gây chết hàng loạt trước khi nòng nọc kịp lên chân biến thái thành ếch con.",
  "symptoms": [
    "Chóp đuôi và màng vây đuôi của nòng nọc chuyển trắng đục, rách tưa rồi ăn mòn cụt dần vào gốc đuôi",
    "Vùng bụng và gốc mang của nòng nọc xuất hiện các chấm hoặc mảng xuất huyết đỏ, bụng hơi sưng phồng",
    "Nòng nọc bơi lờ đờ mất phương hướng, hay nổi lên góc bể, ngừng bám ăn thức ăn bột",
    "Tỷ lệ hao hụt tăng rất nhanh trong bể ương, nước bể dễ có mùi tanh hôi và nhiều váng nhớt"
  ],
  "causes": [
    "Mật độ ương nòng nọc quá dày khiến nòng nọc cắn rỉa đuôi nhau gây vết thương hở",
    "Thức ăn bột hoặc cám dư thừa làm nước bể ương nhanh ô nhiễm, tích tụ NH3 và bùng phát vi khuẩn cơ hội",
    "Thời tiết nắng mưa thất thường, nhiệt độ nước bể nông dao động mạnh làm nòng nọc suy giảm sức đề kháng"
  ],
  "protocol": [
    "Ngừng hoặc giảm mạnh lượng thức ăn trong một đến hai ngày, xi-phông sạch cặn bẩn và vớt bỏ ngay nòng nọc chết ra khỏi bể.",
    "Thay dần nước sạch đã khử trùng và có nhiệt độ tương đồng, đồng thời san thưa mật độ nòng nọc nếu đang ương quá dày.",
    "Sát trùng nước bể nhẹ nhàng bằng chế phẩm sát trùng được phép lưu hành trong thuỷ sản theo hướng dẫn của cán bộ thú y thuỷ sản; nếu nhiễm khuẩn nặng cần xét nghiệm chọn hoạt chất được phép phù hợp, tuyệt đối không dùng chất cấm.",
    "Bổ sung Vitamin C và men tiêu hoá vào thức ăn khi nòng nọc bắt đầu ăn trở lại, kết hợp cấy vi sinh giữ sạch môi trường nước."
  ],
  "prevention": [
    "Ương nòng nọc ở mật độ hợp lý, tránh để đói dẫn đến hiện tượng cắn rỉa đuôi nhau",
    "Cho ăn vừa đủ nhiều cữ nhỏ trong ngày và định kỳ xi-phông, thay một phần nước sạch",
    "Che lưới giảm nắng mưa trực tiếp vào bể ương và sát trùng bể kỹ giữa các lứa ấp nở"
  ],
  "productIds": [],
  "sources": [
    "Trường Thuỷ sản — Đại học Cần Thơ: Tài liệu kỹ thuật sản xuất giống và phòng trị bệnh ếch Thái Lan (Rana rugulosa)",
    "Trung tâm Khuyến nông Quốc gia — Quy trình kỹ thuật ương nuôi ếch giống và ếch thương phẩm tại ĐBSCL",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản II — Báo cáo nghiên cứu bệnh vi khuẩn trên ếch nuôi tại Đồng Tháp và ĐBSCL"
  ]
}
```

#### 10. Bệnh xuất huyết chết hàng loạt do Ranavirus ở nòng nọc và ếch giống
```json
{
  "id": "benh-virus-ranavirus-nong-noc-ech",
  "name": "Bệnh xuất huyết chết hàng loạt do Ranavirus ở nòng nọc và ếch giống",
  "agent": "Virus Ranavirus (họ Iridoviridae, như Frog Virus 3 — FV3, Rana grylio virus — RGV)",
  "group": "Virus",
  "species": ["ech"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus thuộc danh mục bắt buộc khai báo của Tổ chức Thú y Thế giới (WOAH), tấn công mạnh nhất ở giai đoạn nòng nọc lớn và ếch mới biến thái, gây xuất huyết đa cơ quan và có thể làm chết tới 90–100% đàn trong vài ngày.",
  "symptoms": [
    "Nòng nọc và ếch giống mới lên chân đột ngột bỏ ăn, bơi lờ đờ mất thăng bằng hoặc nằm bất động trên giá thể",
    "Vùng bụng, gốc đuôi, đùi trong và kẽ ngón chân xuất hiện nhiều chấm và mảng xuất huyết đỏ sẫm kèm phù nề chướng bụng",
    "Một số con có vết loét nông ở da, mắt đục hoặc sưng nhẹ, phản xạ rất chậm khi chạm vào",
    "Tỷ lệ chết bùng phát rất đột ngột trên diện rộng dù đã cải thiện nước và không đáp ứng với các biện pháp xử lý vi khuẩn thông thường"
  ],
  "causes": [
    "Lây truyền từ ếch bố mẹ mang virus hoặc con giống nhập từ các cơ sở đang có ổ dịch không qua kiểm dịch",
    "Lây lan cực nhanh qua nước, dụng cụ dùng chung và hành vi ăn thịt đồng loại giữa nòng nọc/ếch giống mật độ cao",
    "Stress nhiệt độ cao, vận chuyển xa hoặc thay đổi môi trường đột ngột kích hoạt ổ dịch bùng phát"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus Ranavirus; lập tức cách ly hoàn toàn các bể/vèo có nòng nọc và ếch giống chết bất thường, không xả nước chưa khử trùng ra nguồn nước chung.",
    "Thu mẫu nòng nọc/ếch bệnh gửi cơ quan thú y thuỷ sản xét nghiệm PCR để xác định chính xác Ranavirus và phân biệt với bệnh đỏ chân do vi khuẩn Aeromonas.",
    "Với lô nòng nọc, ếch giống nhiễm nặng: tiêu huỷ tập trung đúng quy định, khử trùng toàn bộ nước, bể, vèo lưới và dụng cụ bằng hoá chất sát trùng được phép lưu hành rồi phơi khô hoàn toàn.",
    "Tăng cường an toàn sinh học cho các khu vực chưa nhiễm trong trại, giảm mật độ và bổ sung Vitamin C, chất tăng cường miễn dịch."
  ],
  "prevention": [
    "Chọn ếch bố mẹ và con giống khoẻ mạnh từ trại giống uy tín, cách ly theo dõi riêng lô giống mới nhập trước khi nuôi chung",
    "Thực hiện nghiêm nguyên tắc tách riêng dụng cụ từng khu bể, không thả chung nhiều lứa tuổi ếch trong cùng hệ thống nước",
    "Vệ sinh, sát trùng và phơi khô vèo, bể nuôi định kỳ giữa các vụ để cắt mầm bệnh tồn lưu"
  ],
  "productIds": [],
  "sources": [
    "WOAH (OIE) — Manual of Diagnostic Tests for Aquatic Animals (Chương Infection with Ranavirus)",
    "Cục Thú y — Bộ NN&PTNT: Tài liệu hướng dẫn giám sát dịch bệnh động vật thuỷ sản",
    "Gray M.J. & Chinchar V.G. — Ranaviruses: Lethal Pathogens of Ectothermic Vertebrates (Springer)"
  ]
}
```

#### 11. Bệnh tuột màng bơi (hoại tử ấu trùng Veliger) ở ốc hương giống và nhuyễn thể
```json
{
  "id": "benh-tuot-mang-boi-veliger-oc-huong",
  "name": "Bệnh tuột màng bơi (hoại tử ấu trùng Veliger) ở ốc hương giống và nhuyễn thể",
  "agent": "Vi khuẩn Vibrio spp. (như Vibrio alginolyticus, V. tubiashii, V. coralliilyticus, V. splendidus) gây hoại tử màng bơi",
  "group": "Vi khuẩn",
  "species": ["oc-huong", "bao-ngu", "so-diep", "vem-xanh"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh phổ biến và gây thiệt hại nặng nhất trong trại sản xuất giống ốc hương và nhuyễn thể biển (bào ngư, sò điệp, vẹm xanh) ở giai đoạn ấu trùng trôi nổi (Veliger); vi khuẩn phá huỷ các tế bào lông tơ màng bơi khiến ấu trùng chìm đáy và chết trắng bể chỉ sau 24–48 giờ.",
  "symptoms": [
    "Ấu trùng Veliger đột ngột giảm hoạt động bơi lội ở tầng mặt, tập trung thành đám lờ đờ rồi chìm dần xuống đáy bể ương",
    "Soi kính hiển vi thấy màng bơi (velum) bị co rúm, rách tưa hoặc bong từng mảnh tế bào (tuột màng bơi), lông tơ ngừng chuyển động",
    "Tuyến tiêu hoá của ấu trùng nhạt màu, trống thức ăn, mô mềm bên trong vỏ co rút hoặc tan rữa nhanh",
    "Tỷ lệ sống sụt giảm đột ngột trong một đến hai ngày, đáy bể có nhiều vỏ rỗng li ti và nước bể hơi đục có mùi tanh"
  ],
  "causes": [
    "Nguồn nước biển cấp vào trại giống, nguồn tảo tươi cho ăn hoặc ốc/nhuyễn thể bố mẹ mang mật độ vi khuẩn Vibrio cao",
    "Mật độ ương ấu trùng quá dày kết hợp dư thừa tảo chết làm bùng phát vi khuẩn cơ hội trong bể",
    "Biến động nhiệt độ hoặc độ mặn nước bể ương làm ấu trùng sốc, suy giảm khả năng chống chịu"
  ],
  "protocol": [
    "Cách ly ngay bể ương có ấu trùng Veliger chìm đáy, kiểm tra mẫu dưới kính hiển vi để đánh giá tỷ lệ ấu trùng bị tuột màng bơi và kiểm tra chất lượng lô tảo tươi.",
    "Nếu tỷ lệ ấu trùng hoại tử màng bơi cao: huỷ bỏ bể bệnh và sát trùng triệt để nước, bể, lưới thu mẫu và đường ống sục khí trước khi xả thải để bảo vệ các bể còn lại.",
    "Với bể mới chớm nhẹ hoặc bể lân cận: thu lọc nhẹ ấu trùng khoẻ sang bể nước sạch mới đã xử lý lọc tinh – UV, thay nguồn tảo tươi sạch khuẩn và giảm mật độ ương.",
    "Tuyệt đối không tự ý lạm dụng kháng sinh cấm trong trại giống; chỉ áp dụng chế phẩm vi sinh đối kháng chuyên dụng hoặc biện pháp xử lý theo hướng dẫn của cán bộ kỹ thuật thú y thuỷ sản."
  ],
  "prevention": [
    "Lọc tinh và tiệt trùng tuyệt đối nguồn nước biển (lắng lọc, UV/Ozone) trước khi đưa vào bể sinh sản và bể ương ấu trùng",
    "Nuôi sinh khối tảo tươi đơn bào trong điều kiện sạch khuẩn, kiểm tra mật độ Vibrio trước khi cho ấu trùng ăn",
    "Duy trì mật độ ương vừa phải, thay nước định kỳ nhẹ nhàng và sát trùng, phơi khô bể giữa mỗi đợt sản xuất giống"
  ],
  "productIds": [],
  "sources": [
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III — Quy trình kỹ thuật sản xuất giống ốc hương (Babylonia areolata) và nhuyễn thể biển",
    "Trường Đại học Nha Trang — Nghiên cứu tác nhân vi khuẩn Vibrio gây bệnh trên ấu trùng ốc hương và nhuyễn thể hai mảnh vỏ",
    "FAO — Hatchery Culture of Bivalves: A Practical Manual (FAO Fisheries Technical Paper 471)"
  ]
}
```

#### 12. Hội chứng chết nổi, sốc nước và đóng cặn ở ốc bươu giống giai đoạn ương vèo
```json
{
  "id": "hoi-chung-chet-noi-oc-buou-giong",
  "name": "Hội chứng chết nổi, sốc nước và đóng cặn ở ốc bươu giống giai đoạn ương vèo",
  "agent": "Sốc môi trường (pH thấp/phèn, biến động nhiệt độ nước nông, khí độc NH3/H2S) kết hợp vi khuẩn cơ hội và cặn hữu cơ bám vỏ",
  "group": "Môi trường-dinh dưỡng",
  "species": ["oc-buou"],
  "severity": "Nguy hiểm",
  "summary": "Vấn đề hao hụt rất cao ở ốc bươu đen (ốc nhồi) mới nở trong 3–4 tuần đầu ương trong vèo lưới hoặc bể bạt; ốc con vỏ còn rất mỏng, cực kỳ nhạy cảm với mưa axit, phèn, nhiệt độ nước nóng và thức ăn dư thối rữa.",
  "symptoms": [
    "Ốc bươu con mới nở đồng loạt nổi nghiêng hoặc nổi lật miệng lên mặt nước, dạt kín góc vèo lưới",
    "Ốc con đóng nắp mài chặt kéo dài, ngừng bò bám lên bèo cám và giá thể, một số con tiết dịch nhớt trắng quanh miệng vỏ",
    "Vỏ ốc con mỏng mềm, xỉn màu hoặc bám lớp cặn vàng nâu/nhớt bẩn, dễ nứt vỡ ở vành miệng",
    "Tỷ lệ ốc con chết rỗng vỏ tăng mạnh sau các cơn mưa rào lớn, nắng gắt trưa chiều hoặc sau khi cho ăn dư rau củ/cám"
  ],
  "causes": [
    "Bể bạt hoặc vèo ương mực nước quá nông làm nhiệt độ nước tăng giảm đột ngột giữa trưa nắng và đêm lạnh",
    "Mưa lớn làm tụt pH đột ngột, rửa trôi phèn từ bờ ao hoặc nước cấp chưa qua xử lý lắng lọc và ổn định kiềm",
    "Thức ăn thừa (rau, bèo thối, cám) phân huỷ dưới đáy vèo sinh khí độc NH3, H2S và tạo màng nhớt gây ngạt cho ốc con"
  ],
  "protocol": [
    "Kiểm tra ngay pH, độ kiềm, nhiệt độ nước và vệ sinh bỏ toàn bộ rau củ thừa, bèo thối hoặc cặn bẩn trong bể/vèo ương.",
    "Thay dần một phần nước sạch đã ổn định pH và kiềm (tránh thay quá nhiều một lúc gây sốc bổ sung), kết hợp che lưới lan chống nắng gắt và mưa tạt trực tiếp.",
    "Bổ sung khoáng Canxi – Magie hoà tan dịu nhẹ và men vi sinh xử lý nước để ổn định hệ đệm, giảm khí độc và hỗ trợ ốc con cứng vỏ.",
    "Vớt bỏ ngay ốc con chết để ngăn nước bị ô nhiễm thối rữa, chỉ cho ăn lại lượng nhỏ bèo cám tươi sạch khi ốc đã bò bám ổn định."
  ],
  "prevention": [
    "Xử lý nước ao/bể ương trước khi thả ốc con để ổn định pH trung tính (khoảng 7,0–8,0), đủ khoáng và không nhiễm phèn",
    "Thiết kế mái lưới che mát cho khu ương vèo, thả mật độ bèo cám/giá thể hợp lý để ốc con có chỗ bám và tránh nóng",
    "Cho ăn vừa đủ, vệ sinh vèo lưới định kỳ và chủ động bón vôi/khoáng dọc bờ ao trước khi trời mưa lớn"
  ],
  "productIds": [],
  "sources": [
    "Trung tâm Khuyến nông Quốc gia — Tài liệu hướng dẫn kỹ thuật ấp nở, ương giống và nuôi thương phẩm ốc nhồi (ốc bươu đen)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I & II — Kỹ thuật quản lý môi trường và phòng trị bệnh trên ốc bươu đen (Pila polita)",
    "Trường Thuỷ sản — Đại học Cần Thơ: Tài liệu kỹ thuật nuôi ốc bươu đen tại ĐBSCL"
  ]
}
```

### 2.2. Nhóm 2: Bệnh Dinh Dưỡng Cụ Thể (8 bệnh)

#### 13. Bệnh thiếu Vitamin C cấp tính (xuất huyết mang, gãy cột sống Broken Back) ở cá da trơn và cá nước lạnh
```json
{
  "id": "benh-thieu-vitamin-c-gay-cot-song-ca",
  "name": "Bệnh thiếu Vitamin C cấp tính (xuất huyết mang, gãy cột sống Broken Back) ở cá da trơn và cá nước lạnh",
  "agent": "Thiếu hụt nghiêm trọng Vitamin C (Acid Ascorbic) trong khẩu phần ăn làm đứt gãy quá trình tổng hợp collagen sụn – xương và thành mạch máu",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-tre", "ca-hoi-van", "ca-tam", "ca-hong", "ca-trap"],
  "severity": "Nguy hiểm",
  "summary": "Thể bệnh cấp tính điển hình do thiếu Vitamin C (còn gọi là Broken Back Syndrome / Scorbutic Syndrome), khác với cong vẹo mạn tính nhẹ; cá bị xuất huyết quanh cột sống và gốc vây, biến dạng sụn cung mang và gãy hẳn đốt sống gây liệt nửa thân sau.",
  "symptoms": [
    "Thân cá xuất hiện vết gãy gập đột ngột ở phần lưng hoặc cuống đuôi, đoạn thân sau cứng đơ hoặc mất khả năng vẫy đuôi bình thường",
    "Quanh gốc vây, nắp mang, miệng và dọc sụn tơ mang có nhiều chấm xuất huyết đỏ; một số tơ mang bị xoắn gập biến dạng",
    "Da cá sậm màu, vết trầy xước ngoài da rất lâu lành và dễ bội nhiễm vi khuẩn hoặc nấm",
    "Khi mổ dọc sống lưng thấy đốt sống bị nứt gãy kèm tụ máu xuất huyết đậm quanh xương sống"
  ],
  "causes": [
    "Thức ăn công nghiệp dùng Vitamin C dạng không bền nhiệt bị phá huỷ gần hết trong quá trình ép đùn hoặc bảo quản nóng ẩm lâu ngày",
    "Nuôi mật độ cao trong bể xi măng, ao bạt hoặc lồng bè hầu như không có thức ăn tự nhiên bổ sung Vitamin C",
    "Cá giai đoạn sinh trưởng nhanh hoặc chịu stress kéo dài (nhiệt độ cao, mật độ dày, xử lý hoá chất) làm nhu cầu Vitamin C tăng vọt"
  ],
  "protocol": [
    "Kiểm tra ngay hạn sử dụng, mùi và điều kiện bảo quản lô thức ăn hiện tại; thay thế ngay bằng lô thức ăn mới đạt chuẩn dinh dưỡng.",
    "Bổ sung ngay Vitamin C dạng ổn định (dạng coated hoặc polyphosphate bền nhiệt) trộn đều vào thức ăn kết hợp chất kết dính để hạn chế hoà tan ra nước.",
    "Tách loại các cá thể đã gãy cột sống nặng không còn khả năng bắt mồi; giữ yên tĩnh ao/bể, hạn chế kéo lưới đánh bắt vì cá thiếu Vitamin C rất dễ gãy đốt sống thêm khi vùng vẫy.",
    "Theo dõi sát sức khoẻ đàn cá để phòng vi khuẩn cơ hội tấn công các vùng xuất huyết ngoài da và mang."
  ],
  "prevention": [
    "Bảo quản thức ăn nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và không lưu kho thức ăn quá thời hạn khuyến cáo",
    "Định kỳ trộn bổ sung Vitamin C dạng ổn định cho đàn cá nuôi thâm canh, đặc biệt vào giai đoạn cá giống lớn nhanh và lúc giao mùa",
    "Lựa chọn thức ăn từ nhà sản xuất uy tín có công bố rõ hàm lượng Vitamin C ổn định theo từng giai đoạn phát triển"
  ],
  "productIds": [],
  "sources": [
    "NRC — Nutrient Requirements of Fish and Shrimp (Chương Vitamin C Deficiency / Broken Back Syndrome)",
    "FAO — Fish Nutrition and Nutritional Pathology in Aquaculture",
    "Trường Thuỷ sản — Đại học Cần Thơ & Viện NTTS I: Giáo trình Dinh dưỡng và Bệnh học thuỷ sản"
  ]
}
```

#### 14. Bệnh thiếu Vitamin E và Selen (thoái hoá cơ trắng, tích dịch) ở cá nuôi
```json
{
  "id": "benh-thieu-vitamin-e-selen-hoai-tu-co-ca",
  "name": "Bệnh thiếu Vitamin E và Selen (thoái hoá cơ trắng, tích dịch) ở cá nuôi",
  "agent": "Thiếu hụt đồng thời Vitamin E (α-tocopherol) và vi khoáng Selen (Se) gây mất cân bằng chống oxy hoá màng tế bào",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-ro-phi", "ca-chep", "ca-hoi-van", "ca-tam", "ca-mu", "ca-chem", "ca-trap"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh dinh dưỡng quan trọng do thiếu cặp chất chống oxy hoá Vitamin E và Selen (đặc biệt nặng khi khẩu phần giàu dầu cá/axit béo không no); bệnh gây thoái hoá hoại tử bó cơ (bệnh cơ trắng), thiếu máu, tích dịch xoang bụng và giảm mạnh sức đề kháng.",
  "symptoms": [
    "Da cá chuyển màu sậm tối, cá bơi yếu ớt, chậm chạp và dễ kiệt sức khi gặp dòng nước chảy mạnh",
    "Bụng cá chướng nhẹ do tích dịch trong xoang bụng, một số con có biểu hiện lồi mắt và mang nhợt màu rõ rệt do thiếu máu",
    "Khi mổ cắt ngang thân thấy các thớ cơ lưng trở nên nhợt nhạt, có vệt trắng đục mềm bở (thoái hoá cơ trắng) thay vì săn chắc đàn hồi",
    "Đàn cá tăng trưởng chậm, hệ số chuyển đổi thức ăn cao và chết rải rác kéo dài mà không tìm thấy mầm bệnh vi khuẩn ban đầu"
  ],
  "causes": [
    "Khẩu phần ăn chứa hàm lượng chất béo không no (dầu cá) cao nhưng không được bổ sung tương xứng Vitamin E và Selen để bảo vệ chống oxy hoá",
    "Thức ăn tự chế hoặc thức ăn công nghiệp kém chất lượng, bảo quản lâu ngày làm cạn kiệt Vitamin E trong hạt thức ăn",
    "Giai đoạn cá bố mẹ thành thục sinh dục hoặc cá giống tăng trưởng nhanh cần nhu cầu Vitamin E và Selen cao hơn bình thường"
  ],
  "protocol": [
    "Đánh giá ngay chất lượng lô thức ăn hiện tại (kiểm tra mùi dầu ôi, độ ẩm và thành phần dinh dưỡng) và thay thế thức ăn mới nếu phát hiện kém chất lượng.",
    "Bổ sung ngay premix giàu Vitamin E kết hợp Selen hữu cơ (và Vitamin C để hỗ trợ tái tạo Vitamin E) vào khẩu phần ăn hằng ngày theo khuyến nghị của nhà sản xuất và cán bộ kỹ thuật.",
    "Giảm các yếu tố gây stress trong ao/bể (đảm bảo oxy hoà tan cao, tránh đánh bắt thô bạo) giúp cá phục hồi dần mô cơ và chức năng tạo máu.",
    "Kiểm tra mổ khám thêm để loại trừ đồng nhiễm vi khuẩn cơ hội trên đàn cá đang suy giảm miễn dịch."
  ],
  "prevention": [
    "Sử dụng thức ăn công nghiệp cân đối giữa hàm lượng chất béo không no với chất chống oxy hoá, Vitamin E và Selen",
    "Bảo quản thức ăn ở nơi mát, khô ráo, tránh nắng nóng và sử dụng xoay vòng theo nguyên tắc nhập trước – dùng trước",
    "Chủ động bổ sung định kỳ Vitamin E và vi khoáng Selen cho đàn cá bố mẹ và cá nuôi thâm canh mật độ cao"
  ],
  "productIds": [],
  "sources": [
    "NRC — Nutrient Requirements of Fish and Shrimp (Chương Vitamin E & Selenium Deficiency — Nutritional Muscular Dystrophy)",
    "FAO — Nutritional Diseases of Cultured Fish (Exudative Diathesis & Myopathy)",
    "Roberts R.J. — Fish Pathology (Chương Nutritional Pathology of Teleosts)"
  ]
}
```

#### 15. Bệnh ngộ độc thức ăn ôi dầu, chất béo bị oxy hoá (gan nâu vàng Ceroidosis) ở cá và tôm
```json
{
  "id": "benh-thuc-an-oi-dau-oxy-hoa-chat-beo",
  "name": "Bệnh ngộ độc thức ăn ôi dầu, chất béo bị oxy hoá (gan nâu vàng Ceroidosis) ở cá và tôm",
  "agent": "Các gốc peroxide lipid và sản phẩm phân huỷ độc hại (aldehyde, malondialdehyde) sinh ra từ chất béo/dầu cá bị oxy hoá ôi khét trong thức ăn",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-loc", "ca-chinh", "ca-hoi-van", "ca-tam", "ca-mu", "ca-bop", "ca-hong", "tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Khác với ngộ độc nấm mốc Aflatoxin, việc cho ăn thức ăn công nghiệp bị ôi dầu hoặc cá tạp đông lạnh bảo quản lâu ngày làm chất béo bị oxy hoá sinh độc tố phá huỷ gan (tích tụ sắc tố ceroid nâu vàng), phá vỡ hồng cầu và gây chết rải rác kéo dài.",
  "symptoms": [
    "Thân cá chuyển sẫm đen, mang nhợt trắng rõ rệt do thiếu máu nặng; bụng có thể chướng hơi hoặc tích dịch",
    "Mổ khám thấy gan cá đổi màu vàng sẫm, vàng đồng hoặc nâu vàng bở nát, túi mật sưng to chứa dịch mật sẫm màu",
    "Ở tôm: gan tuỵ nhạt màu đến nâu xỉn, mềm nhũn, đường ruột đứt khúc, tôm giảm ăn và vỏ mềm chậm lớn",
    "Đàn cá/tôm yếu ớt, bơi lờ đờ dạt bờ và chết rải rác tăng dần (nhất là ở cá ăn thịt nuôi bằng cá tạp trữ đông lâu hoặc thức ăn giàu dầu cá bảo quản nóng)"
  ],
  "causes": [
    "Thức ăn công nghiệp giàu dầu cá/chất béo bị bảo quản ở kho nóng ẩm, hở bao hoặc lưu trữ quá lâu khiến chất béo bị oxy hoá có mùi hôi dầu khét",
    "Sử dụng cá tạp ươn, cá biển trữ đông kéo dài (nhất là cá nhiều mỡ như cá nục, cá trích) bị ôi dầu mà không bổ sung chất chống oxy hoá",
    "Khẩu phần ăn thiếu Vitamin E và Vitamin C nên cơ thể cá, tôm không đủ khả năng trung hoà các gốc peroxide lipid độc hại"
  ],
  "protocol": [
    "Ngưng ngay lập tức lô thức ăn có mùi hôi dầu, chua khét hoặc lô cá tạp ươn/trữ đông quá lâu; tuyệt đối không trộn lại để tận dụng.",
    "Tạm giảm lượng ăn trong một đến hai ngày để giảm tải cho gan/gan tuỵ đang bị tổn thương, sau đó chuyển sang nguồn thức ăn mới tươi sạch.",
    "Trộn bổ sung sản phẩm hỗ trợ giải độc – phục hồi chức năng gan, kết hợp Vitamin E, Vitamin C, Selen và men tiêu hoá vào thức ăn mới.",
    "Tăng cường sục khí, giữ môi trường nước thật sạch nhằm ngăn vi khuẩn cơ hội tấn công đàn cá, tôm đang bị suy giảm miễn dịch."
  ],
  "prevention": [
    "Kiểm tra cảm quan thức ăn trước khi cho ăn (ngửi mùi dầu, kiểm tra hạn sử dụng và tình trạng bao bì)",
    "Bảo quản thức ăn trên kệ khô thoáng, tránh nắng nóng; với cá tạp phải dùng nguyên liệu tươi sạch, không cấp đông kéo dài nhiều tháng",
    "Định kỳ bổ sung Vitamin E, Vitamin C và sản phẩm bổ gan trong các vụ nuôi cá ăn thịt sử dụng khẩu phần giàu lipid"
  ],
  "productIds": [],
  "sources": [
    "FAO — Nutritional Pathology: Oxidized Lipid Toxicity and Lipoid Liver Degeneration (Ceroidosis)",
    "NRC — Nutrient Requirements of Fish and Shrimp (Chương Lipids & Antioxidants)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I, II, III — Tài liệu quản lý chất lượng thức ăn và sức khoẻ cá, tôm nuôi"
  ]
}
```

#### 16. Rối loạn mất cân đối tỷ lệ khoáng (Ca, Mg, K) gây co rút, mềm vỏ kéo dài ở tôm nuôi độ mặn thấp
```json
{
  "id": "roi-loan-ty-le-khoang-tom-do-man-thap",
  "name": "Rối loạn mất cân đối tỷ lệ khoáng (Ca, Mg, K) gây co rút, mềm vỏ kéo dài ở tôm nuôi độ mặn thấp",
  "agent": "Mất cân đối tỷ lệ các ion thiết yếu (đặc biệt thiếu Kali K+, Magie Mg2+ và sai lệch tỷ lệ Mg:Ca, Na:K) trong nước ao nuôi tôm độ mặn thấp (< 5‰)",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Vấn đề dinh dưỡng – khoáng đặc thù ở các vùng nuôi tôm thẻ chân trắng nước ngọt/lợ nhạt (độ mặn thấp dưới 5‰) hoặc nước giếng khoan nội đồng; dù tổng độ cứng hay kiềm có thể không quá thấp nhưng tỷ lệ ion K+ và Mg2+ lệch chuẩn gây rối loạn áp suất thẩm thấu, co rút cơ và rớt đáy kéo dài sau mỗi đợt lột xác.",
  "symptoms": [
    "Tôm nuôi ở ao độ mặn thấp bị mềm vỏ kéo dài, vỏ mỏng nhăn và rất chậm cứng dù đã bón vôi nâng kiềm thông thường",
    "Nhiều con xuất hiện hiện tượng co cứng cơ nhẹ, đục cơ rải rác, bơi yếu dạt mé bờ hoặc nhảy yếu rồi chìm đáy",
    "Tôm ăn giảm dần, tăng trưởng rất chậm, tỷ lệ sống sụt giảm mạnh ngay từ tháng đầu thả nuôi hoặc sau các đợt mưa kéo dài",
    "Phân tích mẫu nước ao cho thấy hàm lượng Kali (K+) hoặc Magie (Mg2+) rất thấp và tỷ lệ Mg:Ca bị lệch xa chuẩn nước biển pha loãng"
  ],
  "causes": [
    "Nguồn nước ngọt, nước lợ nhạt nội đồng hoặc nước giếng khoan thường giàu Canxi nhưng rất nghèo Kali (K+) và Magie (Mg2+)",
    "Chỉ bón vôi chứa nhiều Canxi mà không bổ sung cân đối Kali và Magie làm tỷ lệ ion nước ao ngày càng mất cân bằng",
    "Nuôi tôm mật độ cao trong ao lót bạt độ mặn thấp khiến lượng khoáng hoà tan bị tôm tiêu thụ nhanh sau mỗi chu kỳ lột xác mà không được bù kịp"
  ],
  "protocol": [
    "Gửi mẫu nước ao kiểm tra nhanh thành phần các ion cơ bản (độ mặn, độ kiềm, Ca2+, Mg2+, K+) để xác định chính xác nhóm khoáng đang thiếu hụt.",
    "Bổ sung trực tiếp các nguồn khoáng giàu Kali và Magie dễ tan chuyên dùng cho ao nuôi thuỷ sản (ưu tiên tạt vào chiều tối khi tôm chuẩn bị lột xác) để đưa tỷ lệ Mg:Ca và Na:K về gần ngưỡng sinh lý thích hợp.",
    "Trộn bổ sung khoáng hữu cơ tổng hợp (đủ Ca, Mg, K, Photpho), Vitamin C và chất hỗ trợ điều hoà thẩm thấu vào thức ăn hằng ngày.",
    "Hạn chế thay nước đột ngột bằng nguồn nước ngọt chưa bổ sung khoáng và tăng cường sục khí giúp tôm vượt qua giai đoạn lột xác an toàn."
  ],
  "prevention": [
    "Kiểm tra thành phần ion (Ca, Mg, K) của nguồn nước cấp trước khi thả giống ở vùng nuôi tôm độ mặn thấp hoặc ao dùng nước giếng khoan",
    "Xây dựng lịch bổ sung khoáng cân đối định kỳ cả dưới nước và trong thức ăn, đặc biệt tăng cường vào chu kỳ lột xác và sau mưa lớn",
    "Thuần hoá độ mặn cho tôm giống từ từ tại trại giống trước khi thả xuống ao độ mặn thấp"
  ],
  "productIds": [],
  "sources": [
    "FAO & Boyd C.E. — Ionic Composition and Mineral Management for Low-Salinity Shrimp Aquaculture",
    "Trường Thuỷ sản — Đại học Cần Thơ: Nghiên cứu quản lý khoáng chất nuôi tôm thẻ chân trắng độ mặn thấp tại ĐBSCL",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản II — Khuyến cáo kỹ thuật quản lý khoáng ao tôm nước lợ nhạt"
  ]
}
```

#### 17. Rối loạn dinh dưỡng do mất cân đối đạm – năng lượng và thiếu acid amin thiết yếu ở cá, tôm
```json
{
  "id": "roi-loan-mat-can-doi-dam-nang-luong-ca-tom",
  "name": "Rối loạn dinh dưỡng do mất cân đối đạm – năng lượng và thiếu acid amin thiết yếu ở cá, tôm",
  "agent": "Khẩu phần ăn thiếu đạm, thừa đạm so với năng lượng (P/E mất cân đối) hoặc thiếu hụt acid amin thiết yếu (Lysine, Methionine, Arginine)",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co", "ca-loc", "ca-mu", "ca-chem", "tom-the", "tom-su"],
  "severity": "Trung bình",
  "summary": "Tình trạng phổ biến khi người nuôi dùng thức ăn sai giai đoạn, tự phối trộn thức ăn giá rẻ nhiều nguyên liệu thực vật hoặc lạm dụng thức ăn quá giàu đạm; gây còi cọc phân cỡ, mòn vây đuôi (thiếu Lysine), tích mỡ nội tạng (thừa năng lượng) hoặc tăng gánh nặng gan thận và làm ao nhanh ô nhiễm khí độc NH3.",
  "symptoms": [
    "Đàn cá, tôm tăng trưởng chậm rõ rệt dù vẫn bắt mồi đều, kích cỡ phân hoá mạnh và hệ số chuyển đổi thức ăn (FCR) tăng cao bất thường",
    "Ở cá thiếu Lysine kéo dài: rìa vây lưng và vây đuôi bị ăn mòn xơ rách mà không có dấu hiệu xuất huyết hay nhiễm khuẩn nặng",
    "Khi mổ khám cá nuôi khẩu phần thừa năng lượng – thiếu đạm thấy mỡ tích dày trong xoang bụng, gan nhạt màu; ngược lại khẩu phần thừa đạm thiếu năng lượng làm cá gầy, nước ao nhanh xanh đậm và tăng cao khí độc NH3",
    "Ở tôm: thân gầy, cơ thịt kém đầy vỏ, kéo dài chu kỳ lột xác và sức chống chịu kém khi môi trường thay đổi"
  ],
  "causes": [
    "Sử dụng thức ăn có độ đạm thấp hơn nhu cầu sinh học của loài (ví dụ dùng thức ăn cá ăn tạp cho cá ăn thịt hoặc tôm) để tiết kiệm chi phí",
    "Thay thế quá mức bột cá bằng bột thực vật (đậu nành, bắp, cám) mà không bổ sung cân đối các acid amin thiết yếu như Lysine, Methionine",
    "Cho ăn thức ăn quá cao đạm ở giai đoạn cá/tôm lớn khiến cơ thể phải đốt đạm lấy năng lượng, vừa lãng phí vừa tăng bài tiết Amoniac gây hại gan thận và ô nhiễm ao"
  ],
  "protocol": [
    "Rà soát lại độ đạm, cỡ viên thức ăn và bảng nhu cầu dinh dưỡng đúng theo từng loài và từng giai đoạn trọng lượng hiện tại.",
    "Chuyển dần sang loại thức ăn công nghiệp uy tín có tỷ lệ đạm – năng lượng (P/E) cân đối; nếu dùng thức ăn tự chế cần điều chỉnh lại công thức theo tư vấn của kỹ sư dinh dưỡng thuỷ sản.",
    "Bổ sung men tiêu hoá, enzyme hỗ trợ hấp thu đạm và sản phẩm hỗ trợ chức năng gan – thận trong giai đoạn điều chỉnh khẩu phần.",
    "Kiểm tra đồng thời chất lượng nước ao (nhất là NH3 và tảo) và sử dụng vi sinh xử lý nền đáy để giảm ô nhiễm do chất thải giàu đạm."
  ],
  "prevention": [
    "Chọn thức ăn chuyên biệt đúng loài và điều chỉnh mức đạm giảm dần hợp lý từ giai đoạn giống sang giai đoạn thương phẩm",
    "Không tự ý phối trộn nguyên liệu đơn lẻ thiếu cân đối acid amin làm khẩu phần chính dài ngày",
    "Theo dõi định kỳ tốc độ tăng trưởng và hệ số thức ăn (FCR) mỗi hai tuần để kịp thời phát hiện sai lệch dinh dưỡng"
  ],
  "productIds": [],
  "sources": [
    "NRC — Nutrient Requirements of Fish and Shrimp (Chương Protein, Amino Acids & Protein-to-Energy Ratio)",
    "FAO — Aquaculture Feed and Fertilizer Resources Information System (AFFRIS)",
    "Trường Thuỷ sản — Đại học Cần Thơ: Giáo trình Dinh dưỡng và Thức ăn thuỷ sản"
  ]
}
```

#### 18. Bệnh thiếu Vitamin B1 (Thiamine) do ăn cá tạp tươi chứa men Thiaminase ở cá ăn thịt
```json
{
  "id": "benh-thieu-vitamin-b1-thiaminase-ca",
  "name": "Bệnh thiếu Vitamin B1 (Thiamine) do ăn cá tạp tươi chứa men Thiaminase ở cá ăn thịt",
  "agent": "Thiếu hụt Vitamin B1 (Thiamine) do khẩu phần cá tạp tươi sống (như cá trích, cá cơm, cá mè, cá chép tạp) chứa enzym Thiaminase phân huỷ hoàn toàn B1",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-mu", "ca-bop", "ca-chem", "ca-hong", "ca-loc", "ca-chinh", "ca-hoi-van", "ca-tam"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh dinh dưỡng thần kinh kinh điển ở các loài cá ăn thịt nuôi bằng cá tạp tươi sống (rất hay gặp ở mô hình nuôi cá biển lồng bè, cá lóc, cá chình); men Thiaminase trong cá tạp phá huỷ Vitamin B1 khiến cá mất thăng bằng, bơi xoay tròn co giật dễ nhầm với bệnh virus VNN hoặc liên cầu khuẩn.",
  "symptoms": [
    "Cá có biểu hiện kích động thần kinh bất thường, bơi xoay tròn, lật nghiêng thân hoặc lao mạnh rồi co giật từng cơn khi có tiếng động",
    "Màu da toàn thân chuyển sậm đen bất thường, cá bỏ ăn kéo dài và gầy dần",
    "Một số cá thể bị xuất huyết nhẹ ở gốc vây hoặc nắp mang nhưng mắt không đục mủ và nội tạng không có u hạt (điểm phân biệt với liên cầu khuẩn)",
    "Cá chết rải rác tăng dần sau nhiều tuần liên tục cho ăn một loại cá tạp sống chứa Thiaminase"
  ],
  "causes": [
    "Cho ăn kéo dài các loại cá tạp tươi sống (như cá trích, cá cơm, cá nục, cá chép con, nhuyễn thể sống) có hoạt tính enzym Thiaminase rất cao",
    "Trộn Vitamin tổng hợp trực tiếp vào cá tạp sống rồi để lâu ngoài nhiệt độ thường khiến Thiaminase kịp phá huỷ hết Vitamin B1 trước khi cá ăn",
    "Thức ăn tự chế bảo quản ẩm hoặc gia nhiệt quá mức không được bổ sung bù nhóm Vitamin B"
  ],
  "protocol": [
    "Chuyển đổi ngay sang thức ăn công nghiệp viên tổng hợp đạt chuẩn hoặc hấp chín/xử lý nhiệt cá tạp trước khi cho ăn để bất hoạt hoàn toàn enzym Thiaminase.",
    "Bổ sung ngay Vitamin B1 (Thiamine) kết hợp Vitamin nhóm B tổng hợp (B-complex) và Vitamin C vào khẩu phần (nếu buộc phải cho ăn thức ăn tươi thì trộn vitamin ngay sát lúc cho ăn trên nguồn cá đã xử lý nhiệt hoặc luân phiên loài cá không chứa Thiaminase).",
    "Giữ môi trường lồng bè/ao yên tĩnh, hạn chế gây tiếng động mạnh làm cá lên cơn co giật kiệt sức.",
    "Lấy mẫu loại trừ đồng thời bệnh virus VNN và liên cầu khuẩn nếu tỷ lệ chết tăng nhanh bất thường."
  ],
  "prevention": [
    "Ưu tiên sử dụng thức ăn công nghiệp viên hoàn chỉnh thay thế dần cá tạp tươi sống trong nuôi cá biển, cá lóc, cá chình",
    "Nếu sử dụng cá tạp làm thức ăn, cần luân phiên đa dạng loài cá hoặc xử lý nhiệt nhẹ (hấp chín) nhằm phá huỷ men Thiaminase",
    "Bổ sung định kỳ premix Vitamin nhóm B trong khẩu phần ăn của các loài cá ăn thịt"
  ],
  "productIds": [],
  "sources": [
    "FAO — Nutritional Deficiency Diseases in Fish: Thiamine (Vitamin B1) Deficiency and Thiaminase",
    "NRC — Nutrient Requirements of Fish and Shrimp (Chương Water-Soluble Vitamins — Thiamine)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Đại học Nha Trang — Tài liệu kỹ thuật dinh dưỡng và bệnh cá biển nuôi lồng"
  ]
}
```

#### 19. Hội chứng sốc do thiếu axit béo thiết yếu (EPA/DHA) ở cá biển giống và tôm giống
```json
{
  "id": "hoi-chung-soc-thieu-hufa-ca-bien-tom-giong",
  "name": "Hội chứng sốc do thiếu axit béo thiết yếu (EPA/DHA) ở cá biển giống và tôm giống",
  "agent": "Thiếu hụt axit béo không no đa nối đôi chuỗi dài (n-3 HUFA: EPA và DHA) trong giai đoạn ương giống",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-mu", "ca-chem", "ca-bop", "ca-trap", "ca-hong", "tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Hội chứng dinh dưỡng nổi tiếng trong ương giống cá biển và tôm biển (Shock Syndrome / Fainting Syndrome); do cá biển và tôm không tự tổng hợp đủ EPA/DHA nên khi thiếu trong luân trùng, Artemia hay thức ăn ương, con giống đột ngột ngất sốc, co cứng và chết hàng loạt chỉ sau thao tác kéo lưới hoặc chuyển bể nhẹ.",
  "symptoms": [
    "Cá giống đột ngột bất động, ngất xỉu, nằm nghiêng hoặc nổi bụng lên mặt nước ngay khi bị kéo vợt, san cỡ, bật đèn mạnh hoặc thay nước",
    "Một số con hồi tỉnh chậm sau vài phút nhưng nhiều cá thể chết hẳn do ngạt sốc dù oxy nước vẫn đầy đủ",
    "Ở cá biển giống: vây đuôi dễ bị ăn mòn, mang nhợt, gan sưng nhạt tích mỡ và tỷ lệ sống thấp trong quá trình vận chuyển thả lồng",
    "Ở tôm giống (Postlarvae): phản xạ búng rất yếu khi thử nghiệm sốc độ mặn, chậm biến thái và tỷ lệ hao hụt cao ngay sau khi thả ao"
  ],
  "causes": [
    "Ương ấu trùng bằng luân trùng và Artemia không được làm giàu bằng nhũ tương dầu biển giàu EPA, DHA trước khi cho ăn",
    "Thức ăn công nghiệp ương giống cá biển hoặc tôm dùng quá nhiều dầu thực vật (giàu n-6) mà thiếu dầu cá biển giàu n-3 HUFA",
    "Đàn cá/tôm bố mẹ ăn khẩu phần nghèo axit béo thiết yếu làm dự trữ DHA/EPA trong trứng và ấu trùng thấp"
  ],
  "protocol": [
    "Ngưng ngay các thao tác gây sốc (kéo vợt, phân cỡ, vận chuyển, thay nước mạnh) cho đến khi phục hồi được dự trữ axit béo cho đàn giống.",
    "Bổ sung ngay thức ăn sống (luân trùng, Artemia) đã làm giàu đúng quy trình bằng sản phẩm giàu DHA/EPA hoặc trộn bổ sung dầu cá biển tinh luyện/nhũ tương HUFA kèm Vitamin E vào thức ăn ương giống.",
    "Giữ ánh sáng dịu ổn định, duy trì hàm lượng oxy hoà tan cao và môi trường bể yên tĩnh để giảm tối đa các cơn sốc.",
    "Chỉ tiến hành kiểm tra sức khoẻ, đóng bao vận chuyển và xuất giống sau khi đàn giống đã cải thiện rõ rệt sức chịu sốc."
  ],
  "prevention": [
    "Bắt buộc làm giàu dinh dưỡng (giàu DHA, EPA và tỷ lệ DHA/EPA thích hợp) cho luân trùng và Artemia trong trại giống cá biển, tôm",
    "Sử dụng thức ăn nuôi vỗ bố mẹ và thức ăn khởi đầu cho giống đạt chuẩn axit béo thiết yếu n-3 HUFA",
    "Luôn thực hiện phép thử đánh giá sức khoẻ (thử sốc độ mặn/nhiệt độ nhẹ) trước khi xuất bán giống"
  ],
  "productIds": [],
  "sources": [
    "FAO — Essential Fatty Acid Requirements and Shock Syndrome in Marine Fish Larvae and Shrimp",
    "NRC — Nutrient Requirements of Fish and Shrimp (Chương Essential Fatty Acids — EPA/DHA)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Đại học Nha Trang — Nghiên cứu làm giàu thức ăn sống trong sản xuất giống cá biển"
  ]
}
```

#### 20. Bệnh viêm ruột dinh dưỡng do yếu tố kháng dinh dưỡng từ thức ăn thực vật (SBMIE) ở cá ăn thịt
```json
{
  "id": "benh-viem-ruot-khang-dinh-duong-dau-nanh-ca",
  "name": "Bệnh viêm ruột dinh dưỡng do yếu tố kháng dinh dưỡng từ thức ăn thực vật (SBMIE) ở cá ăn thịt",
  "agent": "Các yếu tố kháng dinh dưỡng (Saponin, Lectin, chất ức chế Trypsin) trong bột đậu nành và nguyên liệu thực vật chưa qua xử lý sâu",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-hoi-van", "ca-tam", "ca-chem", "ca-bop", "ca-hong", "ca-trap", "ca-loc"],
  "severity": "Trung bình",
  "summary": "Bệnh lý đường ruột không do nhiễm trùng (Soybean Meal-Induced Enteritis — SBMIE) được ghi nhận rõ ở cá hồi vân, cá tầm và các loài cá biển/cá ăn thịt khi thức ăn thay thế tỷ lệ bột cá quá cao bằng bột đậu nành chưa lên men; niêm mạc ruột sau bị viêm teo, giảm hấp thu và mở đường cho vi khuẩn đường ruột bội nhiễm.",
  "symptoms": [
    "Cá đi phân lỏng, màu nhạt, có nhiều dịch nhầy trắng kéo sợi bám ở lỗ hậu môn (dễ nhầm với viêm ruột vi khuẩn giai đoạn đầu)",
    "Hậu môn hơi sưng hồng, cá ăn kém nhiệt tình hơn bình thường và tốc độ tăng trưởng chững lại",
    "Khi mổ khám thấy đoạn ruột sau có thành ruột sưng dày hoặc sung huyết đỏ nhẹ, chứa nhiều dịch nhầy vàng nhưng không bốc mùi thối rữa nặng như viêm ruột vi khuẩn cấp",
    "Hệ số chuyển đổi thức ăn (FCR) tăng cao rõ rệt và đàn cá dễ mắc kèm các bệnh đường ruột do vi khuẩn cơ hội"
  ],
  "causes": [
    "Sử dụng thức ăn giá rẻ có tỷ lệ bột đậu nành thô hoặc bột hạt có dầu chưa tách/phân giải chất kháng dinh dưỡng (Saponin, chất ức chế Trypsin) vượt ngưỡng chịu đựng của cá ăn thịt",
    "Thức ăn tự chế phối trộn bột đậu nành chưa được xử lý nhiệt đúng mức",
    "Cá bị chuyển đột ngột từ thức ăn giàu bột cá sang thức ăn giàu đạm thực vật mà không có giai đoạn thích nghi hay bổ sung enzyme"
  ],
  "protocol": [
    "Kiểm tra mẫu ruột để phân biệt viêm ruột dinh dưỡng với viêm ruột do vi khuẩn hoặc ký sinh trùng đường ruột (tránh dùng kháng sinh không cần thiết).",
    "Chuyển dần sang loại thức ăn chuyên dụng cho cá ăn thịt có tỷ lệ bột cá hợp lý hoặc sử dụng đạm thực vật đã tinh chế/lên men (SPC, bột đậu nành lên men).",
    "Bổ sung men tiêu hoá (probiotics), enzyme tiêu hoá (protease, phytase), acid hữu cơ và sản phẩm phục hồi niêm mạc ruột vào khẩu phần ăn hằng ngày.",
    "Giảm nhẹ lượng thức ăn trong vài ngày đầu chuyển đổi để đường ruột cá hồi phục ổn định."
  ],
  "prevention": [
    "Chọn thức ăn chuyên biệt cho từng loài cá ăn thịt (cá hồi vân, cá tầm, cá biển, cá lóc), không dùng thức ăn cá ăn tạp thay thế",
    "Ưu tiên thức ăn sử dụng đạm đậu nành đã lên men hoặc tinh chế loại bỏ Saponin và chất ức chế men tiêu hoá",
    "Định kỳ bổ sung men vi sinh đường ruột và acid hữu cơ giúp tăng cường sức khoẻ biểu mô ruột"
  ],
  "productIds": [],
  "sources": [
    "NRC — Nutrient Requirements of Fish and Shrimp (Chương Antinutritional Factors in Plant Feedstuffs)",
    "FAO — Use of Alternative Protein Sources and Enteritis Management in Carnivorous Fish Feeds",
    "Krogdahl Å. et al. — Important antinutrients in plant feedstuffs for aquaculture: an update on recent findings (Aquaculture Research)"
  ]
}
```


### 2.3. Nhóm 3: Bệnh Trên Các Loài Chưa Phủ & Loài Đặc Sản (34 bệnh)

#### 21. Bệnh đắng thịt, máu trắng sữa (Hematodinium) ở ghẹ xanh
```json
{
  "id": "benh-sua-hematodinium-ghe-xanh",
  "name": "Bệnh đắng thịt, máu trắng sữa (Hematodinium) ở ghẹ xanh",
  "agent": "Trùng hai roi ký sinh trong máu Hematodinium sp. (Bitter Crab Disease — BCD)",
  "group": "Ký sinh trùng",
  "species": ["ghe-xanh"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh ký sinh trùng máu nguy hiểm được ghi nhận trên ghẹ xanh (Portunus pelagicus) và các loài ghẹ bơi nuôi ao/lồng biển; trùng hai roi Hematodinium nhân lên dày đặc trong dịch máu khiến máu chuyển màu trắng đục như sữa, thịt ghẹ bở đắng không tiêu thụ được và gây chết hàng loạt vào mùa khô độ mặn cao.",
  "symptoms": [
    "Khi tách nhẹ khớp chân hoặc quan sát mặt dưới bụng (yếm) thấy dịch máu chuyển màu trắng đục như sữa thay vì trong suốt ánh xanh nhẹ",
    "Vỏ mai và mặt bụng ghẹ có màu phấn nhợt hoặc ửng hồng bất thường, cơ thịt mềm nhão, khi hấp chín có vị đắng chát",
    "Ghẹ xanh hoạt động rất chậm chạp, mất phản xạ kẹp tự vệ, bỏ ăn và bò dạt lên mé bờ ao hoặc sát lưới lồng",
    "Tỷ lệ chết rải rác tăng nhanh thành hàng loạt khi nhiệt độ nước cao kết hợp độ mặn cao kéo dài"
  ],
  "causes": [
    "Ghẹ giống khai thác tự nhiên hoặc nguồn nước cấp ven biển mang mầm trùng Hematodinium vào ao nuôi",
    "Nuôi ghẹ mật độ dày khiến ghẹ khoẻ ăn thịt ghẹ bệnh mới chết, làm lây lan trực tiếp qua đường tiêu hoá rất nhanh",
    "Độ mặn cao kéo dài (trên 25–30‰), nhiệt độ nước nóng và ít thay nước tạo điều kiện lý tưởng cho Hematodinium phát triển"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị hiệu quả và an toàn cho trùng Hematodinium ở ghẹ nuôi thương phẩm; lập tức thu vớt và tiêu huỷ toàn bộ ghẹ chết, ghẹ yếu có biểu hiện máu đục để cắt nguồn lây do ăn thịt đồng loại.",
    "Lấy mẫu dịch máu ghẹ gửi phòng thí nghiệm thú y thuỷ sản soi tươi xác định trùng Hematodinium nhằm phân biệt với nhiễm khuẩn Vibrio.",
    "Cải thiện môi trường ao nuôi: thay nước sạch mát, điều chỉnh độ mặn dịu xuống mức thích hợp cho ghẹ xanh (nếu chủ động nguồn nước) và tăng cường sục khí.",
    "Nếu đàn ghẹ đã đạt cỡ thương phẩm và tỷ lệ nhiễm có xu hướng tăng nhanh: cân nhắc thu hoạch tỉa sớm các cá thể khoẻ mạnh, sau vụ phải tháo cạn, cải tạo và sát trùng triệt để đáy ao bằng sản phẩm được phép lưu hành."
  ],
  "prevention": [
    "Chọn ghẹ xanh giống nhân tạo sạch bệnh từ trại giống uy tín, hạn chế thu gom ghẹ giống tự nhiên ở vùng đang có dịch máu sữa",
    "Lọc kỹ nước cấp qua túi lọc mịn để loại bỏ vật chủ trung gian và mầm ký sinh tự do từ biển",
    "Nuôi mật độ vừa phải, cho ăn đầy đủ để hạn chế ghẹ cắn ăn thịt lẫn nhau và duy trì độ mặn, nhiệt độ ao ổn định"
  ],
  "productIds": [],
  "sources": [
    "FAO & WOAH — Diseases of Crustaceans: Hematodinium Infections (Bitter Crab Disease) in Portunid Crabs",
    "Shields J.D. — The epibiotic and parasitic diseases of portunid crabs (Journal of Shellfish Research / Diseases of Aquatic Organisms)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Trường Đại học Nha Trang — Tài liệu nghiên cứu sinh học và bệnh học ghẹ xanh (Portunus pelagicus)"
  ]
}
```

#### 22. Bệnh nhiễm khuẩn huyết, thối càng và mềm vỏ do Vibrio ở ghẹ xanh
```json
{
  "id": "benh-do-khop-vibrio-ghe-xanh",
  "name": "Bệnh nhiễm khuẩn huyết, thối càng và mềm vỏ do Vibrio ở ghẹ xanh",
  "agent": "Vi khuẩn Vibrio spp. (Vibrio alginolyticus, V. parahaemolyticus, V. vulnificus, V. harveyi)",
  "group": "Vi khuẩn",
  "species": ["ghe-xanh"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn phổ biến nhất trên ghẹ xanh nuôi thương phẩm trong ao đất và lồng biển; vi khuẩn Vibrio xâm nhập qua vết thương do ghẹ kẹp nhau hoặc khi mới lột xác, gây hoại tử khớp càng, đục dịch máu, vỏ lâu cứng và chết rải rác đến hàng loạt.",
  "symptoms": [
    "Các khớp càng, chân bò và chân bơi xuất hiện vết thâm đen, loét ăn mòn hoặc phồng rộp, ghẹ dễ tự rụng càng và chân khi chạm nhẹ",
    "Vỏ mai mềm nhũn kéo dài sau lột xác, mặt trong vỏ có thể xuất hiện mảng nâu đen ăn mòn lớp kitin",
    "Ghẹ giảm ăn rồi bỏ ăn, phản xạ chậm chạp, bò tấp mé ao hoặc nằm lờ đờ dưới đáy, cầm lên nhẹ tay (ghẹ ốp)",
    "Tách mai kiểm tra thấy gan tuỵ nhạt màu hoặc sưng nhũn, dịch máu đục và khó đông tụ"
  ],
  "causes": [
    "Ghẹ xanh có tập tính dữ, hay cắn kẹp nhau khi nuôi mật độ cao hoặc thiếu thức ăn, tạo vết thương hở cho Vibrio xâm nhập",
    "Đáy ao tích tụ nhiều bùn hữu cơ từ thức ăn tươi sống (cá tạp, sò hến) dư thừa làm mật độ Vibrio bùng phát mạnh",
    "Biến động độ mặn và nhiệt độ sau mưa lớn khiến ghẹ sốc, chậm cứng vỏ sau lột xác"
  ],
  "protocol": [
    "Thu gom ngay ghẹ chết, ghẹ rụng nhiều chân yếu ớt ra khỏi ao/lồng để tránh lây nhiễm vi khuẩn và hạn chế đồng loại ăn xác bệnh.",
    "Giảm lượng thức ăn tươi sống, loại bỏ thức ăn dư thừa dưới đáy; thay một phần nước sạch có độ mặn ổn định và tăng cường quạt nước, sục khí.",
    "Xử lý sát trùng môi trường nước bằng hoạt chất sát trùng được phép lưu hành trong thuỷ sản, sau đó cấy lại vi sinh xử lý đáy ao để ức chế Vibrio; kết hợp bổ sung khoáng chất và Vitamin C giúp ghẹ nhanh cứng vỏ.",
    "Nếu tỷ lệ chết tiếp tục tăng, gửi mẫu xét nghiệm vi khuẩn và làm kháng sinh đồ để xử lý theo đúng chỉ dẫn của cán bộ thú y thuỷ sản, tuyệt đối không dùng kháng sinh, hoá chất cấm theo Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Nuôi ghẹ xanh với mật độ hợp lý, bố trí giá thể (chà, lưới, đá) để tạo nơi trú ẩn cho ghẹ khi lột xác, giảm cắn nhau",
    "Quản lý chặt lượng thức ăn tươi sạch, không để cá tạp ươn thối làm bẩn nền đáy ao",
    "Định kỳ bổ sung khoáng chất, Vitamin C và vi sinh làm sạch đáy ao trong suốt vụ nuôi"
  ],
  "productIds": [],
  "sources": [
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III — Quy trình kỹ thuật nuôi ghẹ xanh thương phẩm và phòng trị bệnh",
    "Trường Đại học Nha Trang — Nghiên cứu bệnh vi khuẩn Vibrio trên ghẹ xanh (Portunus pelagicus) nuôi tại miền Trung",
    "FAO — Aquaculture Health Management of Portunid Crabs"
  ]
}
```

#### 23. Bệnh hà bám mang (Octolasmis) và giáp xác rễ đầu (Sacculina) ở ghẹ xanh
```json
{
  "id": "benh-ky-sinh-trung-mang-octolasmis-sacculina-ghe-xanh",
  "name": "Bệnh hà bám mang (Octolasmis) và giáp xác rễ đầu (Sacculina) ở ghẹ xanh",
  "agent": "Hà có cuống bám mang Octolasmis spp. và giáp xác rễ đầu ký sinh Sacculina granifera (nhóm Rhizocephala)",
  "group": "Ký sinh trùng",
  "species": ["ghe-xanh"],
  "severity": "Trung bình",
  "summary": "Hai dạng ký sinh trùng giáp xác rất đặc trưng trên ghẹ xanh nuôi biển và ven bờ: hà có cuống Octolasmis bám dày đặc trong khoang mang gây ngạt hô hấp, còn giáp xác Sacculina đâm hệ sợi vào toàn thân ghẹ làm ghẹ ngừng lột xác, ốp thịt và biến đổi hình thái yếm bụng.",
  "symptoms": [
    "Khi vạch mai kiểm tra thấy rất nhiều sinh vật nhỏ màu trắng ngà có cuống mảnh (hà Octolasmis) bám thành chùm dày trên các tơ mang, kèm cặn bùn nâu",
    "Ở ghẹ nhiễm Sacculina: mặt dưới bụng (khe giữa yếm và thân) lộ rõ khối túi trứng ký sinh mềm màu vàng nhạt đến nâu sẫm (externa)",
    "Ghẹ đực bị Sacculina ký sinh có yếm bụng giãn rộng bất thường giống ghẹ cái, càng nhỏ đi và ghẹ ngừng hoàn toàn quá trình lột xác lớn lên",
    "Ghẹ chậm lớn, ốp thịt nhẹ cân, thở gấp nổi sát mặt nước hoặc mé bờ vào sáng sớm và hao hụt rải rác vào mùa khô"
  ],
  "causes": [
    "Độ mặn nước ao cao kéo dài kết hợp ít thay nước và mật độ ấu trùng hà, giáp xác ký sinh cao trong nguồn nước biển ven bờ",
    "Ghẹ giống thu gom ngoài tự nhiên đã mang sẵn giai đoạn nội ký sinh của Sacculina chưa lộ túi ra ngoài",
    "Ghẹ chậm lột xác do thiếu dinh dưỡng hoặc thiếu khoáng tạo điều kiện cho hà Octolasmis tích tụ ngày càng dày trên mang"
  ],
  "protocol": [
    "Kiểm tra ngẫu nhiên mang và yếm bụng đàn ghẹ; loại bỏ ngay các cá thể ghẹ đã lộ túi ký sinh Sacculina dưới yếm (vì không thể chữa khỏi và là nguồn phát tán ấu trùng ký sinh mới sang đàn).",
    "Với ghẹ bị hà bám mang nhẹ: tăng cường dinh dưỡng, bổ sung khoáng và Vitamin C kích thích ghẹ lột xác đồng loạt vì lớp vỏ mang cũ kèm hà bám sẽ được thải bỏ khi ghẹ lột xác thành công.",
    "Cải thiện dòng chảy, sục khí đầy đủ vào ban đêm để ghẹ không bị ngạt thở; lọc nước cấp kỹ qua lưới mắt nhỏ khi cấp nước mới.",
    "Không tự ý dùng thuốc trừ sâu hay hoá chất cấm để diệt ký sinh trùng giáp xác vì sẽ gây độc trực tiếp cho ghẹ xanh."
  ],
  "prevention": [
    "Sử dụng ghẹ giống sản xuất nhân tạo sạch ký sinh; kiểm tra sàng lọc kỹ yếm và mang nếu thu gom ghẹ giống tự nhiên",
    "Cấp nước qua ao lắng và túi lọc mịn để ngăn ấu trùng hà và Sacculina xâm nhập ao nuôi",
    "Quản lý tốt dinh dưỡng và khoáng chất giúp ghẹ lột xác đều đặn, hạn chế sinh vật bám tích tụ lâu ngày trên mang"
  ],
  "productIds": [],
  "sources": [
    "Shields J.D. & Wood F.E.I. — Impact of parasites on the reproduction and fecundity of the blue sand crab Portunus pelagicus (Marine Ecology Progress Series)",
    "Trường Đại học Nha Trang & Viện NTTS III — Khảo sát khu hệ ký sinh trùng trên ghẹ xanh (Portunus pelagicus) tại vùng biển Việt Nam",
    "FAO — Parasitic Diseases of Cultured Marine Crabs"
  ]
}
```

#### 24. Bệnh đốm đen, ăn mòn mai và rụng chân do vi khuẩn ở cua đồng
```json
{
  "id": "benh-dom-den-lo-loet-vo-cua-dong",
  "name": "Bệnh đốm đen, ăn mòn mai và rụng chân do vi khuẩn ở cua đồng",
  "agent": "Vi khuẩn phân huỷ kitin cơ hội nước ngọt (Aeromonas hydrophila, Pseudomonas spp., Flavobacterium spp.)",
  "group": "Vi khuẩn",
  "species": ["cua-dong"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn phổ biến nhất trong mô hình nuôi cua đồng thương phẩm (ao đất, bể xi măng, ao lót bạt có giá thể); vi khuẩn ăn mòn lớp vỏ kitin tạo vết loét đen trên mai, gây rụng càng chân và chết rải rác tăng mạnh vào mùa nắng nóng.",
  "symptoms": [
    "Trên mai, yếm bụng và các đốt càng cua đồng xuất hiện nhiều chấm hoặc mảng màu nâu rỉ sắt đến đen sậm, bề mặt sần sùi bị ăn mòn lõm xuống",
    "Cua đồng yếu ớt, dễ rụng càng và chân bò; vết loét sâu có thể ăn thủng mai làm lộ mô mềm bên dưới dễ bội nhiễm nấm",
    "Cua bỏ ăn, bò lên cạn nằm lì trên bờ đất hoặc giá thể vào ban ngày, phản xạ kẹp yếu",
    "Tỷ lệ cua chết tăng dần trong ao hoặc trên bãi cạn, đặc biệt sau những đợt nắng nóng kéo dài hoặc sau khi cua lột xác"
  ],
  "causes": [
    "Nước ao nuôi cua đồng ít thay, nền bùn đáy ô nhiễm nặng do thức ăn thừa (cá tạp, ốc bươu băm, cám) phân huỷ sinh nhiều vi khuẩn cơ hội",
    "Mật độ nuôi quá dày, thiếu nơi trú ẩn (hang, bèo, giá thể) khiến cua đánh nhau gây trầy xước vỏ mai và rụng càng",
    "Cua giống thu gom từ tự nhiên bị chấn thương cơ học, dập mai trong quá trình đánh bắt và vận chuyển"
  ],
  "protocol": [
    "Thu gom ngay cua chết và tách riêng những con bị loét mai nặng, rụng nhiều chân khỏi khu vực nuôi để tránh lây lan và ăn thịt lẫn nhau.",
    "Vệ sinh sạch thức ăn thừa trên sàn ăn, thay dần một phần nước sạch đã ổn định pH và xử lý nền đáy bằng chế phẩm vi sinh phân huỷ hữu cơ.",
    "Sát trùng môi trường nước nhẹ nhàng bằng sản phẩm sát trùng được phép lưu hành trong thuỷ sản theo hướng dẫn của cán bộ kỹ thuật; kết hợp bổ sung Vitamin C, khoáng chất (Canxi – Magie) vào thức ăn giúp cua nhanh lột xác thay vỏ mới.",
    "Tuyệt đối không dùng kháng sinh, hoá chất cấm theo Thông tư 10/2016/TT-BNNPTNT; nếu cần xử lý nhiễm khuẩn sâu phải theo tư vấn của cán bộ thú y thuỷ sản."
  ],
  "prevention": [
    "Cải tạo ao, phơi đáy và xử lý vôi kỹ trước khi thả cua đồng giống; thiết kế gờ đất, bãi cạn và thả bèo tây/giá thể tạo chỗ trú ẩn khi cua lột xác",
    "Chọn cua đồng giống khoẻ mạnh, đủ chân càng, không trầy xước và thả nuôi ở mật độ vừa phải",
    "Cho ăn lượng vừa đủ bằng thức ăn tươi sạch hoặc thức ăn công nghiệp, kết hợp định kỳ thay nước và cấy vi sinh đáy ao"
  ],
  "productIds": [],
  "sources": [
    "Trung tâm Khuyến nông Quốc gia — Quy trình kỹ thuật nuôi cua đồng thương phẩm (Somanniathelphusa sinensis) trong ao và bể",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I & II — Tài liệu hướng dẫn quản lý sức khoẻ và phòng trị bệnh cua đồng nuôi",
    "Trường Thuỷ sản — Đại học Cần Thơ: Tài liệu kỹ thuật nuôi giáp xác nước ngọt vùng ĐBSCL"
  ]
}
```

#### 25. Bệnh phù mang, xơ đen mang và run chân ở cua đồng nuôi
```json
{
  "id": "benh-run-chan-phu-mang-cua-dong",
  "name": "Bệnh phù mang, xơ đen mang và run chân ở cua đồng nuôi",
  "agent": "Sốc môi trường ao nông (nóng cục bộ, thiếu oxy, khí độc NH3/H2S, phèn sắt – nhôm) kết hợp cặn bẩn và nguyên sinh động vật bám mang",
  "group": "Môi trường-dinh dưỡng",
  "species": ["cua-dong"],
  "severity": "Nguy hiểm",
  "summary": "Hội chứng môi trường – hô hấp rất thường gặp ở cua đồng nuôi thâm canh trong ao đất nông hoặc bể bạt; lớp bùn bẩn, phèn và khí độc làm lá mang sưng phù, chuyển nâu đen, cua bò đồng loạt lên cạn sủi bọt, run chân và chết hàng loạt khi nắng gắt hoặc sau mưa đầu mùa.",
  "symptoms": [
    "Lật mai kiểm tra thấy các lá mang cua đồng sưng phù, chuyển màu vàng nâu, xám bẩn hoặc đen xơ, phủ nhiều dịch nhầy và cặn bùn",
    "Cua đồng bò đồng loạt lên mé bờ, bãi cạn hoặc bám kín trên bèo tây, miệng sủi bọt liên tục do khó hô hấp",
    "Các chân bò run nhẹ, cử động cứng đơ mất phối hợp, phản xạ chậm và không chịu xuống nước ăn mồi",
    "Cua chết rải rác đến hàng loạt ngay trên bờ cạn hoặc mép nước, tăng đột biến vào những ngày nắng nóng gay gắt hoặc sau mưa lớn rửa phèn từ bờ ao"
  ],
  "causes": [
    "Mực nước ao nuôi quá nông (dưới 0,4–0,5 m) không có che mát khiến nhiệt độ nước tăng rất cao vào buổi trưa",
    "Đáy ao tích tụ nhiều mùn bã hữu cơ, bùn đen yếm khí phát sinh khí độc H2S, NH3 hoặc đất phèn làm kết tủa phèn sắt bám dày lên tơ mang",
    "Nước ao tù đọng lâu ngày không thay làm nguyên sinh động vật (trùng loa kèn) và cặn hữu cơ bám kín mang cua"
  ],
  "protocol": [
    "Kiểm tra ngay nhiệt độ nước, pH, oxy hoà tan và khí độc NH3/H2S; nhanh chóng cấp thêm nước sạch mát đã lắng lọc, nâng mực nước ao lên mức an toàn và chạy sục khí/bơm đảo nước nhẹ.",
    "Bố trí thêm bèo tây, lưới lan che mát mặt ao (khoảng một phần ba đến một nửa diện tích) để hạ nhiệt độ nước buổi trưa.",
    "Sử dụng chế phẩm vi sinh xử lý đáy ao, chất hấp thu khí độc (như Yucca) và vôi/khoáng phù hợp để ổn định pH, kết lắng cặn phèn và làm sạch nước ao.",
    "Tạm ngưng cho ăn một đến hai ngày cho đến khi cua bớt sủi bọt, chủ động xuống nước bình thường rồi bổ sung Vitamin C và khoáng chất."
  ],
  "prevention": [
    "Duy trì mực nước ao nuôi cua đồng hợp lý, có cây thuỷ sinh hoặc lưới che nắng chống sốc nhiệt mùa hè",
    "Rửa phèn, bón vôi ổn định pH bờ và đáy ao trước mùa mưa; định kỳ thay nước sạch và dùng vi sinh giữ đáy ao thông thoáng",
    "Không bón thừa thức ăn tươi sống gây thối đáy ao và không lấy nước ruộng lúa vừa phun thuốc bảo vệ thực vật vào ao nuôi cua"
  ],
  "productIds": [],
  "sources": [
    "Trung tâm Khuyến nông Quốc gia — Kỹ thuật nuôi cua đồng thương phẩm an toàn sinh học",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Khuyến cáo quản lý môi trường và khắc phục sự cố nuôi cua đồng mùa nắng nóng",
    "Trường Thuỷ sản — Đại học Cần Thơ: Quản lý chất lượng nước và đất phèn trong nuôi trồng thuỷ sản nước ngọt"
  ]
}
```

#### 26. Bệnh viêm hạch thần kinh do virus herpes (AbHV / AVG) ở bào ngư
```json
{
  "id": "benh-viem-hach-than-kinh-virus-avg-bao-ngu",
  "name": "Bệnh viêm hạch thần kinh do virus herpes (AbHV / AVG) ở bào ngư",
  "agent": "Virus herpes bào ngư Haliotid herpesvirus 1 (AbHV — gây bệnh Abalone Viral Ganglioneuritis)",
  "group": "Virus",
  "species": ["bao-ngu"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus cực kỳ nguy hiểm nằm trong danh mục bắt buộc khai báo của Tổ chức Thú y Thế giới (WOAH), tấn công hệ thần kinh và hạch chân của bào ngư (bao gồm bào ngư chín lỗ Haliotis diversicolor nuôi tại Việt Nam), gây sưng miệng, mất lực bám và chết tới 90–100% đàn chỉ trong vài ngày.",
  "symptoms": [
    "Bào ngư đột ngột mất lực bám vào giá thể/thành lồng, dễ dàng bị rơi rụng xuống đáy lồng hoặc bể nuôi và không thể tự lật úp lại khi bị lật ngửa",
    "Phần miệng bào ngư sưng phồng nhô ra bất thường, rìa cơ chân (epipodium) co cứng, xoăn mép và sưng dày",
    "Cơ chân bào ngư cứng đơ hoặc co rúm bất thường, tiết nhiều dịch nhớt đục và ngừng ăn rong biển hoàn toàn",
    "Tỷ lệ chết tăng vọt đột ngột trong vòng 2–4 ngày, lan cực nhanh sang toàn bộ các bể hoặc lồng lân cận trong cùng nguồn nước"
  ],
  "causes": [
    "Nhập con giống hoặc bào ngư bố mẹ mang mầm virus AbHV chưa qua kiểm dịch an toàn sinh học",
    "Virus phát tán cực nhanh theo dòng nước biển lưu thông giữa các bể nuôi hoặc giữa các lồng nuôi đặt sát nhau",
    "Lây truyền gián tiếp qua dụng cụ nuôi, vợt, rổ nhựa, quần áo công nhân hoặc nguồn rong tươi thu hái từ vùng biển có dịch"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus AbHV; lập tức cách ly nghiêm ngặt khu vực bể/lồng có bào ngư rụng bám chết bất thường, đóng van xả thải để không phát tán virus ra vùng biển chung.",
    "Khai báo ngay với cơ quan thú y thuỷ sản địa phương và gửi mẫu bào ngư tươi lạnh (có hạch thần kinh) xét nghiệm PCR theo chuẩn WOAH.",
    "Với lô bào ngư xác định dương tính AbHV: tiến hành tiêu huỷ tập trung đúng quy trình an toàn sinh học, sát trùng triệt để nước, bể, lồng lưới và dụng cụ bằng hoá chất sát trùng được phép lưu hành rồi phơi khô hoàn toàn.",
    "Ngừng thả giống mới trong thời gian cách ly an toàn và kiểm tra sạch bệnh toàn bộ đàn bố mẹ, nguồn giống mới trước khi tái sản xuất."
  ],
  "prevention": [
    "Chỉ mua bào ngư giống và bố mẹ từ cơ sở sản xuất giống đã được kiểm dịch âm tính với virus AbHV",
    "Áp dụng hệ thống lọc tinh – tiệt trùng nước biển (UV/Ozone) cho trại giống và khu nuôi bể, tách riêng dụng cụ từng khu nuôi",
    "Không di chuyển bào ngư sống giữa các vùng nuôi khi chưa kiểm dịch và giữ khoảng cách hợp lý giữa các bè lồng trên biển"
  ],
  "productIds": [],
  "sources": [
    "WOAH (OIE) — Manual of Diagnostic Tests for Aquatic Animals (Chương Infection with Haliotid herpesvirus 1 / Abalone Viral Ganglioneuritis)",
    "FAO — Health Management and Biosecurity for Abalone Aquaculture",
    "Cục Thú y — Bộ NN&PTNT: Danh mục và hướng dẫn giám sát bệnh thuỷ sản nguy hiểm theo chuẩn WOAH"
  ]
}
```

#### 27. Hội chứng teo cơ chân (Withering Syndrome) ở bào ngư
```json
{
  "id": "hoi-chung-teo-chan-withering-bao-ngu",
  "name": "Hội chứng teo cơ chân (Withering Syndrome) ở bào ngư",
  "agent": "Vi khuẩn nội bào dạng Rickettsia (Candidatus Xenohaliotis californiensis)",
  "group": "Vi khuẩn",
  "species": ["bao-ngu"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh mạn tính nổi tiếng trên bào ngư thuộc danh mục quản lý của WOAH; vi khuẩn nội bào ký sinh và phá huỷ tế bào biểu mô ống tiêu hoá, khiến bào ngư không hấp thu được thức ăn, phải tự tiêu cơ chân để sống nên cơ thể teo tóp nghiêm trọng rồi chết hàng loạt khi nhiệt độ nước biển tăng cao.",
  "symptoms": [
    "Khối cơ chân bào ngư teo nhỏ, mỏng dẹt và co rút sâu vào trong lòng vỏ (nhìn rõ khoảng trống lớn giữa thịt và mép vỏ)",
    "Bào ngư bám rất yếu vào giá thể, dễ rơi rớt khi có sóng hoặc khi chạm nhẹ, di chuyển lờ đờ",
    "Bào ngư bỏ ăn rong biển kéo dài, tuyến tiêu hoá nhạt màu và teo nhỏ rõ rệt khi kiểm tra mô mềm",
    "Bệnh tiến triển âm ỉ nhiều tuần rồi gây chết tăng mạnh vào các tháng mùa hè khi nhiệt độ nước biển tăng cao"
  ],
  "causes": [
    "Bào ngư giống hoặc bố mẹ mang vi khuẩn nội bào Candidatus Xenohaliotis californiensis thải qua phân lây qua đường nước – tiêu hoá",
    "Nhiệt độ nước biển tăng cao vượt ngưỡng tối ưu của bào ngư kết hợp thiếu nguồn thức ăn rong biển tươi sạch kích hoạt bệnh bùng phát",
    "Mật độ nuôi quá dày trong lồng hoặc bể ít trao đổi nước làm mầm bệnh luân chuyển liên tục trong đàn"
  ],
  "protocol": [
    "Tách loại ngay các cá thể bào ngư teo cơ chân, bám yếu ra khỏi bể/lồng nuôi để giảm nguồn thải vi khuẩn qua phân.",
    "Thu mẫu mô ống tiêu hoá và tuyến tiêu hoá gửi phòng thí nghiệm thú y thuỷ sản xét nghiệm mô bệnh học/PCR xác định Candidatus Xenohaliotis californiensis.",
    "Cải thiện điều kiện nuôi: hạ nhiệt độ nước hoặc di chuyển lồng ra khu vực nước sâu mát, lưu thông tốt, giảm mật độ thả và cung cấp đầy đủ rong tươi sạch giàu dinh dưỡng.",
    "Tham vấn cơ quan thú y thuỷ sản về phương án xử lý hoặc tiêu huỷ ổ dịch nặng đúng quy định; tuyệt đối không tự ý dùng kháng sinh cấm theo Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Kiểm dịch nghiêm ngặt bào ngư giống và bố mẹ nhập mới, cách ly theo dõi trước khi đưa vào khu nuôi chính",
    "Lựa chọn vùng biển nuôi có nhiệt độ nước ổn định, dòng chảy tốt và đảm bảo nguồn rong tươi sạch quanh năm",
    "Vệ sinh định kỳ giá thể, lồng lưới để loại bỏ phân tích tụ và duy trì mật độ nuôi phù hợp"
  ],
  "productIds": [],
  "sources": [
    "WOAH (OIE) — Manual of Diagnostic Tests for Aquatic Animals (Chương Infection with Xenohaliotis californiensis)",
    "FAO — Abalone Farming and Disease Management (Withering Syndrome)",
    "Friedman C.S. et al. — Withering syndrome of abalone: pathology and management (Diseases of Aquatic Organisms)"
  ]
}
```

#### 28. Bệnh phồng rộp, rách cơ chân và rụng vỏ do Vibrio ở bào ngư
```json
{
  "id": "benh-phong-rop-loet-chan-vibrio-bao-ngu",
  "name": "Bệnh phồng rộp, rách cơ chân và rụng vỏ do Vibrio ở bào ngư",
  "agent": "Vi khuẩn Vibrio spp. (Vibrio harveyi, V. parahaemolyticus, V. alginolyticus, V. fluvialis)",
  "group": "Vi khuẩn",
  "species": ["bao-ngu"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn rất thường gặp trong nuôi bào ngư chín lỗ (Haliotis diversicolor) và bào ngư vành tai (H. asinina) tại Khánh Hoà, Ninh Thuận, Quảng Ninh; vi khuẩn Vibrio gây các mụn phồng rộp có dịch trên cơ chân, hoại tử lở loét khiến bào ngư mất lực bám, rụng khỏi vỏ và chết nhanh vào mùa nắng nóng hoặc sau mưa lớn.",
  "symptoms": [
    "Trên bề mặt cơ chân và rìa màng áo xuất hiện các nốt phồng rộp màu trắng đục chứa dịch lỏng hoặc vết loét đỏ sẫm, cơ chân rách nát",
    "Bào ngư tiết rất nhiều dịch nhớt đục có mùi tanh, co rút yếu ớt, mất sức bám rơi xuống đáy lồng hoặc đáy bể",
    "Trường hợp nặng cơ bám vỏ bị hoại tử đứt lìa khiến phần thịt rơi hẳn ra khỏi vỏ (hiện tượng rụng vỏ/tách vỏ)",
    "Hao hụt tăng mạnh sau các đợt mưa lớn làm giảm độ mặn đột ngột, nắng nóng kéo dài hoặc sau thao tác tách bào ngư san lồng gây rách cơ chân"
  ],
  "causes": [
    "Thao tác thu gom, phân cỡ hoặc tách bào ngư khỏi giá thể thô bạo làm rách cơ chân, mở cửa cho vi khuẩn Vibrio xâm nhập",
    "Thức ăn rong biển dư thừa bị thối rữa trong lồng hoặc đáy bể làm bùng phát mật độ Vibrio trong nước",
    "Độ mặn giảm đột ngột sau mưa lũ hoặc nhiệt độ nước biển quá cao làm bào ngư bị sốc, suy giảm miễn dịch"
  ],
  "protocol": [
    "Vớt bỏ ngay toàn bộ bào ngư chết, tách riêng cá thể có vết phồng rộp/loét chân khỏi lồng bể khoẻ và dọn sạch rong thừa thối rữa.",
    "Tăng cường trao đổi nước biển sạch, ổn định độ mặn và nhiệt độ (với nuôi lồng có thể hạ sâu lồng nuôi để tránh tầng nước mặt bị ngọt hoá sau mưa và nóng gắt).",
    "Vệ sinh, sát trùng giá thể và lồng lưới bằng sản phẩm sát trùng được phép lưu hành trong thuỷ sản; sử dụng chế phẩm vi sinh đối kháng Vibrio cho hệ thống nuôi bể.",
    "Gửi mẫu xác định chủng Vibrio tại cơ quan thú y thuỷ sản khi dịch lan rộng để có biện pháp xử lý phù hợp, tuyệt đối không dùng kháng sinh, hoá chất cấm theo Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Thao tác cực kỳ nhẹ nhàng khi phân cỡ, chuyển lồng (có thể dùng biện pháp gây tê nhẹ hoặc chuyển nguyên giá thể bám) để tuyệt đối không làm rách cơ chân bào ngư",
    "Cho ăn lượng rong biển tươi sạch vừa đủ, vệ sinh sạch thức ăn thừa và cặn phân dưới đáy lồng/bể định kỳ",
    "Tránh đặt lồng nuôi bào ngư gần cửa sông có độ mặn biến động mạnh vào mùa mưa bão"
  ],
  "productIds": [],
  "sources": [
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III — Nghiên cứu bệnh vi khuẩn Vibrio (bệnh phồng rộp cơ chân) trên bào ngư nuôi tại Khánh Hoà và miền Trung",
    "Trường Đại học Nha Trang — Tài liệu kỹ thuật sản xuất giống và nuôi thương phẩm bào ngư chín lỗ (Haliotis diversicolor)",
    "Nicolas J.L. et al. — Vibrio carchariae / Vibrio harveyi a pathogen of the abalone Haliotis tuberculata (Diseases of Aquatic Organisms)"
  ]
}
```

#### 29. Bệnh giun nhiều tơ đục vỏ (Polydora / bùn phồng vỏ) ở bào ngư
```json
{
  "id": "benh-giun-duc-vo-polydora-bao-ngu",
  "name": "Bệnh giun nhiều tơ đục vỏ (Polydora / bùn phồng vỏ) ở bào ngư",
  "agent": "Giun nhiều tơ đục vỏ (Polydora spp., Boccardia spp.) và bọt biển đục vỏ (Cliona spp.)",
  "group": "Ký sinh trùng",
  "species": ["bao-ngu"],
  "severity": "Trung bình",
  "summary": "Bệnh ký sinh vỏ rất phổ biến trên bào ngư nuôi lồng biển và bể dùng nước biển tự nhiên; giun nhiều tơ khoan các đường hầm và túi bùn xuyên sâu trong lớp xà cừ vỏ bào ngư, khiến vỏ sần sùi giòn nát, bào ngư phải tiêu tốn nhiều năng lượng tiết vỏ mới nên còi cọc, giảm giá trị thương phẩm và dễ chết khi vỏ bị thủng.",
  "symptoms": [
    "Mặt ngoài vỏ bào ngư xù xì, chi chít các lỗ khoan nhỏ li ti và đường rãnh mảnh, vỏ dày cộm dị hình hoặc giòn dễ vỡ nát khi chạm mạnh",
    "Mặt trong vỏ (lớp xà cừ) xuất hiện các vết phồng rộp màu nâu đen (túi bùn) do bào ngư phải tiết lớp vỏ mới che chắn đường hầm của giun",
    "Bào ngư gầy yếu, cơ chân mỏng, tốc độ tăng trưởng vỏ và trọng lượng thịt chậm rõ rệt so với đàn khoẻ",
    "Trường hợp nặng, giun đục xuyên thủng đến vị trí cơ bám vỏ làm bào ngư bị yếu, dễ rụng vỏ và chết rải rác"
  ],
  "causes": [
    "Nước biển cấp vào bể nuôi hoặc vùng biển đặt lồng nuôi giàu phù sa, nhiều bùn lơ lửng và không được lắng lọc kỹ ấu trùng giun nhiều tơ",
    "Lồng nuôi, giá thể lâu ngày không được vệ sinh, nhiều bùn lắng và sinh vật bám (hàu, hà) tạo nơi trú ngụ cho giun đục vỏ phát triển",
    "Nuôi bào ngư kéo dài trên một nền giá thể cố định ở mật độ dày, dòng chảy yếu"
  ],
  "protocol": [
    "Kiểm tra định kỳ bề mặt và mặt trong vỏ bào ngư; tách riêng các cá thể bị nhiễm nặng có vỏ giòn thủng để xử lý hoặc thu hoạch tỉa sớm.",
    "Vệ sinh định kỳ lồng lưới, cọ rửa bùn bám và sinh vật bám trên giá thể; với mô hình nuôi bể cần nâng cấp hệ thống lắng lọc tinh nguồn nước cấp.",
    "Áp dụng các biện pháp xử lý sinh học hoặc kỹ thuật kiểm soát giun bám vỏ an toàn (như phơi ẩm ngắn có kiểm soát hoặc phủ sáp/vệ sinh cơ học theo quy trình kỹ thuật của cơ quan chuyên môn thuỷ sản), tuyệt đối không dùng hoá chất diệt ký sinh thuộc danh mục cấm.",
    "Tăng cường dinh dưỡng (rong tươi chất lượng cao) giúp bào ngư khoẻ mạnh, tăng khả năng tái tạo lớp xà cừ bảo vệ."
  ],
  "prevention": [
    "Đặt lồng nuôi bào ngư ở vùng biển nước trong, xa khu vực nhiều phù sa bùn đáy và dòng chảy lưu thông tốt",
    "Lọc kỹ nguồn nước biển cấp cho trại giống và bể nuôi thương phẩm qua bể lọc cát và túi lọc mịn",
    "Định kỳ thay rửa lồng lưới, đảo giá thể và kiểm tra vỏ bào ngư mỗi tháng để phát hiện sớm dấu hiệu đục vỏ"
  ],
  "productIds": [],
  "sources": [
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III — Quy trình kỹ thuật nuôi bào ngư thương phẩm và phòng trị sinh vật đục vỏ",
    "FAO — Shell-boring Polychaetes (Polydora spp.) in Cultured Abalone and Bivalves",
    "Lleonart M. et al. — Treatment of mudworm (Polydora) infestations in farmed abalone (Aquaculture)"
  ]
}
```

#### 30. Bệnh virus hoại tử cấp tính (AVNV / OsHV-1) ở sò điệp
```json
{
  "id": "benh-virus-hoai-tu-cap-avnv-so-diep",
  "name": "Bệnh virus hoại tử cấp tính (AVNV / OsHV-1) ở sò điệp",
  "agent": "Virus hoại tử cấp tính nhuyễn thể AVNV (Acute Viral Necrosis Virus — biến thể thuộc nhóm Ostreid herpesvirus 1 / OsHV-1)",
  "group": "Virus",
  "species": ["so-diep"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus gây chết hàng loạt cực kỳ nghiêm trọng ở sò điệp nuôi treo lồng/dây ven biển (đặc biệt trên sò điệp quạt Chlamys nobilis và Chlamys farreri vào mùa hè nhiệt độ nước cao), gây hoại tử màng áo, tuyến tiêu hoá và cơ khép vỏ làm sò há miệng chết đồng loạt trong vòng một tuần.",
  "symptoms": [
    "Sò điệp phản ứng khép vỏ rất chậm khi chạm tay, sau đó há rộng hai mảnh vỏ và không tự khép lại được",
    "Mép màng áo co rút vào sâu trong vỏ, chuyển màu nhợt nhạt hoặc xám đục, tiết nhiều dịch nhầy bất thường",
    "Cơ khép vỏ (cồi sò) mềm nhão, mất độ đàn hồi và dễ bị tách rời khỏi mặt trong vỏ",
    "Tỷ lệ chết tăng đột ngột trên diện rộng vào các tháng nắng nóng (khi nhiệt độ nước biển tăng cao), để lại rất nhiều vỏ rỗng trong lồng treo"
  ],
  "causes": [
    "Con giống sò điệp mang mầm virus tiềm ẩn bùng phát mạnh khi nhiệt độ nước biển tăng vượt ngưỡng sinh lý của sò",
    "Mật độ treo lồng, dây nuôi quá dày trong vịnh kín ít trao đổi nước làm virus phát tán nhanh qua dòng nước",
    "Sò điệp bị suy yếu sau giai đoạn sinh sản mùa hè hoặc do biến động độ mặn sau mưa lớn"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus AVNV/OsHV-1 trên nhuyễn thể hai mảnh vỏ; nhanh chóng kiểm tra lồng nuôi, thu gom và loại bỏ ngay sò chết, vỏ rỗng lên bờ xử lý hợp vệ sinh (không đổ xuống biển ngay tại vùng nuôi).",
    "Thu mẫu sò điệp còn sống nhưng yếu gửi cơ quan thú y thuỷ sản xét nghiệm PCR để xác định tác nhân virus và phân biệt với sốc nhiệt hoặc nhiễm khuẩn Vibrio.",
    "Hạ sâu dây/lồng treo sò xuống tầng nước sâu mát hơn, san thưa mật độ nuôi và vệ sinh sạch sinh vật bám (hà, rong, bọt biển) trên lồng lưới để tăng lưu thông nước biển giàu oxy.",
    "Với lô sò điệp đã đạt kích cỡ thu hoạch trong vùng chớm dịch: cân nhắc thu hoạch sớm để giảm thiệt hại kinh tế."
  ],
  "prevention": [
    "Chọn nguồn sò điệp giống khoẻ mạnh, sạch bệnh từ trại giống uy tín có kiểm dịch; tránh vận chuyển giống từ vùng đang có dịch chết hàng loạt mùa hè",
    "Quy hoạch mật độ bè lồng hợp lý ở vùng biển thoáng, độ sâu đủ lớn để chủ động hạ lồng tránh nóng vào mùa hè",
    "Định kỳ vệ sinh lưới lồng, tránh thao tác gây sốc cơ học cho sò điệp vào những ngày nhiệt độ nước biển cao"
  ],
  "productIds": [],
  "sources": [
    "WOAH (OIE) — Manual of Diagnostic Tests for Aquatic Animals (Chương Infection with Ostreid herpesvirus 1 microvariants)",
    "Ren W. et al. — Acute viral necrosis virus (AVNV) associated with mass mortality of cultured scallop Chlamys farreri (Journal of General Virology / Aquaculture)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & FAO — Tài liệu quản lý sức khoẻ và dịch bệnh nhuyễn thể hai mảnh vỏ nuôi biển"
  ]
}
```

#### 31. Bệnh nhiễm vi khuẩn nội bào (RLO) và Vibrio gây tuột cơ khép vỏ ở sò điệp
```json
{
  "id": "benh-vi-khuan-noi-bao-rlo-so-diep",
  "name": "Bệnh nhiễm vi khuẩn nội bào (RLO) và Vibrio gây tuột cơ khép vỏ ở sò điệp",
  "agent": "Vi khuẩn nội bào dạng Rickettsia (Rickettsia-like Organisms — RLO) kết hợp vi khuẩn cơ hội Vibrio splendidus, V. pectenicida",
  "group": "Vi khuẩn",
  "species": ["so-diep"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn thường gặp ở sò điệp nuôi thương phẩm và giống lớn trên biển; vi khuẩn RLO ký sinh trong tế bào mang – tuyến tiêu hoá làm suy kiệt dần, kết hợp Vibrio tấn công gây đục hoại tử cơ khép vỏ (cồi sò) khiến sò há vỏ và chết rải rác đến hàng loạt.",
  "symptoms": [
    "Sò điệp gầy yếu, chậm lớn, phản xạ đóng vỏ yếu ớt khi nhấc lồng ra khỏi mặt nước",
    "Tách vỏ kiểm tra thấy cơ khép vỏ (cồi sò) xuất hiện vùng trắng đục mờ, mềm nhũn hoặc có ổ hoại tử vàng xám và dễ tuột khỏi vỏ",
    "Mang sò nhợt màu, sưng nề hoặc có vết xơ rách, tuyến tiêu hoá teo nhỏ chuyển màu nâu xỉn",
    "Vỏ sò có dấu hiệu ngừng phát triển vành sinh trưởng mới, tỷ lệ sò chết rỗng vỏ tăng dần khi môi trường nước ô nhiễm hoặc thời tiết giao mùa"
  ],
  "causes": [
    "Mật độ nuôi sò điệp quá dày trong lồng lưới làm tích tụ phân thải và giảm dòng chảy cung cấp vi tảo thức ăn tự nhiên",
    "Sinh vật bám phủ kín mắt lưới lồng (hàu, hà, rong) làm nước bên trong lồng bị tù đọng, thiếu oxy và tăng mật độ Vibrio",
    "Biến động nhiệt độ, độ mặn đột ngột sau mưa bão hoặc vận chuyển sò giống bị sốc làm bùng phát vi khuẩn nội bào RLO và Vibrio"
  ],
  "protocol": [
    "Nhanh chóng phân loại, loại bỏ toàn bộ sò chết và sò yếu há vỏ ra khỏi lồng nuôi, đưa lên bờ xử lý sạch sẽ để ngăn ô nhiễm vùng nuôi.",
    "Vệ sinh sạch sinh vật bám trên lồng lưới, thay lồng mắt lưới rộng hơn phù hợp cỡ sò và san thưa mật độ nuôi để tăng cường lưu thông dòng chảy.",
    "Di chuyển bè/lồng đến khu vực nước biển sạch, ổn định độ mặn và giàu nguồn vi tảo tự nhiên; gửi mẫu sò bệnh đến cơ quan thú y thuỷ sản kiểm tra mô bệnh học và phân lập vi khuẩn.",
    "Không sử dụng kháng sinh bừa bãi ngoài môi trường biển mở và tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Duy trì mật độ thả sò điệp vừa phải theo từng giai đoạn tăng trưởng và vệ sinh, thay lồng lưới định kỳ",
    "Chọn vị trí nuôi có dòng chảy lưu thông ổn định, xa cửa xả thải sinh hoạt và cửa sông có độ mặn hạ thấp mùa mưa",
    "Chọn nguồn giống khoẻ, đồng đều, thao tác nhẹ nhàng khi san thưa và vận chuyển giống"
  ],
  "productIds": [],
  "sources": [
    "FAO — Scallop Farming and Health Management (Rickettsia-like Organisms & Vibriosis in Scallops)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Đại học Nha Trang — Tài liệu kỹ thuật nuôi sò điệp (Chlamys nobilis) và phòng trị bệnh nhuyễn thể biển",
    "Getchell R.G. — Diseases and parasites of scallops (Scallops: Biology, Ecology and Aquaculture)"
  ]
}
```

#### 32. Bệnh ký sinh trùng tuyến tiêu hoá và giun đục vỏ gây gầy rỗng thịt ở vẹm xanh
```json
{
  "id": "benh-ky-sinh-trung-marteilia-perkinsus-vem-xanh",
  "name": "Bệnh ký sinh trùng tuyến tiêu hoá và giun đục vỏ gây gầy rỗng thịt ở vẹm xanh",
  "agent": "Đơn bào ký sinh nội tạng (Perkinsus spp., Marteilia spp.), giáp xác ký sinh ruột/mang (Mytilicola spp.) kết hợp giun nhiều tơ đục vỏ (Polydora spp.)",
  "group": "Ký sinh trùng",
  "species": ["vem-xanh"],
  "severity": "Trung bình",
  "summary": "Nhóm bệnh ký sinh trùng điển hình trên vẹm xanh (Perna viridis) nuôi dây, nuôi cọc tại vùng ven biển Việt Nam (Cần Giờ, Phú Yên, Khánh Hoà, Quảng Ninh); ký sinh trùng phá huỷ tuyến tiêu hoá và vỏ làm vẹm gầy rỗng thịt, đứt tơ bám rơi khỏi dây nuôi và chết rải rác vào mùa khô nắng nóng.",
  "symptoms": [
    "Vẹm xanh tách vỏ thấy phần thịt gầy mỏng, mềm nhũn, trong suốt (rỗng thịt) và tuyến tiêu hoá chuyển màu vàng nhạt thay vì nâu đậm béo chắc",
    "Bề mặt vỏ vẹm xù xì, có lỗ đục nhỏ và mặt trong vỏ xuất hiện mảng phồng bùn nâu đen; một số con vỏ giòn dễ vỡ",
    "Sợi tơ bám (byssus) của vẹm yếu và dễ đứt, khiến nhiều chùm vẹm rơi rụng khỏi dây treo hoặc cọc nuôi",
    "Vẹm phản ứng khép vỏ yếu, há vỏ chết rải rác tăng mạnh vào các đợt nắng nóng kéo dài hoặc khi độ mặn và độ đục biến động mạnh"
  ],
  "causes": [
    "Vùng nuôi vẹm xanh mật độ quá dày, dây treo đặt quá sát đáy bùn làm tích tụ nhiều mùn bã và ấu trùng ký sinh trùng",
    "Nuôi liên tục nhiều năm tại một bãi/vùng vịnh kín không có thời gian nghỉ cắt vụ khiến mầm ký sinh trùng tích luỹ dày đặc",
    "Nguồn nước vùng nuôi bị ô nhiễm hữu cơ hoặc nhiệt độ nước tăng cao làm suy giảm sức đề kháng tự nhiên của vẹm xanh"
  ],
  "protocol": [
    "Kiểm tra định kỳ tỷ lệ thịt và tình trạng vỏ trên các dây nuôi; thu dọn ngay các chùm vẹm chết, vỏ rỗng và bùn rác bám trên dây lên bờ xử lý.",
    "San thưa khoảng cách giữa các dây/cọc nuôi vẹm và nâng độ cao dây treo cách xa tầng bùn đáy để tăng lưu thông dòng chảy.",
    "Thu mẫu vẹm xanh yếu gửi cơ quan thú y thuỷ sản xét nghiệm xác định tác nhân ký sinh (Perkinsus/Marteilia/Polydora) nhằm có biện pháp quản lý vùng nuôi kịp thời.",
    "Nếu vẹm đã đạt kích cỡ thương phẩm ở vùng có tỷ lệ nhiễm tăng cao, tổ chức thu hoạch tỉa sớm và thực hiện luân canh hoặc cho bãi nuôi nghỉ giữa các vụ."
  ],
  "prevention": [
    "Quy hoạch mật độ bè dây, cọc nuôi vẹm xanh hợp lý tại vùng biển thoáng, lưu thông thuỷ triều tốt và xa đáy bùn ô nhiễm",
    "Thu gom con giống từ vùng biển sạch, không di chuyển giống từ vùng đang có dịch bệnh ký sinh trùng nhuyễn thể",
    "Vệ sinh định kỳ hệ thống dây treo, loại bỏ sinh vật bám cạnh tranh và để bãi nuôi nghỉ định kỳ giữa các vụ nuôi"
  ],
  "productIds": [],
  "sources": [
    "WOAH (OIE) — Manual of Diagnostic Tests for Aquatic Animals (Chương Diseases of Molluscs: Perkinsus & Marteilia)",
    "FAO — Bivalve Farming and Parasitic Diseases of Green Mussel (Perna viridis)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản II & III — Nghiên cứu kỹ thuật nuôi và đánh giá sức khoẻ vẹm xanh ven biển Việt Nam"
  ]
}
```

#### 33. Bệnh xuất huyết, lở loét da và chướng bụng do Aeromonas ở cá tầm
```json
{
  "id": "benh-xuat-huyet-lo-loet-aeromonas-ca-tam",
  "name": "Bệnh xuất huyết, lở loét da và chướng bụng do Aeromonas ở cá tầm",
  "agent": "Vi khuẩn Gram âm Aeromonas hydrophila, Aeromonas veronii và Aeromonas sobria",
  "group": "Vi khuẩn",
  "species": ["ca-tam"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn phổ biến và gây thiệt hại nặng nhất ở cá tầm nước lạnh nuôi bể nước chảy và lồng hồ chứa tại Lâm Đồng, Lào Cai (Sa Pa), Tây Nguyên; bệnh gây xuất huyết đỏ dữ dội vùng bụng, hậu môn, gốc vây, loét da sâu và chướng bụng tích dịch chết nhanh khi nhiệt độ nước tăng cao hoặc nước suối đục mùa mưa.",
  "symptoms": [
    "Mặt bụng, quanh miệng, gốc các vây và dọc khe giữa các hàng tấm xương giáp xuất hiện nhiều mảng xuất huyết đỏ tươi đến đỏ bầm",
    "Trên da xuất hiện các vết loét tròn nông đến sâu ăn vào cơ thịt, hậu môn sưng đỏ lồi ra và bụng phình to căng mềm",
    "Cá tầm giảm ăn hoặc bỏ ăn, bơi lờ đờ mất thăng bằng, hay nổi sát mặt nước, bơi ngửa bụng hoặc dạt về cuối dòng chảy",
    "Mổ khám thấy xoang bụng tích nhiều dịch vàng đục lẫn máu, gan sưng nhợt hoặc xuất huyết lấm tấm, ruột viêm đỏ không có thức ăn"
  ],
  "causes": [
    "Nhiệt độ nước nuôi cá tầm tăng cao vào mùa nắng (vượt trên 22–24°C) hoặc nước suối mùa mưa lũ bị đục phù sa làm cá stress mạnh",
    "Mật độ nuôi quá dày trong bể xi măng/lồng lưới gây cọ xát giữa các tấm xương giáp sắc nhọn của cá tầm tạo vết thương hở ngoài da",
    "Nền đáy bể tích tụ phân và thức ăn thừa không được xả đáy sạch hằng ngày làm mật độ vi khuẩn Aeromonas tăng cao"
  ],
  "protocol": [
    "Tách ngay cá tầm có dấu hiệu xuất huyết, loét da sang bể cách ly và vớt bỏ kịp thời cá chết để giảm mật độ mầm bệnh lây theo dòng nước chảy.",
    "Tăng cường lưu lượng nước sạch mát giàu oxy chảy qua bể, cọ rửa xả cặn đáy bể sạch sẽ và tạm giảm lượng thức ăn trong vài ngày đầu.",
    "Thu mẫu cá bệnh gửi phòng xét nghiệm thú y thuỷ sản phân lập vi khuẩn và làm kháng sinh đồ để lựa chọn hoạt chất được phép lưu hành phù hợp theo chỉ dẫn của cán bộ thú y; tuyệt đối không dùng kháng sinh, hoá chất cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Kết hợp sát trùng nhẹ môi trường bể bằng chế phẩm được phép và bổ sung Vitamin C, men tiêu hoá, sản phẩm hỗ trợ gan vào thức ăn giúp cá mau hồi phục."
  ],
  "prevention": [
    "Chọn địa điểm nuôi cá tầm có nguồn nước suối/hồ mát ổn định (tốt nhất 18–22°C), có bể lắng lọc giảm phù sa mùa mưa lũ",
    "Nuôi mật độ phù hợp, thao tác nhẹ nhàng khi phân cỡ để tránh các tấm xương giáp làm trầy xước da cá",
    "Vệ sinh đáy bể hằng ngày, sử dụng thức ăn công nghiệp chuyên dụng chất lượng cao và định kỳ bổ sung Vitamin C, chất tăng cường miễn dịch"
  ],
  "productIds": [],
  "sources": [
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I & III — Nghiên cứu bệnh vi khuẩn Aeromonas trên cá tầm nuôi tại Lào Cai, Lâm Đồng và Tây Nguyên",
    "FAO — Sturgeon Aquaculture: Health Management and Bacterial Diseases (Motile Aeromonas Septicemia)",
    "Cục Thú y — Bộ NN&PTNT: Hướng dẫn phòng chống dịch bệnh thuỷ sản nước lạnh"
  ]
}
```

#### 34. Bệnh liên cầu khuẩn (Streptococcus iniae) gây xuất huyết, cong thân ở cá tầm
```json
{
  "id": "benh-lien-cau-khuan-streptococcus-ca-tam",
  "name": "Bệnh liên cầu khuẩn (Streptococcus iniae) gây xuất huyết, cong thân ở cá tầm",
  "agent": "Vi khuẩn Gram dương Streptococcus iniae (và một số chủng Streptococcus spp.)",
  "group": "Vi khuẩn",
  "species": ["ca-tam"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn nguy hiểm đã được phân lập và ghi nhận gây chết hàng loạt trên cá tầm thương phẩm nuôi tại Lâm Đồng và một số vùng nuôi nước lạnh Việt Nam khi nhiệt độ nước tăng ấm; bệnh tấn công cả hệ thần kinh và nội tạng gây bơi xoay tròn, xuất huyết mắt – bụng và chết kéo dài khó dứt.",
  "symptoms": [
    "Cá tầm bơi bất thường: bơi xoáy tròn, nghiêng thân, cong vẹo cột sống từng cơn hoặc nằm ngửa bụng dưới đáy bể",
    "Mắt cá đục trắng, sưng lồi và xuất huyết quanh hốc mắt; quanh miệng, mang và mặt bụng có các đốm xuất huyết đỏ",
    "Bụng cá chướng nhẹ, hậu môn sưng đỏ; cá bỏ ăn hoàn toàn và phản ứng rất chậm chạp",
    "Mổ khám thấy não sung huyết đỏ, xoang bụng tích dịch lẫn máu, lá lách và thận sưng to bầm sậm, gan nhợt màu có chấm xuất huyết"
  ],
  "causes": [
    "Nhiệt độ nước nuôi tăng cao (trên 22–25°C) trong mùa nắng nóng làm vi khuẩn Streptococcus iniae phát triển mạnh và làm giảm sức đề kháng cá tầm",
    "Mật độ nuôi quá dày, hàm lượng oxy hoà tan thấp hoặc chất lượng nước đầu nguồn ô nhiễm hữu cơ",
    "Cá giống nhập hoặc chuyển vùng mang mầm bệnh tiềm ẩn kết hợp stress vận chuyển làm bùng phát ổ dịch"
  ],
  "protocol": [
    "Cách ly ngay bể hoặc lồng cá tầm có biểu hiện bơi xoay tròn, lồi mắt và vớt bỏ kịp thời cá chết xử lý hợp vệ sinh (không vứt ra suối/hồ).",
    "Lấy mẫu não, thận, lách cá bệnh gửi phòng xét nghiệm thú y thuỷ sản phân lập định danh vi khuẩn Gram dương và làm kháng sinh đồ để tránh dùng nhầm thuốc không hiệu quả.",
    "Tăng cường cấp nước mát giàu oxy, giảm mạnh lượng thức ăn và sát trùng dụng cụ, bể nuôi bằng hoạt chất được phép lưu hành.",
    "Chỉ sử dụng thuốc thú y thuỷ sản được phép lưu hành theo đúng kết quả kháng sinh đồ và chỉ dẫn của cán bộ thú y thuỷ sản, tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch và tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Kiểm soát nhiệt độ nước và duy trì oxy hoà tan luôn ở mức cao, đặc biệt trong mùa nắng nóng tại vùng nuôi Lâm Đồng và Tây Nguyên",
    "Giảm mật độ nuôi trước mùa nóng, tách riêng dụng cụ từng bể và định kỳ vệ sinh, sát trùng bể nuôi giữa các đợt",
    "Bổ sung định kỳ Vitamin C, beta-glucan và men tiêu hoá vào thức ăn để nâng cao miễn dịch tự nhiên cho đàn cá tầm"
  ],
  "productIds": [],
  "sources": [
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Đại học Nông Lâm TP.HCM — Nghiên cứu bệnh liên cầu khuẩn Streptococcus iniae trên cá tầm nuôi tại Lâm Đồng",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Tài liệu phòng trị bệnh cá nước lạnh (cá tầm, cá hồi vân)",
    "FAO — Streptococcosis in Cultured Sturgeon and Finfish"
  ]
}
```

#### 35. Bệnh virus Iridovirus (WSIV / Acipenserid Iridovirus) ở cá tầm giống
```json
{
  "id": "benh-virus-iridovirus-ca-tam",
  "name": "Bệnh virus Iridovirus (WSIV / Acipenserid Iridovirus) ở cá tầm giống",
  "agent": "Virus Iridovirus trên cá tầm (White Sturgeon Iridovirus — WSIV và các chủng Acipenserid Iridovirus)",
  "group": "Virus",
  "species": ["ca-tam"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus nguy hiểm đặc trưng ở giai đoạn cá tầm hương và cá tầm giống (kích cỡ nhỏ), tấn công trực tiếp biểu mô mang, da và cơ quan khứu giác khiến cá mất khả năng nhận diện mồi, suy kiệt gầy rộc, khó thở và có thể gây hao hụt rất cao trong các trại ương giống.",
  "symptoms": [
    "Cá tầm giống đột ngột ngừng bắt mồi, gầy tóp nhanh chóng (thân khẳng khiu, đầu to bất cân đối so với thân)",
    "Mang cá sưng phồng, nhợt màu hoặc chuyển màu hồng xám và tiết nhiều dịch nhầy làm cá thở gấp, tụ tập sát đầu nguồn nước chảy",
    "Trên da và vây có thể có mảng nhợt màu mất nhớt nhẹ, cá bơi lờ đờ mất định hướng rồi chìm nằm bẹp dưới đáy bể",
    "Tỷ lệ hao hụt tăng kéo dài nhiều tuần trong bể ương giống và không đáp ứng với các biện pháp xử lý vi khuẩn hay ký sinh trùng thông thường"
  ],
  "causes": [
    "Lây truyền dọc từ cá tầm bố mẹ mang virus sang trứng hoặc lây ngang qua nước từ lô cá tầm giống nhập khẩu/nhập trại chưa qua kiểm dịch",
    "Mật độ ương cá tầm giống quá dày, thao tác phân cỡ vận chuyển nhiều lần gây stress mạnh kích hoạt virus bùng phát",
    "Hệ thống cấp thoát nước chảy nối tiếp từ bể này sang bể khác khiến virus lan nhanh toàn trại ương"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus WSIV; lập tức cách ly hoàn toàn bể cá tầm giống nghi nhiễm, ngắt đường nước chảy nối tiếp sang các bể khác và dùng riêng dụng cụ.",
    "Lấy mẫu mang và da cá giống bệnh gửi phòng thí nghiệm thú y thuỷ sản xét nghiệm mô bệnh học và PCR khẳng định tác nhân virus.",
    "Giảm tối đa stress cho đàn cá: hạ mật độ ương, giữ nhiệt độ nước mát ổn định, đảm bảo hàm lượng oxy hoà tan cao và cho ăn thức ăn cỡ nhỏ giàu dinh dưỡng kết hợp Vitamin C, beta-glucan.",
    "Loại bỏ kịp thời cá chết, cá suy kiệt nặng để cắt nguồn virus phát tán; tổng vệ sinh, sát trùng kỹ toàn bộ bể và đường ống sau khi kết thúc đợt ương."
  ],
  "prevention": [
    "Chỉ nhập trứng thụ tinh và cá tầm giống từ cơ sở sạch bệnh có giấy kiểm dịch an toàn sinh học rõ ràng",
    "Thiết kế hệ thống cấp nước độc lập cho từng bể ương (tránh dùng nước xả của bể trên cấp cho bể dưới) và cách ly theo dõi lô giống mới nhập",
    "Quản lý mật độ ương vừa phải, giữ môi trường nước mát sạch ổn định và giảm thiểu thao tác gây stress cho cá tầm giống"
  ],
  "productIds": [],
  "sources": [
    "WOAH (OIE) & FAO — White Sturgeon Iridovirus Disease (WSIVD) and Viral Diseases of Cultured Sturgeons",
    "Hedrick R.P. et al. — White sturgeon iridovirus: pathology, transmission and control (Journal of Aquatic Animal Health)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Tài liệu quản lý an toàn sinh học trong sản xuất giống và nuôi cá tầm tại Việt Nam"
  ]
}
```

#### 36. Bệnh nấm thuỷ mi bám da, vây và mang ở cá tầm và cá hồi vân
```json
{
  "id": "benh-nam-thuy-mi-mang-da-ca-tam",
  "name": "Bệnh nấm thuỷ mi bám da, vây và mang ở cá tầm và cá hồi vân",
  "agent": "Nấm thuỷ sinh Saprolegnia parasitica và Saprolegnia spp. (nhóm Oomycetes)",
  "group": "Nấm",
  "species": ["ca-tam", "ca-hoi-van"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh nấm cực kỳ phổ biến trên cá tầm và cá hồi vân nuôi nước lạnh tại Sa Pa (Lào Cai) và Lâm Đồng, đặc biệt bùng phát mạnh vào mùa mưa lạnh hoặc ngay sau các đợt vận chuyển, phân cỡ, ép đẻ; sợi nấm mọc thành búi trắng xám ăn sâu vào da và tơ mang gây ngạt thở và mất cân bằng thẩm thấu.",
  "symptoms": [
    "Trên đầu, lưng, gốc vây, quanh vết trầy xước hoặc dọc các tấm xương giáp xuất hiện các búi sợi nấm trắng đục hoặc xám nâu mềm như bông gòn (rõ nhất khi cá ở trong nước)",
    "Ở trường hợp nặng, sợi nấm lan vào tơ mang tạo mảng bông trắng xám bám bùn khiến cá thở gấp, ngoi lên đầu nguồn nước chảy",
    "Vùng da dưới búi nấm bị hoại tử nhợt màu, bong nhớt hoặc tấy đỏ do bội nhiễm vi khuẩn",
    "Cá giảm ăn, tách đàn, bơi lờ đờ dạt về cuối bể/lồng và chết rải rác tăng nhanh khi nhiệt độ nước hạ thấp"
  ],
  "causes": [
    "Cá bị xây xước da, rách vây trong quá trình vận chuyển giống, phân cỡ, cân cá hoặc khi cá bố mẹ quẫy mạnh lúc sinh sản",
    "Nhiệt độ nước lạnh sâu kéo dài làm hệ miễn dịch da của cá suy yếu trong khi nấm Saprolegnia parasitica phát triển mạnh ở nước mát lạnh",
    "Trứng ung, cá chết hoặc chất hữu cơ tích tụ trong bể nuôi không được vớt bỏ kịp thời làm mật độ bào tử nấm trong nước tăng vọt"
  ],
  "protocol": [
    "Vớt bỏ ngay cá chết và tách riêng những cá thể bị nấm nặng để xử lý cách ly, tránh lây bào tử nấm ra toàn bể.",
    "Vệ sinh thật sạch đáy bể, lưới chắn rác và tăng cường lưu lượng nước sạch giàu oxy để loại bỏ cặn hữu cơ và bào tử nấm trôi nổi.",
    "Áp dụng biện pháp tắm nước muối sạch an toàn hoặc sử dụng chế phẩm sát trùng, kháng nấm được phép lưu hành trong thuỷ sản theo đúng hướng dẫn của cán bộ thú y thuỷ sản; tuyệt đối không dùng hoá chất diệt nấm thuộc danh mục cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Bổ sung Vitamin C, Vitamin E và chất tăng cường miễn dịch vào thức ăn giúp biểu mô da cá nhanh liền sẹo và hạn chế bội nhiễm vi khuẩn."
  ],
  "prevention": [
    "Thao tác thật nhẹ nhàng bằng vợt vải mềm khi phân cỡ, chuyển bể hoặc vận chuyển cá tầm, cá hồi vân để hạn chế tối đa trầy xước da",
    "Giữ bể nuôi luôn sạch cặn phân, vớt ngay cá yếu và trứng ung (trong trại ấp giống)",
    "Sát trùng kỹ bể và dụng cụ giữa các đợt nuôi và chủ động tắm dự phòng bằng nước muối sạch sau mỗi lần phân cỡ đàn cá"
  ],
  "productIds": [],
  "sources": [
    "FAO — Saprolegniasis in Coldwater Fish Aquaculture (Rainbow Trout & Sturgeon)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Quy trình kỹ thuật nuôi và phòng trị bệnh nấm thuỷ mi trên cá hồi vân, cá tầm tại Sa Pa và Lâm Đồng",
    "Bộ NN&PTNT — Thông tư 10/2016/TT-BNNPTNT về Danh mục thuốc thú y thuỷ sản được phép lưu hành, cấm sử dụng"
  ]
}
```

#### 37. Bệnh đỏ miệng đường ruột (ERM — Yersinia ruckeri) ở cá hồi vân và cá tầm
```json
{
  "id": "benh-nhot-mieng-do-yersinia-erm-ca-hoi-van",
  "name": "Bệnh đỏ miệng đường ruột (ERM — Yersinia ruckeri) ở cá hồi vân và cá tầm",
  "agent": "Vi khuẩn Gram âm Yersinia ruckeri (gây bệnh Enteric Redmouth Disease — ERM)",
  "group": "Vi khuẩn",
  "species": ["ca-hoi-van", "ca-tam"],
  "severity": "Rất nguy hiểm",
  "summary": "Một trong những bệnh vi khuẩn kinh điển và gây thiệt hại nặng nhất ở cá hồi vân (và có thể lây sang cá tầm) nuôi tại Sa Pa (Lào Cai) và Lâm Đồng; đặc trưng bởi hiện tượng xuất huyết đỏ quanh khoang miệng, hàm dưới, nắp mang, mắt lồi và xuất huyết lan toả đường ruột.",
  "symptoms": [
    "Quanh viền miệng, hàm dưới, vòm họng, lưỡi và gốc vây xuất hiện các mảng xuất huyết màu đỏ tươi rất rõ (dấu hiệu đỏ miệng đặc trưng)",
    "Thân cá chuyển màu sẫm đen bất thường, cá bơi lờ đờ tách đàn sát mặt nước hoặc dạt về cuối bể",
    "Một hoặc cả hai mắt bị lồi, xuất huyết trong hốc mắt; bụng có thể chướng nhẹ và hậu môn sưng đỏ",
    "Mổ khám thấy ruột viêm đỏ chứa dịch nhầy vàng đục, lá lách sưng to đen sậm, các cơ quan nội tạng và mỡ quanh ruột có nhiều chấm xuất huyết"
  ],
  "causes": [
    "Cá giống mang vi khuẩn Yersinia ruckeri tiềm ẩn từ trại giống (thể mang trùng không triệu chứng ở ruột) bùng phát khi gặp stress",
    "Nhiệt độ nước tăng ấm (15–20°C), mật độ nuôi quá dày, oxy thấp hoặc nước suối đục phù sa mùa mưa",
    "Thao tác phân cỡ, vận chuyển gây stress kéo dài và nguồn nước chảy liên thông giữa các bể làm bệnh lây lan nhanh"
  ],
  "protocol": [
    "Lập tức tách ly bể cá hồi vân/cá tầm có dấu hiệu đỏ miệng, đen thân; vớt bỏ ngay cá chết xử lý hợp vệ sinh để ngăn vi khuẩn phát tán theo dòng nước.",
    "Thu mẫu thận, lách cá bệnh gửi phòng xét nghiệm thú y thuỷ sản phân lập Yersinia ruckeri và làm kháng sinh đồ (do nhiều chủng có khả năng kháng thuốc).",
    "Tăng cường dòng nước sạch mát giàu oxy, giảm mạnh lượng thức ăn và vệ sinh sát trùng dụng cụ, lưới chắn bằng sản phẩm sát trùng được phép lưu hành.",
    "Thực hiện điều trị theo đúng phác đồ và chỉ dẫn của cán bộ thú y thuỷ sản bằng thuốc thú y được phép lưu hành, tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch và tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Chọn cá hồi vân, cá tầm giống sạch bệnh từ cơ sở uy tín; áp dụng tiêm/ngâm vắc-xin phòng bệnh đỏ miệng ERM (nếu có sẵn nguồn vắc-xin được phép lưu hành tại Việt Nam)",
    "Duy trì nhiệt độ nước mát ổn định, oxy hoà tan cao, mật độ nuôi hợp lý và lắng lọc sạch nước suối mùa mưa lũ",
    "Tách riêng dụng cụ cho từng bể và định kỳ bổ sung Vitamin C, men tiêu hoá hỗ trợ đường ruột"
  ],
  "productIds": [],
  "sources": [
    "FAO — Enteric Redmouth Disease (Yersiniosis) in Rainbow Trout Aquaculture",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Báo cáo nghiên cứu và hướng dẫn phòng trị bệnh vi khuẩn trên cá hồi vân tại Lào Cai, Lâm Đồng",
    "Kumar G. et al. — Yersinia ruckeri, the causative agent of enteric redmouth disease in fish (Veterinary Research)"
  ]
}
```

#### 38. Bệnh nước lạnh (Flavobacterium psychrophilum — BCWD/RTFS) ở cá hồi vân
```json
{
  "id": "benh-nhot-nuoc-lanh-flavobacterium-ca-hoi-van",
  "name": "Bệnh nước lạnh (Flavobacterium psychrophilum — BCWD/RTFS) ở cá hồi vân",
  "agent": "Vi khuẩn dạng sợi Gram âm Flavobacterium psychrophilum (gây Bacterial Coldwater Disease / Rainbow Trout Fry Syndrome)",
  "group": "Vi khuẩn",
  "species": ["ca-hoi-van"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn đặc thù xảy ra ngay cả khi nước rất lạnh (4–15°C) tại các trại ấp giống và vùng nuôi cá hồi vân ở Sa Pa (Lào Cai), Sơn La, Lâm Đồng; bệnh gây ăn mòn cụt cuống đuôi, loét lưng sâu ở cá giống và gây sưng to lá lách, thiếu máu chết hàng loạt ở cá hương mới tập ăn.",
  "symptoms": [
    "Ở cá hồi vân giống và cá lớn: vùng cuống đuôi hoặc gốc vây lưng chuyển trắng đục, ăn mòn hoại tử thành vết loét sâu màu xám vàng làm cụt dần vây đuôi (bệnh thối cuống đuôi)",
    "Ở cá bột, cá hương mới tập ăn: thân cá chuyển đen sậm, bụng chướng nhẹ, mắt lồi, mang trắng bệch do thiếu máu và bơi xoắn lờ đờ",
    "Mổ khám cá hương thấy lá lách sưng phồng rất to màu đỏ sậm, gan nhợt màu",
    "Bệnh bùng phát ngay giữa mùa đông hoặc đầu xuân khi nhiệt độ nước rất mát lạnh, gây tỷ lệ chết rất cao ở giai đoạn cá giống nhỏ"
  ],
  "causes": [
    "Lây truyền từ cá bố mẹ (trong hoặc trên bề mặt trứng thụ tinh không được sát trùng kỹ) và lây ngang nhanh qua nước bể ương",
    "Nhiệt độ nước lạnh (dưới 15°C) kết hợp mật độ ương quá dày và nền bể có nhiều cặn thức ăn thừa",
    "Cá giống bị xây xước da, cắn đuôi nhau do phân cỡ không đều hoặc thao tác kéo lưới thô bạo"
  ],
  "protocol": [
    "Cách ly ngay bể cá hương/cá giống có biểu hiện thối cuống đuôi hoặc đen thân sưng lách; thu vớt kịp thời cá chết và cá loét nặng.",
    "Lấy mẫu mô vết loét và lách gửi phòng xét nghiệm thú y thuỷ sản định danh Flavobacterium psychrophilum và làm kháng sinh đồ.",
    "Cải thiện tức thì vệ sinh bể ương: xả sạch cặn phân, thức ăn thừa hằng ngày, san thưa mật độ và tăng cường dòng nước sạch đã lọc tinh.",
    "Áp dụng sát trùng nước/xử lý vi khuẩn bằng sản phẩm được phép lưu hành theo đúng chỉ dẫn của cán bộ thú y thuỷ sản; tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Nhập trứng cá hồi vân có mắt sạch bệnh và thực hiện sát trùng bề mặt trứng đúng quy trình kỹ thuật trước khi ấp",
    "Thường xuyên phân cỡ cá giống đồng đều để tránh hiện tượng cắn đuôi gây vết thương hở",
    "Giữ bể ương thật sạch sẽ, sát trùng kỹ dụng cụ và bổ sung Vitamin C, chất tăng cường miễn dịch trong suốt mùa lạnh"
  ],
  "productIds": [],
  "sources": [
    "FAO — Rainbow Trout Fry Syndrome (RTFS) and Bacterial Coldwater Disease (Flavobacterium psychrophilum)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Kỹ thuật sản xuất giống và phòng trị bệnh cá hồi vân (Oncorhynchus mykiss) tại miền núi phía Bắc và Tây Nguyên",
    "Nematollahi A. et al. — Flavobacterium psychrophilum infections in salmonid fish (Journal of Fish Diseases)"
  ]
}
```

#### 39. Bệnh u nhọt, xuất huyết cơ (Furunculosis — Aeromonas salmonicida) ở cá hồi vân
```json
{
  "id": "benh-u-nhot-aeromonas-salmonicida-ca-hoi-van",
  "name": "Bệnh u nhọt, xuất huyết cơ (Furunculosis — Aeromonas salmonicida) ở cá hồi vân",
  "agent": "Vi khuẩn Gram âm không di động Aeromonas salmonicida",
  "group": "Vi khuẩn",
  "species": ["ca-hoi-van"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn kinh điển của họ cá hồi (Salmonidae), gây ra các khối u nhọt phồng mềm chứa dịch máu mủ trong cơ lưng và hai bên thân (Furunculosis) hoặc thể nhiễm khuẩn huyết cấp tính làm cá hồi vân bỏ ăn và chết hàng loạt khi nước ấm lên vào cuối xuân – mùa hè.",
  "symptoms": [
    "Trên lưng và hai bên thân cá hồi vân nổi lên các khối u nhọt (áp-xe) phồng mềm màu đỏ sẫm; khi vỡ ra tạo thành vết loét sâu chứa dịch máu lẫn mủ đặc màu hồng nâu",
    "Gốc các vây (đặc biệt vây ngực và vây bụng) xuất huyết đỏ, da thân chuyển màu tối sẫm",
    "Ở thể cấp tính: cá bỏ ăn đột ngột, bơi lờ đờ tụ cuối bể và chết nhanh đôi khi chưa kịp hình thành u nhọt rõ ngoài da",
    "Mổ khám thấy lá lách sưng to đỏ thẫm, thận mềm nhũn, thành bụng và ruột có nhiều chấm xuất huyết đỏ"
  ],
  "causes": [
    "Nguồn cá hồi vân giống mang vi khuẩn tiềm ẩn (thể ẩn không triệu chứng) phát bệnh khi nhiệt độ nước tăng lên vùng ấm (16–20°C)",
    "Stress do mật độ nuôi quá dày, oxy hoà tan sụt giảm, phân cỡ hoặc nước suối đầu nguồn bị ô nhiễm hữu cơ",
    "Bệnh lây truyền rất nhanh qua nước, phân cá bệnh, dịch mủ vỡ ra từ u nhọt và dụng cụ nuôi dùng chung"
  ],
  "protocol": [
    "Cách ly ngay bể cá hồi vân có u nhọt hoặc chết đột ngột, vớt bỏ ngay cá chết và cá vỡ nhọt nặng để cắt nguồn vi khuẩn phóng thích vào dòng nước.",
    "Gửi mẫu thận, lách và dịch u nhọt đến phòng xét nghiệm thú y thuỷ sản phân lập định danh Aeromonas salmonicida và thực hiện kháng sinh đồ.",
    "Tăng cường lưu lượng nước sạch mát giàu oxy, giảm lượng thức ăn, hạ mật độ bể nuôi và sát trùng toàn bộ vợt, dụng cụ bằng chất sát trùng được phép lưu hành.",
    "Điều trị theo đúng hướng dẫn của cán bộ thú y thuỷ sản bằng thuốc thú y được phép lưu hành, đảm bảo thời gian ngưng thuốc và tuyệt đối không dùng kháng sinh cấm theo Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Chỉ mua trứng và cá giống từ cơ sở sản xuất giống sạch bệnh có kiểm dịch, cách ly theo dõi đàn giống mới nhập",
    "Duy trì nhiệt độ nước mát ổn định, oxy cao và mật độ nuôi hợp lý nhất là vào giai đoạn chuyển mùa ấm",
    "Định kỳ vệ sinh, sát trùng bể nuôi, phơi khô bể giữa các vụ và áp dụng tiêm phòng vắc-xin Furunculosis (nếu được cung cấp hợp pháp)"
  ],
  "productIds": [],
  "sources": [
    "FAO — Furunculosis (Aeromonas salmonicida) in Salmonid Aquaculture",
    "Roberts R.J. — Fish Pathology (Chương Bacterial Diseases of Coldwater Fish — Furunculosis)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Sổ tay phòng trị bệnh cá hồi vân nuôi tại Sa Pa và Lâm Đồng"
  ]
}
```

#### 40. Bệnh hoại tử cơ quan tạo máu và tuyến tuỵ truyền nhiễm (IHN / IPN) ở cá hồi vân
```json
{
  "id": "benh-hoai-tu-tao-mau-truyen-nhiem-ihn-ipn-ca-hoi-van",
  "name": "Bệnh hoại tử cơ quan tạo máu và tuyến tuỵ truyền nhiễm (IHN / IPN) ở cá hồi vân",
  "agent": "Virus Infectious Hematopoietic Necrosis Virus (IHNV — họ Rhabdoviridae) và Infectious Pancreatic Necrosis Virus (IPNV — họ Birnaviridae)",
  "group": "Virus",
  "species": ["ca-hoi-van"],
  "severity": "Rất nguy hiểm",
  "summary": "Hai bệnh virus cực kỳ nguy hiểm ở cá hồi vân (trong đó IHN nằm trong danh mục bắt buộc khai báo của WOAH); bệnh tấn công mạnh nhất ở giai đoạn cá bột, cá hương và cá giống mới nhập trứng ấp nở tại Sa Pa, Lâm Đồng, gây bơi xoắn, phân nhầy trắng, xuất huyết nội tạng và tỷ lệ chết có thể lên tới 80–100%.",
  "symptoms": [
    "Cá hồi vân hương/giống chuyển màu đen sậm toàn thân, bụng phình chướng, mắt lồi rõ và thường kéo theo sợi phân nhầy màu trắng đục dài ở lỗ hậu môn",
    "Cá bơi lờ đờ rồi bất ngờ lao vọt và xoay tròn (bơi xoắn nút chai) mất thăng bằng trước khi kiệt sức chìm đáy",
    "Mang cá trắng bệch do thiếu máu nặng; có thể thấy các chấm xuất huyết đỏ ở gốc vây, quanh miệng và vùng túi noãn hoàng (ở cá bột)",
    "Mổ khám thấy gan, thận nhợt màu, dạ dày và ruột trống thức ăn chứa đầy dịch nhầy trắng đục, có chấm xuất huyết quanh tuyến tuỵ và mỡ nội tạng"
  ],
  "causes": [
    "Lây truyền dọc qua trứng cá hồi vân nhập khẩu từ các cơ sở giống không đạt chuẩn sạch bệnh (SPF) hoặc không kiểm dịch chặt",
    "Lây truyền ngang rất nhanh qua nguồn nước chảy liên thông, dụng cụ dùng chung và cá lớn sống sót mang virus suốt đời",
    "Nhiệt độ nước lạnh tối ưu cho virus (8–15°C) kết hợp stress mật độ cao trong bể ương làm dịch bùng phát dữ dội"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus IHNV và IPNV; lập tức phong toả cách ly hoàn toàn bể ấp/bể ương nghi nhiễm và không xả nước thải chưa khử trùng ra sông suối tự nhiên.",
    "Khai báo và gửi mẫu cá tươi lạnh ngay cho cơ quan thú y thuỷ sản xét nghiệm RT-PCR khẳng định tác nhân virus theo quy trình chuẩn WOAH.",
    "Với lô cá hương, cá giống xác định dương tính nặng: tiến hành tiêu huỷ tập trung theo quy định của cơ quan thú y, khử trùng toàn bộ bể, đường ống, lưới vợt bằng hoá chất sát trùng được phép lưu hành và phơi khô trống chuồng.",
    "Đối với các bể chưa nhiễm trong cùng trại: cắt hoàn toàn nguồn nước chung, dùng dụng cụ riêng, giảm mật độ và tăng cường dinh dưỡng miễn dịch."
  ],
  "prevention": [
    "Bắt buộc nhập trứng cá hồi vân có mắt từ các trại giống nước ngoài hoặc trong nước có chứng nhận sạch bệnh (SPF) âm tính với IHNV, IPNV, VHSV và qua kiểm dịch đầy đủ của Cục Thú y",
    "Thực hiện nghiêm quy trình sát trùng bề mặt trứng khi nhập về trại ấp và dùng nguồn nước cấp sạch đã qua xử lý UV cho khu ấp nở – ương giống",
    "Tuyệt đối không nuôi chung cá giống mới với cá lớn nhiều lứa tuổi trên cùng một nguồn nước chảy nối tiếp"
  ],
  "productIds": [],
  "sources": [
    "WOAH (OIE) — Manual of Diagnostic Tests for Aquatic Animals (Chương Infection with Infectious Haematopoietic Necrosis Virus)",
    "Cục Thú y — Bộ NN&PTNT: Quy định kiểm dịch trứng và cá hồi vân giống nhập khẩu phòng bệnh IHN, IPN",
    "FAO — Viral Diseases of Rainbow Trout (IHNV and IPNV Biosecurity Guidelines)"
  ]
}
```


#### 41. Bệnh xuất huyết, lở loét thân và thối vây do vi khuẩn ở cá thát lát
```json
{
  "id": "benh-xuat-huyet-lo-loet-vi-khuan-ca-that-lat",
  "name": "Bệnh xuất huyết, lở loét thân và thối vây do vi khuẩn ở cá thát lát",
  "agent": "Vi khuẩn Gram âm Aeromonas hydrophila, Aeromonas veronii và Pseudomonas spp.",
  "group": "Vi khuẩn",
  "species": ["ca-that-lat"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn rất thường gặp ở cá thát lát cườm (Chitala ornata) và cá thát lát đồng (Notopterus notopterus) nuôi ao, vèo tại Hậu Giang, Cần Thơ và ĐBSCL; cá xuất huyết đỏ dọc thân, tróc vảy lở loét ăn sâu cơ thịt và rách cụt dải vây hậu môn dài đặc trưng.",
  "symptoms": [
    "Trên hai bên thân, vùng bụng, nắp mang và gốc dải vây hậu môn xuất hiện nhiều đốm hoặc mảng xuất huyết đỏ tươi đến đỏ bầm",
    "Vảy nhỏ trên thân bong tróc từng mảng, hình thành các vết loét tròn nông đến sâu lộ cơ thịt đỏ; dải vây hậu môn và vây đuôi bị rách xơ, trắng rìa rồi mòn cụt",
    "Cá thát lát giảm ăn hoặc bỏ ăn, màu thân sậm tối hoặc loang lổ nhợt nhạt, bơi lờ đờ dạt mé bờ hoặc treo mình sát mặt nước",
    "Mổ khám thấy gan xuất huyết hoặc nhạt màu, xoang bụng có thể tích dịch hồng nhạt, ruột viêm đỏ ít thức ăn"
  ],
  "causes": [
    "Cá thát lát bị xây xước da trong quá trình đánh bắt, vận chuyển giống hoặc cắn rỉa nhau khi nuôi mật độ dày thiếu thức ăn",
    "Cho ăn cá tạp ươn hoặc thức ăn dư thừa làm đáy ao, vèo tích tụ hữu cơ, sinh khí độc NH3/H2S và bùng phát vi khuẩn Aeromonas",
    "Thời tiết giao mùa nắng mưa thất thường, nhiệt độ và pH nước ao dao động mạnh làm cá suy giảm sức đề kháng"
  ],
  "protocol": [
    "Vớt bỏ ngay cá chết và tách riêng cá loét nặng khỏi ao/vèo để hạn chế phát tán vi khuẩn; tạm giảm lượng thức ăn xuống mức thấp.",
    "Cải thiện môi trường nước: thay một phần nước sạch đã ổn định pH, tăng cường sục khí và sát trùng nước ao/vèo bằng sản phẩm sát trùng được phép lưu hành trong thuỷ sản.",
    "Thu mẫu cá bệnh gửi phòng xét nghiệm thú y thuỷ sản phân lập vi khuẩn và làm kháng sinh đồ để lựa chọn thuốc thú y được phép lưu hành phù hợp theo chỉ dẫn của cán bộ thú y; tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Kết hợp trộn Vitamin C, men tiêu hoá và chế phẩm hỗ trợ gan vào thức ăn giúp cá nhanh liền vết loét và phục hồi sức ăn."
  ],
  "prevention": [
    "Chọn cá thát lát giống khoẻ mạnh, đồng cỡ, thao tác nhẹ nhàng bằng vợt mịn khi thả nuôi để tránh tróc vảy xây xước da",
    "Quản lý tốt nguồn thức ăn (ưu tiên thức ăn viên công nghiệp chuyên dụng chất lượng cao thay thế dần cá tạp), tránh dư thừa làm bẩn đáy ao",
    "Định kỳ sử dụng vi sinh xử lý đáy ao, ổn định pH và bổ sung Vitamin C vào các thời điểm giao mùa"
  ],
  "productIds": [],
  "sources": [
    "Trường Thuỷ sản — Đại học Cần Thơ: Nghiên cứu đặc điểm bệnh học và vi khuẩn gây bệnh trên cá thát lát cườm (Chitala ornata) nuôi tại Hậu Giang và ĐBSCL",
    "Trung tâm Khuyến nông Quốc gia — Quy trình kỹ thuật nuôi thương phẩm cá thát lát cườm an toàn sinh học",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản II — Tài liệu phòng trị bệnh cá nước ngọt đặc sản ĐBSCL"
  ]
}
```

#### 42. Bệnh gan thận mủ (đốm trắng nội tạng) ở cá thát lát
```json
{
  "id": "benh-gan-than-mu-edwardsiella-ca-that-lat",
  "name": "Bệnh gan thận mủ (đốm trắng nội tạng) ở cá thát lát",
  "agent": "Vi khuẩn Gram âm Edwardsiella ictaluri và Edwardsiella tarda",
  "group": "Vi khuẩn",
  "species": ["ca-that-lat"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn nội tạng nguy hiểm trên cá thát lát nuôi thâm canh ao đất và vèo tại ĐBSCL; bên ngoài cá thường ít dấu hiệu loét rõ ở giai đoạn đầu nhưng bên trong gan, thận và lá lách chi chít các đốm trắng hoại tử như mủ, gây chết rải rác tăng nhanh vào mùa mưa lũ và mùa lạnh.",
  "symptoms": [
    "Cá thát lát bỏ ăn đột ngột, màu da sậm tối hoặc nhợt nhạt bất thường, hay bơi lờ đờ đơn lẻ sát mặt nước hoặc tấp góc ao/vèo",
    "Bên ngoài thân ít vết loét rõ (đôi khi có chấm xuất huyết nhẹ ở gốc vây, hậu môn hoặc bụng hơi chướng nhẹ)",
    "Mổ khám thấy trên gan, thận và lá lách xuất hiện rất nhiều đốm trắng nhỏ kích thước 0,5–2 mm dạng ổ mủ hoại tử rất đặc trưng",
    "Gan cá sưng nhạt màu, thận và lách sưng to bở nát; cá chết rải rác mỗi ngày rồi tăng vọt nếu không phát hiện mổ khám sớm"
  ],
  "causes": [
    "Mầm bệnh Edwardsiella tồn lưu trong bùn đáy ao hoặc lây từ nguồn nước sông, ao nuôi cá tra/cá da trơn lân cận trong vùng",
    "Mùa mưa và giai đoạn chuyển lạnh (nhiệt độ nước dao động khoảng 24–28°C) là điều kiện tối ưu cho vi khuẩn Edwardsiella phát triển mạnh",
    "Mật độ nuôi cao, nước ao giàu hữu cơ và cá bị stress môi trường kéo dài làm bùng phát ổ dịch"
  ],
  "protocol": [
    "Ngưng cho ăn hoặc giảm mạnh lượng thức ăn ngay khi phát hiện đốm trắng trên gan, thận, lách qua mổ khám; vớt sạch cá chết mỗi ngày mang lên bờ xử lý hợp vệ sinh.",
    "Lấy mẫu gan, thận cá bệnh gửi phòng xét nghiệm thú y thuỷ sản định danh chính xác Edwardsiella và làm kháng sinh đồ để tránh điều trị sai thuốc.",
    "Xử lý sát trùng môi trường nước ao bằng sản phẩm sát trùng được phép lưu hành, đồng thời thay dần nước sạch và tăng cường sục khí.",
    "Áp dụng phác đồ xử lý bằng thuốc thú y được phép lưu hành đúng theo kết quả kháng sinh đồ và chỉ dẫn của cán bộ thú y thuỷ sản, kết hợp bổ sung Vitamin C, chất bổ gan và tuân thủ nghiêm Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Cải tạo, vét bùn đáy, bón vôi phơi ao kỹ giữa các vụ nuôi và xử lý nước cấp qua ao lắng trước khi đưa vào ao nuôi cá thát lát",
    "Giảm mật độ nuôi vừa phải, tăng cường kiểm tra mổ khám định kỳ cá yếu để phát hiện bệnh thật sớm",
    "Bổ sung định kỳ Vitamin C, beta-glucan và sản phẩm hỗ trợ chức năng gan thận trước và trong mùa mưa lạnh"
  ],
  "productIds": [],
  "sources": [
    "Trường Thuỷ sản — Đại học Cần Thơ: Báo cáo phân lập vi khuẩn Edwardsiella gây bệnh gan thận mủ trên cá thát lát cườm (Chitala ornata) tại ĐBSCL",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản II — Tài liệu phòng trị bệnh gan thận mủ trên cá nuôi nước ngọt",
    "Cục Thú y — Bộ NN&PTNT: Hướng dẫn giám sát và phòng chống bệnh thuỷ sản nước ngọt"
  ]
}
```

#### 43. Bệnh ký sinh trùng ngoài da và mang (sán lá đơn chủ, trùng bánh xe, trùng mỏ neo) ở cá thát lát
```json
{
  "id": "benh-ky-sinh-trung-mang-da-ca-that-lat",
  "name": "Bệnh ký sinh trùng ngoài da và mang (sán lá đơn chủ, trùng bánh xe, trùng mỏ neo) ở cá thát lát",
  "agent": "Sán lá đơn chủ (Dactylogyrus spp., Gyrodactylus spp.), trùng bánh xe (Trichodina spp.) và giáp xác ký sinh (Lernaea spp., Argulus spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-that-lat"],
  "severity": "Trung bình",
  "summary": "Nhóm bệnh ngoại ký sinh trùng rất phổ biến ở giai đoạn ương cá thát lát giống và nuôi thương phẩm trong vèo/ao ít thay nước; ký sinh trùng phá huỷ tơ mang, kích thích tiết nhớt dày đặc và tạo các vết thương hở trên da dẫn đến bội nhiễm vi khuẩn xuất huyết lở loét.",
  "symptoms": [
    "Cá thát lát ngứa ngáy bất thường, bơi giật cục, thường xuyên phóng nhảy lên mặt nước hoặc cọ mình mạnh vào thành vèo, cọc tre",
    "Da cá tiết lớp nhớt trắng đục dày, mất vẻ sáng bóng; trên da và gốc vây có thể nhìn thấy bằng mắt thường sợi trùng mỏ neo mảnh hoặc rận cá hình đĩa bám hút máu",
    "Mang cá sưng phồng, nhợt màu, phủ nhiều dịch nhầy và cặn bẩn khiến cá thường xuyên nổi đầu đớp khí mạnh hơn bình thường",
    "Cá giống giảm ăn, gầy yếu, chậm lớn và chết rải rác tăng dần khi mật độ ký sinh trùng bám dày trên mang"
  ],
  "causes": [
    "Nguồn nước sông rạch cấp thẳng vào ao/vèo nuôi không qua lắng lọc mang theo ấu trùng ký sinh trùng và cá tạp hoang dã",
    "Mật độ ương cá thát lát giống quá dày, lưới vèo đóng rong nhớt và bùn đáy giàu hữu cơ tạo môi trường thuận lợi cho ký sinh trùng sinh sôi",
    "Thời điểm giao mùa mát mẻ hoặc sau các đợt mưa đầu mùa làm trùng bánh xe và sán lá đơn chủ phát triển mạnh"
  ],
  "protocol": [
    "Lấy mẫu nhớt da và tơ mang cá kiểm tra dưới kính hiển vi để xác định đúng nhóm ký sinh trùng chủ đạo (đơn bào, sán lá đơn chủ hay giáp xác) nhằm chọn hướng xử lý chính xác.",
    "Vệ sinh sạch rong nhớt bám lưới vèo, thay một phần nước sạch giàu oxy và tạm giảm lượng thức ăn trong thời gian xử lý.",
    "Áp dụng tắm nước muối sạch an toàn (với cá giống nuôi bể/vèo) hoặc xử lý môi trường nước bằng chế phẩm diệt ký sinh trùng được phép lưu hành trong thuỷ sản theo đúng hướng dẫn của cán bộ thú y thuỷ sản; tuyệt đối không dùng thuốc trừ sâu hay hoá chất cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Sau xử lý ký sinh trùng, cấy vi sinh cải thiện nước và bổ sung Vitamin C, khoáng chất giúp cá mau lành tổn thương da, mang và phòng bội nhiễm vi khuẩn."
  ],
  "prevention": [
    "Cải tạo ao, diệt cá tạp và lọc kỹ nước cấp qua lưới mịn trước khi thả giống cá thát lát",
    "Tắm dự phòng nhẹ bằng nước muối sạch cho cá giống trước khi thả nuôi và giữ lưới vèo luôn thông thoáng",
    "Định kỳ kiểm tra mẫu mang, da cá giống để phát hiện và xử lý sớm khi mật độ ký sinh trùng còn thấp"
  ],
  "productIds": [],
  "sources": [
    "Trường Thuỷ sản — Đại học Cần Thơ: Khảo sát khu hệ ký sinh trùng trên cá thát lát cườm (Chitala ornata) và cá thát lát đồng nuôi tại ĐBSCL",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản II — Kỹ thuật ương giống và phòng trị bệnh ký sinh trùng cá nước ngọt",
    "FAO — Parasitic Diseases of Freshwater Cultured Fish in Southeast Asia"
  ]
}
```

#### 44. Bệnh lở loét, đỏ thân và thối đuôi do vi khuẩn ở cá chạch (chạch lấu, chạch bùn)
```json
{
  "id": "benh-lo-loet-do-than-vi-khuan-ca-chach",
  "name": "Bệnh lở loét, đỏ thân và thối đuôi do vi khuẩn ở cá chạch (chạch lấu, chạch bùn)",
  "agent": "Vi khuẩn Aeromonas hydrophila, Edwardsiella tarda và Flavobacterium columnare",
  "group": "Vi khuẩn",
  "species": ["ca-chach"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn gây hao hụt lớn nhất trong nuôi thương phẩm cá chạch lấu (Mastacembelus armatus) tại An Giang, Đồng Tháp, Cần Thơ và cá chạch bùn (Misgurnus anguillicaudatus) ở miền Bắc; vì cá chạch là loài da trơn không vảy nên khi xây xước rất nhanh phát triển thành vết loét đỏ sâu, thối rụng đuôi và xuất huyết nội tạng.",
  "symptoms": [
    "Trên da lưng, mặt bụng và hai bên thân xuất hiện các đốm đỏ sẫm hoặc mảng trắng xám mất nhớt rồi ăn sâu thành vết loét tròn lộ thịt đỏ",
    "Phần vây đuôi và chóp đuôi bị trắng đục, hoại tử mềm rữa rồi ăn mòn cụt dần (bệnh thối đuôi rất hay gặp ở cá chạch lấu giống)",
    "Quanh miệng, gốc vây ngực và lỗ hậu môn sưng tấy xuất huyết đỏ; một số con bụng hơi chướng nhẹ",
    "Cá chạch rời khỏi giá thể trú ẩn, nằm lộ trên đáy bể hoặc bơi lờ đờ sát mặt nước, bỏ ăn và chết rải rác tăng nhanh"
  ],
  "causes": [
    "Cá chạch có tập tính chui rúc vào giá thể, lưới và cắn nhau khi nuôi mật độ dày hoặc phân cỡ không đều, dễ trầy xước lớp da trơn mỏng",
    "Đáy bể bạt, ao đất hoặc lồng bè tích tụ thức ăn thừa (đặc biệt thức ăn tươi sống) và bùn thải giàu hữu cơ làm bùng phát vi khuẩn Aeromonas, Edwardsiella",
    "Môi trường nước biến động mạnh sau mưa lớn, nhiệt độ thay đổi đột ngột hoặc vận chuyển giống gây mất nhớt da"
  ],
  "protocol": [
    "Thu vớt ngay cá chạch chết và tách riêng những cá thể loét sâu, thối đuôi sang bể riêng; dọn sạch thức ăn thừa và giá thể bẩn trong bể/ao.",
    "Thay dần một phần nước sạch có nhiệt độ và pH ổn định, tăng cường sục khí và sát trùng nước nhẹ nhàng bằng chế phẩm sát trùng được phép lưu hành trong thuỷ sản.",
    "Lấy mẫu mô vết loét và nội tạng gửi phòng xét nghiệm thú y thuỷ sản phân lập vi khuẩn và làm kháng sinh đồ để dùng thuốc thú y được phép lưu hành đúng chỉ dẫn của cán bộ thú y; tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Trộn bổ sung Vitamin C, men tiêu hoá và chất tăng cường miễn dịch vào thức ăn giúp lớp nhớt và da cá nhanh tái tạo."
  ],
  "prevention": [
    "Bố trí giá thể trú ẩn nhẵn mịn (ống nhựa, bó dây nilon sạch, lưới mềm) không có cạnh sắc làm trầy da cá chạch và vệ sinh giá thể định kỳ",
    "Phân cỡ định kỳ giúp đàn cá đồng đều, giảm cắn đuôi nhau và cho ăn thức ăn công nghiệp chuyên dụng chất lượng cao vừa đủ",
    "Giữ nền đáy bể/ao luôn sạch, thay nước định kỳ và dùng vi sinh ổn định môi trường nước trong suốt vụ nuôi"
  ],
  "productIds": [],
  "sources": [
    "Trường Thuỷ sản — Đại học Cần Thơ: Nghiên cứu bệnh vi khuẩn trên cá chạch lấu (Mastacembelus armatus) nuôi tại ĐBSCL",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I & II — Quy trình kỹ thuật sản xuất giống và nuôi thương phẩm cá chạch lấu, cá chạch bùn",
    "Trung tâm Khuyến nông Quốc gia — Tài liệu hướng dẫn kỹ thuật phòng trị bệnh cá chạch nuôi thương phẩm"
  ]
}
```

#### 45. Bệnh tuột nhớt, ký sinh trùng ngoài da và mang ở cá chạch
```json
{
  "id": "benh-ky-sinh-trung-da-mang-tuot-nhot-ca-chach",
  "name": "Bệnh tuột nhớt, ký sinh trùng ngoài da và mang ở cá chạch",
  "agent": "Trùng bánh xe (Trichodina spp.), trùng quả dưa (Ichthyophthirius multifiliis), sán lá đơn chủ (Gyrodactylus spp., Dactylogyrus spp.) và trùng loa kèn (Epistylis)",
  "group": "Ký sinh trùng",
  "species": ["ca-chach"],
  "severity": "Nguy hiểm",
  "summary": "Nhóm bệnh ký sinh trùng cực kỳ nhạy cảm ở cá chạch lấu và cá chạch bùn (do da trơn mỏng không có vảy bảo vệ); ký sinh trùng bám dày làm cá tiết nhớt bất thường rồi tuột nhớt từng mảng, nổi đốm trắng li ti trên da, khó thở và rất nhanh bội nhiễm nấm thuỷ mi hoặc lở loét.",
  "symptoms": [
    "Da cá chạch tiết nhiều nhớt trắng đục bất thường rồi bong tuột từng mảng làm màu thân xỉn tối, loang lổ nhợt nhạt",
    "Nếu nhiễm trùng quả dưa: trên da thân và dải vây lưng xuất hiện nhiều đốm trắng tròn li ti 0,5–1 mm như rắc hạt muối",
    "Cá chạch ngứa ngáy bứt rứt, liên tục quẫy mạnh, chui rúc cọ thân vào thành bể/giá thể và ngoi lên mặt nước đớp khí nhiều hơn bình thường",
    "Mang cá sưng nhợt phủ nhiều dịch nhầy, cá giảm ăn, gầy yếu và hao hụt rất nhanh ở giai đoạn cá giống vào mùa mát hoặc giao mùa"
  ],
  "causes": [
    "Nguồn nước cấp từ sông, ao tự nhiên không qua lắng lọc mang theo bào tử và ấu trùng ký sinh trùng",
    "Giá thể trú ẩn trong bể/ao lâu ngày không được vệ sinh tích tụ nhiều cặn bẩn hữu cơ làm nơi trú ngụ cho ký sinh trùng sinh sản",
    "Nhiệt độ nước hạ mát (20–26°C) kết hợp mật độ nuôi dày làm trùng quả dưa và trùng bánh xe bùng phát rất nhanh"
  ],
  "protocol": [
    "Lấy mẫu nhớt da và tơ mang soi kính hiển vi để xác định chính xác loài ký sinh trùng đang chiếm ưu thế (trùng quả dưa, trùng bánh xe hay sán lá đơn chủ).",
    "Vệ sinh sạch giá thể, xả cặn đáy bể, thay dần một phần nước sạch giàu oxy và tạm giảm lượng thức ăn trong những ngày xử lý.",
    "Áp dụng tắm nước muối sạch đúng kỹ thuật (cá chạch da trơn rất nhạy cảm với hoá chất mạnh nên cần hết sức thận trọng) hoặc dùng chế phẩm xử lý ký sinh trùng được phép lưu hành theo hướng dẫn trực tiếp của cán bộ thú y thuỷ sản; tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Sau khi kiểm soát ký sinh trùng, bổ sung Vitamin C và khoáng chất giúp lớp da trơn và dịch nhầy bảo vệ của cá chạch nhanh hồi phục."
  ],
  "prevention": [
    "Xử lý lắng lọc và sát trùng nguồn nước cấp trước khi đưa vào bể, ao ương nuôi cá chạch giống",
    "Định kỳ vệ sinh, phơi khô luân phiên giá thể trú ẩn và giữ đáy bể sạch cặn phân",
    "Kiểm tra sức khoẻ và tắm nước muối dự phòng nhẹ cho cá chạch giống trước khi thả nuôi, hạn chế gây trầy xước lớp nhớt da"
  ],
  "productIds": [],
  "sources": [
    "Trường Thuỷ sản — Đại học Cần Thơ: Tài liệu kỹ thuật ương giống và quản lý bệnh ký sinh trùng trên cá chạch lấu",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Kỹ thuật nuôi cá chạch bùn và phòng trị bệnh ký sinh trùng mùa lạnh",
    "Noga E.J. — Fish Disease: Diagnosis and Treatment (Chương Ectoparasitic Protozoa & Monogeneans of Scaleless Fish)"
  ]
}
```

#### 46. Bệnh xuất huyết, lở loét da và thối đuôi do Vibrio ở cá hồng và cá tráp
```json
{
  "id": "benh-lo-loet-xuat-huyet-vibrio-ca-hong-ca-trap",
  "name": "Bệnh xuất huyết, lở loét da và thối đuôi do Vibrio ở cá hồng và cá tráp",
  "agent": "Vi khuẩn Vibrio alginolyticus, Vibrio harveyi, Vibrio vulnificus, Vibrio anguillarum và Photobacterium damselae subsp. damselae",
  "group": "Vi khuẩn",
  "species": ["ca-hong", "ca-trap"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn phổ biến nhất trên cá hồng Mỹ (Sciaenops ocellatus), cá hồng bạc (Lutjanus argentimaculatus) và cá tráp (Acanthopagrus latus, Pagrus major) nuôi lồng biển và ao nước lợ tại Quảng Ninh, Hải Phòng, Nghệ An, Khánh Hoà; gây xuất huyết gốc vây, tróc vảy loét da sâu và thối cụt vây đuôi chết nhanh vào mùa nóng.",
  "symptoms": [
    "Trên hai bên thân, vùng bụng và quanh miệng xuất hiện các mảng đỏ, tróc vảy rồi phát triển thành vết loét đỏ sẫm hoặc trắng xám ăn sâu vào cơ thịt",
    "Gốc vây ngực, vây bụng và vây đuôi xuất huyết đỏ rõ rệt; rìa vây xơ rách, trắng đục và bị ăn mòn cụt dần",
    "Một số cá bị đục giác mạc mắt, sưng lồi nhẹ, thân sậm màu, bỏ ăn và bơi lờ đờ sát mép lồng lưới",
    "Mổ khám thấy gan nhợt màu hoặc có mảng xuất huyết, thận sưng mềm, ruột viêm đỏ không có thức ăn và xoang bụng có thể chứa dịch hồng"
  ],
  "causes": [
    "Cá bị xây xước da, tróc vảy do lưới lồng thô ráp, sóng bão, kéo lưới phân cỡ hoặc do ký sinh trùng ngoài da (sán lá, rận cá) mở đường cho Vibrio xâm nhập",
    "Cho ăn cá tạp tươi ươn hoặc dư thừa làm nước vùng lồng nuôi giàu hữu cơ và tăng vọt mật độ vi khuẩn Vibrio",
    "Nhiệt độ nước biển tăng cao vào mùa hè hoặc độ mặn giảm đột ngột sau mưa bão gây stress mạnh cho đàn cá"
  ],
  "protocol": [
    "Vớt bỏ ngay cá chết và tách riêng cá loét nặng sang lồng/bể cách ly để giảm phát tán vi khuẩn; tạm giảm lượng thức ăn và ngưng ngay cá tạp kém tươi.",
    "Kiểm tra đồng thời mẫu nhớt da, mang dưới kính hiển vi để xử lý dứt điểm ký sinh trùng bám (nếu có đồng nhiễm) nhằm ngăn vết thương mới tái phát.",
    "Gửi mẫu gan, thận, lách cá bệnh đến phòng xét nghiệm thú y thuỷ sản phân lập Vibrio và làm kháng sinh đồ để chọn thuốc thú y được phép lưu hành phù hợp theo chỉ dẫn của cán bộ thú y; tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Vệ sinh lưới lồng cho thông thoáng dòng chảy và bổ sung Vitamin C, men tiêu hoá, chất hỗ trợ gan vào thức ăn viên giúp cá hồi phục."
  ],
  "prevention": [
    "Sử dụng thức ăn công nghiệp viên hoàn chỉnh chất lượng cao thay thế dần cá tạp sống trong nuôi cá hồng và cá tráp",
    "Vệ sinh, thay lưới lồng định kỳ để loại bỏ hàu hà sắc nhọn gây trầy xước vảy cá và giữ dòng chảy lưu thông giàu oxy",
    "Nuôi mật độ hợp lý, kiểm soát định kỳ ký sinh trùng ngoài da và bổ sung Vitamin C trước các đợt nắng nóng hoặc mưa bão"
  ],
  "productIds": [],
  "sources": [
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I & III — Nghiên cứu bệnh vi khuẩn Vibrio trên cá hồng Mỹ, cá hồng bạc và cá tráp nuôi lồng biển tại Việt Nam",
    "Trường Đại học Nha Trang — Tài liệu kỹ thuật nuôi và phòng trị bệnh cá biển (cá hồng, cá tráp)",
    "FAO — Vibriosis in Cultured Marine Finfish (Seabream, Red Drum & Snapper)"
  ]
}
```

#### 47. Bệnh virus Iridovirus cá tráp đỏ (RSIVD) ở cá tráp, cá hồng và cá giò (cá bớp)
```json
{
  "id": "benh-virus-rsiv-iridovirus-ca-trap-ca-hong",
  "name": "Bệnh virus Iridovirus cá tráp đỏ (RSIVD) ở cá tráp, cá hồng và cá giò (cá bớp)",
  "agent": "Virus Red Sea Bream Iridovirus (RSIV — thuộc chi Megalocytivirus, họ Iridoviridae)",
  "group": "Virus",
  "species": ["ca-trap", "ca-hong", "ca-bop"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus thuộc danh mục bắt buộc khai báo của Tổ chức Thú y Thế giới (WOAH), điển hình hàng đầu trên họ cá tráp (Sparidae), cá hồng (hồng Mỹ, hồng bạc) và cá giò (cá bớp) nuôi lồng biển vào mùa hè nhiệt độ nước ấm (trên 25°C); bệnh gây thiếu máu cực nặng, sưng đại lá lách và tỷ lệ chết có thể vượt 60–90% ở cá giống.",
  "symptoms": [
    "Cá đột ngột bỏ ăn, bơi rất yếu ớt, lờ đờ tách đàn, nằm nghiêng dưới đáy lồng hoặc tấp lưới theo dòng chảy",
    "Mang cá chuyển màu trắng bệch rõ rệt kèm chấm xuất huyết nhỏ do thiếu máu nặng; bên ngoài da hầu như không có vết lở loét lớn (thân thường sẫm tối hoặc vây đen)",
    "Mổ khám thấy lá lách sưng phồng cực đại (to gấp nhiều lần bình thường) màu đỏ thẫm đen — đây là dấu hiệu đặc trưng nhất của RSIVD",
    "Gan cá tái nhợt, thận sưng; bệnh bùng phát rất mạnh vào các tháng nước biển ấm nóng (trên 25°C) và lây lan nhanh qua các lồng kế cận"
  ],
  "causes": [
    "Con giống cá tráp, cá hồng, cá giò nhập hoặc mua từ trại giống mang virus RSIV không qua xét nghiệm PCR",
    "Lây ngang cực nhanh qua nước biển giữa các lồng bè đặt dày đặc trong vịnh kín và qua nguồn cá tạp biển tươi sống mang mầm virus",
    "Nhiệt độ nước biển mùa hè tăng cao (25–30°C) kết hợp mật độ nuôi dày làm bùng phát ổ dịch nặng"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus RSIV; lập tức cách ly lồng bệnh, vớt bỏ thường xuyên toàn bộ cá chết và cá yếu mang vào bờ tiêu huỷ hợp vệ sinh (tuyệt đối không vứt xuống biển).",
    "Thu mẫu lá lách và thận cá bệnh bảo quản lạnh gửi cơ quan thú y thuỷ sản xét nghiệm PCR theo quy trình chuẩn WOAH để khẳng định RSIVD và phân biệt với bệnh vi khuẩn.",
    "Ngừng ngay các thao tác gây stress (kéo lưới, phân cỡ, tắm thuốc mạnh), tạm giảm hoặc ngưng cho ăn vài ngày, vệ sinh lưới lồng tăng cường oxy hoà tan và bổ sung Vitamin C, chất tăng cường miễn dịch khi cá còn ăn nhẹ.",
    "Không tự ý dùng kháng sinh bừa bãi (vô tác dụng với virus); chỉ xử lý bội nhiễm vi khuẩn khi có kết quả xét nghiệm và hướng dẫn của cán bộ thú y thuỷ sản."
  ],
  "prevention": [
    "Chọn cá tráp, cá hồng, cá giò (cá bớp) giống từ trại giống có kiểm dịch và xét nghiệm PCR âm tính với RSIV",
    "Áp dụng tiêm phòng vắc-xin RSIV cho cá giống (tại các cơ sở nuôi công nghiệp khi có nguồn vắc-xin được cơ quan thú y cấp phép lưu hành)",
    "Dùng thức ăn công nghiệp viên thay thế cá tạp sống, giãn khoảng cách lồng bè và giảm mật độ nuôi trước mùa nắng nóng"
  ],
  "productIds": [],
  "sources": [
    "WOAH (OIE) — Manual of Diagnostic Tests for Aquatic Animals (Chương Red Sea Bream Iridoviral Disease — RSIVD)",
    "Cục Thú y — Bộ NN&PTNT & Viện NTTS I, III: Giám sát dịch bệnh Megalocytivirus / RSIV trên cá biển nuôi lồng tại Việt Nam",
    "FAO — Health Management in Marine Cage Finfish Aquaculture (Red Sea Bream Iridovirus)"
  ]
}
```

#### 48. Bệnh đốm trắng nội tạng (Pasteurellosis — Photobacterium) ở cá tráp và cá hồng
```json
{
  "id": "benh-dom-trang-noi-tang-photobacterium-ca-trap-ca-hong",
  "name": "Bệnh đốm trắng nội tạng (Pasteurellosis — Photobacterium) ở cá tráp và cá hồng",
  "agent": "Vi khuẩn Gram âm lưỡng cực Photobacterium damselae subsp. piscicida (tên cũ Pasteurella piscicida)",
  "group": "Vi khuẩn",
  "species": ["ca-trap", "ca-hong"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn nội tạng kinh điển (còn gọi là bệnh giả lao / Pseudotuberculosis) gây thiệt hại rất nặng cho cá tráp và cá hồng nuôi biển, đặc biệt ở giai đoạn cá giống và cá nuôi thương phẩm cỡ nhỏ khi nhiệt độ nước ấm (22–28°C); cá chết nhanh với hàng loạt nốt trắng nhỏ phủ kín lá lách và thận.",
  "symptoms": [
    "Cá tráp, cá hồng bỏ ăn đột ngột, thân chuyển màu tối sẫm, bơi lờ đờ đơn lẻ sát mặt nước hoặc dạt lưới lồng",
    "Bên ngoài thân hầu như không có vết loét lớn (đôi khi có xuất huyết rất nhẹ quanh gốc vây hoặc nắp mang) nên dễ bị bỏ sót nếu không mổ khám",
    "Mổ khám thấy lá lách và thận sưng to, trên bề mặt và nhu mô nổi chi chít các nốt/hạt nhỏ màu trắng xám đường kính 0,5–2 mm rất đặc trưng",
    "Cá giống có thể chết hàng loạt chỉ sau vài ngày bùng phát ở giai đoạn thời tiết giao mùa hoặc nắng ấm kéo dài"
  ],
  "causes": [
    "Vi khuẩn Photobacterium damselae subsp. piscicida phát triển mạnh trong môi trường nước biển ấm (22–28°C), độ mặn trung bình đến cao",
    "Mật độ nuôi dày trong lồng lưới kín nước, cá bị stress do vận chuyển giống, thay đổi nhiệt độ hoặc đồng nhiễm ký sinh trùng",
    "Nguồn cá tạp tươi sống chưa kiểm soát chất lượng hoặc cá bệnh chết trong lồng không được vớt kịp làm bệnh lây lan nhanh"
  ],
  "protocol": [
    "Vớt bỏ ngay cá chết hằng ngày đưa lên bờ xử lý vệ sinh, tạm giảm lượng thức ăn và tách riêng lồng cá có tỷ lệ chết tăng nhanh.",
    "Lấy mẫu lá lách, thận có nốt trắng gửi phòng xét nghiệm thú y thuỷ sản phân lập định danh Photobacterium (phân biệt với Nocardia) và làm kháng sinh đồ.",
    "Cải thiện dòng chảy thông thoáng qua lưới lồng, hạn chế tối đa các thao tác kéo lưới gây stress cho đàn cá đang bệnh.",
    "Thực hiện điều trị theo đúng kết quả kháng sinh đồ và chỉ dẫn của cán bộ thú y thuỷ sản bằng thuốc thú y được phép lưu hành, bổ sung Vitamin C và tuân thủ tuyệt đối Thông tư 10/2016/TT-BNNPTNT cùng thời gian ngưng thuốc."
  ],
  "prevention": [
    "Chọn cá tráp, cá hồng giống khoẻ mạnh sạch bệnh, thả mật độ vừa phải ở vùng biển thông thoáng dòng chảy",
    "Cho ăn thức ăn công nghiệp viên đầy đủ dinh dưỡng, định kỳ bổ sung Vitamin C và beta-glucan vào các thời điểm chuyển mùa ấm",
    "Thường xuyên mổ khám định kỳ cá yếu trong lồng để phát hiện sớm nốt trắng trên lá lách, thận trước khi dịch lan rộng"
  ],
  "productIds": [],
  "sources": [
    "FAO — Photobacteriosis (Pasteurellosis / Pseudotuberculosis) in Cultured Seabream and Marine Finfish",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I & III — Báo cáo dịch bệnh vi khuẩn trên cá tráp, cá hồng nuôi lồng biển Việt Nam",
    "Romalde J.L. — Photobacterium damselae subsp. piscicida: an integrated view of a bacterial fish pathogen (International Microbiology)"
  ]
}
```

#### 49. Bệnh sán lá đơn chủ mắt – da – mang (Neobenedenia / Microcotyle) ở cá giò (cá bớp), cá hồng và cá tráp
```json
{
  "id": "benh-san-la-don-chu-neobenedenia-ca-bop-ca-hong-ca-trap",
  "name": "Bệnh sán lá đơn chủ mắt – da – mang (Neobenedenia / Microcotyle) ở cá giò (cá bớp), cá hồng và cá tráp",
  "agent": "Sán lá đơn chủ ký sinh da và giác mạc mắt (Neobenedenia melleni, Benedenia spp.) và sán lá đơn chủ hút máu mang (Microcotyle / Sparicotyle spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-bop", "ca-hong", "ca-trap"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh ký sinh trùng gây thiệt hại kinh tế thường xuyên nhất tại các vùng nuôi lồng biển cá giò (cá bớp), cá hồng Mỹ/hồng bạc và cá tráp ở Quảng Ninh, Hải Phòng, Khánh Hoà, Kiên Giang; sán bám dày trên giác mạc gây đục mù mắt, cắn rách da mở đường cho Vibrio và hút máu tơ mang làm cá thiếu máu chết rải rác kéo dài.",
  "symptoms": [
    "Cá giò (cá bớp), cá hồng, cá tráp thường xuyên cọ mạnh thân vào lưới lồng, bơi giật cục, lắc đầu hoặc nhảy khỏi mặt nước do ngứa ngáy dữ dội",
    "Giác mạc mắt chuyển mờ trắng đục (nặng có thể loét mù mắt); trên da có nhiều vết trầy xước, mất nhớt, tróc vảy và chấm xuất huyết đỏ",
    "Khi tắm thử cá nghi bệnh trong thau nước ngọt sạch khoảng 3–5 phút thấy nhiều phiến sán dẹt hình lá màu trắng đục (dài 2–6 mm) bong rơi xuống đáy thau",
    "Nếu nhiễm sán lá mang (Microcotyle/Sparicotyle): mang cá nhợt trắng rõ rệt do mất máu, tiết nhiều nhớt, cá nổi đầu thở gấp và gầy yếu chậm lớn"
  ],
  "causes": [
    "Sán lá đơn chủ có vòng đời trực tiếp không cần vật chủ trung gian, trứng có sợi móc bám chặt vào mắt lưới lồng nuôi nên tái nhiễm liên tục",
    "Mật độ lồng bè quá dày, lâu ngày không thay rửa lưới lồng và ít vệ sinh sinh vật bám làm nguồn trứng sán tích luỹ dày đặc quanh lồng",
    "Nhiệt độ nước biển ấm (25–30°C) rút ngắn chu kỳ sinh sản của sán xuống chỉ còn vài ngày khiến mật độ sán bùng phát rất nhanh"
  ],
  "protocol": [
    "Kiểm tra nhanh bằng phép tắm thử nước ngọt trên vài cá thể có biểu hiện cọ lưới, mờ mắt và soi mẫu mang để xác định mật độ sán da/mắt và sán mang.",
    "Áp dụng biện pháp tắm nước ngọt sạch có sục khí mạnh (điều chỉnh thời gian phù hợp sức chịu đựng của từng loài cá giò, cá hồng, cá tráp theo hướng dẫn kỹ thuật) hoặc xử lý bằng chế phẩm diệt sán lá đơn chủ được phép lưu hành theo chỉ dẫn của cán bộ thú y thuỷ sản.",
    "Bắt buộc kết hợp thay lưới lồng mới sạch ngay sau khi tắm cá (lưới cũ đem lên bờ phơi nắng khô kỹ nhiều ngày để tiêu diệt toàn bộ trứng sán bám trên sợi lưới, tránh tái nhiễm sau 5–7 ngày).",
    "Bổ sung Vitamin C và chất tăng cường miễn dịch vào thức ăn để hỗ trợ lành tổn thương da, giác mạc và phòng bội nhiễm Vibrio."
  ],
  "prevention": [
    "Định kỳ thay lưới lồng và phơi khô lưới dưới nắng gắt theo chu kỳ (đặc biệt vào mùa nước ấm) để cắt đứt vòng đời trứng sán bám lưới",
    "Tắm nước ngọt kiểm tra và loại bỏ sán cho cá giống trước khi thả nuôi vào lồng thương phẩm",
    "Duy trì mật độ nuôi vừa phải, đặt lồng tại vùng nước lưu thông tốt và kiểm tra định kỳ mắt, da, mang đàn cá mỗi 1–2 tuần"
  ],
  "productIds": [],
  "sources": [
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I & III — Nghiên cứu bệnh sán lá đơn chủ (Neobenedenia, Sparicotyle/Microcotyle) trên cá giò (cá bớp), cá hồng và cá tráp nuôi lồng tại Việt Nam",
    "Trường Đại học Nha Trang — Tài liệu quản lý ký sinh trùng trên cá biển nuôi lồng",
    "FAO — Monogenean Parasites (Capsalidae & Microcotylidae) in Marine Cage Aquaculture"
  ]
}
```

#### 50. Bệnh bào tử trùng nhũn cơ và u nang nội tạng (Kudoa / Myxosporea) ở cá giò (cá bớp), cá tráp và cá hồng
```json
{
  "id": "benh-bao-tu-trung-kudoa-myxosporea-ca-bien",
  "name": "Bệnh bào tử trùng nhũn cơ và u nang nội tạng (Kudoa / Myxosporea) ở cá giò (cá bớp), cá tráp và cá hồng",
  "agent": "Bào tử trùng đa nhân ngành Myxozoa (Kudoa spp., Sphaerospora spp., Ceratomyxa spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-bop", "ca-trap", "ca-hong"],
  "severity": "Trung bình",
  "summary": "Nhóm bệnh ký sinh trùng nội bào ngành Myxozoa ngày càng được ghi nhận rõ trong nuôi lồng biển cá giò (cá bớp), cá tráp và cá hồng; bào tử trùng Kudoa tạo bào nang nhỏ trong cơ thịt gây nhũn nát thịt cá (myoliquefaction) làm mất giá trị thương phẩm, trong khi Sphaerospora/Ceratomyxa gây sưng thận, viêm túi mật và chết rải rác kéo dài.",
  "symptoms": [
    "Ở cá nhiễm Sphaerospora/Ceratomyxa nặng: cá gầy yếu, bụng chướng nhẹ, thân sậm màu, bơi lờ đờ và chết rải rác kéo dài không đáp ứng với kháng sinh",
    "Mổ khám thấy thận hoặc bóng hơi sưng to bất thường, túi mật phồng lớn chứa dịch mật sẫm/đục hoặc có các nốt bào nang nhỏ màu trắng ngà trên nội tạng",
    "Ở cá nhiễm Kudoa trong cơ thịt: khi phi-lê hoặc cắt ngang thân thấy các chấm/vệt nang trắng li ti (giống hạt gạo nhỏ) xen trong thớ thịt",
    "Cơ thịt cá nhiễm Kudoa bị mềm nhũn bất thường (nhũn như cháo) rất nhanh sau khi thu hoạch dù được ướp lạnh ngay, làm giảm mạnh chất lượng thương phẩm"
  ],
  "causes": [
    "Vòng đời của Myxosporea cần vật chủ trung gian là giun nhiều tơ biển (Polychaetes) sống ở tầng đáy bùn và sinh vật bám trên lưới lồng phóng thích bào tử hoạt động vào nước",
    "Đặt lồng nuôi ở vùng biển nông gần nền đáy bùn tích tụ nhiều hữu cơ và giun đáy, hoặc không vệ sinh sinh vật bám lưới lồng",
    "Sử dụng cá tạp biển sống làm thức ăn có thể làm tăng nguy cơ phơi nhiễm mầm bào tử trùng và làm bẩn nền đáy vùng nuôi"
  ],
  "protocol": [
    "Hiện chưa có thuốc đặc trị an toàn và được phép lưu hành để tiêu diệt triệt để bào tử Myxosporea trong cơ thịt hoặc nội tạng cá biển thương phẩm; gửi mẫu cơ thịt, thận, túi mật tới cơ quan chuyên môn thuỷ sản soi kính hiển vi xác định chính xác bào tử (hình sao 4 cực của Kudoa hoặc bào tử Myxozoa).",
    "Vệ sinh sạch sinh vật bám trên lưới lồng, loại bỏ cá gầy yếu chết rải rác và nâng độ cao đáy lồng cách xa nền bùn đáy biển.",
    "Cải thiện sức khoẻ đàn cá bằng thức ăn công nghiệp viên chất lượng cao, bổ sung Vitamin C, khoáng chất và hạn chế stress để cá duy trì sức đề kháng.",
    "Với lô cá nghi nhiễm Kudoa cơ thịt: kiểm tra mẫu phi-lê đánh giá tỷ lệ nhiễm trước khi xuất bán để có phương án tiêu thụ, xử lý phù hợp và di dời/cải thiện vị trí đặt lồng cho vụ sau."
  ],
  "prevention": [
    "Đặt bè lồng nuôi cá giò (cá bớp), cá tráp, cá hồng tại vùng biển đủ sâu, dòng chảy mạnh, tránh khu vực nền bùn đáy ô nhiễm nhiều giun nhiều tơ",
    "Chuyển hẳn sang thức ăn viên công nghiệp, không dùng cá tạp sống và định kỳ thay rửa lưới lồng để cắt ổ vật chủ trung gian",
    "Kiểm tra sức khoẻ con giống và áp dụng lọc tinh – tiệt trùng nước UV tại các trại sản xuất giống cá biển"
  ],
  "productIds": [],
  "sources": [
    "FAO — Myxozoan Parasites (Kudoa, Sphaerospora, Enteromyxum) in Cultured Marine Finfish",
    "Moran J.D.W. et al. — A review of the biology and impact of Kudoa species in marine finfish (Aquaculture)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Đại học Nha Trang — Nghiên cứu ký sinh trùng Myxozoa trên cá biển nuôi tại Việt Nam"
  ]
}
```

#### 51. Bệnh gan thận mủ (đốm trắng nội tạng) ở cá rô đồng
```json
{
  "id": "benh-gan-than-mu-dom-trang-noi-tang-ca-ro-dong",
  "name": "Bệnh gan thận mủ (đốm trắng nội tạng) ở cá rô đồng",
  "agent": "Vi khuẩn Gram âm Edwardsiella ictaluri và Edwardsiella tarda",
  "group": "Vi khuẩn",
  "species": ["ca-ro-dong"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn nội tạng nguy hiểm trên cá rô đồng (Anabas testudineus) nuôi thâm canh mật độ cao tại ĐBSCL; khác với bệnh xuất huyết lồi mắt hay thối vây ngoài da, cá bệnh thường có biểu hiện bỏ ăn âm ỉ rồi chết hàng loạt với hàng loạt đốm mủ trắng đặc trưng trên gan, thận và lá lách.",
  "symptoms": [
    "Cá rô đồng giảm ăn nhanh rồi bỏ ăn, thân chuyển màu tối sẫm hoặc nhợt màu, bơi lờ đờ yếu ớt sát bờ ao hoặc gom từng đám ở góc ao",
    "Bên ngoài thân ít vết loét rõ (một số con bụng hơi chướng nhẹ hoặc có chấm xuất huyết nhỏ ở gốc vây bụng)",
    "Mổ khám thấy gan, thận và lá lách sưng to, trên bề mặt và bên trong chi chít các đốm trắng nhỏ 0,5–2 mm giống hạt tấm hoặc ổ mủ",
    "Tỷ lệ chết tăng dần từ rải rác lên hàng loạt trong những đợt mưa dầm, nước ao trở lạnh hoặc khi nền đáy ao ô nhiễm hữu cơ nặng"
  ],
  "causes": [
    "Nuôi cá rô đồng thâm canh mật độ rất dày trong ao đất tù đọng, tích tụ lượng lớn bùn đáy và khí độc NH3/H2S",
    "Mầm bệnh Edwardsiella tồn lưu từ vụ trước do cải tạo ao không triệt để hoặc lây từ nguồn nước sông kênh chung vùng nuôi cá da trơn",
    "Sự thay đổi đột ngột nhiệt độ nước vào mùa mưa lạnh làm sức đề kháng của cá rô đồng suy giảm mạnh"
  ],
  "protocol": [
    "Ngưng hoặc giảm mạnh lượng thức ăn ngay khi mổ khám phát hiện đốm trắng mủ trên gan, thận, lách; vớt bỏ sạch cá chết hằng ngày đưa lên bờ xử lý vệ sinh.",
    "Lấy mẫu nội tạng cá bệnh gửi phòng xét nghiệm thú y thuỷ sản định danh chính xác tác nhân và thực hiện kháng sinh đồ.",
    "Thay một phần nước sạch đã xử lý ổn định pH, sát trùng môi trường nước ao bằng sản phẩm sát trùng được phép lưu hành và tăng cường sục khí.",
    "Thực hiện phác đồ xử lý bằng thuốc thú y được phép lưu hành theo đúng kết quả kháng sinh đồ và chỉ dẫn của cán bộ thú y thuỷ sản; kết hợp bổ sung Vitamin C, chất bổ gan và tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT."
  ],
  "prevention": [
    "Vét bùn đáy, bón vôi phơi ao kỹ giữa các vụ nuôi và xử lý nước cấp qua ao lắng trước khi thả cá rô đồng giống",
    "Thả nuôi mật độ vừa phải, định kỳ sử dụng vi sinh xử lý nền đáy và ổn định chất lượng nước ao",
    "Tăng cường mổ khám kiểm tra cá yếu định kỳ và bổ sung Vitamin C, beta-glucan, sản phẩm hỗ trợ gan thận vào các thời điểm giao mùa"
  ],
  "productIds": [],
  "sources": [
    "Trường Thuỷ sản — Đại học Cần Thơ: Nghiên cứu bệnh gan thận mủ do vi khuẩn Edwardsiella trên cá rô đồng (Anabas testudineus) nuôi thâm canh tại ĐBSCL",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản II — Tài liệu phòng trị bệnh cá rô đồng thương phẩm",
    "Cục Thú y — Bộ NN&PTNT: Hướng dẫn giám sát dịch bệnh thuỷ sản nước ngọt"
  ]
}
```

#### 52. Bệnh nấm thuỷ mi (Saprolegnia / Achlya) mùa lạnh ở cá bống tượng, cá rô đồng và cá sặc rằn
```json
{
  "id": "benh-nam-thuy-mi-lo-loet-mua-lanh-ca-bong-tuong",
  "name": "Bệnh nấm thuỷ mi (Saprolegnia / Achlya) mùa lạnh ở cá bống tượng, cá rô đồng và cá sặc rằn",
  "agent": "Nấm thuỷ sinh bậc thấp Saprolegnia spp. và Achlya spp. (nhóm Oomycetes)",
  "group": "Nấm",
  "species": ["ca-bong-tuong", "ca-ro-dong", "ca-sac-ran"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh nấm rất phổ biến và gây hao hụt lớn ở cá bống tượng (Oxyeleotris marmorata), cá rô đồng và cá sặc rằn nuôi ao đất/bể tại ĐBSCL vào mùa gió bấc cuối năm (nhiệt độ nước hạ mát) hoặc sau khi vận chuyển, thu tỉa gây xây xước da; sợi nấm mọc thành búi trắng xám ăn sâu gây thối thịt và bội nhiễm vi khuẩn.",
  "symptoms": [
    "Trên đầu, mõm, thân, gốc vây hoặc cuống đuôi mọc các búi sợi nấm màu trắng ngà đến xám nâu mềm như bông gòn (xòe rõ trong nước, xẹp dính sát da khi vớt lên khỏi nước)",
    "Các búi nấm thường khởi phát tại vị trí tróc vảy, vết cắn nhau hoặc vết trầy do lưới vợt, sau đó lan rộng làm vùng da bên dưới hoại tử loét đỏ",
    "Cá bống tượng rời nơi trú ẩn nằm lờ đờ lộ trên đáy hoặc dạt mé bờ, bỏ ăn, phản ứng chậm chạp",
    "Tỷ lệ hao hụt tăng dần trong những đợt trời trở lạnh, mưa dầm kéo dài hoặc khi nước ao giàu chất hữu cơ bị tù đọng"
  ],
  "causes": [
    "Cá bị xây xước da, bong vảy khi thu tỉa, vận chuyển giống, phân cỡ hoặc cọ vào giá thể sắc nhọn và cắn nhau",
    "Nhiệt độ nước hạ thấp vào mùa mưa lạnh cuối năm (dưới 24–25°C) làm suy giảm hệ miễn dịch da của cá nước ấm trong khi nấm thuỷ mi phát triển mạnh",
    "Ao/bể nuôi tích tụ nhiều mùn bã hữu cơ, thức ăn thừa và cá yếu chết không được vớt bỏ kịp thời"
  ],
  "protocol": [
    "Vớt bỏ ngay cá chết và tách riêng cá bị nấm nặng sang bể cách ly để xử lý, tránh phát tán bào tử nấm ra toàn ao/bể.",
    "Thay một phần nước sạch có nhiệt độ ổn định, tăng cường sục khí và vệ sinh sạch thức ăn thừa, cặn đáy.",
    "Với cá nuôi bể/vèo: áp dụng tắm nước muối sạch đúng kỹ thuật hoặc sử dụng chế phẩm sát trùng, kháng nấm được phép lưu hành trong thuỷ sản theo chỉ dẫn của cán bộ thú y thuỷ sản; tuyệt đối không dùng xanh malachite hay hoá chất cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Bổ sung Vitamin C, chất tăng cường miễn dịch vào thức ăn giúp biểu mô da nhanh lành và phòng bội nhiễm vi khuẩn Aeromonas."
  ],
  "prevention": [
    "Hạn chế tối đa kéo lưới đánh bắt, vận chuyển hoặc phân cỡ cá bống tượng, cá rô đồng, cá sặc rằn vào những ngày trời lạnh sâu; luôn thao tác nhẹ nhàng bằng vợt mềm",
    "Tắm dự phòng nhẹ bằng nước muối sạch sau khi vận chuyển thả giống và giữ nước ao luôn sạch, ổn định mực nước đủ sâu chống lạnh",
    "Bổ sung định kỳ Vitamin C và chất tăng cường miễn dịch cho đàn cá trước và trong mùa gió bấc cuối năm"
  ],
  "productIds": [],
  "sources": [
    "Trường Thuỷ sản — Đại học Cần Thơ: Giáo trình Bệnh học thuỷ sản và tài liệu phòng trị bệnh cá bống tượng, cá rô đồng, cá sặc rằn tại ĐBSCL",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản II — Quy trình kỹ thuật nuôi thương phẩm cá bống tượng (Oxyeleotris marmorata)",
    "Bộ NN&PTNT — Thông tư 10/2016/TT-BNNPTNT về Danh mục thuốc thú y thuỷ sản được phép lưu hành, cấm sử dụng"
  ]
}
```

#### 53. Bệnh sán lá đơn chủ mang (Pseudodactylogyrus) ở cá chình
```json
{
  "id": "benh-san-la-don-chu-mang-pseudodactylogyrus-ca-chinh",
  "name": "Bệnh sán lá đơn chủ mang (Pseudodactylogyrus) ở cá chình",
  "agent": "Sán lá đơn chủ ký sinh chuyên biệt trên mang cá chình Pseudodactylogyrus bini và Pseudodactylogyrus anguillae",
  "group": "Ký sinh trùng",
  "species": ["ca-chinh"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh ký sinh trùng mang kinh điển và gây thiệt hại hàng đầu trong nghề nuôi cá chình hoa (Anguilla marmorata) và cá chình Nhật (A. japonica) trong bể xi măng và ao đất tại Việt Nam; sán dùng móc bám cắm sâu phá huỷ tơ mang gây xuất huyết, sưng dính mang, ngạt thở và mở đường cho bệnh đỏ vây/Edwardsiella bội nhiễm.",
  "symptoms": [
    "Cá chình giảm ăn rõ rệt rồi bỏ ăn, hay ngóc đầu lên khỏi mặt nước đớp khí hoặc tập trung dày đặc ở khu vực đầu nguồn nước chảy và máy sục khí",
    "Cá bơi lờ đờ bất thường, hay lắc đầu, uốn cong thân cọ vùng mang vào thành bể/đáy ao do ngứa rát khó chịu",
    "Vạch lỗ mang kiểm tra thấy các tơ mang sưng phồng, nhợt màu hoặc loang lổ chấm xuất huyết đỏ, phủ rất nhiều dịch nhầy trắng đục và dính bết từng mảng",
    "Soi tươi mẫu tơ mang dưới kính hiển vi thấy rất nhiều sán lá đơn chủ dài 0,5–1,5 mm có hai đôi móc bám lớn cắm chặt vào tơ mang; cá giống gầy yếu và chết rải rác tăng mạnh"
  ],
  "causes": [
    "Cá chình giống thu gom tự nhiên (chình bột, chình hương) đã mang sẵn sán Pseudodactylogyrus nhưng không được kiểm tra và xử lý triệt để trước khi thả nuôi",
    "Sán có vòng đời trực tiếp sinh sản rất nhanh trong điều kiện bể nuôi thâm canh mật độ cao, nhiệt độ nước ấm (25–30°C) và ít vệ sinh đáy",
    "Trứng sán bám trên đáy bể và giá thể tiếp tục nở thành ấu trùng tái nhiễm liên tục nếu chỉ xử lý một lần đơn lẻ"
  ],
  "protocol": [
    "Lấy mẫu tơ mang cá chình yếu soi kính hiển vi để khẳng định chính xác sán lá đơn chủ Pseudodactylogyrus và đánh giá mức độ nhiễm.",
    "Tăng cường sục khí tối đa, xả sạch cặn bẩn đáy bể và thay một phần nước sạch trước khi tiến hành xử lý ký sinh trùng.",
    "Áp dụng xử lý diệt sán lá đơn chủ bằng hoạt chất thú y thuỷ sản được phép lưu hành phù hợp theo đúng chỉ dẫn của cán bộ thú y thuỷ sản (thường cần lặp lại chu kỳ xử lý theo vòng đời nở trứng của sán để diệt dứt điểm ấu trùng mới nở); tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Sau xử lý ký sinh trùng, vệ sinh sát trùng nhẹ nước và bổ sung Vitamin C, khoáng chất giúp biểu mô mang cá chình phục hồi và phòng bội nhiễm vi khuẩn."
  ],
  "prevention": [
    "Kiểm tra mẫu mang dưới kính hiển vi và thực hiện cách ly xử lý sạch sán lá đơn chủ cho cá chình giống mới nhập trước khi thả vào bể/ao nuôi chính",
    "Lọc kỹ nguồn nước cấp, vệ sinh đáy bể hằng ngày để loại bỏ trứng sán lắng đọng và duy trì mật độ nuôi hợp lý",
    "Định kỳ kiểm tra mẫu mang cá chình mỗi tháng một lần để phát hiện và khống chế sớm khi mật độ sán còn thấp"
  ],
  "productIds": [],
  "sources": [
    "FAO — Eel Culture and Disease Management: Pseudodactylogyrosis in Anguilla spp.",
    "Buchmann K. — Pseudodactylogyrus infections in eel: a review (Diseases of Aquatic Organisms)",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản III & Trường Thuỷ sản — Đại học Cần Thơ: Tài liệu kỹ thuật nuôi và phòng trị bệnh cá chình hoa tại Việt Nam"
  ]
}
```

#### 54. Bệnh viêm ruột, chướng bụng và lồi hậu môn do vi khuẩn ở cá sặc rằn
```json
{
  "id": "benh-viem-ruot-chuong-bung-vi-khuan-ca-sac-ran",
  "name": "Bệnh viêm ruột, chướng bụng và lồi hậu môn do vi khuẩn ở cá sặc rằn",
  "agent": "Vi khuẩn cơ hội đường ruột Aeromonas hydrophila và Edwardsiella spp.",
  "group": "Vi khuẩn",
  "species": ["ca-sac-ran"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh đường ruột rất phổ biến ở cá sặc rằn (Trichopodus pectoralis) nuôi thâm canh tại Cà Mau, Hậu Giang, An Giang và Đồng Tháp; do cá sặc rằn có ống ruột rất dài thích nghi ăn tạp – thực vật nên khi ăn quá nhiều thức ăn giàu đạm/kém chất lượng hoặc nước đáy ô nhiễm rất dễ viêm ruột cấp, chướng hơi và chết rải rác kéo dài.",
  "symptoms": [
    "Bụng cá sặc rằn phình to bất thường, ấn nhẹ thấy mềm nhão chứa hơi hoặc dịch lỏng, chảy dịch nhầy màu vàng đục lẫn máu ra lỗ hậu môn",
    "Lỗ hậu môn sưng đỏ tấy, lồi rõ ra ngoài; da thân chuyển sậm đen, cá giảm ăn hoặc bỏ ăn hoàn toàn",
    "Cá bơi lờ đờ mất thăng bằng, tách đàn nổi sát mặt nước hoặc dạt vào bờ cỏ, phản ứng rất yếu",
    "Mổ khám thấy toàn bộ ống ruột sưng đỏ viêm nặng, thành ruột mỏng dễ đứt, bên trong trống thức ăn mà chứa đầy dịch nhầy bọt khí có mùi hôi"
  ],
  "causes": [
    "Cho ăn thức ăn công nghiệp bị ẩm mốc, bảo quản kém hoặc cho ăn quá dư thừa vượt khả năng tiêu hoá của đường ruột cá sặc rằn",
    "Nước ao nuôi tù đọng lâu ngày, đáy ao tích tụ dày mùn bã hữu cơ và bùn đen yếm khí làm mật độ vi khuẩn đường ruột bùng phát mạnh",
    "Thay đổi đột ngột loại thức ăn hoặc thời tiết nắng mưa giao mùa làm rối loạn hệ vi sinh đường ruột của cá"
  ],
  "protocol": [
    "Ngưng cho ăn ngay từ một đến hai ngày để giảm tải cho đường ruột đang viêm cấp; vớt sạch cá chết hằng ngày mang lên bờ xử lý hợp vệ sinh.",
    "Thay dần một phần nước ao sạch đã lắng lọc, tăng cường sục khí và xử lý nước ao bằng chế phẩm sát trùng được phép lưu hành, sau đó cấy vi sinh phân huỷ hữu cơ đáy ao.",
    "Lấy mẫu ruột và nội tạng cá bệnh gửi phòng xét nghiệm thú y thuỷ sản kiểm tra tác nhân vi khuẩn và làm kháng sinh đồ nếu tỷ lệ chết tăng nhanh; chỉ dùng thuốc thú y được phép lưu hành theo chỉ dẫn của cán bộ thú y và tuyệt đối không dùng chất cấm theo Thông tư 10/2016/TT-BNNPTNT.",
    "Khi cá bắt đầu ăn trở lại, cho ăn lượng nhỏ thức ăn tươi mới chất lượng tốt có trộn men tiêu hoá (probiotics), enzyme tiêu hoá và Vitamin C giúp phục hồi niêm mạc ruột."
  ],
  "prevention": [
    "Quản lý chặt khẩu phần ăn cho cá sặc rằn theo kích cỡ và thời tiết, tuyệt đối không dùng thức ăn ẩm mốc hoặc cho ăn dư thừa",
    "Cải tạo ao kỹ trước vụ nuôi, định kỳ sử dụng vi sinh xử lý đáy ao và thay nước sạch tránh tích tụ khí độc NH3/H2S",
    "Định kỳ bổ sung men tiêu hoá và Vitamin C vào thức ăn để giữ ổn định hệ vi sinh đường ruột cho đàn cá"
  ],
  "productIds": [],
  "sources": [
    "Trường Thuỷ sản — Đại học Cần Thơ: Tài liệu kỹ thuật nuôi thương phẩm và phòng trị bệnh cá sặc rằn (Trichopodus pectoralis) tại ĐBSCL",
    "Trung tâm Khuyến nông Quốc gia — Quy trình kỹ thuật nuôi cá sặc rằn thâm canh an toàn sinh học",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản II — Báo cáo quản lý sức khoẻ cá đặc sản vùng Đồng bằng sông Cửu Long"
  ]
}
```

### 2.4. Nhóm 4: Hội Chứng & Vấn Đề Thực Tế Ở Ao Và Vùng Nuôi (6 hội chứng)

#### 55. Hội chứng phân tầng nước, lật đáy gây tôm chết sau mưa và cá chết khi trở trời
```json
{
  "id": "hoi-chung-phan-tang-lat-day-sau-mua-lon",
  "name": "Hội chứng phân tầng nước, lật đáy gây tôm chết sau mưa và cá chết khi trở trời",
  "agent": "Hiện tượng phân tầng nhiệt độ – độ mặn và đảo lộn tầng đáy yếm khí (turnover / lật đáy ao) khi mưa lớn, giông lốc hoặc trời âm u trở gió, làm giải phóng đồng loạt khí độc H2S, NH3 và tụt oxy hoà tan đột ngột",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-chep", "tram-co", "ca-loc", "ca-keo", "cua-bien"],
  "severity": "Rất nguy hiểm",
  "summary": "Sự cố thực tế gây thiệt hại nặng nề và phổ biến nhất ngoài ao nuôi (bà con thường gọi là tôm chết sau mưa lớn hoặc cá chết khi trở trời): sau những ngày nắng gắt gặp mưa rào lớn hay gió lạnh chuyển mùa, lớp nước mặt lạnh và nhạt hơn chìm xuống đẩy tầng nước đáy thiếu oxy, giàu khí độc H2S/NH3 trồi lên khắp ao khiến tôm lột xác chết rớt đáy và cá nổi đầu chết hàng loạt chỉ trong một đêm.",
  "symptoms": [
    "Ngay sau cơn mưa rào lớn (nhất là mưa đầu mùa sau chuỗi ngày nắng nóng) hoặc đêm trời âm u trở gió: nước ao đột ngột chuyển màu đục xám/nâu bẩn, nổi nhiều bọt nhớt và bốc mùi trứng thối hoặc bùn hôi",
    "Ở ao tôm: tôm đồng loạt tấp mé bờ, kéo đàn chạy vòng quanh ao, nhiều con mềm vỏ dính vỏ lột xác không hoàn toàn rồi chết rớt đáy rải rác đến hàng loạt (đặc biệt về khuya và rạng sáng)",
    "Ở ao cá: cả đàn cá đồng loạt nổi đầu dày đặc lên mặt nước đớp khí gấp gáp, tập trung kín quanh quạt nước/vòi phun, không chạy khi vỗ tay rồi ngạt chết hàng loạt vào gần sáng",
    "Kiểm tra nhanh nước ao thấy oxy hoà tan (DO) tụt sâu đột ngột, pH và độ kiềm giảm nhanh (ở ao tôm độ mặn tầng mặt giảm mạnh), khí độc H2S và NH3 tăng vọt"
  ],
  "causes": [
    "Ao nuôi có tầng bùn đáy dày tích tụ hữu cơ lâu ngày không được xi-phông hoặc xử lý vi sinh, tạo vùng đáy yếm khí chứa lượng lớn H2S, NH3 và bùn đen",
    "Nắng nóng nhiều ngày làm tầng nước mặt nóng, đến khi mưa lớn kéo dài tạo lớp nước mưa lạnh – độ mặn thấp (và có tính axit) gây phân tầng mạnh rồi đột ngột đảo lộn toàn bộ cột nước (lật đáy)",
    "Không chạy quạt nước đảo tầng trong lúc mưa, không xả bớt lớp nước mưa tầng mặt và không đánh vôi bờ ao khiến nước phèn, bùn đất từ bờ ao rửa trôi xuống ao"
  ],
  "protocol": [
    "Chạy tối đa toàn bộ hệ thống quạt nước, sục khí đáy ngay từ lúc bắt đầu mưa và liên tục suốt đêm để phá phân tầng nước, cấp oxy tức thì và đẩy khí độc H2S/NH3 bay hơi khỏi ao.",
    "Mở cống xả tràn nhẹ lớp nước mưa tầng mặt (với ao tôm nước lợ/mặn) để tránh tụt đột ngột độ mặn và pH; ngưng cho ăn hoàn toàn trong và ngay sau cơn mưa lớn.",
    "Đo nhanh pH, độ kiềm, oxy hoà tan và khí độc: sử dụng chất cấp oxy tức thì (oxy viên/bột chuyên dùng thuỷ sản) nếu cá/tôm đang ngạt nặng, kết hợp tạt vôi/khoáng phù hợp để nâng ổn định pH – độ kiềm và dùng sản phẩm hấp thu khí độc (như Yucca, Zeolite).",
    "Sau khi môi trường tạm ổn định, xi-phông loại bỏ bùn bẩn và xác tôm/cá chết ở rốn ao, cấy lại men vi sinh phân huỷ hữu cơ và trộn Vitamin C, khoáng chất vào thức ăn giúp đàn vật nuôi chống sốc phục hồi."
  ],
  "prevention": [
    "Chủ động rải vôi quanh bờ ao trước khi dự báo có mưa lớn để trung hoà axit nước mưa và ngăn phèn bờ ao rửa trôi xuống ao",
    "Luôn chạy quạt nước và sục khí liên tục trong lúc trời mưa hoặc khi trời âm u trở gió để chống phân tầng nhiệt độ – độ mặn",
    "Định kỳ xi-phông đáy, xử lý vi sinh đáy ao để không tích tụ lớp bùn đen yếm khí và chủ động giảm hoặc ngưng cữ ăn khi thời tiết chuyển xấu"
  ],
  "productIds": [],
  "sources": [
    "FAO & Boyd C.E. — Pond Water Quality Management: Thermal/Salinity Stratification and Pond Turnover",
    "Trung tâm Khuyến nông Quốc gia — Khuyến cáo kỹ thuật quản lý ao nuôi tôm, cá trong mùa mưa bão và thời điểm giao mùa",
    "Trường Thuỷ sản — Đại học Cần Thơ & Viện NTTS II: Tài liệu quản lý chất lượng nước và phòng chống sốc môi trường ao nuôi ĐBSCL"
  ]
}
```

#### 56. Hội chứng tôm chạy đàn tấp bờ kéo dài (Running Mortality Syndrome — RMS)
```json
{
  "id": "hoi-chung-tom-chay-dan-rms",
  "name": "Hội chứng tôm chạy đàn tấp bờ kéo dài (Running Mortality Syndrome — RMS)",
  "agent": "Hội chứng đa yếu tố do suy thoái nền đáy ao kéo dài (tích tụ hữu cơ, khí độc NH3/NO2/H2S), biến động tảo – độ kiềm, mật độ nuôi quá cao kết hợp bội nhiễm vi khuẩn Vibrio cơ hội",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su"],
  "severity": "Rất nguy hiểm",
  "summary": "Hội chứng thực tế rất nan giải trong nuôi tôm thẻ chân trắng thâm canh (đặc biệt sau 30–60 ngày nuôi), gọi là Running Mortality Syndrome (RMS): tôm chết rải rác âm ỉ mỗi ngày kéo dài nhiều tuần dù xét nghiệm PCR âm tính với các virus nguy hiểm như WSSV, TSV, IMNV, làm hao hụt dần 40–70% đàn và khiến người nuôi tốn kém lớn nếu không cắt đúng nguyên nhân nền đáy.",
  "symptoms": [
    "Tôm thường xuyên bơi lờ đờ thành từng nhóm nhỏ tấp mé bờ ao hoặc chạy vòng theo thành bạt (chạy đàn) ngay cả khi máy quạt vẫn đang hoạt động",
    "Mỗi ngày có một lượng tôm chết rải rác chìm ở rốn ao/đáy ao (ban đầu ít rồi tăng dần liên tục suốt nhiều tuần), kéo nhá thấy sức ăn thất thường",
    "Tôm bệnh thường có màu thân hồng nhạt hoặc sẫm xỉn, râu gãy ngắn, gan tuỵ hơi nhợt hoặc sưng nhẹ, ruột đứt khúc hoặc ít thức ăn, cơ bụng có thể hơi đục nhẹ nhưng không có đốm trắng tròn dưới vỏ đầu ngực",
    "Xét nghiệm nhanh thường âm tính với các virus cấp tính phổ biến (WSSV, YHV, IMNV) nhưng mẫu nước – đáy ao lại có mật độ Vibrio cao, chất hữu cơ và khí độc NO2/NH3 tích tụ lớn"
  ],
  "causes": [
    "Mật độ thả nuôi quá dày vượt sức tải sinh học của ao khiến nền đáy nhanh chóng tích tụ chất thải hữu cơ, thức ăn dư và khí độc kéo dài",
    "Quản lý tảo và độ kiềm không ổn định (tảo tàn liên tục, độ pH dao động lớn giữa sáng và chiều) làm tôm bị stress mạn tính và suy giảm miễn dịch",
    "Bội nhiễm vi khuẩn Vibrio cơ hội trên nền đàn tôm đang yếu hoặc đồng nhiễm nhẹ vi bào tử trùng EHP làm tôm chết lai rai không dứt"
  ],
  "protocol": [
    "Lấy mẫu tôm sống có dấu hiệu tấp bờ gửi phòng thí nghiệm xét nghiệm PCR loại trừ các bệnh truyền nhiễm nguy hiểm (WSSV, AHPND, EHP, DIV1) và kiểm tra ngay toàn bộ chỉ tiêu nước – đáy ao (DO, pH, kiềm, NH3, NO2, H2S, mật độ Vibrio).",
    "Giảm mạnh lượng thức ăn hoặc cắt cữ ăn một đến hai ngày, xi-phông thật sạch rốn ao và gom bỏ triệt để tôm chết hằng ngày để cắt nguồn lây nhiễm vi khuẩn cơ hội.",
    "Thay nước sạch từ ao lắng đã xử lý đạt chuẩn, san thưa mật độ (nếu có ao dự phòng sẵn sàng và tôm chưa quá yếu), tăng cường sục khí đáy và sử dụng vi sinh liều tăng cường làm sạch nền đáy – ức chế Vibrio.",
    "Bổ sung khoáng chất tạt nước, Vitamin C, chất tăng cường miễn dịch, sản phẩm bổ gan và men tiêu hoá đường ruột; trường hợp tôm đã đạt cỡ thương phẩm và tỷ lệ rớt đáy tiếp tục tăng nên cân nhắc thu hoạch tỉa để bảo toàn hiệu quả."
  ],
  "prevention": [
    "Thiết kế ao nuôi có hệ thống xi-phông đáy hiệu quả, ao lắng xử lý nước sạch và thả nuôi với mật độ phù hợp điều kiện hạ tầng ao",
    "Quản lý chặt chẽ lượng thức ăn qua nhá (sàng ăn), tuyệt đối tránh dư thừa thức ăn tích tụ đáy ao sau ngày nuôi thứ 30",
    "Định kỳ kiểm tra các chỉ số khí độc, mật độ Vibrio và duy trì cấy vi sinh đáy ao liên tục suốt vụ nuôi"
  ],
  "productIds": [],
  "sources": [
    "FAO & NACA — Running Mortality Syndrome (RMS) in Penaeus vannamei Farming in Asia (Technical Advisory)",
    "Alavandi S.V. et al. — Investigation of Running Mortality Syndrome (RMS) in farmed Penaeus vannamei (Aquaculture / CIBA)",
    "Trường Thuỷ sản — Đại học Cần Thơ & Viện NTTS II: Tài liệu quản lý sức khoẻ và xử lý sự cố ao nuôi tôm thẻ chân trắng thâm canh"
  ]
}
```

#### 57. Hội chứng sốc lạnh, chết rét mùa đông ở cá nước ấm và tôm
```json
{
  "id": "hoi-chung-soc-lanh-chet-ret-mua-dong",
  "name": "Hội chứng sốc lạnh, chết rét mùa đông ở cá nước ấm và tôm",
  "agent": "Nhiệt độ nước hạ thấp đột ngột xuống dưới ngưỡng chịu lạnh sinh lý (< 12–15°C đối với cá rô phi, điêu hồng, cá chim, cá bớp, tôm thẻ) trong các đợt không khí lạnh tăng cường mùa đông",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-ro-phi", "ca-dieu-hong", "ca-tra", "ca-loc", "ca-bop", "ca-mu", "ca-chem", "tom-the", "tom-su"],
  "severity": "Rất nguy hiểm",
  "summary": "Thiệt hại thực tế rất nghiêm trọng hằng năm vào mùa đông tại miền Bắc và Bắc Trung Bộ (và các đợt rét đậm bất thường ở miền Trung): khi nhiệt độ nước giảm sâu kéo dài, các loài cá nước ấm và tôm bị ức chế trao đổi chất, tê liệt thần kinh, suy giảm miễn dịch nặng dẫn đến bội nhiễm nấm thuỷ mi/lở loét rồi chết rét hàng loạt.",
  "symptoms": [
    "Cá nước ấm (rô phi, điêu hồng, cá bớp, cá mú, cá chẽm) và tôm đột ngột ngừng ăn hoàn toàn, nằm bất động tụ từng đám dưới chỗ sâu nhất của ao/lồng",
    "Khi nhiệt độ nước tụt dưới ngưỡng chịu lạnh: cá mất thăng bằng, bơi lờ đờ nghiêng thân, nổi vật vờ trên mặt nước hoặc dạt mé bờ, phản ứng cực chậm khi chạm tay",
    "Trên da, vây và mang cá dễ bong nhớt, xuất huyết nhẹ và nhanh chóng mọc các búi nấm thuỷ mi trắng xám hoặc vết loét đỏ do vi khuẩn cơ hội",
    "Tôm bị tê cóng, bỏ ăn, cơ bụng có thể chuyển trắng đục do sốc lạnh, không lột xác được và chết rải rác đến hàng loạt dưới đáy ao"
  ],
  "causes": [
    "Không khí lạnh tăng cường (rét đậm, rét hại kéo dài) làm nhiệt độ nước ao nông và lồng bè giảm sâu đột ngột dưới 12–15°C",
    "Ao nuôi có mực nước quá nông, không có hệ thống chắn gió bắc hoặc nhà lưới/nhà bạt che phủ giữ ấm cho đàn vật nuôi qua đông",
    "Tiếp tục cho ăn bình thường hoặc kéo lưới đánh bắt, thay nước lạnh đột ngột trong ngày rét đậm làm cá, tôm mất sức và xây xước da"
  ],
  "protocol": [
    "Ngưng cho ăn hoàn toàn khi nhiệt độ nước hạ thấp dưới ngưỡng bắt mồi của từng loài (thường dưới 15–16°C với cá nước ấm, tôm) để tránh thức ăn dư thối đáy ao và tránh cá tiêu tốn năng lượng tiêu hoá.",
    "Tuyệt đối không kéo lưới đánh bắt tỉa hay gây tiếng động xáo trộn mạnh trong những ngày rét đậm để cá giữ nguyên lớp nhớt bảo vệ, tránh bội nhiễm nấm thuỷ mi.",
    "Nâng tối đa mực nước ao lên mức sâu nhất có thể (1,8–2,0 m trở lên), che chắn gió hướng Đông Bắc bằng bạt/phên hoặc làm giàn che phủ bề mặt một phần ao (nhất là khu vực rốn sâu trú đông); với lồng bè biển/sông thì hạ sâu lồng nuôi xuống tầng nước ấm ổn định hơn.",
    "Khi nắng ấm trở lại và nhiệt độ nước tăng dần: tập cho ăn lại thật nhẹ từ từ kết hợp bổ sung Vitamin C, Vitamin E, beta-glucan và theo dõi sớm dấu hiệu nấm thuỷ mi/vi khuẩn để xử lý kịp thời."
  ],
  "prevention": [
    "Chủ động thu hoạch sớm cá nước ấm (rô phi, điêu hồng, cá chim, cá bớp, tôm) đã đạt cỡ thương phẩm trước khi các đợt rét đậm mùa đông tràn về",
    "Chuẩn bị ao trú đông đủ sâu, có rãnh sâu tránh rét, che chắn gió Bắc hoặc làm nhà bạt giữ nhiệt (đối với ao ương giống và nuôi tôm vụ đông miền Bắc)",
    "Tăng cường dinh dưỡng (bổ sung Vitamin C, dầu cá, khoáng chất) vỗ béo nâng cao sức đề kháng cho đàn cá, tôm từ cuối mùa thu trước khi bước vào mùa lạnh"
  ],
  "productIds": [],
  "sources": [
    "Cục Thuỷ sản & Trung tâm Khuyến nông Quốc gia — Hướng dẫn các biện pháp phòng chống rét cho thuỷ sản nuôi vụ đông tại miền Bắc và Bắc Trung Bộ",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I — Kỹ thuật phòng chống rét và nuôi qua đông cá rô phi, cá biển, tôm nước lợ",
    "FAO — Cold Stress and Overwintering Management in Warmwater Fish and Shrimp Aquaculture"
  ]
}
```

#### 58. Hội chứng pH tăng cao đột biến (> 9,0) gây cháy mang và ngộ độc kiềm ở tôm, cá
```json
{
  "id": "hoi-chung-ph-tang-cao-chay-mang",
  "name": "Hội chứng pH tăng cao đột biến (> 9,0) gây cháy mang và ngộ độc kiềm ở tôm, cá",
  "agent": "Độ pH nước ao tăng vượt ngưỡng 9,0–9,5 do tảo nở hoa quang hợp mạnh buổi chiều nắng gắt hoặc do bón quá lượng vôi sống (CaO) / vôi tôi (Ca(OH)2), gây ăn mòn kiềm biểu mô mang và đẩy tỷ lệ khí độc NH3 tự do tăng vọt",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-chep", "tram-co", "ca-that-lat"],
  "severity": "Nguy hiểm",
  "summary": "Sự cố môi trường rất phổ biến trong ao nuôi giàu dinh dưỡng mùa nắng nóng hoặc ao mới bón vôi không đúng kỹ thuật: pH buổi chiều tăng vọt trên 9,0 và dao động ngày – đêm vượt 0,8–1,0 đơn vị làm bỏng cháy tơ mang, rối loạn trao đổi ion – thải Amoniac, khiến tôm cá nổi đầu, sốc kiềm và chết rải rác đến hàng loạt vào chiều tối.",
  "symptoms": [
    "Tôm, cá có biểu hiện bứt rứt, bơi dạt bờ hoặc nổi đầu sát mặt nước nhiều nhất vào buổi chiều nắng gắt (14–17 giờ) dù oxy hoà tan trong ao lúc này rất cao",
    "Quan sát mang cá thấy tơ mang sưng phồng, rìa tơ mang trắng bệch hoặc xơ cháy, tiết rất nhiều nhớt đục; da cá và giác mạc mắt có thể mờ đục nhẹ",
    "Ở tôm: mang tôm sưng nhợt hoặc bám cặn tảo, tôm khó lột xác, dễ bị cong thân đục cơ nhẹ và giảm ăn rõ rệt vào cữ chiều",
    "Nước ao thường có màu xanh đậm đặc quánh (tảo nở hoa quá dày) hoặc có cặn vôi trắng; đo pH buổi chiều vượt trên 9,0 và biên độ dao động pH sáng – chiều rất lớn"
  ],
  "causes": [
    "Tảo trong ao phát triển quá dày (ao giàu dinh dưỡng, độ kiềm thấp khả năng đệm kém) quang hợp mạnh tiêu thụ hết khí CO2 hoà tan làm pH buổi chiều tăng vọt trên 9,0",
    "Lạm dụng vôi sống (CaO) hoặc bón vôi vào buổi trưa nắng nóng khi pH ao đã cao",
    "Khi pH tăng trên 9,0, phần lớn tổng đạm Amoni (TAN) trong ao chuyển sang dạng khí NH3 tự do cực độc làm trầm trọng thêm tình trạng ngộ độc cấp"
  ],
  "protocol": [
    "Đo ngay pH sáng – chiều, độ kiềm và khí độc NH3; tạm ngưng bón tất cả các loại vôi nâng pH (CaO, Ca(OH)2) và giảm lượng thức ăn để hạn chế nguồn đạm thải.",
    "Áp dụng các biện pháp hạ pH từ từ an toàn (không hạ quá 0,5 đơn vị trong một ngày để tránh sốc ngược): thay dần một phần nước sạch có pH trung tính từ ao lắng, sử dụng mật rỉ đường kết hợp chế phẩm vi sinh (như vi khuẩn quang hợp/Bacillus) ủ sục khí tạt ao để cung cấp CO2 sinh học và cắt giảm mật độ tảo dư thừa.",
    "Chạy quạt nước mạnh vào ban đêm và rạng sáng (đặc biệt khi mật độ tảo bắt đầu giảm để phòng tụt oxy do tảo tàn).",
    "Bổ sung sản phẩm hấp thu khí độc NH3 (như Yucca) và trộn Vitamin C, khoáng chất vào thức ăn giúp phục hồi tổn thương mang."
  ],
  "prevention": [
    "Duy trì độ kiềm (hệ đệm) ổn định trong ao nuôi để hạn chế biên độ dao động pH sáng – chiều vượt quá 0,5 đơn vị",
    "Kiểm soát mật độ tảo ở mức vừa phải (màu trà hoặc xanh đọt chuối non, độ trong phù hợp), không để tảo phát triển quá dày đặc",
    "Luôn đo pH nước trước khi bón vôi và chọn đúng loại vôi/khoáng phù hợp (tránh dùng vôi sống CaO khi pH ao đã trên 8,0)"
  ],
  "productIds": [],
  "sources": [
    "Boyd C.E. & Tucker C.S. — Pond Aquaculture Water Quality Management (Chương High pH, Alkalinity Buffering & Ammonia Toxicity)",
    "FAO — Water Quality and Stress Management in Freshwater and Brackishwater Aquaculture",
    "Trường Thuỷ sản — Đại học Cần Thơ: Giáo trình Quản lý chất lượng nước trong nuôi trồng thuỷ sản"
  ]
}
```

#### 59. Hội chứng nghẹt mang do nước đục phù sa, bùn lơ lửng cao mùa mưa lũ
```json
{
  "id": "hoi-chung-nghet-mang-phu-sa-mua-lu",
  "name": "Hội chứng nghẹt mang do nước đục phù sa, bùn lơ lửng cao mùa mưa lũ",
  "agent": "Hàm lượng chất rắn lơ lửng (TSS), phù sa mịn và keo sét tăng đột biến trong nước sông, suối mùa mưa lũ bám bít tắc và mài mòn tơ mang cá",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-dieu-hong", "ca-ro-phi", "ca-hoi-van", "ca-tam", "ca-chep", "tram-co", "ca-chach"],
  "severity": "Nguy hiểm",
  "summary": "Sự cố môi trường mùa mưa lũ rất phổ biến tại hai vùng nuôi trọng điểm: cá nuôi lồng bè trên sông Tiền – sông Hậu, sông lớn miền Bắc – miền Trung và cá nước lạnh (cá hồi vân, cá tầm) lấy nước suối vùng núi Sa Pa, Lâm Đồng; phù sa bùn mịn bám đặc lên tơ mang gây nghẹt hô hấp, sưng tơ mang và tạo vết xước mở đường cho bệnh thối mang vi khuẩn.",
  "symptoms": [
    "Nước sông, suối hoặc ao cấp nước chuyển màu đỏ đục nặng, vàng sẫm như nước phù sa lũ, tầm nhìn độ trong giảm xuống dưới 10–15 cm",
    "Cá đồng loạt bỏ ăn, nổi đầu đớp khí gấp gáp, tập trung gần mặt nước hoặc dạt về phía cuối dòng chảy, thở rất mạnh (nắp mang đóng mở nhanh và rộng)",
    "Vạch nắp mang kiểm tra thấy các tơ mang phủ kín một lớp bùn phù sa mịn màu nâu đỏ trộn lẫn dịch nhầy đặc quánh; các đầu tơ mang sưng phồng, có thể có chấm xuất huyết nhỏ do bị hạt cát mịn cọ xước",
    "Cá yếu dần và chết rải rác đến hàng loạt (đặc biệt cá hồi vân, cá tầm và cá điêu hồng nuôi lồng bè rất nhạy cảm với độ đục cao kéo dài)"
  ],
  "causes": [
    "Mưa lớn kéo dài ở thượng nguồn gây lũ quét, sạt lở đất làm nồng độ phù sa, bùn mịn và rác hữu cơ trong nước sông suối tăng đột biến",
    "Hệ thống nuôi cá nước lạnh không có bể lắng lọc phù sa dự phòng hoặc lưới chắn rác bị tắc, nước đục chảy thẳng vào bể nuôi",
    "Lồng bè nuôi cá trên sông đặt ngay luồng nước chảy xiết nhiều phù sa và không có biện pháp giảm dòng, che chắn hoặc cung cấp oxy hỗ trợ"
  ],
  "protocol": [
    "Ngưng cho ăn hoàn toàn trong những giờ nước lũ đục cao đỉnh điểm để giảm nhu cầu tiêu thụ oxy của đàn cá và tránh lãng phí thức ăn trôi theo dòng chảy.",
    "Tăng cường chạy sục khí/bơm oxy tối đa cho bể và lồng nuôi để bù đắp khả năng trao đổi khí đang bị suy giảm do bùn bám mang.",
    "Với trại nuôi cá hồi vân, cá tầm dùng nước suối: chuyển tạm sang nguồn nước dự trữ/bể lắng lọc cát sỏi tuần hoàn (nếu có) hoặc giảm lưu lượng nước đục đầu vào, đồng thời xả cặn bùn lắng ở đáy bể liên tục.",
    "Với ao đất: tuyệt đối đóng cống không cấp nước sông đang đục lũ vào ao; khi nước lũ rút và trong dần, theo dõi sát tình trạng mang cá để xử lý sớm nếu có bội nhiễm vi khuẩn thối mang (Flavobacterium/Aeromonas) hoặc nấm thuỷ mi, đồng thời bổ sung Vitamin C giúp cá phục hồi."
  ],
  "prevention": [
    "Xây dựng hệ thống bể lắng – lọc thô nhiều ngăn cho các trại nuôi cá tầm, cá hồi vân sử dụng nước suối vùng núi trước mùa mưa bão",
    "Bố trí ao lắng trữ nước sạch cho ao nuôi cá nước ngọt để không phải lấy trực tiếp nước sông mùa lũ đục phù sa",
    "Chọn vị trí neo đậu lồng bè an toàn tránh luồng lũ xiết, trang bị sẵn máy sục khí/bình oxy dự phòng và chủ động thu hoạch bớt cá đạt cỡ trước đỉnh lũ"
  ],
  "productIds": [],
  "sources": [
    "FAO — Impact of Suspended Solids and Siltation on Fish Gill Health in Aquaculture",
    "Viện Nghiên cứu Nuôi trồng Thuỷ sản I & II — Khuyến cáo kỹ thuật ứng phó mưa lũ và nước đục phù sa cho cá lồng bè sông và cá nước lạnh vùng núi",
    "Trung tâm Khuyến nông Quốc gia — Hướng dẫn phòng chống thiên tai mùa mưa lũ trong nuôi trồng thuỷ sản"
  ]
}
```

#### 60. Hội chứng thuỷ triều đỏ (nở hoa tảo độc ven biển — HABs) ở cá biển và nhuyễn thể nuôi lồng/bãi
```json
{
  "id": "hoi-chung-thuy-trieu-do-habs-ven-bien",
  "name": "Hội chứng thuỷ triều đỏ (nở hoa tảo độc ven biển — HABs) ở cá biển và nhuyễn thể nuôi lồng/bãi",
  "agent": "Bùng phát mật độ cực lớn vi tảo biển gây hại (Harmful Algal Blooms — HABs như Noctiluca scintillans, Karenia spp., Cochlodinium spp., Alexandrium spp., Phaeocystis globosa)",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-mu", "ca-chem", "ca-bop", "ca-hong", "ca-trap", "bao-ngu", "so-diep", "vem-xanh", "oc-huong", "ghe-xanh"],
  "severity": "Rất nguy hiểm",
  "summary": "Thảm hoạ môi trường ven biển từng nhiều lần gây chết hàng loạt cá biển nuôi lồng bè, tôm hùm, ốc hương và nhuyễn thể tại Bình Thuận, Ninh Thuận, Khánh Hoà, Phú Yên và vịnh Bắc Bộ; tảo biển nở hoa nhuộm nước biển thành màu đỏ nâu, hồng cam hoặc xanh nhớt, gây cạn kiệt oxy ban đêm, tiết dịch nhầy bít tắc mang và phóng thích độc tố tan máu/thần kinh giết cá nhanh trong vài giờ.",
  "symptoms": [
    "Nước biển vùng nuôi đột ngột đổi màu bất thường (đỏ gạch, hồng cam, nâu sẫm hoặc xanh nhớt nổi váng bọt dày đặc), có mùi tanh nồng và đôi khi phát sáng lân tinh mạnh vào ban đêm",
    "Cá biển trong lồng bè đồng loạt hoảng loạn, bơi hỗn loạn sát mặt nước, thở gấp đớp khí liên tục rồi mất thăng bằng nằm nghiêng chết hàng loạt rất nhanh (đặc biệt từ nửa đêm đến sáng sớm)",
    "Vạch mang cá thấy tơ mang sưng phồng, phủ dày dịch nhầy nhớt đục lẫn cặn tảo màu nâu/đỏ và có vết xuất huyết li ti",
    "Ở nhuyễn thể (bào ngư, sò điệp, vẹm xanh, ốc hương) và ghẹ xanh: ốc bò nổi lên khỏi cát, bào ngư rụng bám, sò/vẹm há vỏ chết rải rác đến hàng loạt (đồng thời nhuyễn thể hai mảnh vỏ còn tích luỹ độc tố sinh học gây nguy hiểm cho người tiêu dùng nếu thu hoạch lúc có tảo độc)"
  ],
  "causes": [
    "Hiện tượng phú dưỡng nước biển ven bờ do chất thải nuôi trồng mật độ dày và nước thải sinh hoạt tích tụ kết hợp nắng nóng, biển lặng gió ít trao đổi nước",
    "Biến động dòng nước trồi ven bờ (upwelling) miền Trung vào mùa hè mang dinh dưỡng tầng đáy lên tầng mặt kích thích vi tảo biển nở hoa đột biến",
    "Lồng bè nuôi đặt cố định trong các vịnh kín, không di dời kịp khi vệt nước thuỷ triều đỏ trôi dạt vào vùng nuôi"
  ],
  "protocol": [
    "Ngưng cho ăn hoàn toàn ngay khi phát hiện dấu hiệu nước biển đổi màu bất thường hoặc nhận cảnh báo tảo nở hoa từ cơ quan quan trắc môi trường thuỷ sản.",
    "Với bè lồng cá biển: nhanh chóng kéo di dời bè lồng ra khỏi vùng vệt nước thuỷ triều đỏ đến khu vực nước biển trong sạch nếu điều kiện cho phép; trường hợp không thể di dời, chạy sục khí tầng sâu liên tục và hạ sâu lưới lồng (nếu vệt tảo chỉ tập trung dày ở tầng nước mặt).",
    "Với ao/bể nuôi ốc hương, bào ngư, ghẹ xanh ven biển: tuyệt đối đóng kín cống cấp nước, ngưng hoàn toàn việc lấy nước biển ngoài tự nhiên vào ao trong suốt thời gian xuất hiện thuỷ triều đỏ và chạy quạt/sục khí tối đa.",
    "Thu gom ngay cá, nhuyễn thể chết xử lý hợp vệ sinh; tuyệt đối không thu hoạch tiêu thụ nhuyễn thể hai mảnh vỏ (sò điệp, vẹm xanh) trong vùng đang có tảo độc cho đến khi cơ quan chức năng kiểm tra xác nhận an toàn độc tố sinh học (PSP/DSP/ASP)."
  ],
  "prevention": [
    "Thường xuyên theo dõi bản tin cảnh báo quan trắc môi trường biển của Viện Nghiên cứu Hải sản, Viện NTTS III và Chi cục Thuỷ sản địa phương, đặc biệt vào mùa hè (tháng 5–8 ở miền Trung)",
    "Quy hoạch mật độ lồng bè hợp lý trong giới hạn sức tải của vịnh, sử dụng thức ăn công nghiệp viên giảm thiểu phú dưỡng hữu cơ vùng biển ven bờ",
    "Chuẩn bị sẵn phương án ao lắng trữ nước sạch cho khu nuôi trên bờ và phương án kỹ thuật sục khí/di dời lồng bè khi xảy ra sự cố tảo nở hoa"
  ],
  "productIds": [],
  "sources": [
    "FAO & IOC-UNESCO — Harmful Algal Blooms (HABs) and Impacts on Marine Aquaculture",
    "Viện Hải dương học Nha Trang & Viện Nghiên cứu Nuôi trồng Thuỷ sản III — Nghiên cứu hiện tượng thuỷ triều đỏ (Noctiluca, Phaeocystis, tảo giáp độc) tại vùng biển Nam Trung Bộ và vịnh Bắc Bộ",
    "Cục Thuỷ sản — Bộ NN&PTNT: Hướng dẫn giám sát cảnh báo môi trường và an toàn thực phẩm nhuyễn thể hai mảnh vỏ vùng có tảo độc"
  ]
}
```
