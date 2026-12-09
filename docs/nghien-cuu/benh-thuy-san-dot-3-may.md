# Kho Bệnh & Vấn Đề Sức Khoẻ Thuỷ Sản Bổ Sung Đợt 3 — Phần Tôm & Cá Nước Ngọt (Mây)

> **Mục tiêu:** Bổ sung thêm **50 bệnh và vấn đề sức khoẻ phổ biến tại Việt Nam** thuộc hai nhóm được phân công cho Mây (**Tôm** và **Cá nước ngọt / cá kèo**), hoàn toàn **không trùng lặp** với 104 bệnh đã có trong `.phoi-hop/danh-sach-benh.txt` và `src/catalog.js`, đồng thời không chồng chéo với phần việc của Claude (cá biển, cua/ghẹ, nhuyễn thể, ếch, lươn, ba ba).
>
> **Phạm vi loài phủ sóng (18 loài/nhóm loài trong phạm vi phân công):**
> - **Tôm (4 loài):** Tôm thẻ chân trắng (`tom-the`), Tôm sú (`tom-su`), Tôm càng xanh (`tom-cang-xanh`), Tôm hùm bông (`tom-hum-bong` — *mới*).
> - **Cá nước ngọt & cá kèo (14 loài):** Cá tra (`ca-tra`), Cá rô phi (`ca-ro-phi`), Cá điêu hồng (`ca-dieu-hong`), Cá chép (`ca-chep`), Cá trắm cỏ (`tram-co`), Cá trắm đen (`tram-den` — *mới*), Cá mè (`ca-me`), Cá lóc (`ca-loc`), Cá trê (`ca-tre`), Cá rô đồng (`ca-ro-dong` — *mới*), Cá bống tượng (`ca-bong-tuong` — *mới*), Cá chình (`ca-chinh` — *mới*), Cá sặc rằn (`ca-sac-ran` — *mới*), Cá kèo (`ca-keo`).
>
> **Điểm nhấn đợt 3:** Phủ sâu các mảng còn thiếu trong 104 bệnh trước: **bệnh giai đoạn trại giống/ấu trùng/trứng cá** (Zoea II, hoại tử phụ bộ ấu trùng, chết ấu trùng giữa chu kỳ MCD, nấm trứng cá, trùng roi *Costia*, trùng quả lê *Chilodonella*), **bệnh trọng điểm trên tôm hùm bông Nam Trung Bộ** (bệnh sữa RLB, đỏ thân, đen mang *Fusarium*, phồng/mòn đuôi, hà bám mang), **bệnh đặc thù vùng ĐBSCL và cá đặc sản nước ngọt** (cá rô đồng, cá bống tượng, cá chình, cá sặc rằn, cá trắm đen, cá kèo, giun đầu gai *Pallisentis*, bào tử trùng *Henneguya*, ngộ độc phèn sắt–nhôm, ngộ độc thuốc BVTV vùng lúa–tôm/lúa–cá), cùng **bệnh virus mới nổi** (CMNV, HPV, ISKNV, CEV, *Megalocytivirus*) và **bệnh dinh dưỡng – môi trường** (chết đen thiếu Vitamin C, vỏ lỏng ốp thân, viêm ruột tảo lam, cong vẹo cột sống, đục thuỷ tinh thể dinh dưỡng).
>
> **Lưu ý kiểm duyệt chuyên môn & pháp lý:**
> 1. **Tuân thủ Thông tư 10/2016/TT-BNNPTNT** (và các văn bản sửa đổi, bổ sung của Bộ NN&PTNT): Tuyệt đối không khuyến nghị bất kỳ chất cấm nào trong nuôi trồng thuỷ sản.
> 2. **Nguyên tắc `protocol` an toàn:** Chỉ nêu hướng xử lý tổng quát, **không ghi liều thuốc/hoá chất cụ thể**; mọi trường hợp dùng thuốc thú y/kháng sinh được phép phải căn cứ kết quả xét nghiệm/kháng sinh đồ, hướng dẫn của cán bộ thú y và tuân thủ thời gian ngưng thuốc trước thu hoạch.
> 3. **Khuôn dữ liệu chuẩn `src/catalog.js`:** Mỗi bệnh gồm khối JSON đầy đủ các trường `id`, `name`, `agent`, `group` (5 nhóm chuẩn: `Virus`, `Vi khuẩn`, `Nấm`, `Ký sinh trùng`, `Môi trường-dinh dưỡng`), `species`, `severity` (`Rất nguy hiểm`, `Nguy hiểm`, `Trung bình`), `summary`, `symptoms` (4 dấu hiệu nhìn thấy rõ bằng mắt thường / mổ khám lâm sàng), `causes`, `protocol`, `prevention`, `productIds: []` kèm dẫn chiếu nguồn uy tín (`[N1]`–`[N16]`).

---

## Đề Xuất Bổ Sung 6 Mã Loài Mới Vào `src/catalog.js` (Chưa Sửa Code)

```js
// Bổ sung vào SPECIES trong src/catalog.js:
"tom-hum-bong": "Tôm hùm bông",
"tram-den": "Cá trắm đen",
"ca-ro-dong": "Cá rô đồng",
"ca-bong-tuong": "Cá bống tượng",
"ca-chinh": "Cá chình",
"ca-sac-ran": "Cá sặc rằn",

// Đề xuất cập nhật GROUPS trong src/catalog.js:
// - Nhóm "tom" -> subgroup "tom": bổ sung "tom-hum-bong"
// - Nhóm "ca" -> subgroup "ca-nuoc-ngot": bổ sung "tram-den", "ca-ro-dong", "ca-bong-tuong", "ca-chinh", "ca-sac-ran"
```

---

## Phần 1: Bảng Tóm Tắt 50 Bệnh & Vấn Đề Sức Khoẻ Đợt 3 (Mây)

### 1.1. Phân bố theo nhóm tác nhân (50 mục mới)

| Nhóm tác nhân (`group`) | Số lượng bổ sung | Tỷ lệ |
| :--- | :---: | :---: |
| **Vi khuẩn** | 20 | 40% |
| **Ký sinh trùng** | 14 | 28% |
| **Môi trường-dinh dưỡng** | 9 | 18% |
| **Virus** | 5 | 10% |
| **Nấm** | 2 | 4% |
| **Tổng cộng** | **50** | **100%** |

### 1.2. Danh sách chi tiết 50 bệnh mới (0 trùng với 104 bệnh cũ)

| STT | Mã bệnh (`id`) | Tên bệnh | Nhóm (`group`) | Mức độ (`severity`) | Loài (`species`) | Nguồn |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `hoi-chung-zoea-2-au-trung-tom` | Hội chứng Zoea II ở ấu trùng tôm giống | Vi khuẩn | Rất nguy hiểm | `tom-the`, `tom-su` | `[N4][N8][N10]` |
| 2 | `benh-hoai-tu-phu-bo-au-trung-tom` | Bệnh hoại tử phụ bộ, dính chân ở ấu trùng tôm giống | Vi khuẩn | Nguy hiểm | `tom-the`, `tom-su` | `[N4][N8][N10]` |
| 3 | `benh-coi-hpv-tom` | Bệnh còi do virus gan tuỵ (HPV) ở tôm | Virus | Nguy hiểm | `tom-su`, `tom-the` | `[N3][N4][N7]` |
| 4 | `benh-virus-chet-am-tham-cmnv-tom` | Bệnh virus gây chết âm thầm (CMNV) trên tôm | Virus | Rất nguy hiểm | `tom-the`, `tom-su` | `[N2][N13][N14]` |
| 5 | `benh-hoai-tu-gan-tuy-nhp-tom` | Bệnh hoại tử gan tuỵ do vi khuẩn nội bào (NHP) ở tôm thẻ | Vi khuẩn | Rất nguy hiểm | `tom-the` | `[N3][N4][N13]` |
| 6 | `benh-tom-bong-vi-bao-tu-co` | Bệnh tôm bông (cơ trắng bông do vi bào tử trùng) | Ký sinh trùng | Trung bình | `tom-the`, `tom-su` | `[N4][N7][N9]` |
| 7 | `benh-trung-hai-te-bao-gregarine-tom` | Bệnh trùng hai tế bào (Gregarine) đường ruột tôm | Ký sinh trùng | Trung bình | `tom-the`, `tom-su` | `[N4][N7][N9]` |
| 8 | `hoi-chung-chet-den-thieu-vitamin-c-tom` | Hội chứng chết đen (thiếu Vitamin C) trên tôm | Môi trường-dinh dưỡng | Nguy hiểm | `tom-the`, `tom-su` | `[N4][N7][N9]` |
| 9 | `hoi-chung-vo-long-op-than-tom` | Hội chứng vỏ lỏng, ốp thân (Loose Shell Syndrome) ở tôm | Môi trường-dinh dưỡng | Nguy hiểm | `tom-su`, `tom-the` | `[N4][N7][N13]` |
| 10 | `benh-mang-vang-dong-phen-tom` | Bệnh vàng mang, đóng phèn sắt – nhôm ở tôm vùng phèn ĐBSCL | Môi trường-dinh dưỡng | Nguy hiểm | `tom-su`, `tom-the`, `tom-cang-xanh` | `[N2][N7][N9]` |
| 11 | `benh-viem-ruot-tao-lam-tom` | Bệnh viêm ruột do ăn tảo lam độc (Hemocytic Enteritis) ở tôm | Môi trường-dinh dưỡng | Nguy hiểm | `tom-the`, `tom-su` | `[N4][N7][N9]` |
| 12 | `benh-phong-nap-mang-tom` | Bệnh phồng nắp mang, phồng vỏ đầu ngực ở tôm | Môi trường-dinh dưỡng | Trung bình | `tom-the`, `tom-su` | `[N7][N9]` |
| 13 | `benh-chet-au-trung-giua-chu-ky-tom-cang-xanh` | Bệnh chết ấu trùng giữa chu kỳ (MCD) ở tôm càng xanh giống | Vi khuẩn | Rất nguy hiểm | `tom-cang-xanh` | `[N4][N7][N9]` |
| 14 | `benh-den-mang-dong-rong-tom-cang-xanh` | Bệnh đen mang, đóng rong nguyên sinh động vật ở tôm càng xanh | Ký sinh trùng | Trung bình | `tom-cang-xanh` | `[N4][N9]` |
| 15 | `benh-hoai-tu-gan-tuy-do-than-tom-cang-xanh` | Bệnh đỏ thân, hoại tử gan tuỵ do vi khuẩn ở tôm càng xanh | Vi khuẩn | Nguy hiểm | `tom-cang-xanh` | `[N7][N9]` |
| 16 | `benh-sua-tom-hum-bong` | Bệnh sữa (hội chứng máu trắng RLB) trên tôm hùm bông | Vi khuẩn | Rất nguy hiểm | `tom-hum-bong` | `[N2][N8][N10]` |
| 17 | `benh-do-than-tom-hum-bong` | Bệnh đỏ thân do Vibrio trên tôm hùm bông | Vi khuẩn | Rất nguy hiểm | `tom-hum-bong` | `[N8][N10]` |
| 18 | `benh-den-mang-nam-fusarium-tom-hum-bong` | Bệnh đen mang do nấm Fusarium trên tôm hùm bông | Nấm | Nguy hiểm | `tom-hum-bong` | `[N8][N10]` |
| 19 | `benh-phong-duoi-mon-duoi-tom-hum-bong` | Bệnh phồng đuôi, mòn đuôi, hoại tử phụ bộ ở tôm hùm bông | Vi khuẩn | Nguy hiểm | `tom-hum-bong` | `[N8][N10]` |
| 20 | `benh-ha-ky-sinh-bam-mang-tom-hum-bong` | Bệnh hà có cuống và sinh vật bám mang ở tôm hùm bông | Ký sinh trùng | Trung bình | `tom-hum-bong` | `[N8][N10]` |
| 21 | `benh-virus-isknv-ca-ro-phi` | Bệnh hoại tử lách và thận truyền nhiễm (ISKNV) ở cá rô phi, điêu hồng | Virus | Rất nguy hiểm | `ca-ro-phi`, `ca-dieu-hong` | `[N2][N3][N6][N14]` |
| 22 | `benh-nhiem-khuan-aeromonas-veronii-ca-ngot` | Bệnh xuất huyết, lở loét do Aeromonas veronii ở cá tra, rô phi, điêu hồng | Vi khuẩn | Rất nguy hiểm | `ca-tra`, `ca-ro-phi`, `ca-dieu-hong` | `[N7][N9][N14]` |
| 23 | `benh-nhiem-khuan-plesiomonas-ca-ngot` | Bệnh nhiễm khuẩn huyết, tích dịch do Plesiomonas shigelloides ở cá nước ngọt | Vi khuẩn | Nguy hiểm | `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `tram-co` | `[N6][N9][N14]` |
| 24 | `benh-bao-tu-trung-henneguya-ca-tra` | Bệnh bào tử trùng mang (Henneguya) ở cá tra, cá trê | Ký sinh trùng | Nguy hiểm | `ca-tra`, `ca-tre` | `[N7][N9]` |
| 25 | `benh-san-la-duc-mat-diplostomum-ca-ngot` | Bệnh đục thuỷ tinh thể, mù mắt do sán lá song chủ (Diplostomum) ở cá nước ngọt | Ký sinh trùng | Trung bình | `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-chep`, `tram-co`, `ca-me` | `[N4][N6][N9]` |
| 26 | `benh-dom-den-duoi-da-san-la-ca-ngot` | Bệnh đốm đen dưới da do ấu trùng sán lá (Black Spot) ở cá nước ngọt | Ký sinh trùng | Trung bình | `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-chep`, `tram-co`, `ca-me` | `[N4][N6][N9]` |
| 27 | `benh-trung-roi-costia-ca-giong` | Bệnh trùng roi tà quản (Costia / Ichthyobodo) ở cá hương, cá giống | Ký sinh trùng | Nguy hiểm | `ca-tra`, `ca-ro-phi`, `ca-chep`, `tram-co`, `ca-me`, `ca-loc`, `ca-tre` | `[N4][N6][N9]` |
| 28 | `benh-trung-qua-le-chilodonella-ca-giong` | Bệnh trùng quả lê (Chilodonella) ở cá giống nước ngọt | Ký sinh trùng | Nguy hiểm | `ca-tra`, `ca-ro-phi`, `ca-chep`, `tram-co`, `ca-me`, `ca-tre` | `[N4][N6][N9]` |
| 29 | `benh-ngu-ca-chep-cev` | Bệnh ngủ (virus phù nề mang CEV) ở cá chép | Virus | Rất nguy hiểm | `ca-chep` | `[N3][N6][N14]` |
| 30 | `benh-nocardia-u-hat-noi-tang-ca-ngot` | Bệnh u hạt đốm trắng nội tạng do Nocardia ở cá lóc, trắm đen, rô phi | Vi khuẩn | Rất nguy hiểm | `ca-loc`, `tram-den`, `ca-ro-phi`, `ca-dieu-hong` | `[N6][N9][N14]` |
| 31 | `benh-xuat-huyet-viem-ruot-tram-den` | Bệnh xuất huyết, viêm ruột ở cá trắm đen | Vi khuẩn | Nguy hiểm | `tram-den` | `[N6][N12]` |
| 32 | `benh-nam-trung-ca-trai-giong` | Bệnh nấm trứng cá (thối ung trứng) trong trại ấp giống cá nước ngọt | Nấm | Nguy hiểm | `ca-tra`, `ca-chep`, `tram-co`, `tram-den`, `ca-me`, `ca-tre`, `ca-ro-dong` | `[N4][N6][N9]` |
| 33 | `benh-dia-ca-piscicola-ca-ngot` | Bệnh đỉa cá hút máu ở cá nước ngọt | Ký sinh trùng | Trung bình | `ca-chep`, `tram-co`, `tram-den`, `ca-me`, `ca-loc`, `ca-ro-phi` | `[N6][N9]` |
| 34 | `benh-viem-bong-hoi-sphaerospora-ca-chep` | Bệnh viêm bóng hơi do bào tử trùng (Sphaerospora) ở cá chép, cá trắm | Ký sinh trùng | Nguy hiểm | `ca-chep`, `tram-co` | `[N4][N6]` |
| 35 | `benh-den-than-ca-ro-dong` | Bệnh đen thân do virus và ký sinh trùng máu ở cá rô đồng | Virus | Rất nguy hiểm | `ca-ro-dong` | `[N7][N9][N11]` |
| 36 | `benh-xuat-huyet-loi-mat-ca-ro-dong` | Bệnh xuất huyết, lồi mắt do vi khuẩn ở cá rô đồng | Vi khuẩn | Rất nguy hiểm | `ca-ro-dong` | `[N7][N9]` |
| 37 | `benh-lo-loet-thoi-vay-ca-ro-dong` | Bệnh lở loét, thối vây, rụng vảy ở cá rô đồng | Vi khuẩn | Nguy hiểm | `ca-ro-dong` | `[N2][N9]` |
| 38 | `benh-dom-trang-lo-loet-ca-bong-tuong` | Bệnh đốm trắng da, lở loét ăn sâu ở cá bống tượng | Vi khuẩn | Rất nguy hiểm | `ca-bong-tuong` | `[N7][N9]` |
| 39 | `benh-xuat-huyet-chuong-bung-ca-bong-tuong` | Bệnh xuất huyết, chướng bụng ở cá bống tượng | Vi khuẩn | Nguy hiểm | `ca-bong-tuong` | `[N7][N9]` |
| 40 | `benh-do-vay-xuat-huyet-ca-chinh` | Bệnh đỏ vây, xuất huyết bụng (Red Fin) ở cá chình | Vi khuẩn | Rất nguy hiểm | `ca-chinh` | `[N4][N9][N10]` |
| 41 | `benh-dom-do-ap-xe-edwardsiella-ca-chinh` | Bệnh đốm đỏ, áp-xe cơ và gan thận mủ do Edwardsiella tarda ở cá chình | Vi khuẩn | Rất nguy hiểm | `ca-chinh` | `[N4][N9][N10]` |
| 42 | `benh-giun-tron-bong-hoi-ca-chinh` | Bệnh giun tròn ký sinh bóng hơi (Anguillicola) ở cá chình | Ký sinh trùng | Nguy hiểm | `ca-chinh` | `[N4][N9][N13]` |
| 43 | `benh-den-than-ca-sac-ran` | Bệnh đen thân, nhiễm khuẩn huyết ở cá sặc rằn | Vi khuẩn | Rất nguy hiểm | `ca-sac-ran` | `[N7][N9][N15]` |
| 44 | `benh-xuat-huyet-dom-do-ca-sac-ran` | Bệnh xuất huyết đốm đỏ giao mùa ở cá sặc rằn | Vi khuẩn | Nguy hiểm | `ca-sac-ran` | `[N2][N9]` |
| 45 | `benh-ky-sinh-trung-mang-da-ca-keo` | Bệnh ký sinh trùng mang và tuột nhớt da ở cá kèo | Ký sinh trùng | Nguy hiểm | `ca-keo` | `[N7][N9]` |
| 46 | `benh-giun-dau-gai-duong-ruot-ca-ngot` | Bệnh giun đầu gai (Pallisentis) đường ruột ở cá lóc, rô đồng, bống tượng | Ký sinh trùng | Trung bình | `ca-loc`, `ca-ro-dong`, `ca-bong-tuong`, `ca-tre` | `[N9][N11]` |
| 47 | `ngo-doc-thuoc-bvtv-lua-tom-ca` | Ngộ độc thuốc bảo vệ thực vật ở tôm, cá vùng lúa – tôm ĐBSCL | Môi trường-dinh dưỡng | Rất nguy hiểm | `tom-su`, `tom-the`, `tom-cang-xanh`, `ca-tra`, `ca-ro-phi`, `ca-loc`, `ca-tre`, `ca-ro-dong`, `ca-sac-ran` | `[N2][N4][N9]` |
| 48 | `ngo-doc-phen-sat-nhom-ca-ngot` | Ngộ độc phèn sắt – nhôm và nước chua pH thấp ở cá nước ngọt ĐBSCL | Môi trường-dinh dưỡng | Rất nguy hiểm | `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-loc`, `ca-tre`, `ca-ro-dong`, `ca-sac-ran`, `ca-bong-tuong`, `ca-keo` | `[N2][N7][N9]` |
| 49 | `benh-cong-veo-cot-song-thieu-dinh-duong-ca` | Bệnh cong vẹo cột sống, dị hình xương do thiếu dinh dưỡng ở cá | Môi trường-dinh dưỡng | Trung bình | `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-chep`, `tram-co`, `ca-loc`, `ca-tre`, `ca-ro-dong` | `[N4][N6][N9]` |
| 50 | `benh-duc-thuy-tinh-the-dinh-duong-ca` | Bệnh đục thuỷ tinh thể mắt do thiếu dinh dưỡng ở cá | Môi trường-dinh dưỡng | Trung bình | `ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-chep`, `tram-co`, `ca-loc` | `[N4][N9][N16]` |

---

## Phần 2: Chi Tiết 50 Bệnh & Vấn Đề Sức Khoẻ (Khối JSON Chuẩn `src/catalog.js`)

### 2.1. Nhóm Tôm Nước Lợ — Trại Giống, Virus, Vi Khuẩn, Ký Sinh & Dinh Dưỡng (`tom-the`, `tom-su`) — 12 bệnh

#### 1. Hội chứng Zoea II ở ấu trùng tôm giống
```json
{
  "id": "hoi-chung-zoea-2-au-trung-tom",
  "name": "Hội chứng Zoea II ở ấu trùng tôm giống",
  "agent": "Vi khuẩn Vibrio cơ hội (Vibrio alginolyticus, V. harveyi) kết hợp rối loạn tiêu hoá và chất lượng tảo tươi kém",
  "group": "Vi khuẩn",
  "species": ["tom-the", "tom-su"],
  "severity": "Rất nguy hiểm",
  "summary": "Hội chứng nguy hiểm tại các trại sản xuất giống tôm thẻ chân trắng và tôm sú, xuất hiện sau khi ấu trùng chuyển sang giai đoạn Zoea II (bắt đầu ăn ngoài), gây tỷ lệ chết hàng loạt rất cao trong thời gian ngắn.",
  "symptoms": [
    "Ấu trùng Zoea II đột ngột ngừng bắt mồi, không thấy dây phân kéo dài ở đuôi như ấu trùng khoẻ",
    "Đường ruột ấu trùng trống rỗng hoặc nhạt màu, nhu động ruột rất yếu khi soi kính lúp hoặc kính hiển vi",
    "Ấu trùng bơi yếu, mất phản xạ hướng sáng, tụ thành đám lơ lửng rồi chìm dần xuống đáy bể ương",
    "Quá trình lột xác từ Zoea II sang Zoea III bị đình trệ, ấu trùng chết đồng loạt chỉ sau một đến hai ngày"
  ],
  "causes": [
    "Nguồn tảo tươi cho ăn bị nhiễm khuẩn Vibrio, tảo già hoặc mật độ tảo cho ăn mất cân đối",
    "Chất lượng ấu trùng Nauplii yếu từ tôm bố mẹ suy kiệt hoặc điều kiện ấp nở không tối ưu",
    "Nước bể ương không được lọc, tiệt trùng kỹ giữa các vụ sản xuất, dẫn tới tích tụ vi khuẩn cơ hội"
  ],
  "protocol": [
    "Cách ly ngay các bể ương có dấu hiệu hội chứng Zoea II, sử dụng bộ dụng cụ riêng biệt để ngăn lây nhiễm chéo sang các bể khác trong trại.",
    "Kiểm tra ngay nguồn tảo tươi, nước bể ương và mẫu ấu trùng dưới kính hiển vi để đánh giá mức độ nhiễm khuẩn và tình trạng gan tuỵ.",
    "Trường hợp bể ương hao hụt quá lớn và ấu trùng ngừng phát triển: huỷ bỏ bể bệnh, khử trùng triệt để nước, thành bể, đường ống sục khí bằng hoá chất sát trùng được phép trước khi xả thải.",
    "Với các bể mới chớm nhẹ hoặc bể kế cận: thay một phần nước sạch đã xử lý, thay thế hoàn toàn lô tảo tươi sạch khuẩn, bổ sung chế phẩm vi sinh đường ruột chuyên dùng cho trại giống và Vitamin C."
  ],
  "prevention": [
    "Chọn nguồn Nauplii khoẻ mạnh từ đàn tôm bố mẹ sạch bệnh, có hoạt lực hướng sáng tốt",
    "Nuôi sinh khối tảo tươi trong điều kiện vô trùng, thu hoạch ở pha tăng trưởng và kiểm tra mật độ Vibrio trước khi cho ăn",
    "Thực hiện nghiêm quy trình sát trùng, phơi khô bể ương, đường ống và thiết bị giữa mỗi đợt sản xuất giống"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N8]`, `[N10]`.

#### 2. Bệnh hoại tử phụ bộ, dính chân ở ấu trùng tôm giống
```json
{
  "id": "benh-hoai-tu-phu-bo-au-trung-tom",
  "name": "Bệnh hoại tử phụ bộ, dính chân ở ấu trùng tôm giống",
  "agent": "Vi khuẩn Vibrio spp. kết hợp vi khuẩn dạng sợi (Leucothrix mucor) bám trên vỏ ấu trùng",
  "group": "Vi khuẩn",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Thường gặp ở giai đoạn Zoea, Mysis và đầu Postlarvae trong trại giống khi nước ương giàu chất hữu cơ; các phụ bộ (râu, chân bơi, lông tơ) bị ăn mòn thâm đen hoặc dính bết khiến ấu trùng không lột xác được.",
  "symptoms": [
    "Đầu mút râu, chân bơi và lông tơ của ấu trùng bị ăn mòn gãy cụt, chuyển màu nâu đen cục bộ",
    "Các phần phụ và chân bơi dính bết vào nhau kèm cặn bẩn li ti hoặc tơ sợi mảnh bao quanh",
    "Ấu trùng bơi giật cục, mất thăng bằng, khó lột xác sang giai đoạn kế tiếp và chìm đáy nhiều",
    "Nước bể ương có nhiều cặn lơ lửng, bọt lâu tan và mùi tanh nhẹ hơn bình thường"
  ],
  "causes": [
    "Dư thừa thức ăn tổng hợp, xác Artemia hoặc tảo tàn làm tăng tải hữu cơ và mật độ vi khuẩn trong bể ương",
    "Mật độ ương quá dày kết hợp thay nước không kịp thời tạo điều kiện cho vi khuẩn ăn mòn kitin và vi khuẩn sợi phát triển",
    "Ấu trùng bị sốc nhiệt độ, độ mặn hoặc sục khí quá mạnh gây xây xát các phần phụ mỏng manh"
  ],
  "protocol": [
    "Giảm tạm thời lượng thức ăn tổng hợp trong bể ương và xi-phông nhẹ nhàng cặn bẩn, xác ấu trùng dưới đáy bể.",
    "Thay một phần nước sạch đã qua lọc tinh và xử lý tiệt trùng, đảm bảo nhiệt độ và độ mặn tương đồng với nước bể.",
    "Bổ sung chế phẩm vi sinh đối kháng chuyên dùng cho bể ương ấu trùng để ức chế vi khuẩn cơ hội và phân huỷ chất hữu cơ.",
    "Tăng cường dinh dưỡng (Artemia chất lượng tốt, tảo sạch, Vitamin C) để hỗ trợ ấu trùng lột xác bỏ lớp vỏ mang tổn thương; trường hợp nhiễm nặng cần tham vấn kỹ thuật viên trại giống xử lý bằng hoạt chất được phép."
  ],
  "prevention": [
    "Kiểm soát chặt khẩu phần thức ăn tinh và rửa sạch Artemia trước khi cấp vào bể ương",
    "Duy trì chế độ thay nước định kỳ và sử dụng vi sinh ngay từ giai đoạn đầu của chu kỳ ương",
    "Điều chỉnh sục khí êm dịu phù hợp từng giai đoạn ấu trùng để hạn chế xây xát phụ bộ"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N8]`, `[N10]`.

#### 3. Bệnh còi do virus gan tuỵ (HPV) ở tôm
```json
{
  "id": "benh-coi-hpv-tom",
  "name": "Bệnh còi do virus gan tuỵ (HPV) ở tôm",
  "agent": "Virus Hepandensovirus (Hepatopancreatic Parvovirus — HPV, họ Parvoviridae)",
  "group": "Virus",
  "species": ["tom-su", "tom-the"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh do virus tấn công tế bào biểu mô ống gan tuỵ từ giai đoạn hậu ấu trùng đến tôm nuôi tháng đầu, làm tôm kém tiêu hoá, còi cọc kéo dài, phân cỡ mạnh và giảm mạnh năng suất thu hoạch.",
  "symptoms": [
    "Đàn tôm lớn rất chậm và phân cỡ chênh lệch rõ rệt dù khẩu phần ăn vẫn cung cấp đầy đủ",
    "Gan tuỵ teo nhỏ rõ rệt, chuyển màu trắng nhợt hoặc xám nhạt thay vì nâu vàng bình thường",
    "Thân tôm gầy yếu, màu sắc tối xỉn, vỏ dễ bị bám rong nhớt do chu kỳ lột xác kéo dài bất thường",
    "Tôm giảm sức ăn, hoạt động chậm chạp và chết rải rác kéo dài khi môi trường ao bất lợi"
  ],
  "causes": [
    "Lây truyền dọc từ tôm bố mẹ mang virus sang trứng và ấu trùng tại trại giống",
    "Lây truyền ngang qua môi trường nước hoặc hiện tượng tôm khoẻ ăn thịt tôm bệnh trong ao ương mật độ cao",
    "Môi trường nuôi biến động, đáy ao ô nhiễm làm bộc phát triệu chứng lâm sàng trên đàn tôm mang mầm bệnh tiềm ẩn"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus HPV; lấy mẫu tôm chậm lớn gửi phòng xét nghiệm PCR để khẳng định và phân biệt với EHP, MBV, IHHNV.",
    "Với ao tôm mới thả mà tỷ lệ nhiễm HPV cao, tôm còi cọc nghiêm trọng: cân nhắc loại thải sớm, khử trùng nước ao bằng hoá chất sát trùng được phép trước khi xả bỏ để tránh tốn chi phí thức ăn kéo dài.",
    "Với ao tôm nhiễm nhẹ đã lớn: ổn định tối đa môi trường nước, tăng cường sục khí, quản lý đáy ao bằng vi sinh để hạn chế bội nhiễm vi khuẩn Vibrio.",
    "Bổ sung định kỳ men tiêu hoá, sản phẩm hỗ trợ chức năng gan tuỵ, Vitamin C và khoáng chất giúp nâng cao sức đề kháng cho đàn tôm."
  ],
  "prevention": [
    "Chọn mua tôm giống tại cơ sở uy tín có chứng nhận xét nghiệm PCR âm tính với HPV và các virus gây còi khác",
    "Trại giống cần sàng lọc PCR đàn tôm bố mẹ, rửa trứng và sát trùng kỹ Nauplii trước khi ương",
    "Cải tạo, phơi đáy ao kỹ và diệt tạp triệt để trước mỗi vụ thả nuôi mới"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N3]`, `[N4]`, `[N7]`.

#### 4. Bệnh virus gây chết âm thầm (CMNV) trên tôm
```json
{
  "id": "benh-virus-chet-am-tham-cmnv-tom",
  "name": "Bệnh virus gây chết âm thầm (CMNV) trên tôm",
  "agent": "Virus Covert Mortality Nodavirus (CMNV — họ Nodaviridae)",
  "group": "Virus",
  "species": ["tom-the", "tom-su"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus nguy hiểm được ghi nhận tại nhiều vùng nuôi tôm châu Á và Việt Nam; tôm bệnh chết âm thầm dưới đáy ao (khó thấy tôm nổi bờ), gây hao hụt luỹ tích rất lớn vào giữa vụ khi nhiệt độ và độ mặn cao.",
  "symptoms": [
    "Tôm chết rải rác kéo dài nằm chìm hoàn toàn dưới đáy ao (nhiều nhất ở khu vực rốn ao), ít thấy tôm bơi tấp mé bờ",
    "Cơ thịt phần bụng xuất hiện các vùng trắng đục hoại tử không đều, tương tự đục cơ nhưng gan tuỵ đồng thời teo nhỏ nhạt màu",
    "Vỏ tôm mềm, thân gầy, đường ruột trống rỗng hoặc đứt khúc, tôm lớn chậm bất thường",
    "Tỷ lệ hao hụt âm ỉ tăng vọt khi nhiệt độ nước tăng cao hoặc sau các đợt biến động môi trường"
  ],
  "causes": [
    "Con giống mang mầm bệnh từ trại giống hoặc lây truyền qua tôm bố mẹ nhiễm CMNV",
    "Vật chủ trung gian hoặc mang trùng tự nhiên (giáp xác nhỏ, cá tạp, động vật đáy trong ao đất) xâm nhập ao nuôi",
    "Nhiệt độ nước cao, độ mặn cao và mật độ nuôi dày làm bệnh tiến triển nhanh hơn"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus CMNV; không xả nước ao nghi nhiễm ra kênh chung và lập tức kiểm tra sàng ăn, xi-phông rốn ao để đánh giá lượng tôm chết đáy.",
    "Thu mẫu tôm sống có dấu hiệu đục cơ, teo gan gửi phòng thí nghiệm làm xét nghiệm RT-PCR để phân biệt chính xác với IMNV, AHPND và cong thân đục cơ môi trường.",
    "Nếu tôm đã đạt kích cỡ thương phẩm và tỷ lệ rớt đáy tăng dần: nên thu hoạch sớm để bảo toàn vốn; ao nhỏ nhiễm nặng cần xử lý sát trùng triệt để trước khi xả bỏ.",
    "Đối với ao chưa nhiễm lân cận: siết chặt an toàn sinh học, duy trì mực nước sâu chống nóng, ổn định độ mặn/pH và bổ sung Vitamin C, Beta-glucan tăng sức đề kháng."
  ],
  "prevention": [
    "Kiểm dịch con giống sạch bệnh (âm tính CMNV, WSSV, EHP, AHPND) trước khi thả",
    "Lọc nước cấp qua túi lọc mịn, diệt tạp và ngăn chặn giáp xác, cá tạp hoang dã vào ao",
    "Duy trì mực nước ổn định vào mùa nắng nóng, tránh nuôi mật độ quá cao và không cho ăn thức ăn tươi sống chưa kiểm dịch"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N2]`, `[N13]`, `[N14]`.

#### 5. Bệnh hoại tử gan tuỵ do vi khuẩn nội bào (NHP) ở tôm thẻ
```json
{
  "id": "benh-hoai-tu-gan-tuy-nhp-tom",
  "name": "Bệnh hoại tử gan tuỵ do vi khuẩn nội bào (NHP) ở tôm thẻ",
  "agent": "Vi khuẩn nội bào Gram âm Hepatobacter penaei (NHPB)",
  "group": "Vi khuẩn",
  "species": ["tom-the"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh thuộc danh mục cần giám sát của Tổ chức Thú y Thế giới (WOAH), do vi khuẩn ký sinh nội bào trong tế bào ống gan tuỵ; thường bùng phát vào mùa nắng nóng, độ mặn cao, gây teo gan tuỵ mạn tính và hao hụt nặng.",
  "symptoms": [
    "Gan tuỵ teo nhỏ rõ rệt, mềm nhũn nhiều nước hoặc chuyển màu trắng nhạt, vàng nhạt và đôi khi có các vệt đen nhỏ",
    "Tôm gầy rạc, vỏ mềm nhăn nheo, phần cơ thịt co rút khiến vỏ trông rộng hơn thân",
    "Đường ruột rỗng, phân đứt khúc; mang có thể chuyển màu xám nâu, phụ bộ dễ bị ăn mòn đen đầu mút",
    "Tôm giảm ăn rõ rệt, bơi lờ đờ tấp mé bờ và chết kéo dài nhiều tuần nếu nhiệt độ và độ mặn tiếp tục duy trì ở mức cao"
  ],
  "causes": [
    "Mầm bệnh xâm nhập qua tôm bố mẹ, tôm giống không qua kiểm dịch hoặc lây truyền qua phân tôm bệnh thải vào nước ao",
    "Điều kiện nắng nóng kéo dài kết hợp độ mặn cao trong ao nuôi tạo thuận lợi cho vi khuẩn nội bào nhân lên mạnh",
    "Ao nuôi tích tụ nhiều chất thải đáy, ít thay nước và quản lý an toàn sinh học kém"
  ],
  "protocol": [
    "Khoanh vùng cách ly ao nghi ngờ, không dùng chung dụng cụ (vợt, nhá, ống xi-phông) sang các ao khác và không xả nước chưa xử lý ra ngoài.",
    "Lấy mẫu tôm sống có dấu hiệu teo gan gửi xét nghiệm PCR để xác định chính xác Hepatobacter penaei và phân biệt với EMS/AHPND, EHP.",
    "Báo cáo cơ quan thú y thuỷ sản địa phương; nếu được chỉ định điều trị ở giai đoạn sớm, chỉ sử dụng kháng sinh được phép lưu hành đúng hướng dẫn của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc), tuyệt đối không dùng chất cấm.",
    "Kết hợp hạ nhiệt nước ao (nâng mực nước, chạy quạt/che lưới), điều chỉnh độ mặn dần nếu có nguồn nước ngọt sạch, giảm lượng thức ăn và bổ sung sản phẩm bổ gan, Vitamin C."
  ],
  "prevention": [
    "Kiểm dịch nghiêm ngặt đàn tôm bố mẹ nhập khẩu và tôm giống (xét nghiệm PCR âm tính NHPB)",
    "Quản lý độ mặn và nhiệt độ nước ổn định trong mùa khô nắng nóng bằng ao lắng trữ nước sạch",
    "Vệ sinh đáy ao định kỳ, xi-phông chất thải và sử dụng chế phẩm vi sinh giữ môi trường sạch"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N3]`, `[N4]`, `[N13]`.

#### 6. Bệnh tôm bông (cơ trắng bông do vi bào tử trùng)
```json
{
  "id": "benh-tom-bong-vi-bao-tu-co",
  "name": "Bệnh tôm bông (cơ trắng bông do vi bào tử trùng)",
  "agent": "Vi bào tử trùng ký sinh mô cơ (Agmasoma penaei, Ameson nelsoni, Pleistophora spp.)",
  "group": "Ký sinh trùng",
  "species": ["tom-the", "tom-su"],
  "severity": "Trung bình",
  "summary": "Khác với EHP ký sinh gan tuỵ, nhóm vi bào tử trùng này xâm nhập trực tiếp vào bó cơ thân tôm tạo màu trắng đục xốp như bông gòn (tôm bông / tôm sữa), làm giảm nghiêm trọng giá trị thương phẩm và khiến tôm yếu dần.",
  "symptoms": [
    "Một phần hoặc toàn bộ cơ thịt bụng và lưng tôm chuyển màu trắng đục như bông gòn hoặc màu trắng sữa, mất hoàn toàn độ trong suốt",
    "Khi bóp nhẹ vào thân thấy cơ thịt mềm xốp, kém săn chắc; một số vùng dọc lưng có thể phồng trắng rõ rệt (tôm bông lưng)",
    "Màu vỏ tôm sẫm xanh hoặc xỉn tối bất thường, các chấm sắc tố trên vỏ giãn rộng",
    "Tôm bị nhiễm thường kém linh hoạt, chậm lớn, dễ bị rớt lại khi thu hoạch và thương lái loại bỏ"
  ],
  "causes": [
    "Tôm ăn phải các vật chủ trung gian hoặc cá tạp, động vật đáy mang bào tử ký sinh trùng trong ao đất",
    "Ao nuôi lâu năm không được sên vét bùn đáy, phơi ao và diệt tạp kỹ khiến bào tử tồn lưu trong nền đáy",
    "Tôm khoẻ ăn thịt xác tôm bệnh mang hàng triệu bào tử giải phóng trực tiếp trong ao"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị hiệu quả đối với vi bào tử trùng ký sinh sâu trong mô cơ; ưu tiên vớt bỏ ngay những cá thể có thân trắng đục như bông để tránh tôm khoẻ ăn xác làm lây lan.",
    "Lấy mẫu cơ thịt trắng đục kiểm tra dưới kính hiển vi để phân biệt với bệnh đục cơ do virus IMNV hoặc cong thân đục cơ do sốc khoáng.",
    "Tăng cường vệ sinh đáy ao, xi-phông bùn thải và bổ sung Vitamin C, khoáng chất, men tiêu hoá giúp đàn tôm còn lại khoẻ mạnh, tăng sức đề kháng.",
    "Sau khi thu hoạch xong vụ nuôi, bắt buộc cải tạo đáy ao thật kỹ, bón vôi và phơi đáy khô nứt chân chim để cắt đứt nguồn bào tử cho vụ sau."
  ],
  "prevention": [
    "Sên vét sạch bùn đáy, bón vôi khử trùng và phơi đáy ao kỹ trước mỗi vụ nuôi mới",
    "Lọc nước cấp qua lưới mịn và diệt tạp triệt để nhằm loại bỏ cá tạp và vật chủ trung gian truyền bào tử",
    "Không sử dụng thức ăn tươi sống chưa qua xử lý nhiệt trong ao nuôi thương phẩm"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

#### 7. Bệnh trùng hai tế bào (Gregarine) đường ruột tôm
```json
{
  "id": "benh-trung-hai-te-bao-gregarine-tom",
  "name": "Bệnh trùng hai tế bào (Gregarine) đường ruột tôm",
  "agent": "Nguyên sinh động vật nội ký sinh thuộc bộ Eugregarinida (Nematopsis spp., Cephalolobus spp.)",
  "group": "Ký sinh trùng",
  "species": ["tom-the", "tom-su"],
  "severity": "Trung bình",
  "summary": "Ký sinh trùng đơn bào rất phổ biến trong ống tiêu hoá tôm nuôi ao đất và ao bạt có nhiều ốc, hến, giun nhiều tơ; chúng bám làm tổn thương niêm mạc ruột, cản trở hấp thu dinh dưỡng và mở đường cho bệnh phân trắng.",
  "symptoms": [
    "Đường ruột tôm không đều màu, thường chuyển vàng nhạt hoặc nâu vàng đứt khúc, phân có nhiều dịch nhầy",
    "Đàn tôm ăn vẫn bình thường hoặc hơi giảm nhưng lớn chậm, hệ số chuyển đổi thức ăn tăng cao",
    "Khi kéo nhá quan sát thấy vỏ tôm hơi xỉn, phân lỏng dễ tan, một số ao kèm theo sợi phân trắng nổi mặt nước",
    "Kiểm tra mô ruột tươi dưới kính hiển vi thấy nhiều thể ký sinh hai tế bào dạng sợi hoặc chuỗi bám dày thành ruột"
  ],
  "causes": [
    "Ao nuôi có nhiều vật chủ trung gian (ốc đinh, hến, hai mảnh vỏ, giun nhiều tơ) mang bào tử Gregarine bị tôm ăn phải",
    "Cải tạo đáy ao và lọc nước cấp không kỹ làm ấu trùng nhuyễn thể, giun đáy xâm nhập và phát triển trong ao",
    "Sử dụng thức ăn tươi sống không xử lý hoặc quản lý đáy ao bẩn tạo môi trường thuận lợi cho vật chủ trung gian"
  ],
  "protocol": [
    "Kiểm tra mẫu ruột tôm dưới kính hiển vi để xác định mức độ nhiễm Gregarine và kiểm tra đồng thời khả năng đồng nhiễm EHP hoặc Vibrio.",
    "Cắt nguồn vật chủ trung gian trong ao: vệ sinh bờ bạt, lưới lọc, xi-phông đáy ao để loại bỏ ốc nhỏ, hến và giun đáy.",
    "Trộn vào thức ăn các sản phẩm thảo dược hỗ trợ đào thải ký sinh trùng đường ruột được phép lưu hành kết hợp men tiêu hoá, acid hữu cơ và sản phẩm bổ gan để phục hồi niêm mạc ruột.",
    "Ổn định chất lượng nước và cấy vi sinh đáy ao để hạn chế vi khuẩn cơ hội bội nhiễm vào vết tổn thương đường ruột."
  ],
  "prevention": [
    "Cải tạo ao, phơi đáy và xử lý triệt để ốc, hến, nhuyễn thể hai mảnh vỏ trước khi cấp nước thả giống",
    "Lọc nước cấp qua hệ thống túi lọc nhiều lớp và ao lắng để ngăn trứng, ấu trùng vật chủ trung gian vào ao nuôi",
    "Định kỳ kiểm tra đường ruột tôm và bổ sung men tiêu hoá, chiết xuất thảo dược hỗ trợ sức khoẻ đường ruột"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

#### 8. Hội chứng chết đen (thiếu Vitamin C) trên tôm
```json
{
  "id": "hoi-chung-chet-den-thieu-vitamin-c-tom",
  "name": "Hội chứng chết đen (thiếu Vitamin C) trên tôm",
  "agent": "Thiếu hụt Vitamin C (Acid Ascorbic) trong khẩu phần ăn kéo dài",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh dinh dưỡng kinh điển trên tôm nuôi thâm canh mật độ cao (đặc biệt ao lót bạt ít thức ăn tự nhiên), làm tổn thương tổng hợp collagen dưới biểu mô, xuất hiện các mảng đen dưới lớp vỏ và khiến tôm chết hàng loạt khi lột xác.",
  "symptoms": [
    "Xuất hiện các đốm hoặc mảng màu nâu sậm đến đen nằm bên dưới lớp vỏ kitin ở phần bụng, khớp đốt, vỏ đầu ngực và gốc chân bơi",
    "Mặt ngoài vỏ tại vị trí vết đen vẫn nhẵn liền (chưa bị ăn mòn thủng như bệnh đốm đen do vi khuẩn)",
    "Tôm biếng ăn, vỏ mềm lâu cứng sau lột xác, vết thương ngoài da rất lâu lành và màu thân nhợt nhạt",
    "Tôm chết rải rác tăng dần theo các đợt lột xác, nhất là trong các ao nuôi mật độ cao ít tảo tự nhiên"
  ],
  "causes": [
    "Thức ăn công nghiệp kém chất lượng, hết hạn sử dụng hoặc bảo quản nơi nóng ẩm làm phân huỷ Vitamin C",
    "Hệ thống nuôi siêu thâm canh, ao lót bạt hoặc bể kín hầu như không có tảo và thức ăn tự nhiên giàu Vitamin C",
    "Giai đoạn tôm tăng trưởng nhanh hoặc bị stress môi trường kéo dài làm nhu cầu Vitamin C tăng đột biến"
  ],
  "protocol": [
    "Kiểm tra ngay hạn sử dụng, điều kiện bảo quản và chất lượng lô thức ăn hiện tại; đổi sang thức ăn mới đạt chuẩn nếu thức ăn cũ bị ẩm nóng hoặc lưu kho quá lâu.",
    "Bổ sung ngay Vitamin C dạng bền nhiệt/ổn định vào khẩu phần thức ăn hằng ngày kết hợp chất kết dính để hạn chế thất thoát ra nước.",
    "Bổ sung thêm khoáng chất và chất tăng sức đề kháng giúp hỗ trợ quá trình tạo vỏ và phục hồi mô liên kết dưới vỏ.",
    "Ổn định môi trường nước ao, tăng cường sục khí và dùng vi sinh xử lý đáy để phòng vi khuẩn cơ hội tấn công các vùng tổn thương."
  ],
  "prevention": [
    "Chọn thức ăn công nghiệp uy tín, bảo quản nơi khô ráo thoáng mát và không trữ thức ăn quá lâu",
    "Chủ động trộn bổ sung Vitamin C ổn định định kỳ trong suốt vụ nuôi, đặc biệt ở ao bạt mật độ cao và lúc giao mùa",
    "Duy trì màu nước tảo có lợi ổn định nhằm bổ sung nguồn vi chất tự nhiên cho tôm"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

#### 9. Hội chứng vỏ lỏng, ốp thân (Loose Shell Syndrome) ở tôm
```json
{
  "id": "hoi-chung-vo-long-op-than-tom",
  "name": "Hội chứng vỏ lỏng, ốp thân (Loose Shell Syndrome) ở tôm",
  "agent": "Rối loạn dinh dưỡng kéo dài, thiếu khoáng/lipid kết hợp độc chất đáy ao và nhiễm mạn tính đường tiêu hoá",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-su", "tom-the"],
  "severity": "Nguy hiểm",
  "summary": "Hội chứng mạn tính rất hay gặp ở tôm sú và tôm thẻ giai đoạn giữa đến cuối vụ nuôi; lớp vỏ ngoài tách rời lỏng lẻo khỏi phần cơ thịt bị teo nhão bên trong, làm tôm chậm lớn, giảm tỷ trọng thịt và rớt đáy kéo dài.",
  "symptoms": [
    "Vỏ tôm mỏng, nhăn và tách hở rõ khỏi phần cơ thịt, khi cầm bóp nhẹ cảm nhận rõ khoảng trống có nước giữa vỏ và thịt",
    "Cơ thịt bên trong bị teo rạc, mềm nhão, kém săn chắc khiến con tôm nhẹ cân bất thường (tôm ốp)",
    "Gan tuỵ teo nhỏ, nhợt màu; ruột rỗng hoặc ít thức ăn, màu sắc vỏ xỉn tối và dễ đóng rong",
    "Tôm hoạt động chậm chạp, khó lột xác hoàn chỉnh và chết rải rác tăng dần vào cuối vụ"
  ],
  "causes": [
    "Cho ăn thiếu lượng hoặc thức ăn kém chất lượng, thiếu hụt đạm, lipid, phospholipid và khoáng đa – vi lượng kéo dài",
    "Nền đáy ao ô nhiễm nặng, tích tụ khí độc mạn tính và dư lượng hoá chất làm tôm giảm hấp thu dinh dưỡng",
    "Mắc đồng thời các bệnh đường ruột mạn tính (EHP, phân trắng, Gregarine) làm tổn thương chức năng gan tuỵ"
  ],
  "protocol": [
    "Kiểm tra sức khoẻ gan tuỵ, đường ruột và sàng lọc PCR (đặc biệt EHP) để loại trừ nguyên nhân do ký sinh trùng nội bào.",
    "Đánh giá lại chất lượng thức ăn và khẩu phần cho ăn; nâng cấp khẩu phần đầy đủ dinh dưỡng, bổ sung khoáng chất tạt nước kết hợp trộn ăn, Vitamin C, acid amin và sản phẩm bổ gan.",
    "Cải thiện triệt để môi trường đáy ao: thay một phần nước sạch, tăng cường xi-phông bùn thải và bổ sung men vi sinh phân huỷ mùn bã hữu cơ.",
    "Duy trì độ kiềm, độ mặn và pH ổn định để kích thích tôm lột xác đồng đều và nhanh chóng hồi phục cơ thịt."
  ],
  "prevention": [
    "Quản lý khẩu phần cho ăn chính xác theo sức ăn thực tế trên nhá, tránh để tôm đói kéo dài hoặc dùng thức ăn kém chất lượng",
    "Bổ sung định kỳ khoáng chất đa – vi lượng và men tiêu hoá xuyên suốt chu kỳ nuôi",
    "Giữ nền đáy ao sạch, không lạm dụng hoá chất diệt khuẩn mạnh gây sốc và suy giảm hệ vi sinh có lợi"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N13]`.

#### 10. Bệnh vàng mang, đóng phèn sắt – nhôm ở tôm vùng phèn ĐBSCL
```json
{
  "id": "benh-mang-vang-dong-phen-tom",
  "name": "Bệnh vàng mang, đóng phèn sắt – nhôm ở tôm vùng phèn ĐBSCL",
  "agent": "Kết tủa phèn sắt (Fe²⁺/Fe³⁺), nhôm (Al³⁺) và nước chua pH thấp đặc thù vùng đất phèn Đồng bằng sông Cửu Long",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-su", "tom-the", "tom-cang-xanh"],
  "severity": "Nguy hiểm",
  "summary": "Vấn đề môi trường đặc thù rất phổ biến tại các vùng nuôi tôm đất phèn và lúa – tôm ĐBSCL (Cà Mau, Bạc Liêu, Kiên Giang, Sóc Trăng), nhất là sau các cơn mưa đầu mùa rửa trôi phèn từ bờ bao xuống ao.",
  "symptoms": [
    "Mang tôm chuyển màu vàng cam, vàng nâu hoặc đỏ gạch do kết tủa oxit sắt bám dày trên tơ mang",
    "Vỏ đầu ngực, chân bò và thân tôm bị nhuộm màu vàng rỉ sắt, sờ thấy nhám và tôm khó lột xác (vỏ cứng giòn hoặc dính vỏ)",
    "Nước ao đột ngột trong vắt bất thường hoặc có váng màu vàng cam/đỏ gạch nổi ở cuối hướng gió, pH tụt thấp",
    "Tôm giảm ăn, nổi đầu dạt bờ vào sáng sớm, chậm lớn và chết rải rác tăng mạnh sau các trận mưa lớn"
  ],
  "causes": [
    "Ao đào trên nền đất phèn tiềm tàng hoặc phèn hoạt động; khi phơi đáy quá lâu hoặc mưa rửa trôi đất bờ làm oxy hoá tầng sinh phèn tạo acid và giải phóng ion sắt, nhôm",
    "Cấp nguồn nước kênh rạch bị nhiễm phèn nặng vào đầu mùa mưa mà không qua ao lắng xử lý",
    "Độ kiềm trong ao quá thấp khiến nước mất khả năng đệm pH khi có mưa axit và phèn tràn xuống"
  ],
  "protocol": [
    "Ngưng cấp thêm nước ngoài kênh đang nhiễm phèn; tăng cường chạy quạt nước, sục khí để duy trì oxy hoà tan và giảm ngạt mang cho tôm.",
    "Sử dụng vôi thích hợp (như vôi nông nghiệp hoặc Dolomite) rải bờ và tạt ao từ từ theo từng đợt để nâng dần pH và độ kiềm về ngưỡng an toàn, tránh tăng pH đột ngột gây sốc.",
    "Dùng các sản phẩm khử phèn, lắng tụ kim loại nặng an toàn (như EDTA, Zeolite hoặc vi sinh chuyên khử phèn) kết hợp thay dần một phần nước sạch từ ao lắng.",
    "Giảm tạm thời lượng thức ăn, trộn bổ sung Vitamin C, khoáng chất và sản phẩm hỗ trợ gan để giúp tôm vượt qua sốc và lột bỏ lớp vỏ bám phèn."
  ],
  "prevention": [
    "Cải tạo ao vùng đất phèn đúng kỹ thuật: không cày xới sâu chạm tầng sinh phèn, rửa phèn nhiều lần và bón vôi đầy đủ trên cả đáy ao lẫn mặt bờ bao",
    "Trồng cỏ giữ bờ và chủ động rải vôi dọc bờ ao trước khi dự báo có mưa lớn đầu mùa",
    "Luôn có ao lắng xử lý khử phèn, nâng kiềm và ổn định pH trước khi cấp vào ao nuôi chính"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N2]`, `[N7]`, `[N9]`.

#### 11. Bệnh viêm ruột do ăn tảo lam độc (Hemocytic Enteritis) ở tôm
```json
{
  "id": "benh-viem-ruot-tao-lam-tom",
  "name": "Bệnh viêm ruột do ăn tảo lam độc (Hemocytic Enteritis) ở tôm",
  "agent": "Độc tố nội bào từ tảo lam dạng sợi bám đáy (Oscillatoria, Schizothrix, Spirulina spp.) khi tôm ăn trực tiếp",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su"],
  "severity": "Nguy hiểm",
  "summary": "Xảy ra phổ biến ở ao nuôi có độ trong cao làm phát triển tảo lam dạng sợi dưới đáy ao; khi tôm ăn phải sợi tảo độc, niêm mạc ruột giữa bị hoại tử bong tróc, dẫn tới viêm ruột xuất huyết và bội nhiễm vi khuẩn đường ruột.",
  "symptoms": [
    "Đường ruột tôm sưng đỏ hoặc chuyển màu xanh đen sẫm, đứt khúc, chứa nhiều dịch nhầy và sợi tảo không tiêu",
    "Phân tôm lỏng, có màu xanh đậm bất thường hoặc chuyển thành sợi phân trắng nhầy nổi trên mặt nước",
    "Dưới đáy ao và trên bạt, thành bờ xuất hiện các mảng tảo sợi màu xanh lam đậm hoặc xanh đen trơn nhớt (rong mền/tảo đáy)",
    "Tôm giảm ăn rõ rệt, gan tuỵ nhạt màu, cơ thịt mềm nhão và chết rải rác tăng dần do bội nhiễm vi khuẩn"
  ],
  "causes": [
    "Ao nuôi có độ trong quá lớn (ánh nắng chiếu xuống tận đáy) hoặc mực nước nông tạo điều kiện cho tảo lam đáy phát triển mạnh",
    "Cho ăn thiếu lượng vào giai đoạn tôm lớn khiến tôm đói phải gặm mảng tảo bám đáy và bờ bạt",
    "Mất cân đối dinh dưỡng khoáng (dư photpho, thiếu nitơ) và nền đáy giàu chất hữu cơ thúc đẩy tảo lam bùng phát"
  ],
  "protocol": [
    "Giảm khẩu phần ăn tạm thời và tăng cường vệ sinh cơ học: vớt sạch mảng tảo nổi, chà rửa bờ bạt và xi-phông đáy loại bỏ mảng tảo sợi chết.",
    "Cắt tảo lam từ từ bằng biện pháp sinh học (cấy vi sinh liều cao vào ban đêm, dùng chất gây màu hạn chế ánh sáng xuyên đáy) kết hợp thay một phần nước sạch, tránh dùng hoá chất cắt tảo ồ ạt gây sụp tảo và thiếu oxy.",
    "Tăng cường chạy quạt và sục khí liên tục trong quá trình xử lý tảo để giải phóng khí độc và duy trì oxy đáy.",
    "Trộn men tiêu hoá, acid hữu cơ, sản phẩm bổ gan và Vitamin C vào thức ăn nhiều ngày để hỗ trợ phục hồi niêm mạc ruột tổn thương."
  ],
  "prevention": [
    "Duy trì độ sâu mực nước và độ trong hợp lý (gây màu trà hoặc xanh vỏ đậu ổn định) để ánh nắng không chiếu trực tiếp xuống đáy ao",
    "Quản lý tốt khẩu phần thức ăn, tránh dư thừa gây phú dưỡng nhưng cũng không để tôm quá đói ăn tảo đáy",
    "Định kỳ sử dụng men vi sinh xử lý đáy và cân bằng tỷ lệ khoáng chất trong ao nuôi"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

#### 12. Bệnh phồng nắp mang, phồng vỏ đầu ngực ở tôm
```json
{
  "id": "benh-phong-nap-mang-tom",
  "name": "Bệnh phồng nắp mang, phồng vỏ đầu ngực ở tôm",
  "agent": "Rối loạn điều hoà áp suất thẩm thấu do biến động độ mặn/pH, tổn thương mang hoặc tích dịch – khí dưới vỏ đầu ngực",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-the", "tom-su"],
  "severity": "Trung bình",
  "summary": "Hiện tượng một hoặc hai bên nắp mang (vỏ đầu ngực) của tôm bị phồng hở bất thường, làm giảm hiệu quả hô hấp, cản trở quá trình lột xác và dễ dẫn tới nhiễm khuẩn thứ cấp ở mang.",
  "symptoms": [
    "Một bên hoặc cả hai bên vỏ nắp mang vùng đầu ngực bị phồng cong vênh hở ra ngoài, lộ rõ phần tơ mang bên dưới",
    "Trong khoang mang tại vị trí phồng có thể chứa dịch lỏng đục, cặn bẩn hoặc bóng khí nhỏ li ti",
    "Tôm bơi yếu, giảm ăn, thường tập trung gần quạt khí vào sáng sớm do giảm khả năng trao đổi oxy qua mang",
    "Tôm gặp khó khăn khi lột xác, dễ bị dính vỏ vùng đầu ngực và chậm lớn hơn đàn bình thường"
  ],
  "causes": [
    "Độ mặn, pH hoặc độ kiềm thay đổi đột ngột (sau mưa lớn hoặc thay nước sai kỹ thuật) gây rối loạn thẩm thấu",
    "Đáy ao nhiều khí độc và chất lơ lửng kích thích mang tiết nhớt, sưng phù đẩy hở nắp mang",
    "Tôm bị thiếu khoáng chất trong quá trình cứng vỏ sau lột xác làm vỏ nắp mang biến dạng, không ôm sát thân"
  ],
  "protocol": [
    "Kiểm tra ngay các chỉ tiêu môi trường nước (pH, độ mặn, kiềm, khí độc, oxy hoà tan) và kiểm tra tơ mang để loại trừ ký sinh trùng bám mang hay bệnh đen mang.",
    "Ổn định nhanh môi trường nước ao, tăng cường quạt khí, thay dần một phần nước sạch có độ mặn tương đồng nếu nước ao quá đục hoặc ô nhiễm.",
    "Bổ sung khoáng chất đa – vi lượng tạt nước kết hợp trộn ăn cùng Vitamin C để hỗ trợ tôm hoàn thiện vỏ mới sau chu kỳ lột xác tiếp theo.",
    "Dùng men vi sinh xử lý nước và đáy ao định kỳ để làm sạch tơ mang và ngăn vi khuẩn cơ hội xâm nhập khoang mang đang bị hở."
  ],
  "prevention": [
    "Kiểm soát chặt biên độ dao động độ mặn, pH và độ kiềm, đặc biệt vào mùa mưa bão",
    "Cung cấp đầy đủ khoáng chất trước và sau mỗi chu kỳ tôm lột xác rộ",
    "Duy trì nền đáy ao sạch, quản lý tốt chất lơ lửng và khí độc trong suốt vụ nuôi"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

---

### 2.2. Nhóm Tôm Càng Xanh (`tom-cang-xanh`) — Trại Giống & Nuôi Ao ĐBSCL — 3 bệnh

#### 13. Bệnh chết ấu trùng giữa chu kỳ (MCD) ở tôm càng xanh giống
```json
{
  "id": "benh-chet-au-trung-giua-chu-ky-tom-cang-xanh",
  "name": "Bệnh chết ấu trùng giữa chu kỳ (MCD) ở tôm càng xanh giống",
  "agent": "Vi khuẩn cơ hội (Enterobacter cloacae, Vibrio spp., Aeromonas spp.) kết hợp rối loạn dinh dưỡng giai đoạn ấu trùng",
  "group": "Vi khuẩn",
  "species": ["tom-cang-xanh"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh gây thiệt hại nặng nhất tại các trại sản xuất giống tôm càng xanh ở ĐBSCL; xảy ra đặc trưng vào giữa chu kỳ ương (giai đoạn ấu trùng từ ngày thứ 15 đến ngày thứ 22), làm ấu trùng yếu dần, ăn thịt nhau và chết hàng loạt.",
  "symptoms": [
    "Ấu trùng chuyển màu xanh xám đục thay vì trong sáng, bơi xoắn ốc lờ đờ và ngừng bắt mồi",
    "Quan sát dưới kính lúp thấy biểu mô gan tuỵ teo nhỏ, ruột rỗng, các phụ bộ dính bẩn và ấu trùng ăn thịt lẫn nhau mạnh",
    "Tốc độ chuyển giai đoạn ấu trùng bị chậm hẳn lại hoặc ngừng hẳn ở giai đoạn giữa chu kỳ ương",
    "Ấu trùng chết chìm dày dưới đáy bể ương, tỷ lệ hao hụt có thể rất cao chỉ trong vài ngày"
  ],
  "causes": [
    "Mật độ ương nuôi quá cao, vệ sinh bể và xi-phông thức ăn thừa (trứng nước, thức ăn chế biến, Artemia) không triệt để",
    "Thức ăn chế biến tự làm bị ôi thiu, thiếu acid béo thiết yếu hoặc nhiễm vi khuẩn đường ruột",
    "Chất lượng nước nước lợ pha ương không ổn định, nhiễm vi khuẩn từ nguồn nước cấp hoặc tôm bố mẹ mang mầm bệnh"
  ],
  "protocol": [
    "Cách ly ngay các bể ương xuất hiện dấu hiệu MCD, dùng dụng cụ riêng để tránh lây nhiễm sang toàn bộ khu trại giống.",
    "Xi-phông sạch cặn bẩn và xác ấu trùng dưới đáy bể, thay một phần nước lợ sạch đã qua khử trùng và cân bằng nhiệt độ, độ mặn.",
    "Ngưng sử dụng mẻ thức ăn chế biến nghi nhiễm bẩn, chuyển sang cho ăn Artemia mới nở chất lượng cao đã rửa sạch kết hợp bổ sung men vi sinh chuyên dụng cho trại giống và Vitamin C.",
    "Nếu tỷ lệ chết quá lớn không thể phục hồi: tiêu huỷ lô ấu trùng bệnh, khử trùng triệt để bể ương, đường ống và toàn bộ dụng cụ bằng hoá chất sát trùng được phép trước khi sản xuất mẻ mới."
  ],
  "prevention": [
    "Giảm mật độ ương phù hợp và duy trì quy trình xi-phông đáy, thay nước định kỳ nghiêm ngặt",
    "Bảo quản lạnh và chế biến thức ăn tươi sạch mỗi ngày, đảm bảo đầy đủ dinh dưỡng và không bị nhiễm khuẩn",
    "Sát trùng kỹ nước pha độ mặn, tôm mẹ ôm trứng trước khi đẻ và toàn bộ bể ương giữa các chu kỳ sản xuất"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N7]`, `[N9]`.

#### 14. Bệnh đen mang, đóng rong nguyên sinh động vật ở tôm càng xanh
```json
{
  "id": "benh-den-mang-dong-rong-tom-cang-xanh",
  "name": "Bệnh đen mang, đóng rong nguyên sinh động vật ở tôm càng xanh",
  "agent": "Nguyên sinh động vật bám ngoài (Zoothamnium, Epistylis, Vorticella) kết hợp cặn hữu cơ và tảo sợi",
  "group": "Ký sinh trùng",
  "species": ["tom-cang-xanh"],
  "severity": "Trung bình",
  "summary": "Thường gặp ở ao nuôi tôm càng xanh thâm canh và mô hình lúa – tôm càng xanh khi đáy ao giàu mùn bã hữu cơ, ít thay nước; sinh vật bám kín tơ mang và vỏ giáp khiến tôm ngạt thở, khó lột xác và chậm lớn.",
  "symptoms": [
    "Tơ mang chuyển màu nâu bẩn đến đen xám, sưng nhẹ và bám đầy lớp nhớt trơn lẫn cặn bùn",
    "Vỏ đầu ngực, càng lớn và các đốt bụng phủ lớp lông tơ mịn màu xanh rêu, xám hoặc nâu bẩn",
    "Tôm nổi đầu, bò dạt lên mé bờ vào sáng sớm và lúc thời tiết oi bức do giảm khả năng hô hấp",
    "Chu kỳ lột xác bị kéo dài, tôm giảm sức ăn, thân gầy và chết rải rác khi oxy hoà tan xuống thấp"
  ],
  "causes": [
    "Nền đáy ao tích tụ nhiều bùn đen, rơm rạ phân huỷ (mô hình lúa – tôm) và thức ăn dư thừa",
    "Ít thay nước, mật độ thả dày kết hợp thiếu quạt khí làm nước ao giàu chất hữu cơ lơ lửng",
    "Tôm suy yếu, thiếu khoáng nên lâu lột xác, tạo thời gian cho nguyên sinh động vật sinh sôi dày trên vỏ cũ"
  ],
  "protocol": [
    "Tăng cường chạy quạt nước, sục khí và thay một phần nước sạch để giảm ngay hàm lượng chất hữu cơ lơ lửng và cải thiện oxy đáy.",
    "Sử dụng chế phẩm vi sinh xử lý nước và đáy ao kết hợp hoá chất sát trùng nhẹ được phép lưu hành theo hướng dẫn kỹ thuật để giảm mật độ sinh vật bám.",
    "Bổ sung khoáng chất tạt nước kết hợp trộn Vitamin C, khoáng ăn vào khẩu phần nhằm kích thích tôm lột xác đồng loạt để trút bỏ lớp vỏ và mang cũ bị bám bẩn.",
    "Giảm tạm thời lượng thức ăn dư thừa và kiểm tra sàng ăn hằng ngày để tránh tiếp tục làm bẩn nền đáy."
  ],
  "prevention": [
    "Cải tạo ao kỹ trước vụ, quản lý tốt gốc rạ trong mô hình tôm càng xanh – lúa để tránh ô nhiễm hữu cơ",
    "Định kỳ thay nước, bổ sung men vi sinh làm sạch đáy và duy trì oxy hoà tan ổn định",
    "Bổ sung khoáng chất đều đặn giúp tôm lột xác đúng chu kỳ, không tạo điều kiện cho rong nhớt bám dày"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N9]`.

#### 15. Bệnh đỏ thân, hoại tử gan tuỵ do vi khuẩn ở tôm càng xanh
```json
{
  "id": "benh-hoai-tu-gan-tuy-do-than-tom-cang-xanh",
  "name": "Bệnh đỏ thân, hoại tử gan tuỵ do vi khuẩn ở tôm càng xanh",
  "agent": "Vi khuẩn Aeromonas hydrophila, Aeromonas veronii và Vibrio spp.",
  "group": "Vi khuẩn",
  "species": ["tom-cang-xanh"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh nhiễm khuẩn huyết toàn thân phổ biến trên tôm càng xanh nuôi thâm canh tại ĐBSCL vào thời điểm giao mùa nắng mưa; vi khuẩn gây tổn thương nặng gan tuỵ và mô cơ, làm tôm đổi màu đỏ hồng rồi chết rải rác đến hàng loạt.",
  "symptoms": [
    "Vỏ đầu ngực, các chân bơi, phần đuôi hoặc toàn thân tôm chuyển màu hồng nhạt đến đỏ sậm bất thường",
    "Gan tuỵ sưng to hoặc chuyển màu vàng nhợt, nhũn nát khi tách vỏ kiểm tra; đường ruột rỗng",
    "Tôm bỏ ăn nhanh, phản xạ chậm chạp, bò lờ đờ lên mé bờ hoặc nằm bất động dưới đáy ao",
    "Tôm chết rải rác tăng dần qua nhiều ngày, thường bùng phát sau mưa lớn kéo dài hoặc khi nước ao ô nhiễm nặng"
  ],
  "causes": [
    "Nền đáy ao ô nhiễm nặng, mật độ nuôi cao và thiếu oxy đáy làm vi khuẩn Aeromonas, Vibrio bùng phát",
    "Tôm bị xây xát do đánh bắt tỉa thưa, mật độ dày cắn nhau hoặc sốc nhiệt độ, pH sau mưa",
    "Thức ăn kém chất lượng hoặc cho ăn dư thừa làm suy giảm chức năng gan tuỵ và sức đề kháng"
  ],
  "protocol": [
    "Vớt bỏ ngay tôm chết và tôm yếu tấp bờ đem tiêu huỷ xa vùng nuôi; tạm giảm mạnh khẩu phần thức ăn trong vài ngày.",
    "Thay một phần nước sạch từ ao lắng đã xử lý, tăng cường sục khí và sát trùng nước ao bằng hoá chất được phép lưu hành, sau đó cấy lại men vi sinh đáy.",
    "Lấy mẫu tôm sống có dấu hiệu bệnh gửi xét nghiệm vi khuẩn và làm kháng sinh đồ (đồng thời loại trừ virus DIV1).",
    "Nếu có chỉ định của cán bộ thú y thuỷ sản: sử dụng kháng sinh được phép theo kháng sinh đồ kết hợp bổ gan, men tiêu hoá và Vitamin C, tuân thủ nghiêm thời gian ngưng thuốc."
  ],
  "prevention": [
    "Quản lý mật độ nuôi và bố trí đủ giá thể trú ẩn để hạn chế tôm càng xanh cắn nhau khi lột xác",
    "Giữ nền đáy ao sạch bằng men vi sinh định kỳ, ổn định pH và kiềm sau mỗi cơn mưa lớn",
    "Định kỳ bổ sung Vitamin C, Beta-glucan và sản phẩm hỗ trợ chức năng gan tuỵ trong khẩu phần ăn"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

---

### 2.3. Nhóm Tôm Hùm Bông (`tom-hum-bong`) — Nuôi Lồng Nam Trung Bộ Việt Nam — 5 bệnh

#### 16. Bệnh sữa (hội chứng máu trắng RLB) trên tôm hùm bông
```json
{
  "id": "benh-sua-tom-hum-bong",
  "name": "Bệnh sữa (hội chứng máu trắng RLB) trên tôm hùm bông",
  "agent": "Vi khuẩn nội bào giống Rickettsia (Rickettsia-like bacteria — RLB)",
  "group": "Vi khuẩn",
  "species": ["tom-hum-bong"],
  "severity": "Rất nguy hiểm",
  "summary": "Căn bệnh nguy hiểm hàng đầu gây thiệt hại nghiêm trọng cho nghề nuôi tôm hùm bông lồng bè tại Khánh Hoà, Phú Yên, Bình Định; vi khuẩn ký sinh nội bào phá huỷ tế bào máu và mô liên kết làm dịch máu chuyển trắng đục như sữa.",
  "symptoms": [
    "Mặt dưới các đốt bụng (màng nối giữa các đốt) chuyển từ màu trắng trong sang màu trắng đục như sữa",
    "Khi kiểm tra dịch máu tôm thấy máu không trong mà đục trắng như sữa và rất khó đông",
    "Cơ thịt bụng mềm nhão, mất độ săn chắc, gan tuỵ nhợt nhạt hoặc hoại tử có mùi hôi nhẹ",
    "Tôm hùm giảm ăn rồi bỏ ăn hoàn toàn, kém linh hoạt, phản xạ co đuôi rất yếu và chết sau khoảng một đến hai tuần"
  ],
  "causes": [
    "Lây lan qua thức ăn tươi sống (cá tạp, cua, ghẹ, giáp xác nhỏ) mang mầm bệnh không qua xử lý",
    "Mật độ đặt lồng bè quá dày tại các vùng vịnh kín kém lưu thông nước, nền đáy tích tụ chất thải hữu cơ nặng",
    "Con giống khai thác tự nhiên hoặc vận chuyển bị stress, xây xát làm suy giảm miễn dịch"
  ],
  "protocol": [
    "Lập tức lặn kiểm tra lồng, tách lọc riêng những cá thể có dấu hiệu đục trắng đốt bụng sang lồng cách ly hoặc tiêu huỷ tôm nặng (không vứt xác tôm xuống biển).",
    "Vệ sinh sạch thức ăn thừa, cặn bẩn và sinh vật bám trên lưới lồng; treo túi khử trùng nguồn nước được phép xung quanh lồng theo hướng dẫn kỹ thuật của cơ quan thuỷ sản địa phương.",
    "Rửa sạch và xử lý sát trùng nhẹ nguồn thức ăn tươi sống trước khi cho ăn, kết hợp trộn Vitamin C, men tiêu hoá, Beta-glucan và chất kết dính cho đàn tôm khoẻ.",
    "Lấy mẫu xét nghiệm và tham vấn cơ quan thú y vùng nuôi; trường hợp chớm bệnh ở giai đoạn đầu chỉ sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y, tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch."
  ],
  "prevention": [
    "Bố trí lồng nuôi giãn cách hợp lý tại vùng biển có dòng chảy lưu thông tốt, tránh tập trung dày đặc ở vịnh kín",
    "Chọn nguồn thức ăn tươi sống sạch, rửa kỹ qua nước ngọt hoặc dung dịch sát trùng nhẹ được phép trước khi cho tôm ăn",
    "Thường xuyên lặn vệ sinh lưới lồng, theo dõi sức ăn và bổ sung định kỳ Vitamin C, chất tăng cường miễn dịch vào thời điểm giao mùa"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N2]`, `[N8]`, `[N10]`.

#### 17. Bệnh đỏ thân do Vibrio trên tôm hùm bông
```json
{
  "id": "benh-do-than-tom-hum-bong",
  "name": "Bệnh đỏ thân do Vibrio trên tôm hùm bông",
  "agent": "Vi khuẩn Vibrio alginolyticus, Vibrio parahaemolyticus và Vibrio harveyi",
  "group": "Vi khuẩn",
  "species": ["tom-hum-bong"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn cấp tính rất phổ biến ở tôm hùm bông nuôi lồng tại Nam Trung Bộ, thường bùng phát vào mùa mưa bão (độ mặn giảm, nước đục) hoặc khi nắng nóng kéo dài, gây tỷ lệ chết nhanh nếu không xử lý sớm.",
  "symptoms": [
    "Vùng vỏ giáp đầu ngực, các đốt bụng, chân bò và quạt đuôi chuyển màu hồng tím đến đỏ bầm rõ rệt",
    "Bề mặt vỏ mất độ bóng, tôm yếu ớt, nằm tách đàn ở góc đáy lồng và phản xạ rất chậm khi chạm vào",
    "Tôm giảm ăn đột ngột hoặc bỏ ăn hoàn toàn, khi bóc vỏ kiểm tra thấy gan tuỵ nhợt màu hoặc sưng nhũn",
    "Tôm chết rải rác tăng nhanh thành hàng loạt chỉ sau vài ngày, nhất là sau các đợt mưa lớn làm giảm độ mặn mặt biển"
  ],
  "causes": [
    "Mật độ vi khuẩn Vibrio tăng vọt khi vùng nuôi ô nhiễm chất hữu cơ từ thức ăn tươi sống dư thừa",
    "Mưa lớn kéo dài làm nước ngọt đổ ra vịnh gây sốc giảm độ mặn, tăng độ đục và giảm oxy cục bộ",
    "Tôm bị xây xát vỏ, gãy râu chân trong quá trình thả giống, san lồng hoặc sau khi lột xác"
  ],
  "protocol": [
    "Nhanh chóng tách riêng tôm có dấu hiệu đỏ thân và vớt bỏ toàn bộ tôm chết đưa lên bờ xử lý, tuyệt đối không vứt xuống vùng nuôi.",
    "Hạ lồng xuống tầng nước sâu hơn (nếu có mưa lớn làm ngọt hoá tầng mặt) để ổn định độ mặn và nhiệt độ cho đàn tôm.",
    "Giảm lượng thức ăn tươi sống, vệ sinh sạch đáy lồng và áp dụng biện pháp sát trùng nước quanh lồng bằng chế phẩm được phép theo hướng dẫn chuyên môn.",
    "Gửi mẫu làm kháng sinh đồ; nếu cần dùng kháng sinh điều trị cho đàn tôm còn ăn được, phải dùng hoạt chất được phép theo chỉ định thú y kèm Vitamin C, men tiêu hoá và chất kết dính, đảm bảo đúng thời gian ngưng thuốc."
  ],
  "prevention": [
    "Không nuôi mật độ quá dày, định kỳ vệ sinh lưới lồng và thu gom thức ăn thừa hằng ngày",
    "Chủ động hạ lồng xuống tầng nước ổn định khi dự báo có mưa lớn kéo dài hoặc nắng nóng cực đoan",
    "Bổ sung định kỳ Vitamin C, Beta-glucan và khoáng chất vào thức ăn để tăng sức đề kháng trước mùa mưa bão"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

#### 18. Bệnh đen mang do nấm Fusarium trên tôm hùm bông
```json
{
  "id": "benh-den-mang-nam-fusarium-tom-hum-bong",
  "name": "Bệnh đen mang do nấm Fusarium trên tôm hùm bông",
  "agent": "Nấm Fusarium spp. (thường bội nhiễm thêm vi khuẩn Vibrio spp.)",
  "group": "Nấm",
  "species": ["tom-hum-bong"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh hay gặp ở tôm hùm bông nuôi lồng gần bờ hoặc lồng chìm đáy nơi có nhiều bùn hữu cơ và thức ăn thừa phân huỷ; sợi nấm xâm nhập làm hoại tử tơ mang chuyển màu nâu đen khiến tôm ngạt thở và chết rải rác kéo dài.",
  "symptoms": [
    "Các lá mang chuyển từ màu trắng ngà sang nâu xám rồi đen sậm từng mảng hoặc toàn bộ buồng mang",
    "Đầu tơ mang bị hoại tử mủn cụt, bám nhiều cặn bẩn và nhớt đục; đôi khi xuất hiện vết đen ở gốc chân bò",
    "Tôm giảm ăn rõ rệt, hay bò lên phần thành lưới gần mặt nước, ít di chuyển và khó lột xác",
    "Tôm chết rải rác kéo dài nhiều tuần, tăng mạnh vào thời điểm lột xác hoặc khi dòng chảy yếu thiếu oxy"
  ],
  "causes": [
    "Lồng nuôi đặt quá sát nền đáy biển nhiều bùn đen, thức ăn thừa và chất thải hữu cơ tích tụ tạo nguồn bào tử nấm",
    "Tơ mang bị tổn thương cơ học do cặn lơ lửng, ký sinh trùng bám mang hoặc hoá chất kích ứng",
    "Mật độ nuôi dày và lưới lồng bị sinh vật bám bịt kín mắt lưới làm giảm mạnh lưu thông nước"
  ],
  "protocol": [
    "Nâng cao lồng cách xa nền đáy bùn bẩn hoặc di chuyển lồng sang khu vực có dòng chảy sạch, thoáng hơn.",
    "Thay lưới lồng sạch, vệ sinh toàn bộ cặn thức ăn thừa và tách riêng những con tôm bị đen mang nặng để chăm sóc cách ly.",
    "Tắm sát trùng cho tôm bằng dung dịch sát khuẩn/kháng nấm an toàn được phép lưu hành theo hướng dẫn của cán bộ kỹ thuật thuỷ sản.",
    "Bổ sung Vitamin C, khoáng chất và sản phẩm kích thích lột xác hợp lý vào khẩu phần để hỗ trợ tôm thay lớp vỏ và làm sạch dần khoang mang."
  ],
  "prevention": [
    "Đặt đáy lồng cách nền đáy biển đủ cao, tránh khu vực nước tù đọng nhiều bùn hữu cơ",
    "Thường xuyên thay và chà rửa lưới lồng để đảm bảo nước biển lưu thông mạnh qua lồng nuôi",
    "Cho ăn lượng vừa đủ, dùng khay hoặc sàng cho ăn để dễ thu gom thức ăn thừa mỗi ngày"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

#### 19. Bệnh phồng đuôi, mòn đuôi, hoại tử phụ bộ ở tôm hùm bông
```json
{
  "id": "benh-phong-duoi-mon-duoi-tom-hum-bong",
  "name": "Bệnh phồng đuôi, mòn đuôi, hoại tử phụ bộ ở tôm hùm bông",
  "agent": "Vi khuẩn ăn mòn kitin và cơ hội (Vibrio spp., Aeromonas spp., Pseudomonas spp.)",
  "group": "Vi khuẩn",
  "species": ["tom-hum-bong"],
  "severity": "Nguy hiểm",
  "summary": "Thường xuất hiện sau quá trình khai thác, vận chuyển tôm giống, san lồng hoặc khi tôm bị cắn nhau trong lồng nuôi dày; quạt đuôi xuất hiện túi phồng chứa dịch rồi vỡ loét ăn mòn cụt dần, làm giảm mạnh giá trị thương phẩm và gây nhiễm khuẩn huyết.",
  "symptoms": [
    "Trên các phiến quạt đuôi xuất hiện các nốt phồng rộp chứa dịch lỏng màu đục hoặc ánh hồng (phồng đuôi)",
    "Các nốt phồng vỡ ra tạo thành vết loét viền nâu đen, ăn mòn làm quạt đuôi bị rách xơ và cụt dần",
    "Râu dài, chân bò và phần viền vỏ bụng có các đốm nâu đen ăn mòn lõm sâu, dễ gãy rụng",
    "Tôm giảm ăn, yếu ớt, hay bị đồng loại tấn công và dễ chết nếu vi khuẩn xâm nhập sâu vào cơ thịt"
  ],
  "causes": [
    "Tôm bị xây xát cơ học, gãy râu, rách quạt đuôi trong quá trình đánh bắt, vận chuyển hoặc kiểm tra lồng thô bạo",
    "Mật độ nuôi dày, thiếu thức ăn hoặc kích cỡ không đồng đều dẫn tới tôm cắn nhau gây vết thương hở",
    "Môi trường nước lồng nuôi bẩn, giàu vi khuẩn cơ hội tấn công nhanh vào vị trí tổn thương"
  ],
  "protocol": [
    "Phân cỡ và tách ngay những cá thể bị phồng đuôi, mòn phụ bộ sang lồng riêng có mật độ thưa để tránh bị con khoẻ cắn tiếp.",
    "Tắm sát trùng cho tôm bệnh bằng dung dịch sát khuẩn được phép lưu hành theo hướng dẫn kỹ thuật, thao tác thật nhẹ nhàng tránh làm vỡ thêm vết thương.",
    "Vệ sinh lưới lồng sạch sẽ, cung cấp thức ăn tươi sạch đầy đủ dinh dưỡng kết hợp trộn Vitamin C, khoáng chất và chất tăng đề kháng giúp tôm nhanh lành vết thương và tái tạo phụ bộ khi lột xác.",
    "Trường hợp vết loét ăn sâu kèm dấu hiệu nhiễm khuẩn toàn thân: tham vấn cán bộ thú y để sử dụng kháng sinh được phép theo kháng sinh đồ và đúng thời gian ngưng thuốc."
  ],
  "prevention": [
    "Thao tác nhẹ nhàng khi vận chuyển, thả giống và phân cỡ; không thả chung các cỡ tôm quá chênh lệch trong cùng một lồng",
    "Cho ăn đầy đủ, đúng cữ để hạn chế hiện tượng tôm hùm tranh mồi cắn gãy râu và đuôi nhau",
    "Định kỳ vệ sinh lồng lưới và kiểm tra sức khoẻ phụ bộ tôm sau mỗi đợt lột xác"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

#### 20. Bệnh hà có cuống và sinh vật bám mang ở tôm hùm bông
```json
{
  "id": "benh-ha-ky-sinh-bam-mang-tom-hum-bong",
  "name": "Bệnh hà có cuống và sinh vật bám mang ở tôm hùm bông",
  "agent": "Giáp xác chân tơ ký sinh — hà có cuống (Octolasmis spp., Lepas spp.) và giun dẹt bám ngoài",
  "group": "Ký sinh trùng",
  "species": ["tom-hum-bong"],
  "severity": "Trung bình",
  "summary": "Thường gặp trên tôm hùm bông cỡ lớn (chu kỳ lột xác dài) nuôi lồng tại các vịnh biển độ mặn cao; hàng loạt cá thể hà có cuống bám kín trong khoang mang và trên vỏ đầu ngực làm cản trở hô hấp, khiến tôm suy kiệt và dễ bội nhiễm vi khuẩn.",
  "symptoms": [
    "Khi vạch nhẹ nắp mang thấy nhiều chùm sinh vật nhỏ màu trắng ngà hoặc vàng xám có cuống bám dày đặc trên tơ mang",
    "Mặt ngoài vỏ đầu ngực, gốc râu và chân bò bám nhiều vỏ hà cứng, rong rêu hoặc ống giun vôi làm bề mặt vỏ xù xì nặng nề",
    "Tôm di chuyển chậm chạp, giảm ăn, phản ứng yếu và chậm lột xác hơn bình thường",
    "Cơ thịt tôm kém chắc, tỷ lệ hao hụt tăng vào mùa nắng nóng khi hàm lượng oxy hoà tan trong nước biển giảm"
  ],
  "causes": [
    "Tôm hùm cỡ lớn có khoảng thời gian giữa hai lần lột xác dài nên ấu trùng hà có đủ thời gian bám và phát triển thành chùm lớn",
    "Lưới lồng nuôi ít được vệ sinh, nhiều hà và sinh vật bám phát triển dày trên khung lồng phát tán ấu trùng liên tục",
    "Mùa khô độ mặn cao và nhiệt độ nước ấm tạo điều kiện thuận lợi cho ấu trùng giáp xác bám sinh sản mạnh"
  ],
  "protocol": [
    "Thay ngay lưới lồng sạch, phơi khô và cạo sạch toàn bộ hà, hàu bám trên lưới cũ và phao bè để cắt nguồn phát tán ấu trùng.",
    "Với những cá thể bám nặng trên vỏ ngoài: vệ sinh cơ học nhẹ nhàng lớp bám ngoài vỏ (tránh làm xước màng khớp) hoặc áp dụng tắm nước ngọt/dung dịch sát trùng an toàn trong thời gian ngắn theo đúng hướng dẫn kỹ thuật nuôi tôm hùm.",
    "Cải thiện khẩu phần ăn giàu dinh dưỡng kết hợp bổ sung khoáng chất, Vitamin C để hỗ trợ tôm khoẻ mạnh và rút ngắn thời gian đến kỳ lột xác nhằm trút bỏ hoàn toàn lớp hà bám trong mang.",
    "Di chuyển hoặc bố trí lồng nuôi nơi có độ thông thoáng và hàm lượng oxy hoà tan cao."
  ],
  "prevention": [
    "Định kỳ thay rửa lưới lồng theo chu kỳ ngắn vào mùa nắng nóng để hạn chế hà bám trên hệ thống lồng bè",
    "Kiểm tra định kỳ khoang mang và vỏ tôm hùm cỡ lớn để phát hiện sớm sinh vật bám",
    "Chăm sóc dinh dưỡng tốt giúp tôm tăng trưởng nhanh và lột xác đều đặn"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N8]`, `[N10]`.

---

### 2.4. Nhóm Cá Tra, Cá Rô Phi, Cá Điêu Hồng (`ca-tra`, `ca-ro-phi`, `ca-dieu-hong`) — Virus, Vi Khuẩn & Ký Sinh Trùng — 8 bệnh

#### 21. Bệnh hoại tử lách và thận truyền nhiễm (ISKNV) ở cá rô phi, điêu hồng
```json
{
  "id": "benh-virus-isknv-ca-ro-phi",
  "name": "Bệnh hoại tử lách và thận truyền nhiễm (ISKNV) ở cá rô phi, điêu hồng",
  "agent": "Virus ISKNV (Infectious Spleen and Kidney Necrosis Virus — chi Megalocytivirus, họ Iridoviridae)",
  "group": "Virus",
  "species": ["ca-ro-phi", "ca-dieu-hong"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus mới nổi cực kỳ nguy hiểm gây chết hàng loạt ở cá rô phi và cá điêu hồng (từ cỡ cá hương, cá giống đến cá nuôi lồng thương phẩm) tại nhiều vùng nuôi ở Việt Nam, thường dễ đồng nhiễm với TiLV hoặc liên cầu khuẩn.",
  "symptoms": [
    "Cá bỏ ăn đột ngột, bơi lờ đờ tách đàn gần mặt nước hoặc bám dọc thành lưới lồng, phản xạ rất chậm",
    "Thân cá chuyển sẫm đen (ở cá rô phi) hoặc mất sắc tố nhợt nhạt (ở cá điêu hồng), vảy dễ bong tróc, da tiết nhiều nhớt",
    "Mắt cá lồi rõ, giác mạc có thể đục trắng, mang nhợt nhạt do thiếu máu nặng và bụng chướng to tích dịch",
    "Mổ khám thấy lá lách và thận sưng rất to, màu đỏ sậm hoặc loang lổ hoại tử, xoang bụng chứa dịch trong hoặc ánh vàng"
  ],
  "causes": [
    "Con giống mang mầm bệnh từ trại sản xuất giống hoặc đàn cá bố mẹ nhiễm virus tiềm ẩn",
    "Nuôi lồng bè mật độ cao trên sông, hồ chứa dùng chung nguồn nước nên virus phát tán rất nhanh qua dòng chảy",
    "Biến động nhiệt độ nước, vận chuyển san thưa hoặc nhiễm kèm ký sinh trùng làm bùng phát dịch bệnh"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus ISKNV; lập tức cách ly ao/lồng có dấu hiệu bệnh, không di chuyển cá sống và vớt bỏ toàn bộ cá chết đem chôn hoặc tiêu huỷ đúng quy định (tuyệt đối không vứt xuống sông/kênh).",
    "Thu mẫu cá sống có dấu hiệu điển hình gửi phòng xét nghiệm thú y để chẩn đoán PCR phân biệt ISKNV với TiLV, liên cầu khuẩn và Francisella.",
    "Ngưng hoặc giảm mạnh khẩu phần ăn trong giai đoạn cá chết rộ, tăng cường sục khí/thoáng lồng và áp dụng biện pháp sát trùng nước bằng hoá chất được phép lưu hành để giảm mật độ mầm bệnh thứ cấp.",
    "Trường hợp xét nghiệm phát hiện bội nhiễm vi khuẩn kèm theo: xử lý bội nhiễm theo hướng dẫn của cán bộ thú y kết hợp bổ sung Vitamin C, Beta-glucan và sản phẩm hỗ trợ gan cho đàn cá còn ăn được."
  ],
  "prevention": [
    "Chọn mua cá giống khoẻ mạnh từ cơ sở uy tín có kiểm dịch sạch bệnh ISKNV và TiLV",
    "Giảm mật độ thả nuôi hợp lý, bố trí lồng bè giãn cách và khử trùng dụng cụ (vợt, lưới) riêng cho từng ao/lồng",
    "Định kỳ nâng cao sức đề kháng bằng Vitamin C, men tiêu hoá và chế phẩm tăng miễn dịch trước các đợt chuyển mùa"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N2]`, `[N3]`, `[N6]`, `[N14]`.

#### 22. Bệnh xuất huyết, lở loét do Aeromonas veronii ở cá tra, rô phi, điêu hồng
```json
{
  "id": "benh-nhiem-khuan-aeromonas-veronii-ca-ngot",
  "name": "Bệnh xuất huyết, lở loét do Aeromonas veronii ở cá tra, rô phi, điêu hồng",
  "agent": "Vi khuẩn Aeromonas veronii (chủng độc lực cao mới nổi)",
  "group": "Vi khuẩn",
  "species": ["ca-tra", "ca-ro-phi", "ca-dieu-hong"],
  "severity": "Rất nguy hiểm",
  "summary": "Tác nhân vi khuẩn ngày càng phổ biến và gây thiệt hại lớn trên cá tra, rô phi, điêu hồng tại ĐBSCL và miền Bắc; bệnh tiến triển rất nhanh với dấu hiệu xuất huyết, loét sâu và thường có tỷ lệ đề kháng cao với nhiều kháng sinh cũ.",
  "symptoms": [
    "Trên da, quanh miệng, nắp mang và gốc các vây xuất hiện nhiều mảng xuất huyết đỏ tươi rồi tiến triển thành vết loét đỏ ăn sâu vào cơ thịt",
    "Bụng cá chướng căng, hậu môn sưng đỏ lồi ra ngoài, mắt có thể lồi nhẹ hoặc xuất huyết quanh viền mắt",
    "Vây ngực, vây lưng và vây đuôi bị rách xơ, màu thân sậm lại, cá bơi lờ đờ dạt mé bờ và bỏ ăn nhanh",
    "Mổ khám thấy xoang bụng tích dịch đỏ lẫn máu, gan sưng xuất huyết hoặc nhợt nhạt, lá lách và thận sưng to bở nhũn"
  ],
  "causes": [
    "Ao nuôi và vùng lồng bè tích tụ nhiều chất hữu cơ, mật độ thả dày làm vi khuẩn Aeromonas veronii phát triển mạnh",
    "Thời tiết giao mùa nắng nóng gay gắt hoặc mưa lớn đột ngột khiến cá bị sốc môi trường và giảm miễn dịch",
    "Lạm dụng kháng sinh kéo dài làm gia tăng các chủng vi khuẩn độc lực cao, khó kiểm soát bằng phác đồ thông thường"
  ],
  "protocol": [
    "Vớt bỏ ngay cá chết đem tiêu huỷ hợp vệ sinh, tạm ngừng hoặc giảm mạnh lượng thức ăn và thay một phần nước sạch từ nguồn đã xử lý.",
    "Lấy mẫu cá sống có dấu hiệu bệnh gửi phòng thí nghiệm phân lập vi khuẩn và làm kháng sinh đồ để lựa chọn đúng hoạt chất nhạy cảm (tránh đánh thuốc mù gây kháng thuốc).",
    "Sát trùng môi trường nước bằng hoá chất được phép lưu hành, sau đó cấy lại men vi sinh xử lý nước và đáy ao.",
    "Sử dụng kháng sinh được phép lưu hành đúng theo kết quả kháng sinh đồ và hướng dẫn của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch), kết hợp trộn Vitamin C, men tiêu hoá và bổ gan."
  ],
  "prevention": [
    "Quản lý tốt chất lượng nước, định kỳ thay nước và sử dụng men vi sinh phân huỷ mùn bã hữu cơ đáy ao",
    "Không thả mật độ quá dày, tránh làm cá xây xát khi kéo lưới san thưa và luôn sát trùng nước sau thao tác đánh bắt",
    "Tuyệt đối không dùng kháng sinh phòng bệnh định kỳ; tăng đề kháng tự nhiên bằng Vitamin C, Beta-glucan và thảo dược"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`, `[N14]`.

#### 23. Bệnh nhiễm khuẩn huyết, tích dịch do Plesiomonas shigelloides ở cá nước ngọt
```json
{
  "id": "benh-nhiem-khuan-plesiomonas-ca-ngot",
  "name": "Bệnh nhiễm khuẩn huyết, tích dịch do Plesiomonas shigelloides ở cá nước ngọt",
  "agent": "Vi khuẩn Gram âm Plesiomonas shigelloides",
  "group": "Vi khuẩn",
  "species": ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "tram-co"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn nước ấm hay gặp ở ao nuôi thâm canh mật độ cao có nền đáy giàu hữu cơ; gây xuất huyết nhẹ bên ngoài nhưng tích dịch xoang bụng nặng và tổn thương cơ quan nội tạng, dễ bị nhầm với bệnh xuất huyết do Aeromonas.",
  "symptoms": [
    "Bụng cá phình to mềm nhão do tích nhiều dịch trong xoang bụng, hậu môn sưng đỏ và đôi khi lồi nhẹ",
    "Xuất huyết dạng chấm hoặc vệt đỏ ở mặt bụng, gốc vây, quanh miệng và viền nắp mang; mắt có thể hơi lồi",
    "Cá bơi lờ đờ mất thăng bằng, tách đàn nổi gần mặt nước, giảm ăn rõ rệt rồi bỏ ăn",
    "Mổ khám thấy xoang bụng chứa nhiều dịch vàng nhạt hoặc hồng đục, ruột viêm đỏ chứa dịch nhầy không có thức ăn, gan tái nhợt hoặc xuất huyết điểm"
  ],
  "causes": [
    "Nhiệt độ nước cao vào mùa nắng nóng kết hợp nền đáy ao ô nhiễm nặng chất thải hữu cơ và phân cá",
    "Hàm lượng oxy hoà tan thấp kéo dài và khí độc cao làm suy yếu hàng rào miễn dịch của cá",
    "Thức ăn kém chất lượng hoặc nguồn nước cấp bị ô nhiễm nước thải sinh hoạt, chăn nuôi"
  ],
  "protocol": [
    "Thu gom và tiêu huỷ cá chết đúng cách, tạm giảm khẩu phần ăn và tăng cường sục khí, thay một phần nước sạch cho ao nuôi.",
    "Sát trùng môi trường nước bằng hoá chất được phép lưu hành, sau đó phục hồi hệ vi sinh có lợi trong ao.",
    "Gửi mẫu cá bệnh phân lập vi khuẩn và làm kháng sinh đồ để xác định chính xác tác nhân và tránh nhầm lẫn với các bệnh nhiễm khuẩn huyết khác.",
    "Trộn thức ăn với kháng sinh được phép theo hướng dẫn của cán bộ thú y và kết quả kháng sinh đồ, kết hợp bổ gan, men tiêu hoá và Vitamin C; tuân thủ nghiêm thời gian ngưng thuốc."
  ],
  "prevention": [
    "Cách ly ao nuôi khỏi nguồn nước thải chăn nuôi, sinh hoạt và xử lý nước cấp qua ao lắng",
    "Duy trì oxy hoà tan ổn định, định kỳ sử dụng vi sinh xử lý đáy ao để giảm tích tụ hữu cơ vào mùa nắng nóng",
    "Cho ăn khẩu phần phù hợp, bổ sung định kỳ men tiêu hoá và Vitamin C tăng sức đề kháng"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N6]`, `[N9]`, `[N14]`.

#### 24. Bệnh bào tử trùng mang (Henneguya) ở cá tra, cá trê
```json
{
  "id": "benh-bao-tu-trung-henneguya-ca-tra",
  "name": "Bệnh bào tử trùng mang (Henneguya) ở cá tra, cá trê",
  "agent": "Bào tử trùng lớp Myxozoa thuộc giống Henneguya (Henneguya spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-tra", "ca-tre"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh ký sinh trùng rất đặc trưng trên cá da trơn nuôi thâm canh vùng ĐBSCL (đặc biệt giai đoạn ương cá giống cá tra, cá trê); bào nang hình bầu dục hoặc kéo dài màu trắng đục bám dày trên tơ mang gây nghẽn hô hấp và bội nhiễm vi khuẩn.",
  "symptoms": [
    "Trên các tơ mang xuất hiện dày đặc các hạt/bào nang màu trắng đục hình hạt gạo nhỏ hoặc thuôn dài dọc theo tia mang",
    "Mang cá sưng phồng, nắp mang kênh hở không khép kín, tơ mang nhợt màu và tiết nhiều nhớt trắng đục",
    "Cá giống thường xuyên nổi đầu, tụ đám nơi có dòng nước chảy hoặc đớp khí liên tục dù oxy nước không quá thấp",
    "Cá ăn yếu, gầy còm chậm lớn và chết rải rác tăng mạnh khi thời tiết oi bức hoặc sau khi bào nang vỡ gây bội nhiễm vi khuẩn"
  ],
  "causes": [
    "Ao ương cá giống không được sên vét bùn đáy kỹ, còn nhiều giun ít tơ (vật chủ trung gian của bào tử trùng) phát triển trong bùn",
    "Lấy nước trực tiếp từ sông rạch vào ao ương mà không lọc lắng và khử trùng kỹ",
    "Mật độ ương dày khiến bào tử phát tán mạnh khi bào nang chín vỡ ra trong môi trường nước"
  ],
  "protocol": [
    "Kiểm tra mẫu tơ mang dưới kính hiển vi để phân biệt bào tử có đuôi kép đặc trưng của Henneguya với Myxobolus hoặc trùng quả dưa.",
    "Vì bào nang nằm trong mô mang rất khó diệt trực tiếp bằng thuốc tắm: ưu tiên cải thiện mạnh chất lượng nước, tăng cường quạt khí và thay một phần nước sạch để giúp cá hô hấp tốt hơn.",
    "Áp dụng sát trùng nước định kỳ bằng hoá chất được phép lưu hành để giảm mật độ bào tử tự do trong nước và phòng vi khuẩn bội nhiễm tại các vị trí bào nang vỡ.",
    "Bổ sung Vitamin C, khoáng chất, men tiêu hoá và chất tăng miễn dịch vào thức ăn giúp cá tăng sức chống chịu; sau vụ nuôi bắt buộc cải tạo diệt giun đáy triệt để."
  ],
  "prevention": [
    "Sên vét sạch lớp bùn đáy, bón vôi và phơi đáy ao khô hoàn toàn trước mỗi đợt ương để tiêu diệt giun ít tơ và bào tử tồn lưu",
    "Cấp nước qua lưới lọc mịn và ao lắng khử trùng trước khi thả cá bột, cá hương",
    "Không ương mật độ quá dày và kiểm tra định kỳ mang cá giống trong suốt giai đoạn ương"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 25. Bệnh đục thuỷ tinh thể, mù mắt do sán lá song chủ (Diplostomum) ở cá nước ngọt
```json
{
  "id": "benh-san-la-duc-mat-diplostomum-ca-ngot",
  "name": "Bệnh đục thuỷ tinh thể, mù mắt do sán lá song chủ (Diplostomum) ở cá nước ngọt",
  "agent": "Ấu trùng metacercariae của sán lá song chủ giống Diplostomum (Diplostomum spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-me"],
  "severity": "Trung bình",
  "summary": "Ấu trùng sán lá xâm nhập qua da rồi di chuyển tới ký sinh trong thuỷ tinh thể mắt cá, gây đục trắng mắt (bệnh mắt mờ/mù mắt ký sinh), làm cá mất khả năng nhìn bắt mồi, còi cọc và hao hụt nhiều ở giai đoạn cá giống.",
  "symptoms": [
    "Một hoặc cả hai mắt cá có thuỷ tinh thể chuyển màu trắng đục như hạt cườm (đục nhân mắt rõ rệt khi nhìn trực diện)",
    "Ở giai đoạn cấp tính khi ấu trùng mới xâm nhập, quanh mắt và hốc mắt có thể xuất huyết nhẹ hoặc hơi sưng lồi",
    "Cá mất khả năng định hướng bắt mồi, bơi lờ đờ sát mặt nước, phản xạ chậm khi có bóng người đi qua",
    "Đàn cá phân cỡ mạnh, nhiều con gầy tóp đầu to thân nhỏ do không tìm được thức ăn và dễ chết rải rác"
  ],
  "causes": [
    "Ao nuôi có nhiều ốc nước ngọt (vật chủ trung gian thứ nhất) và chim ăn cá như cò, bói cá, mòng biển (vật chủ cuối cùng) thường xuyên lui tới thải phân mang trứng sán",
    "Bờ ao nhiều cỏ rậm, đáy ao bùn dày không được cải tạo tạo nơi trú ẩn lý tưởng cho ốc phát triển",
    "Giai đoạn cá hương, cá giống có lớp da mỏng rất dễ bị ấu trùng đuôi (cercariae) từ ốc phóng thích xuyên qua"
  ],
  "protocol": [
    "Kiểm tra nhãn cầu cá dưới kính lúp/kính hiển vi để xác định ấu trùng Diplostomum di động trong thuỷ tinh thể, phân biệt với đục mắt do liên cầu khuẩn hay thiếu dinh dưỡng.",
    "Cắt đứt vòng đời ký sinh trùng là biện pháp cốt lõi: dọn sạch cỏ dại quanh bờ ao, thu gom loại bỏ ốc trong ao và giăng lưới hoặc biện pháp xua đuổi chim ăn cá đậu quanh ao.",
    "Cải thiện môi trường nước, sát trùng nước định kỳ bằng hoá chất được phép lưu hành để giảm mật độ ấu trùng sán tự do trong nước.",
    "Bổ sung Vitamin C, khoáng chất và cung cấp thức ăn mùi thơm, dễ bắt mồi rải đều cho đàn cá giống giảm tỷ lệ hao hụt."
  ],
  "prevention": [
    "Tẩy dọn ao, bón vôi và diệt sạch ốc nước ngọt trước khi cấp nước thả cá giống",
    "Lọc nước cấp qua lưới mịn để ngăn ốc con và ấu trùng sán xâm nhập từ kênh rạch ngoài vào ao",
    "Phát quang bờ ao và giăng dây hoặc lưới chống chim ăn cá tại các ao ương cá giống"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N6]`, `[N9]`.

#### 26. Bệnh đốm đen dưới da do ấu trùng sán lá (Black Spot) ở cá nước ngọt
```json
{
  "id": "benh-dom-den-duoi-da-san-la-ca-ngot",
  "name": "Bệnh đốm đen dưới da do ấu trùng sán lá (Black Spot) ở cá nước ngọt",
  "agent": "Ấu trùng metacercariae của sán lá song chủ (Posthodiplostomum, Centrocestus, Haplorchis spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-me"],
  "severity": "Trung bình",
  "summary": "Bệnh ký sinh trùng rất phổ biến tại ao nuôi cá nước ngọt có nhiều ốc và chim ăn cá ở Việt Nam; ấu trùng sán lá đóng kén ngay dưới da, vảy và gốc vây tạo các hạt đốm đen li ti, làm cá giống chậm lớn và giảm giá trị thương phẩm (đồng thời có ý nghĩa an toàn thực phẩm với nhóm sán lá nhỏ lây truyền qua cá sống).",
  "symptoms": [
    "Trên da thân, dọc đường bên, đầu, nắp mang và các tia vây xuất hiện nhiều nốt tròn nhỏ màu đen sậm như đầu kim hoặc hạt vừng",
    "Khi sờ nhẹ lên bề mặt da cảm nhận các hạt cộm li ti dưới lớp biểu bì và chân vảy",
    "Cá giống nhiễm mật độ dày có biểu hiện còi cọc, bơi yếu, đôi khi cong vẹo nhẹ thân và giảm tốc độ tăng trưởng",
    "Khi tách lớp da hoặc phi-lê cơ thịt có thể thấy các bào nang nhỏ màu xám đen hoặc trắng đục nằm nông trong mô cơ"
  ],
  "causes": [
    "Sự hiện diện đồng thời của ốc nước ngọt (ốc mút, ốc gạo, ốc bươu nhỏ) trong ao và chim ăn cá, gia súc/chó mèo thải phân xuống ao",
    "Thải phân tươi chưa ủ hoai mục hoặc nước thải sinh hoạt chưa xử lý vào ao nuôi cá",
    "Không cải tạo đáy ao, không lọc nước cấp khiến quần thể ốc trung gian sinh sôi dày đặc"
  ],
  "protocol": [
    "Kiểm tra mẫu nốt đen dưới kính hiển vi để xác định kén ấu trùng sán lá, phân biệt với vết nấm hay đốm sắc tố sinh lý.",
    "Tập trung cắt vòng đời truyền bệnh trong ao: thu gom và loại bỏ ốc nước ngọt trong ao, dọn sạch cỏ bờ và ngăn không cho chim ăn cá, chó mèo phóng uế gần ao.",
    "Sát trùng nước định kỳ bằng hoá chất được phép lưu hành kết hợp thay một phần nước sạch để hạn chế ấu trùng tự do tiếp tục xâm nhập sang cá khoẻ.",
    "Bổ sung dinh dưỡng, Vitamin C và men tiêu hoá nâng cao sức khoẻ đàn cá; đối với tiêu dùng thực phẩm luôn khuyến cáo nấu chín kỹ, tuyệt đối không ăn gỏi cá sống."
  ],
  "prevention": [
    "Cải tạo ao, bón vôi diệt triệt để ốc trung gian và phơi đáy kỹ giữa các vụ nuôi",
    "Tuyệt đối không dùng phân tươi chưa ủ kỹ làm phân bón gây màu và không xây chuồng gia súc, nhà vệ sinh xả thẳng xuống ao cá",
    "Lọc kỹ nguồn nước cấp và bố trí biện pháp hạn chế chim ăn cá tại khu vực ao ương giống"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N6]`, `[N9]`.

#### 27. Bệnh trùng roi tà quản (Costia / Ichthyobodo) ở cá hương, cá giống
```json
{
  "id": "benh-trung-roi-costia-ca-giong",
  "name": "Bệnh trùng roi tà quản (Costia / Ichthyobodo) ở cá hương, cá giống",
  "agent": "Trùng roi đơn bào Ichthyobodo necator (tên cũ Costia necatrix)",
  "group": "Ký sinh trùng",
  "species": ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co", "ca-me", "ca-loc", "ca-tre"],
  "severity": "Nguy hiểm",
  "summary": "Ký sinh trùng đơn bào kích thước rất nhỏ tấn công mạnh nhất ở giai đoạn cá bột, cá hương và cá giống nuôi mật độ dày vào mùa mát lạnh hoặc giao mùa; làm da cá phủ màng nhớt xám xanh, bong tróc biểu mô và chết hàng loạt rất nhanh.",
  "symptoms": [
    "Da thân và vây cá phủ một lớp màng nhớt mỏng màu trắng đục hoặc xám ánh xanh (hiện tượng mờ da/mốc nhớt), rõ nhất khi nhìn nghiêng dưới nước",
    "Vùng da bị ký sinh nặng có thể chuyển đỏ nhẹ, trầy xước biểu bì và rách đầu tia vây",
    "Mang cá sưng nhợt màu, tiết nhiều nhớt làm cá nổi đầu tụ đám ở góc ao, thở gấp và hay cọ thân xuống đáy hoặc bờ ao",
    "Cá hương, cá giống bỏ ăn, bơi lờ đờ rồi chết rải rác tăng rất nhanh thành hàng loạt nếu không phát hiện sớm"
  ],
  "causes": [
    "Mật độ ương cá hương, cá giống quá cao kết hợp chất lượng nước kém và giàu chất hữu cơ",
    "Thời tiết chuyển mát lạnh hoặc biên độ nhiệt ngày đêm chênh lệch lớn làm cá giống suy giảm sức đề kháng",
    "Lây nhiễm từ cá bố mẹ mang trùng hoặc dùng chung lưới, vợt giữa các ao ương chưa sát trùng"
  ],
  "protocol": [
    "Lấy mẫu nhớt da và mang cá còn sống (mẫu tươi) soi ngay dưới kính hiển vi ở độ phóng đại lớn để nhận diện trùng roi nhỏ bơi lắc lư đặc trưng.",
    "Cải thiện ngay chất lượng nước ao ương: thay một phần nước sạch có nhiệt độ ổn định, tăng cường sục khí và giảm tạm thời mật độ hoặc lượng thức ăn.",
    "Áp dụng tắm muối ăn hoặc xử lý nước bằng chế phẩm sát trùng, diệt ngoại ký sinh trùng được phép lưu hành theo hướng dẫn của cán bộ kỹ thuật thuỷ sản (tuyệt đối không dùng chất cấm).",
    "Sau xử lý ký sinh trùng, bổ sung Vitamin C, men tiêu hoá và theo dõi sát để ngăn nấm thuỷ mi hoặc vi khuẩn bội nhiễm trên vùng da bị tổn thương."
  ],
  "prevention": [
    "Cải tạo ao ương kỹ, bón vôi và phơi đáy trước khi lấy nước ương cá giống",
    "Duy trì mật độ ương hợp lý, giữ nước sạch và ổn định nhiệt độ trong mùa lạnh",
    "Định kỳ kiểm tra mẫu nhớt da, mang cá giống dưới kính hiển vi và sát trùng dụng cụ riêng biệt cho từng ao"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N6]`, `[N9]`.

#### 28. Bệnh trùng quả lê (Chilodonella) ở cá giống nước ngọt
```json
{
  "id": "benh-trung-qua-le-chilodonella-ca-giong",
  "name": "Bệnh trùng quả lê (Chilodonella) ở cá giống nước ngọt",
  "agent": "Trùng lông đơn bào Chilodonella piscicola (Chilodonella cyprini)",
  "group": "Ký sinh trùng",
  "species": ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co", "ca-me", "ca-tre"],
  "severity": "Nguy hiểm",
  "summary": "Ký sinh trùng đơn bào hình trái tim/quả lê rất phổ biến ở cá giống nước ngọt vào mùa lạnh và giai đoạn giao mùa; chúng bám phá huỷ biểu mô mang và da gây hoại tử tơ mang nặng và chết hàng loạt ở cá hương, cá giống.",
  "symptoms": [
    "Trên da phần đầu, lưng và hai bên thân xuất hiện các mảng nhớt dày màu trắng xám hoặc xanh đục không đều",
    "Mang cá sưng nhợt, bám nhiều dịch nhầy đặc, một số vùng tơ mang có dấu hiệu hoại tử xơ rách",
    "Cá giống hay cọ mình, bơi giật cục hoặc nổi đầu lờ đờ sát mặt nước gần bờ, mất phản xạ nhanh nhẹn",
    "Cá bỏ ăn, gầy yếu nhanh và chết hàng loạt vào những ngày trời mát lạnh hoặc sau mưa gió kéo dài"
  ],
  "causes": [
    "Nhiệt độ nước hạ thấp vào mùa đông – xuân (miền Bắc) hoặc các đợt không khí lạnh, mưa dầm giao mùa (miền Nam)",
    "Ao ương giàu mùn bã hữu cơ, nước tù đọng ít lưu thông và thả nuôi mật độ quá dày",
    "Cá giống bị xây xát khi kéo lưới đánh tỉa hoặc vận chuyển làm tổn thương lớp nhớt bảo vệ tự nhiên"
  ],
  "protocol": [
    "Soi mẫu nhớt da và mang cá tươi dưới kính hiển vi để phát hiện trùng lông hình quả lê trượt chậm trên tiêu bản, phân biệt với trùng bánh xe và trùng roi.",
    "Tăng cường sục khí để bù oxy cho đàn cá đang tổn thương mang, đồng thời thay dần một phần nước sạch có nhiệt độ ổn định.",
    "Tiến hành tắm muối hoặc xử lý nước bằng chế phẩm sát trùng, diệt ngoại ký sinh trùng được phép lưu hành đúng hướng dẫn kỹ thuật chuyên môn.",
    "Kết hợp bổ sung Vitamin C, chất tăng đề kháng vào thức ăn và theo dõi phòng ngừa bội nhiễm nấm thuỷ mi hoặc vi khuẩn thối mang."
  ],
  "prevention": [
    "Cải tạo đáy ao kỹ bằng vôi và phơi ao trước khi thả cá giống",
    "Duy trì mực nước đủ sâu chống lạnh vào mùa đông, quản lý tốt mật độ ương và hạn chế dư thừa hữu cơ",
    "Tắm sát trùng nhẹ cho cá giống mới mua trước khi thả và kiểm tra ký sinh trùng định kỳ trong giai đoạn chuyển mùa"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N6]`, `[N9]`.

---

### 2.5. Nhóm Cá Chép, Trắm Cỏ, Trắm Đen, Mè, Lóc, Trê (`ca-chep`, `tram-co`, `tram-den`, `ca-me`, `ca-loc`, `ca-tre`) — 6 bệnh

#### 29. Bệnh ngủ (virus phù nề mang CEV) ở cá chép
```json
{
  "id": "benh-ngu-ca-chep-cev",
  "name": "Bệnh ngủ (virus phù nề mang CEV) ở cá chép",
  "agent": "Virus phù nề mang cá chép (Carp Edema Virus — CEV, họ Poxviridae)",
  "group": "Virus",
  "species": ["ca-chep"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh virus nguy hiểm trên cá chép nuôi thương phẩm và cá chép cảnh (Koi), còn gọi là bệnh ngủ cá chép (KSD); đặc trưng bởi hiện tượng cá nằm bất động như ngủ ở đáy hoặc mặt nước, phù nề mang nặng và có thể gây chết hàng loạt vào mùa mát.",
  "symptoms": [
    "Cá nằm bất động như đang ngủ dưới đáy ao hoặc nổi nghiêng lờ đờ sát bờ, chỉ bơi vài nhịp yếu ớt khi chạm tay vào rồi lại nằm im",
    "Tơ mang sưng phù nề rất rõ, chuyển màu trắng nhợt hoặc có các mảng hoại tử xen kẽ, tiết nhiều dịch nhầy",
    "Mắt cá trũng sâu vào hốc mắt (khá giống KHV), da tiết nhiều nhớt đục hoặc xuất hiện vết trợt nhẹ ở đầu và gốc vây",
    "Cá bỏ ăn hoàn toàn và chết hàng loạt sau vài ngày, thường bùng phát vào mùa xuân hoặc mùa thu khi nhiệt độ nước dao động"
  ],
  "causes": [
    "Nhập cá chép giống hoặc cá mới thả mang virus CEV tiềm ẩn mà không qua cách ly kiểm dịch",
    "Nhiệt độ nước thay đổi đột ngột vào thời điểm giao mùa hoặc stress nặng do vận chuyển, san ao",
    "Lây lan nhanh qua nguồn nước chung và dụng cụ nuôi không được sát trùng giữa các ao/bể"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus CEV; lập tức cách ly ao/bể bệnh, ngưng cho ăn và không xả nước hay di chuyển cá sang ao khác.",
    "Lấy mẫu mang cá bệnh gửi phòng xét nghiệm làm PCR để xác định chính xác CEV và phân biệt với bệnh virus herpes cá chép (KHV).",
    "Tăng cường sục khí mạnh để hỗ trợ hô hấp cho cá đang bị phù mang, đồng thời áp dụng bổ sung muối ăn vào nước theo hướng dẫn kỹ thuật nuôi cá chép để giảm stress thẩm thấu và giúp giảm tỷ lệ hao hụt.",
    "Kiểm soát bội nhiễm vi khuẩn, ký sinh trùng thứ cấp theo hướng dẫn của cán bộ thú y và khử trùng triệt để ao, dụng cụ sau khi xử lý ổ dịch."
  ],
  "prevention": [
    "Cách ly và theo dõi cá giống/cá mới nhập ít nhất vài tuần trong ao riêng trước khi thả ghép vào đàn chính",
    "Hạn chế đánh bắt, vận chuyển hoặc gây sốc nhiệt cho đàn cá chép vào thời điểm giao mùa lạnh – ấm",
    "Duy trì chất lượng nước sạch, sát trùng dụng cụ riêng biệt và bổ sung định kỳ Vitamin C tăng sức đề kháng"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N3]`, `[N6]`, `[N14]`.

#### 30. Bệnh u hạt đốm trắng nội tạng do Nocardia ở cá lóc, trắm đen, rô phi
```json
{
  "id": "benh-nocardia-u-hat-noi-tang-ca-ngot",
  "name": "Bệnh u hạt đốm trắng nội tạng do Nocardia ở cá lóc, trắm đen, rô phi",
  "agent": "Vi khuẩn sợi Gram dương Nocardia seriolae",
  "group": "Vi khuẩn",
  "species": ["ca-loc", "tram-den", "ca-ro-phi", "ca-dieu-hong"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh nhiễm khuẩn mạn tính rất khó điều trị, gây hình thành vô số u hạt trắng xám cứng trên nội tạng và đôi khi nổi nốt sần loét ngoài da; thường gây chết kéo dài dai dẳng ở cá lóc, cá trắm đen, cá rô phi và điêu hồng nuôi thâm canh.",
  "symptoms": [
    "Cá gầy yếu rõ rệt, da chuyển màu tối sẫm, bơi lờ đờ tách đàn sát mặt nước hoặc dạt góc ao, ăn yếu dần",
    "Trên da thân, vùng đầu, nắp mang hoặc gốc vây có thể xuất hiện các nốt sần cứng nhô lên rồi vỡ thành vết loét có chất bã trắng vàng",
    "Mổ khám thấy lá lách, thận, gan và cả màng tim chi chít các nốt u hạt tròn màu trắng xám đến trắng ngà kích thước không đều, bóp thấy chắc (dạng bã đậu)",
    "Mang nhợt màu do thiếu máu, xoang bụng có thể tích dịch và cá chết rải rác kéo dài nhiều tuần với tổng hao hụt cao"
  ],
  "causes": [
    "Mầm bệnh xâm nhập qua vết xây xát ngoài da, mang hoặc đường tiêu hoá khi cho ăn cá tạp tươi sống nhiễm khuẩn",
    "Ao nuôi tích tụ nhiều bùn đáy hữu cơ, mật độ thả dày và chất lượng nước suy giảm kéo dài",
    "Bệnh tiến triển âm thầm giai đoạn đầu nên người nuôi khó phát hiện sớm cho đến khi u hạt lan khắp nội tạng"
  ],
  "protocol": [
    "Vớt bỏ ngay cá yếu nặng, cá có nốt loét và cá chết đem tiêu huỷ xa vùng nuôi để cắt nguồn phát tán vi khuẩn trong ao.",
    "Gửi mẫu cá bệnh xét nghiệm phân lập/PCR để phân biệt chính xác Nocardia seriolae với Francisella và Aeromonas schubertii (đều gây đốm trắng nội tạng nhưng khác hoàn toàn đáp ứng thuốc).",
    "Cải thiện mạnh chất lượng nước ao/lồng: giảm mật độ nếu có thể, tăng sục khí, thay một phần nước sạch, sát trùng nước bằng hoá chất được phép rồi cấy lại vi sinh đáy.",
    "Vì Nocardia tạo u hạt rất khó trị khi bệnh đã nặng: tham vấn cán bộ thú y quyết định hướng xử lý (thu hoạch sớm nếu cá đã đạt cỡ thương phẩm, hoặc điều trị sớm giai đoạn chớm bằng kháng sinh được phép theo kháng sinh đồ kết hợp bổ gan, Vitamin C)."
  ],
  "prevention": [
    "Không sử dụng cá tạp tươi sống không rõ nguồn gốc hoặc chưa qua xử lý nhiệt làm thức ăn cho cá lóc, cá trắm đen",
    "Giữ nền đáy ao sạch bằng cải tạo kỹ trước vụ và dùng vi sinh định kỳ, tránh làm xây xát cá trong quá trình nuôi",
    "Định kỳ mổ khám kiểm tra nội tạng cá khoẻ định kỳ để phát hiện sớm nốt u hạt ngay từ giai đoạn mới xuất hiện"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N6]`, `[N9]`, `[N14]`.

#### 31. Bệnh xuất huyết, viêm ruột ở cá trắm đen
```json
{
  "id": "benh-xuat-huyet-viem-ruot-tram-den",
  "name": "Bệnh xuất huyết, viêm ruột ở cá trắm đen",
  "agent": "Vi khuẩn Aeromonas hydrophila và Aeromonas punctata",
  "group": "Vi khuẩn",
  "species": ["tram-den"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn gây thiệt hại phổ biến nhất trong mô hình nuôi cá trắm đen ao đất và lồng bè tại miền Bắc và Bắc Trung Bộ; thường bùng phát vào mùa giao mùa xuân – hè và thu – đông hoặc khi cho ăn ốc, thức ăn ôi thiu.",
  "symptoms": [
    "Cá bỏ ăn đột ngột, thân chuyển màu đen sậm bất thường, bơi tách đàn lờ đờ sát bờ hoặc góc lồng",
    "Gốc các vây, vùng bụng, nắp mang và quanh miệng xuất hiện các đốm đỏ xuất huyết; một số vảy bị bong tróc lộ nền da đỏ",
    "Bụng cá phình to mềm, hậu môn sưng đỏ tấy lồi ra ngoài, ấn nhẹ vào bụng thấy dịch vàng lẫn máu mùi hôi chảy ra",
    "Mổ khám thấy thành ruột viêm đỏ tím, lòng ruột rỗng không có thức ăn mà chứa đầy dịch nhầy lẫn bọt khí, gan xuất huyết hoặc nhợt màu"
  ],
  "causes": [
    "Nguồn thức ăn tự nhiên (ốc bươu vàng, hến, nghêu) bị chết ươn thối hoặc thức ăn viên bảo quản ẩm mốc làm rối loạn tiêu hoá",
    "Nền đáy ao tích tụ nhiều vỏ ốc và chất thải hữu cơ sinh khí độc, tạo điều kiện cho vi khuẩn Aeromonas bùng phát",
    "Thời tiết giao mùa thay đổi nhiệt độ đột ngột kết hợp nuôi mật độ dày làm giảm sức đề kháng của cá trắm đen"
  ],
  "protocol": [
    "Ngưng ngay nguồn thức ăn tươi sống (ốc, hến) nghi kém chất lượng, vớt bỏ xác cá chết tiêu huỷ đúng cách và tạm giảm khẩu phần ăn vài ngày.",
    "Cải thiện môi trường nước: thay một phần nước sạch, tăng cường sục khí, sát trùng nước ao/vùng lồng bằng hoá chất được phép lưu hành, sau đó cấy men vi sinh xử lý đáy.",
    "Lấy mẫu cá bệnh làm kháng sinh đồ để chọn đúng hoạt chất nhạy cảm.",
    "Khi cá còn ăn được, trộn kháng sinh được phép theo hướng dẫn của cán bộ thú y kết hợp men tiêu hoá, sản phẩm bổ gan và Vitamin C; tuân thủ nghiêm thời gian ngưng thuốc trước khi thu hoạch."
  ],
  "prevention": [
    "Chỉ cho ăn ốc, hến còn tươi sống đã rửa sạch hoặc sử dụng thức ăn công nghiệp chuyên dụng chất lượng cao cho cá trắm đen",
    "Định kỳ thu gom vỏ ốc, vệ sinh sàn cho ăn và đánh vi sinh phân huỷ hữu cơ đáy ao",
    "Chủ động bổ sung Vitamin C, men tiêu hoá và tỏi/thảo dược tăng sức đề kháng trước các đợt giao mùa"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N6]`, `[N12]`.

#### 32. Bệnh nấm trứng cá (thối ung trứng) trong trại ấp giống cá nước ngọt
```json
{
  "id": "benh-nam-trung-ca-trai-giong",
  "name": "Bệnh nấm trứng cá (thối ung trứng) trong trại ấp giống cá nước ngọt",
  "agent": "Nấm thuỷ mi bậc thấp (Saprolegnia spp., Achlya spp.)",
  "group": "Nấm",
  "species": ["ca-tra", "ca-chep", "tram-co", "tram-den", "ca-me", "ca-tre", "ca-ro-dong"],
  "severity": "Nguy hiểm",
  "summary": "Vấn đề lớn trong sản xuất giống nhân tạo cá nước ngọt tại Việt Nam; bào tử nấm tấn công trước tiên vào các trứng không thụ tinh hoặc trứng chết, sau đó hệ sợi nấm mọc chùm nhanh chóng bọc kín và làm ung chết toàn bộ khối trứng khoẻ xung quanh.",
  "symptoms": [
    "Các hạt trứng bị nhiễm chuyển màu trắng đục (trứng ung) và mọc tua tủa sợi nấm mảnh màu trắng xám như bông gòn bao quanh",
    "Sợi nấm lan rất nhanh kết dính nhiều hạt trứng lại thành từng cục hoặc mảng bông trắng trên giá thể ấp hay trong bình ấp",
    "Phôi bên trong những trứng khoẻ bị sợi nấm bao phủ ngừng phát triển, ngạt thở rồi chuyển trắng đục và thối rữa",
    "Tỷ lệ nở của mẻ ấp giảm mạnh, nước bể ấp có mùi tanh hôi nhẹ nếu không vớt lọc kịp thời"
  ],
  "causes": [
    "Tỷ lệ thụ tinh thấp tạo ra nhiều trứng chết làm giá thể dinh dưỡng ban đầu cho bào tử nấm thuỷ mi phát triển",
    "Nguồn nước cấp vào hệ thống ấp chưa qua lọc tinh và tiệt trùng kỹ, chứa nhiều bào tử nấm và cặn hữu cơ",
    "Nhiệt độ nước ấp thấp, dòng chảy đảo trứng yếu làm trứng lắng cục bộ và thiếu oxy cục bộ"
  ],
  "protocol": [
    "Nhanh chóng loại bỏ cơ học các chùm trứng ung, trứng đã mọc sợi nấm ra khỏi bể ấp hoặc giá thể để ngăn sợi nấm lan sang trứng khoẻ.",
    "Tăng cường tốc độ dòng chảy nước sạch và sục khí êm dịu phù hợp loài cá để trứng đảo đều, giàu oxy và hạn chế dính bết.",
    "Áp dụng xử lý phòng trị nấm trứng bằng các hoạt chất an toàn được phép lưu hành trong sản xuất giống (như muối ăn hoặc chế phẩm sát trùng trứng được phép theo hướng dẫn kỹ thuật; tuyệt đối không sử dụng các hoá chất cấm theo Thông tư 10/2016/TT-BNNPTNT).",
    "Sau khi kết thúc mẻ ấp, vệ sinh và khử trùng triệt để toàn bộ bình ấp, lưới lọc, giá thể và đường ống nước bằng hoá chất sát trùng được phép rồi phơi khô."
  ],
  "prevention": [
    "Tuyển chọn cá bố mẹ thành thục tốt, thao tác thụ tinh và khử dính trứng đúng kỹ thuật để đạt tỷ lệ thụ tinh cao nhất",
    "Lọc tinh và tiệt trùng nguồn nước cấp cho khu vực ấp trứng (lọc cát, lọc túi, đèn UV hoặc xử lý sát trùng an toàn trước khi đưa vào bình ấp)",
    "Duy trì nhiệt độ ấp và lưu lượng nước ổn định, tránh mật độ ấp trứng quá dày"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N6]`, `[N9]`.

#### 33. Bệnh đỉa cá hút máu ở cá nước ngọt
```json
{
  "id": "benh-dia-ca-piscicola-ca-ngot",
  "name": "Bệnh đỉa cá hút máu ở cá nước ngọt",
  "agent": "Đỉa cá ngoại ký sinh hút máu (Piscicola geometra, Zeylanicobdella spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-chep", "tram-co", "tram-den", "ca-me", "ca-loc", "ca-ro-phi"],
  "severity": "Trung bình",
  "summary": "Ký sinh trùng giun đốt có hai giác bám ở đầu và đuôi, bám trực tiếp lên da, vây, quanh miệng và khoang mang cá để hút máu; gây mất máu, loét da, suy kiệt và đặc biệt là vật trung gian truyền ký sinh trùng máu (Trypanosoma) và virus.",
  "symptoms": [
    "Nhìn thấy rõ bằng mắt thường các con đỉa mảnh hình trụ hơi dẹt màu nâu xám, xanh nhạt hoặc có khoang sọc bám chắc trên da, gốc vây, môi hoặc trong mang cá",
    "Tại vị trí đỉa bám hút máu xuất hiện nốt tròn sưng đỏ, rỉ máu hoặc vết loét nhỏ rất dễ bị nấm thuỷ mi và vi khuẩn xâm nhập",
    "Cá khó chịu, hay quẫy mạnh, nhảy lên khỏi mặt nước hoặc cọ mình vào bờ ao, giá thể",
    "Cá nhiễm nhiều con có mang nhợt màu do thiếu máu, gầy yếu, giảm ăn và chậm lớn rõ rệt"
  ],
  "causes": [
    "Ao nuôi có nhiều cây thuỷ sinh, cỏ rậm ven bờ, cành cây ngâm nước là nơi đỉa cá đẻ kén trứng bám",
    "Cấp nước trực tiếp từ sông, kênh rạch tự nhiên không qua lưới lọc mịn mang theo đỉa và kén trứng",
    "Ao nuôi lâu năm không được tát cạn, bón vôi và phơi đáy để tiêu diệt kén đỉa tồn lưu"
  ],
  "protocol": [
    "Kiểm tra đàn cá để đánh giá mức độ nhiễm đỉa và kiểm tra các vết loét kế phát trên da, mang.",
    "Với cá bố mẹ hoặc cá cỡ lớn nuôi bể/lồng: có thể áp dụng tắm nước muối theo hướng dẫn kỹ thuật để đỉa nhả giác bám rồi lọc bỏ cơ học (tránh dùng tay giật mạnh gây rách sâu da cá).",
    "Dọn sạch cỏ bờ, bèo và vật thể ngập nước nơi đỉa đẻ trứng; xử lý môi trường ao bằng chế phẩm diệt ngoại ký sinh trùng được phép lưu hành đúng hướng dẫn chuyên môn (tuyệt đối không dùng thuốc trừ sâu hay hoá chất cấm).",
    "Sau xử lý ký sinh trùng, sát trùng nhẹ nước ao và trộn Vitamin C, khoáng chất vào thức ăn để hỗ trợ vết cắn mau lành và ngăn bội nhiễm vi khuẩn, nấm."
  ],
  "prevention": [
    "Tát cạn, vét bùn, bón vôi kỹ và phơi đáy ao khô hoàn toàn trước vụ nuôi mới nhằm diệt sạch kén trứng đỉa",
    "Phát quang cỏ bờ ao, hạn chế thả bèo hoặc vật thể tạp không cần thiết trong ao nuôi",
    "Lọc nước cấp qua lưới mịn và kiểm tra, tắm sát trùng cá giống, cá bố mẹ trước khi đưa vào ao"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N6]`, `[N9]`.

#### 34. Bệnh viêm bóng hơi do bào tử trùng (Sphaerospora) ở cá chép, cá trắm
```json
{
  "id": "benh-viem-bong-hoi-sphaerospora-ca-chep",
  "name": "Bệnh viêm bóng hơi do bào tử trùng (Sphaerospora) ở cá chép, cá trắm",
  "agent": "Bào tử trùng Myxozoa (Sphaerospora dykovae / Sphaerospora renicola) thường kế phát vi khuẩn Aeromonas",
  "group": "Ký sinh trùng",
  "species": ["ca-chep", "tram-co"],
  "severity": "Nguy hiểm",
  "summary": "Hội chứng viêm bóng hơi (SBI) đặc trưng trên cá chép giống và cá trắm nuôi ao đất mùa hè; ký sinh trùng xâm nhập làm dày và xuất huyết thành bóng hơi khiến cá mất hoàn toàn khả năng điều chỉnh độ nổi, bơi lộn ngược rồi chết rải rác đến hàng loạt.",
  "symptoms": [
    "Cá mất thăng bằng nghiêm trọng: bơi nghiêng ngả, quay vòng, chúi đầu xuống đáy hoặc nổi ngửa bụng lên mặt nước không lặn được",
    "Vùng bụng cá hơi phình căng không đều, một số con có biểu hiện mắt lồi nhẹ và da sẫm màu hơn bình thường",
    "Khi mổ khám thấy thành bóng hơi dày đục bất thường, có nhiều chấm xuất huyết đỏ sậm hoặc mảng nâu vàng, khoang bóng hơi biến dạng chứa dịch đục",
    "Cá giống giảm ăn, tách đàn dạt vào mép bờ và hao hụt tăng mạnh vào các tháng mùa hè nắng nóng"
  ],
  "causes": [
    "Đáy ao đất nhiều bùn chứa giun ít tơ (vật chủ trung gian phát tán giai đoạn lây nhiễm của bào tử trùng Sphaerospora)",
    "Ao ương cá giống mật độ dày, nước ao giàu hữu cơ và ít thay nước tạo điều kiện cho ký sinh trùng và vi khuẩn kế phát phát triển",
    "Không cải tạo, phơi đáy ao triệt để giữa các vụ nuôi cá chép, cá trắm"
  ],
  "protocol": [
    "Vớt bỏ cá mất thăng bằng nặng và cá chết khỏi ao ương, gửi mẫu kiểm tra ký sinh trùng và vi khuẩn kế phát tại phòng thí nghiệm thuỷ sản.",
    "Cải thiện nhanh chất lượng nước ao: thay một phần nước sạch, tăng cường sục khí, giảm tạm thời lượng thức ăn để giảm tải hữu cơ.",
    "Vì bào tử trùng ký sinh sâu trong thành bóng hơi và thận không có thuốc diệt trực tiếp hoàn toàn: tập trung sát trùng môi trường nước bằng hoá chất được phép và kiểm soát bội nhiễm vi khuẩn theo hướng dẫn của cán bộ thú y.",
    "Bổ sung Vitamin C, men tiêu hoá và chất tăng đề kháng giúp cá giống còn khoẻ vượt qua đợt bệnh; sau vụ nuôi phải xử lý đáy ao diệt vật chủ trung gian."
  ],
  "prevention": [
    "Tát cạn ao, sên vét sạch lớp bùn đáy, bón vôi và phơi ao khô nứt trước mỗi vụ ương giống",
    "Lọc nước cấp kỹ qua ao lắng và lưới mịn để hạn chế bào tử xâm nhập từ nguồn nước tự nhiên",
    "Không thả nuôi mật độ quá dày và quản lý thức ăn tránh dư thừa làm tăng quần thể giun đáy trong ao"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N6]`.

---

### 2.6. Nhóm Cá Đặc Sản Nước Ngọt ĐBSCL & Cá Kèo (`ca-ro-dong`, `ca-bong-tuong`, `ca-chinh`, `ca-sac-ran`, `ca-keo`) — 11 bệnh

#### 35. Bệnh đen thân do virus và ký sinh trùng máu ở cá rô đồng
```json
{
  "id": "benh-den-than-ca-ro-dong",
  "name": "Bệnh đen thân do virus và ký sinh trùng máu ở cá rô đồng",
  "agent": "Virus thuộc chi Megalocytivirus (họ Iridoviridae), đôi khi đồng nhiễm ký sinh trùng máu (Trypanosoma spp.)",
  "group": "Virus",
  "species": ["ca-ro-dong"],
  "severity": "Rất nguy hiểm",
  "summary": "Hội chứng gây hao hụt rất lớn trong nghề nuôi cá rô đồng (cá rô đầu vuông, cá rô đồng thâm canh) tại ĐBSCL; cá chuyển màu đen sậm toàn thân, bỏ ăn, suy kiệt nhanh và chết rải rác tăng mạnh thành hàng loạt.",
  "symptoms": [
    "Toàn bộ thân cá chuyển từ màu xám xanh sáng sang màu đen sậm hoặc đen bóng bất thường, bơi tách đàn lờ đờ gần mặt nước hoặc tấp góc bờ",
    "Cá gầy rạc nhanh, đầu có vẻ to hơn thân, mắt có thể hơi lõm hoặc đục nhẹ, hầu như ít vết lở loét lớn ngoài da",
    "Mang cá chuyển màu hồng nhợt đến trắng bệch do thiếu máu nặng",
    "Mổ khám thấy lá lách và thận sưng to, gan tái nhợt hoặc vàng nhạt, ruột trống rỗng không có thức ăn"
  ],
  "causes": [
    "Con giống mang mầm bệnh virus từ trại giống hoặc cá bố mẹ nhiễm bệnh tiềm ẩn",
    "Mật độ nuôi thâm canh rất dày tại ĐBSCL làm suy giảm chất lượng nước và tạo điều kiện lây truyền nhanh (kể cả qua đỉa cá mang Trypanosoma)",
    "Biến động thời tiết giao mùa, nắng nóng kéo dài làm giảm sức đề kháng của đàn cá"
  ],
  "protocol": [
    "Chưa có thuốc đặc trị virus; lập tức vớt bỏ toàn bộ cá yếu tách đàn và cá chết đem tiêu huỷ hợp vệ sinh, không xả nước ao bệnh trực tiếp ra kênh chung.",
    "Lấy mẫu cá sống có dấu hiệu đen thân gửi phòng xét nghiệm thú y để làm PCR (Megalocytivirus) và soi máu tươi kiểm tra Trypanosoma nhằm xác định đúng tác nhân.",
    "Giảm khẩu phần ăn tạm thời, thay dần một phần nước sạch từ ao lắng, sát trùng nước ao bằng hoá chất được phép lưu hành để giảm áp lực mầm bệnh và ngăn vi khuẩn bội nhiễm.",
    "Bổ sung Vitamin C, Beta-glucan, men tiêu hoá và sản phẩm hỗ trợ gan vào thức ăn cho đàn cá còn bắt mồi; diệt đỉa cá và ngoại ký sinh trùng nếu phát hiện trong ao."
  ],
  "prevention": [
    "Chọn nguồn cá rô đồng giống khoẻ mạnh, đồng đều từ cơ sở uy tín có kiểm soát chất lượng cá bố mẹ",
    "Cải tạo ao kỹ trước vụ, giữ mật độ nuôi hợp lý và định kỳ thay nước kết hợp đánh vi sinh xử lý đáy ao",
    "Bổ sung định kỳ Vitamin C, chất tăng cường miễn dịch và kiểm soát ngoại ký sinh trùng truyền mầm bệnh máu"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`, `[N11]`.

#### 36. Bệnh xuất huyết, lồi mắt do vi khuẩn ở cá rô đồng
```json
{
  "id": "benh-xuat-huyet-loi-mat-ca-ro-dong",
  "name": "Bệnh xuất huyết, lồi mắt do vi khuẩn ở cá rô đồng",
  "agent": "Vi khuẩn Aeromonas hydrophila và liên cầu khuẩn Streptococcus agalactiae",
  "group": "Vi khuẩn",
  "species": ["ca-ro-dong"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh nhiễm khuẩn huyết phổ biến nhất ở các ao nuôi cá rô đồng thâm canh mật độ cao vùng ĐBSCL; thường bùng phát mạnh vào mùa nắng nóng hoặc đầu mùa mưa, gây tỷ lệ chết rất cao nếu không can thiệp sớm.",
  "symptoms": [
    "Xuất huyết từng chấm hoặc mảng đỏ rõ rệt quanh miệng, nắp mang, mặt bụng, gốc vây và quanh hậu môn",
    "Một hoặc cả hai mắt sưng lồi ra ngoài, giác mạc đục trắng hoặc xuất huyết đỏ quanh viền mắt",
    "Cá bơi lờ đờ mất định hướng, đôi khi bơi xoắn tròn sát mặt nước rồi dạt vào bờ cỏ, bỏ ăn nhanh",
    "Bụng cá chướng to mềm do tích dịch; mổ khám thấy gan, thận, lá lách sưng sung huyết và xoang bụng chứa dịch vàng lẫn máu"
  ],
  "causes": [
    "Mật độ thả cá rô đồng quá dày, lượng thức ăn lớn làm đáy ao tích tụ dày bùn bã hữu cơ và khí độc",
    "Nắng nóng gay gắt hoặc mưa dầm kéo dài làm sốc nhiệt, tụt pH và suy giảm miễn dịch cá",
    "Cá bị xây xát khi kéo lưới đánh tỉa hoặc nhiễm ngoại ký sinh trùng mở đường cho vi khuẩn xâm nhập"
  ],
  "protocol": [
    "Thu gom ngay cá chết đem tiêu huỷ xa ao nuôi, tạm ngưng hoặc giảm mạnh lượng thức ăn trong vài ngày đầu.",
    "Thay một phần nước sạch từ nguồn đã xử lý, tăng cường cấp nước tươi mới và sát trùng môi trường nước bằng hoá chất được phép lưu hành, sau đó cấy lại men vi sinh đáy.",
    "Gửi mẫu cá sống có dấu hiệu bệnh làm xét nghiệm vi khuẩn và kháng sinh đồ để chọn đúng hoạt chất nhạy cảm (phân biệt nhiễm Aeromonas hay Streptococcus).",
    "Khi cá còn ăn được, sử dụng kháng sinh được phép theo kháng sinh đồ và chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch), kết hợp Vitamin C, bổ gan và men tiêu hoá."
  ],
  "prevention": [
    "Điều chỉnh mật độ nuôi vừa phải, định kỳ thay nước sạch và dùng men vi sinh phân huỷ hữu cơ đáy ao",
    "Quản lý chặt lượng thức ăn tránh dư thừa, nhất là trong những ngày thời tiết chuyển biến xấu",
    "Bổ sung định kỳ Vitamin C, Beta-glucan và sát trùng nước nhẹ sau mỗi đợt mưa lớn hoặc kéo lưới san cá"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 37. Bệnh lở loét, thối vây, rụng vảy ở cá rô đồng
```json
{
  "id": "benh-lo-loet-thoi-vay-ca-ro-dong",
  "name": "Bệnh lở loét, thối vây, rụng vảy ở cá rô đồng",
  "agent": "Vi khuẩn Flavobacterium columnare kết hợp Aeromonas spp. và nấm cơ hội",
  "group": "Vi khuẩn",
  "species": ["ca-ro-dong"],
  "severity": "Nguy hiểm",
  "summary": "Thường bùng phát sau khi vận chuyển, thả giống, phân cỡ hoặc vào giai đoạn giao mùa lạnh ẩm ở cá rô đồng; các vết thương ngoài da nhanh chóng lan rộng thành mảng mất vảy, loét đỏ và rách xơ vây đuôi.",
  "symptoms": [
    "Trên lưng, hai bên thân hoặc cuống đuôi xuất hiện các mảng trắng xám mất nhớt, vảy dựng lên rồi bong rụng từng mảng",
    "Vùng mất vảy phát triển thành vết loét đỏ hồng đến xám nâu ăn sâu vào cơ thịt, đôi khi có sợi nấm trắng bám xung quanh mép vết loét",
    "Các tia vây lưng, vây ngực và vây đuôi bị trắng đục ở đầu vây, rách xơ và ăn mòn cụt dần",
    "Cá bơi lờ đờ sát mép bờ, giảm ăn, phản ứng chậm và chết rải rác tăng dần qua nhiều ngày"
  ],
  "causes": [
    "Cá rô đồng có gai vây cứng sắc nhọn nên rất dễ cào rách da, tróc vảy lẫn nhau khi kéo lưới đánh bắt hoặc vận chuyển mật độ dày",
    "Nước ao ô nhiễm chất hữu cơ, nhiều bùn cặn và mật độ vi khuẩn bám ngoài cao",
    "Sốc nhiệt độ khi thời tiết trở lạnh hoặc mưa lớn làm tổn thương lớp nhớt bảo vệ tự nhiên trên da cá"
  ],
  "protocol": [
    "Vớt bỏ cá chết và cá loét quá nặng, giảm khẩu phần thức ăn tạm thời và thay một phần nước sạch cho ao nuôi.",
    "Sát trùng môi trường nước ao bằng hoá chất được phép lưu hành để giảm áp lực vi khuẩn ngoài da và ngăn nấm thuỷ mi bội nhiễm, sau đó phục hồi vi sinh đáy.",
    "Nếu đàn cá còn bắt mồi tốt và có dấu hiệu nhiễm khuẩn lan rộng: lấy mẫu làm kháng sinh đồ và sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuân thủ thời gian ngưng thuốc).",
    "Trộn bổ sung Vitamin C, khoáng chất và sản phẩm hỗ trợ gan vào thức ăn giúp vết loét nhanh se mặt và tái tạo lớp nhớt da."
  ],
  "prevention": [
    "Thao tác thật nhẹ nhàng khi đánh bắt, vận chuyển cá rô đồng; tắm muối hoặc dung dịch sát trùng nhẹ được phép trước khi thả giống",
    "Giữ nguồn nước ao sạch, ổn định pH và độ kiềm, bổ sung men vi sinh đáy định kỳ",
    "Kiểm soát sớm ngoại ký sinh trùng để tránh cá ngứa ngáy cọ thân gây trầy xước vảy"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N2]`, `[N9]`.

#### 38. Bệnh đốm trắng da, lở loét ăn sâu ở cá bống tượng
```json
{
  "id": "benh-dom-trang-lo-loet-ca-bong-tuong",
  "name": "Bệnh đốm trắng da, lở loét ăn sâu ở cá bống tượng",
  "agent": "Vi khuẩn dạng sợi Flavobacterium columnare kết hợp Aeromonas hydrophila và Pseudomonas spp.",
  "group": "Vi khuẩn",
  "species": ["ca-bong-tuong"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh gây thiệt hại lớn nhất cho nghề nuôi cá bống tượng (loài thuỷ đặc sản giá trị cao vùng ĐBSCL) trong ao đất và vèo/bè; vết trợt trắng ban đầu tiến triển rất nhanh thành ổ loét sâu làm cá chết hàng loạt và mất hoàn toàn giá trị thương phẩm.",
  "symptoms": [
    "Trên vùng đầu, lưng, gốc vây hoặc cuống đuôi xuất hiện các đốm hay mảng trắng xám nhạt, lớp nhớt da bị mất và vảy bắt đầu bong tróc",
    "Các mảng trắng nhanh chóng chuyển thành vết loét tròn hoặc bầu dục màu đỏ sậm ăn sâu vào lớp cơ thịt, viền vết loét trắng đục hoặc thâm đen",
    "Vây đuôi và vây ngực bị rách xơ, mòn cụt; tơ mang có thể nhợt màu hoặc hoại tử cục bộ ở rìa mang",
    "Cá bống tượng bỏ ăn, rời giá thể trú ẩn (ống tre/chà) nổi lờ đờ sát mặt nước hoặc dạt góc vèo và chết rải rác tăng rất nhanh"
  ],
  "causes": [
    "Cá bống tượng rất nhạy cảm với xây xát cơ học khi đánh bắt, vận chuyển giống tự nhiên hoặc san lồng/vèo",
    "Chất lượng nước suy giảm, bùn đáy dơ, nhiều thức ăn cá tạp dư thừa phân huỷ gây ô nhiễm hữu cơ nặng",
    "Biến động nhiệt độ nước mạnh khi giao mùa nắng nóng sang mưa lạnh làm bùng phát vi khuẩn cơ hội"
  ],
  "protocol": [
    "Nhẹ nhàng tách lọc riêng những cá thể bị lở loét sang bể/vèo cách ly (tránh gây trầy xước thêm), vớt bỏ cá chết tiêu huỷ đúng cách.",
    "Thay một phần nước sạch có nhiệt độ và pH tương đồng, vệ sinh sạch thức ăn thừa và giá thể trong vèo/ao, đồng thời sát trùng nước bằng hoá chất được phép lưu hành.",
    "Lấy mẫu cá bệnh làm kháng sinh đồ để lựa chọn đúng kháng sinh nhạy cảm; với cá còn ăn được, trộn kháng sinh được phép theo chỉ định của cán bộ thú y kết hợp Vitamin C, men tiêu hoá và bổ gan (tuân thủ thời gian ngưng thuốc).",
    "Sau đợt sát trùng nước, bổ sung chế phẩm vi sinh xử lý đáy ao để duy trì môi trường ổn định trong suốt quá trình cá phục hồi vết loét."
  ],
  "prevention": [
    "Chọn cá bống tượng giống khoẻ, không bị trầy xước khi mua; dưỡng thuần và sát trùng nhẹ bằng nước muối hoặc dung dịch được phép trước khi thả",
    "Bố trí giá thể trú ẩn sạch nhẵn (tránh vật sắc cạnh gây xước da), không nuôi mật độ quá dày",
    "Cho ăn cá tạp thật tươi sạch hoặc thức ăn công nghiệp chất lượng cao, thu gom thức ăn thừa và giữ nước ao/lồng luôn sạch"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 39. Bệnh xuất huyết, chướng bụng ở cá bống tượng
```json
{
  "id": "benh-xuat-huyet-chuong-bung-ca-bong-tuong",
  "name": "Bệnh xuất huyết, chướng bụng ở cá bống tượng",
  "agent": "Vi khuẩn Aeromonas hydrophila và Edwardsiella spp.",
  "group": "Vi khuẩn",
  "species": ["ca-bong-tuong"],
  "severity": "Nguy hiểm",
  "summary": "Thường xảy ra trên cá bống tượng nuôi ao và nuôi vèo khi nguồn thức ăn cá tạp không đảm bảo tươi sạch hoặc môi trường đáy ao ô nhiễm nặng; gây xuất huyết toàn thân, phù bụng và tỷ lệ hao hụt đáng kể.",
  "symptoms": [
    "Mặt bụng, vùng hầu, nắp mang và gốc các vây xuất hiện nhiều chấm hoặc vệt xuất huyết đỏ sậm",
    "Bụng cá phình to căng tròn, sờ vào mềm nhão do tích dịch trong xoang bụng; hậu môn sưng đỏ và lồi ra ngoài",
    "Vảy trên thân hơi dựng đứng nhẹ và dễ rụng khi chạm tay vào; cá bỏ ăn, nằm bất động trên mặt nước hoặc dạt vào lưới vèo",
    "Mổ khám thấy xoang bụng chứa dịch màu vàng đục hoặc hồng lẫn máu, ruột viêm đỏ không có thức ăn, gan sưng nhạt màu hoặc có chấm xuất huyết"
  ],
  "causes": [
    "Cho ăn cá tạp, tép tạp bị ươn thối hoặc bảo quản kém gây viêm nhiễm đường tiêu hoá và nhiễm độc gan",
    "Ao nuôi ít thay nước, đáy ao tích tụ nhiều bùn đen và khí độc làm cá suy giảm sức đề kháng",
    "Thay đổi thời tiết đột ngột hoặc mật độ nuôi dày làm vi khuẩn cơ hội tấn công vào đường máu"
  ],
  "protocol": [
    "Ngưng ngay lô thức ăn tươi sống nghi ươn hỏng, vớt bỏ cá chết đem tiêu huỷ và tạm ngưng cho ăn một đến hai ngày.",
    "Thay một phần nước sạch đã qua xử lý, tăng cường sục khí và sát trùng nước ao/vùng vèo bằng hoá chất được phép lưu hành, tiếp đó cấy men vi sinh đáy.",
    "Gửi mẫu cá bệnh phân lập vi khuẩn và làm kháng sinh đồ để chọn đúng hoạt chất đặc hiệu.",
    "Khi cho ăn lại bằng nguồn thức ăn tươi sạch hoặc thức ăn viên đạt chuẩn, trộn kháng sinh được phép theo hướng dẫn của cán bộ thú y kèm men tiêu hoá, sản phẩm bổ gan và Vitamin C, tuân thủ nghiêm thời gian ngưng thuốc."
  ],
  "prevention": [
    "Chỉ sử dụng thức ăn tươi sạch (rửa kỹ trước khi cho ăn) hoặc tập cho cá bống tượng ăn thức ăn công nghiệp để dễ kiểm soát dinh dưỡng và vệ sinh",
    "Định kỳ vệ sinh vèo lưới, thay nước và dùng vi sinh xử lý đáy ao để ngăn tích tụ khí độc",
    "Bổ sung định kỳ men tiêu hoá, Vitamin C và sản phẩm hỗ trợ chức năng gan vào khẩu phần ăn"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

#### 40. Bệnh đỏ vây, xuất huyết bụng (Red Fin) ở cá chình
```json
{
  "id": "benh-do-vay-xuat-huyet-ca-chinh",
  "name": "Bệnh đỏ vây, xuất huyết bụng (Red Fin) ở cá chình",
  "agent": "Vi khuẩn Aeromonas hydrophila, Vibrio anguillarum và Pseudomonas anguilliseptica",
  "group": "Vi khuẩn",
  "species": ["ca-chinh"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh nhiễm khuẩn huyết kinh điển và nguy hiểm nhất trong nghề nuôi cá chình bông, cá chình hoa (nuôi bể xi măng, bể tuần hoàn và ao đất) tại miền Trung và ĐBSCL; gây xuất huyết đỏ rực các vây, mặt bụng và làm cá chết hàng loạt.",
  "symptoms": [
    "Vây ngực, vây hậu môn và đặc biệt là phần gốc vây xuất huyết đỏ tươi đến đỏ sậm rất rõ rệt (dấu hiệu đỏ vây điển hình)",
    "Dọc vùng bụng, dưới hàm và quanh lỗ hậu môn xuất hiện nhiều chấm hoặc mảng xuất huyết màu đỏ bầm",
    "Da cá tiết nhiều nhớt đục rồi tuột nhớt từng mảng, lỗ hậu môn sưng đỏ tấy, cá bỏ ăn và hay nổi đầu hoặc nằm ép góc bể",
    "Mổ khám thấy ruột viêm đỏ chứa dịch nhầy, gan sưng sung huyết hoặc loang lổ xuất huyết, thận và lá lách sưng to"
  ],
  "causes": [
    "Mật độ nuôi bể quá cao, chất lượng nước kém và tích tụ nhiều chất thải hữu cơ từ thức ăn bột trộn hoặc cá tạp xay",
    "Nhiệt độ nước thay đổi đột ngột vào mùa lạnh hoặc giao mùa làm cá chình bị stress mạnh",
    "Xây xát lớp da trơn khi phân cỡ, chuyển bể tạo cửa ngõ cho vi khuẩn Aeromonas, Pseudomonas xâm nhập"
  ],
  "protocol": [
    "Lập tức tách lọc cá bệnh nặng và vớt bỏ cá chết ra khỏi bể/ao nuôi, tạm ngừng cho ăn và vệ sinh sạch thức ăn thừa, cặn đáy bể.",
    "Thay một phần nước sạch có nhiệt độ ổn định, tăng cường sục khí mạnh và sát trùng nước bể bằng hoá chất được phép lưu hành theo hướng dẫn kỹ thuật.",
    "Gửi mẫu cá chình sống có dấu hiệu bệnh làm xét nghiệm phân lập vi khuẩn và kháng sinh đồ (vì các chủng Aeromonas trên cá chình nuôi bể thường kháng nhiều loại kháng sinh thông thường).",
    "Khi cá bắt đầu ăn lại, trộn kháng sinh được phép theo đúng kết quả kháng sinh đồ và chỉ định của cán bộ thú y, kết hợp Vitamin C, men tiêu hoá và bổ gan; tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch."
  ],
  "prevention": [
    "Quản lý chất lượng nước bể/ao nghiêm ngặt, xi-phông cặn đáy hằng ngày và duy trì hệ thống lọc sinh học ổn định",
    "Thao tác cực kỳ nhẹ nhàng khi phân cỡ cá chình, sát trùng nhẹ nước bể sau mỗi lần sang bể để bảo vệ lớp nhớt da",
    "Bảo quản sạch thức ăn chế biến và bổ sung định kỳ Vitamin C, Beta-glucan vào khẩu phần nhất là lúc chuyển mùa"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N9]`, `[N10]`.

#### 41. Bệnh đốm đỏ, áp-xe cơ và gan thận mủ do Edwardsiella tarda ở cá chình
```json
{
  "id": "benh-dom-do-ap-xe-edwardsiella-ca-chinh",
  "name": "Bệnh đốm đỏ, áp-xe cơ và gan thận mủ do Edwardsiella tarda ở cá chình",
  "agent": "Vi khuẩn Gram âm Edwardsiella tarda",
  "group": "Vi khuẩn",
  "species": ["ca-chinh"],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh vi khuẩn rất nguy hiểm trên cá chình nuôi mật độ cao vào mùa nước ấm (nhiệt độ nước cao); vi khuẩn gây ổ áp-xe hoại tử trong gan, thận và khối cơ lưng – bụng bốc mùi hôi thối đặc trưng, khó kiểm soát khi đã lan rộng.",
  "symptoms": [
    "Trên hai bên thân, vùng bụng hoặc gần lỗ hậu môn xuất hiện các đốm đỏ sưng phồng mềm dưới da, sau vỡ thành ổ loét sâu rỉ mủ trắng đục mùi hôi thối",
    "Hậu môn sưng đỏ tấy, vùng bụng phình nhẹ và có mảng xuất huyết đỏ thẫm; vây ngực và viền miệng sung huyết",
    "Cá chình bỏ ăn, bơi lờ đờ tách khỏi giá thể, phản xạ rất chậm và hay nằm duỗi thẳng trên mặt nước hoặc đáy bể",
    "Mổ khám thấy gan và thận sưng to, xuất hiện nhiều nốt trắng mủ hoặc ổ áp-xe hoại tử có mùi hôi thối đặc trưng"
  ],
  "causes": [
    "Nhiệt độ nước cao vào mùa hè kết hợp mật độ nuôi dày và nước bể/ao tích tụ nhiều chất thải hữu cơ",
    "Nguồn thức ăn tươi sống hoặc thức ăn tự trộn bị nhiễm khuẩn và bảo quản không đạt vệ sinh",
    "Lây lan nhanh qua nguồn nước chung và phân cá bệnh khi không cách ly kịp thời"
  ],
  "protocol": [
    "Cách ly ngay bể hoặc khu nuôi có cá nhiễm bệnh, vớt bỏ cá chết và cá loét nặng đem tiêu huỷ đúng cách để cắt nguồn phát tán vi khuẩn.",
    "Vệ sinh sạch bể nuôi, thay một phần nước sạch mát hơn (nếu nhiệt độ nước quá cao), tăng cường sục khí và sát trùng nước bằng hoá chất được phép lưu hành.",
    "Gửi mẫu nội tạng cá sống có ổ mủ xét nghiệm phân lập Edwardsiella tarda và làm kháng sinh đồ để chọn hoạt chất điều trị hiệu quả.",
    "Sử dụng kháng sinh được phép lưu hành theo kết quả kháng sinh đồ và chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc), kết hợp sản phẩm bổ gan, men tiêu hoá và Vitamin C."
  ],
  "prevention": [
    "Kiểm soát nhiệt độ nước ổn định (che mát bể vào mùa nắng nóng) và duy trì lưu lượng nước sạch thay thế đều đặn",
    "Vệ sinh khay cho ăn sau mỗi cữ ăn, không để thức ăn thừa phân huỷ dưới đáy bể và chỉ dùng nguyên liệu thức ăn sạch",
    "Sát trùng định kỳ dụng cụ nuôi và tăng cường miễn dịch cho đàn cá chình bằng Vitamin C, men vi sinh đường ruột"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N9]`, `[N10]`.

#### 42. Bệnh giun tròn ký sinh bóng hơi (Anguillicola) ở cá chình
```json
{
  "id": "benh-giun-tron-bong-hoi-ca-chinh",
  "name": "Bệnh giun tròn ký sinh bóng hơi (Anguillicola) ở cá chình",
  "agent": "Giun tròn hút máu ký sinh bóng hơi Anguillicoloides crassus (tên cũ Anguillicola crassus)",
  "group": "Ký sinh trùng",
  "species": ["ca-chinh"],
  "severity": "Nguy hiểm",
  "summary": "Loài nội ký sinh trùng cực kỳ đặc trưng trên cá chình nuôi ao đất và cá chình khai thác giống tự nhiên; giun trưởng thành hút máu trực tiếp trong khoang bóng hơi gây viêm dày thành bóng hơi, suy kiệt, mất khả năng bơi lặn và dễ bội nhiễm vi khuẩn.",
  "symptoms": [
    "Cá chình gầy yếu, chậm lớn rõ rệt dù vẫn bắt mồi, bụng có thể hơi phình cứng bất thường ở vùng giữa thân",
    "Cá bơi lội kém linh hoạt, hay nổi lờ đờ sát mặt nước hoặc mất thăng bằng khi hàm lượng oxy giảm",
    "Lỗ hậu môn có thể hơi sưng đỏ nhẹ; một số con bỏ ăn và chết rải rác khi gặp stress nhiệt độ hoặc vận chuyển",
    "Mổ khám tách bóng hơi thấy nhiều giun tròn to mập màu nâu sậm đến đỏ đen (do chứa đầy máu hút) cuộn kín bên trong, thành bóng hơi dày đục, viêm đỏ và xơ cứng"
  ],
  "causes": [
    "Cá chình ăn phải giáp xác chân chèo (Copepoda) hoặc cá tạp nhỏ mang ấu trùng giun tròn trong ao đất hoặc nguồn nước cấp không lọc kỹ",
    "Con giống cá chình khai thác từ tự nhiên đã mang sẵn ấu trùng hoặc giun non trong bóng hơi trước khi đưa vào nuôi",
    "Ao đất không được cải tạo, phơi đáy kỹ giúp giáp xác trung gian duy trì vòng đời ký sinh trùng qua nhiều vụ"
  ],
  "protocol": [
    "Mổ khám kiểm tra mẫu bóng hơi cá chình có biểu hiện gầy yếu, chậm lớn để xác định chính xác mức độ nhiễm giun tròn hút máu.",
    "Cắt nguồn tái nhiễm bằng cách lọc thật kỹ nước cấp qua lưới mịn để loại bỏ giáp xác chân chèo và ngưng cho ăn cá tạp tươi sống chưa xử lý nhiệt.",
    "Tham vấn cán bộ thú y thuỷ sản về hướng tẩy giun nội ký sinh bằng hoạt chất được phép lưu hành (tuân thủ nghiêm hướng dẫn và thời gian ngưng thuốc), đồng thời kiểm soát vi khuẩn bội nhiễm trong thành bóng hơi tổn thương.",
    "Tăng cường dinh dưỡng dễ tiêu, bổ sung Vitamin C, khoáng chất và sắt/chất bổ máu hỗ trợ đàn cá phục hồi sau nhiễm ký sinh hút máu."
  ],
  "prevention": [
    "Kiểm tra mẫu ngẫu nhiên bóng hơi đàn cá chình giống mới nhập trước khi thả nuôi đại trà",
    "Lọc tinh nguồn nước cấp và nuôi cá chình bằng thức ăn công nghiệp chuyên dụng thay cho cá tạp tươi sống",
    "Cải tạo ao đất kỹ, bón vôi và phơi đáy khô giữa các vụ nuôi để tiêu diệt trứng giun và vật chủ trung gian"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N9]`, `[N13]`.

#### 43. Bệnh đen thân, nhiễm khuẩn huyết ở cá sặc rằn
```json
{
  "id": "benh-den-than-ca-sac-ran",
  "name": "Bệnh đen thân, nhiễm khuẩn huyết ở cá sặc rằn",
  "agent": "Vi khuẩn Streptococcus agalactiae và Aeromonas hydrophila",
  "group": "Vi khuẩn",
  "species": ["ca-sac-ran"],
  "severity": "Rất nguy hiểm",
  "summary": "Căn bệnh gây thiệt hại lớn và phổ biến nhất trong nghề nuôi cá sặc rằn (cá sặc bổi) chuyên canh tại Cà Mau, Bạc Liêu, Hậu Giang và vùng U Minh ĐBSCL; cá chuyển màu đen sậm mất vân rằn sáng, bơi quay tròn và chết rộ kéo dài.",
  "symptoms": [
    "Toàn thân cá chuyển màu đen sậm tối xỉn, các sọc rằn đặc trưng trên thân mờ hẳn đi, da tiết nhiều nhớt",
    "Cá bơi lờ đờ tách đàn sát mặt nước, một số con bơi quay tròn mất phương hướng hoặc dạt vào bờ cỏ",
    "Mắt cá có thể lồi nhẹ hoặc mờ đục, gốc vây ngực và vùng hậu môn xuất hiện chấm xuất huyết đỏ nhẹ",
    "Mổ khám thấy gan tái nhợt hoặc sung huyết, lá lách sưng to màu đỏ sậm, ruột trống rỗng chứa dịch nhầy"
  ],
  "causes": [
    "Ao nuôi cá sặc rằn mật độ cao, ít thay nước làm tích tụ dày bùn đáy hữu cơ và khí độc NH₃, NO₂⁻",
    "Thời tiết giao mùa nắng nóng gay gắt hoặc mưa dầm kéo dài, cộng thêm biến động độ mặn/phèn vùng ven biển ĐBSCL gây stress nặng",
    "Cá bị xây xát sau các đợt kéo lưới đánh tỉa hoặc bội nhiễm sau khi nhiễm ngoại ký sinh trùng"
  ],
  "protocol": [
    "Vớt bỏ ngay cá chết và cá đen thân nặng đem tiêu huỷ xa ao nuôi, tạm giảm lượng thức ăn để giảm tải ô nhiễm nước.",
    "Thay một phần nước sạch từ ao lắng đã xử lý (tránh cấp nước nhiễm phèn hay độ mặn quá cao), sát trùng nước ao bằng hoá chất được phép lưu hành rồi cấy lại chế phẩm vi sinh phân huỷ đáy.",
    "Thu mẫu cá sống có dấu hiệu đen thân gửi phòng xét nghiệm phân lập vi khuẩn và làm kháng sinh đồ để lựa chọn thuốc phù hợp.",
    "Trộn thức ăn với kháng sinh được phép theo hướng dẫn của cán bộ thú y và kết quả kháng sinh đồ (tuân thủ nghiêm thời gian ngưng thuốc), kết hợp Vitamin C, Beta-glucan và bổ gan."
  ],
  "prevention": [
    "Cải tạo ao kỹ trước vụ, giữ mật độ nuôi hợp lý và định kỳ sử dụng chế phẩm vi sinh xử lý đáy ao, kiểm soát khí độc",
    "Quản lý tốt nguồn nước vào mùa mưa và mùa xâm nhập mặn, tránh để pH và độ mặn dao động đột ngột",
    "Bổ sung định kỳ Vitamin C, men tiêu hoá và chế phẩm tăng miễn dịch trước giai đoạn giao mùa"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`, `[N15]`.

#### 44. Bệnh xuất huyết đốm đỏ giao mùa ở cá sặc rằn
```json
{
  "id": "benh-xuat-huyet-dom-do-ca-sac-ran",
  "name": "Bệnh xuất huyết đốm đỏ giao mùa ở cá sặc rằn",
  "agent": "Vi khuẩn Aeromonas hydrophila và Pseudomonas spp.",
  "group": "Vi khuẩn",
  "species": ["ca-sac-ran"],
  "severity": "Nguy hiểm",
  "summary": "Thường bùng phát vào các tháng giao mùa cuối năm và đầu mùa mưa tại ĐBSCL trên đàn cá sặc rằn nuôi ao đất; xuất hiện các đốm đỏ xuất huyết rải rác trên da, tróc vảy và loét nông làm cá bỏ ăn và hao hụt mạnh.",
  "symptoms": [
    "Trên hai bên thân, vùng bụng, nắp mang và gốc vây xuất hiện nhiều chấm đỏ li ti đến mảng xuất huyết đỏ tươi",
    "Vảy cá ở vùng xuất huyết dễ bong tróc tạo thành các vết loét nông màu đỏ hồng hoặc xám nhạt",
    "Hậu môn hơi sưng đỏ, tia vây đuôi và vây lưng bị rách xơ, cá bỏ ăn và bơi nổi lờ đờ trên mặt nước vào sáng sớm",
    "Khi mổ khám thấy nội tạng (gan, thận) sung huyết, xoang bụng có thể chứa ít dịch màu hồng nhạt"
  ],
  "causes": [
    "Biên độ nhiệt độ ngày đêm chênh lệch lớn vào thời điểm giao mùa làm suy giảm hàng rào miễn dịch tự nhiên của cá",
    "Nước ao nhiễm hữu cơ, tảo tàn hoặc pH tụt sau mưa lớn tạo điều kiện cho vi khuẩn Aeromonas, Pseudomonas phát triển",
    "Ngoại ký sinh trùng bám da, mang gây ngứa và xây xát vảy mở đường cho vi khuẩn tấn công"
  ],
  "protocol": [
    "Kiểm tra đồng thời mẫu nhớt da và mang để loại trừ ký sinh trùng bám ngoài đi kèm, vớt bỏ cá chết tiêu huỷ hợp vệ sinh.",
    "Giảm tạm thời khẩu phần ăn, thay một phần nước sạch đã ổn định pH và sát trùng nước ao bằng hoá chất được phép lưu hành, sau đó đánh men vi sinh xử lý đáy.",
    "Lấy mẫu cá bệnh làm kháng sinh đồ; nếu bệnh lan rộng cần trộn kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch).",
    "Bổ sung liên tục Vitamin C, sản phẩm hỗ trợ gan và men tiêu hoá vào thức ăn trong suốt giai đoạn phục hồi."
  ],
  "prevention": [
    "Ổn định môi trường nước ao (duy trì mực nước sâu, bón vôi định kỳ ổn định pH) nhất là khi bước vào tháng giao mùa",
    "Định kỳ sử dụng vi sinh xử lý nước và đáy ao, không để thức ăn thừa tích tụ đáy",
    "Chủ động trộn Vitamin C và thảo dược tăng sức đề kháng định kỳ cho đàn cá sặc rằn"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N2]`, `[N9]`.

#### 45. Bệnh ký sinh trùng mang và tuột nhớt da ở cá kèo
```json
{
  "id": "benh-ky-sinh-trung-mang-da-ca-keo",
  "name": "Bệnh ký sinh trùng mang và tuột nhớt da ở cá kèo",
  "agent": "Ngoại ký sinh trùng đơn bào (Trichodina spp.) và sán lá đơn chủ (Dactylogyrus spp., Gyrodactylus spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-keo"],
  "severity": "Nguy hiểm",
  "summary": "Bệnh ký sinh trùng rất phổ biến trên cá kèo nuôi mật độ cao tại các tỉnh ven biển ĐBSCL (Bạc Liêu, Sóc Trăng, Cà Mau, Trà Vinh); ký sinh trùng phá huỷ lớp nhớt mỏng và tơ mang gây ngạt thở và mở đường cho bệnh lở loét, xuất huyết liên cầu khuẩn kế phát.",
  "symptoms": [
    "Lớp nhớt trơn đặc trưng trên da cá kèo chuyển trắng đục bất thường rồi bong tuột từng mảng, sờ thân thấy nhám tay",
    "Tơ mang sưng phồng, nhợt màu và phủ lớp dịch nhầy đặc lẫn cặn bùn; nắp mang hoạt động gấp gáp",
    "Cá kèo liên tục ngoi lên mặt nước đớp khí, bơi giật cục hoặc chui dạt kín mép bờ thay vì vùi đáy bình thường",
    "Cá giảm ăn mạnh, gầy nhanh và rất dễ xuất hiện đốm đỏ hoặc loét đuôi kế phát sau vài ngày nếu không xử lý sớm"
  ],
  "causes": [
    "Mật độ thả cá kèo giống tự nhiên quá dày, nhiều cá mang sẵn ngoại ký sinh trùng từ môi trường tự nhiên chưa được tắm xử lý trước khi thả",
    "Ao nuôi đất bùn giàu chất hữu cơ, ít thay nước và độ mặn dao động mạnh sau mưa tạo điều kiện cho trùng bánh xe và sán lá sinh sôi",
    "Thức ăn bột công nghiệp dư thừa làm nước ao đục bẩn, tăng mạnh mật độ sinh vật ký sinh bám mang"
  ],
  "protocol": [
    "Soi mẫu nhớt da và tơ mang cá kèo còn sống dưới kính hiển vi để phân biệt chính xác trùng bánh xe hay sán lá đơn chủ và đánh giá cường độ nhiễm.",
    "Tăng cường chạy quạt khí, thay dần một phần nước sạch có độ mặn tương đồng để cải thiện oxy và giảm bớt mật độ ký sinh trùng tự do trong nước.",
    "Xử lý nước ao bằng chế phẩm diệt ngoại ký sinh trùng và sát trùng nước được phép lưu hành theo đúng hướng dẫn của cán bộ kỹ thuật thuỷ sản (tuyệt đối không dùng hoá chất cấm).",
    "Sau khi cắt ký sinh trùng, cấy lại men vi sinh đáy và trộn Vitamin C, Beta-glucan, men tiêu hoá vào thức ăn để phục hồi lớp nhớt da và ngăn vi khuẩn bội nhiễm."
  ],
  "prevention": [
    "Cải tạo ao, bón vôi và phơi đáy kỹ trước khi cấp nước qua lưới lọc mịn",
    "Tắm sát trùng nhẹ cho cá kèo giống (bằng nước muối hoặc dung dịch được phép theo hướng dẫn) trước khi thả nuôi",
    "Quản lý mật độ nuôi phù hợp, kiểm soát khẩu phần tránh dư thừa thức ăn bột và định kỳ soi kiểm tra mang cá"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N7]`, `[N9]`.

---

### 2.7. Nhóm Nội Ký Sinh, Độc Tố, Môi Trường Đặc Thù ĐBSCL & Bệnh Dinh Dưỡng — 5 bệnh/vấn đề

#### 46. Bệnh giun đầu gai (Pallisentis) đường ruột ở cá lóc, rô đồng, bống tượng
```json
{
  "id": "benh-giun-dau-gai-duong-ruot-ca-ngot",
  "name": "Bệnh giun đầu gai (Pallisentis) đường ruột ở cá lóc, rô đồng, bống tượng",
  "agent": "Nội ký sinh trùng ngành Giun đầu gai (Acanthocephala — phổ biến nhất là giống Pallisentis spp.)",
  "group": "Ký sinh trùng",
  "species": ["ca-loc", "ca-ro-dong", "ca-bong-tuong", "ca-tre"],
  "severity": "Trung bình",
  "summary": "Bệnh nội ký sinh trùng đường ruột rất phổ biến ở các loài cá ăn thịt và ăn tạp nuôi ao vùng ĐBSCL; giun dùng vòi đầy móc gai cắm sâu vào niêm mạc ruột gây viêm loét, tắc ruột, còi cọc và tạo cửa ngõ cho nhiễm khuẩn đường tiêu hoá.",
  "symptoms": [
    "Cá gầy ốm, chậm lớn và phân cỡ rất mạnh trong đàn dù vẫn bắt mồi bình thường (dáng thân gầy tóp, đầu to)",
    "Phân cá lỏng, màu trắng đục hoặc lẫn chất nhầy kéo dài ở lỗ hậu môn; hậu môn có thể hơi sưng đỏ",
    "Khi mổ khám tách ống ruột thấy nhiều giun hình ống mảnh màu trắng ngà hoặc vàng nhạt dài vài mm đến vài cm cắm chặt phần đầu có gai vào thành ruột",
    "Niêm mạc ruột tại vị trí giun bám bị sưng viêm đỏ, xuất huyết điểm, thậm chí thành ruột mỏng hoặc tắc nghẽn nếu nhiễm mật độ dày"
  ],
  "causes": [
    "Cho ăn cá tạp tươi sống, giáp xác nhỏ hoặc động vật đáy (vật chủ trung gian mang ấu trùng giun đầu gai) chưa qua xử lý",
    "Ao nuôi lấy nước trực tiếp từ sông rạch tự nhiên không lọc kỹ mang theo giáp xác chân chèo nhiễm ấu trùng",
    "Không cải tạo đáy ao kỹ giữa các vụ nuôi làm trứng giun và vật chủ trung gian tích tụ lâu dài"
  ],
  "protocol": [
    "Mổ khám kiểm tra ống tiêu hoá cá còi cọc, chậm lớn để xác nhận sự hiện diện của giun đầu gai bám chặt vào thành ruột.",
    "Ngưng ngay nguồn cá tạp tươi sống không an toàn, chuyển sang thức ăn công nghiệp chất lượng tốt hoặc thức ăn đã xử lý nhiệt sạch mầm bệnh.",
    "Tham vấn cán bộ thú y thuỷ sản về việc sử dụng chế phẩm tẩy nội ký sinh trùng đường ruột được phép lưu hành (tuân thủ nghiêm hướng dẫn và thời gian ngưng thuốc), tuyệt đối không dùng chất cấm.",
    "Kết hợp trộn men tiêu hoá, Vitamin C và sản phẩm bổ gan nhiều ngày sau khi tẩy giun để phục hồi niêm mạc ruột bị tổn thương và cải thiện hệ số chuyển đổi thức ăn."
  ],
  "prevention": [
    "Ưu tiên sử dụng thức ăn công nghiệp chuyên dụng thay cho cá tạp tươi sống trong nuôi cá lóc, cá rô đồng, cá bống tượng",
    "Cải tạo ao, bón vôi và phơi đáy kỹ trước vụ nuôi nhằm cắt đứt quần thể giáp xác trung gian truyền bệnh",
    "Lọc kỹ nguồn nước cấp và định kỳ mổ khám theo dõi sức khoẻ đường ruột của đàn cá"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N9]`, `[N11]`.

#### 47. Ngộ độc thuốc bảo vệ thực vật ở tôm, cá vùng lúa – tôm ĐBSCL
```json
{
  "id": "ngo-doc-thuoc-bvtv-lua-tom-ca",
  "name": "Ngộ độc thuốc bảo vệ thực vật ở tôm, cá vùng lúa – tôm ĐBSCL",
  "agent": "Dư lượng thuốc trừ sâu (nhóm Cúc tổng hợp/Pyrethroid, Lân hữu cơ, Carbamate), thuốc diệt cỏ và thuốc diệt ốc từ ruộng lúa tràn vào ao nuôi",
  "group": "Môi trường-dinh dưỡng",
  "species": ["tom-su", "tom-the", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-loc", "ca-tre", "ca-ro-dong", "ca-sac-ran"],
  "severity": "Rất nguy hiểm",
  "summary": "Sự cố môi trường đặc thù và gây thiệt hại nặng nề trong mô hình luân canh lúa – tôm, lúa – cá hoặc các ao nuôi nằm xen kẽ vùng trồng lúa ĐBSCL; chỉ một lượng rất nhỏ dư lượng thuốc trừ sâu chảy tràn theo mưa hoặc nước xả ruộng cũng đủ gây sốc thần kinh và chết hàng loạt tôm, cá.",
  "symptoms": [
    "Tôm đồng loạt búng nhảy loạn xạ lên mặt nước, mất khả năng định hướng, co giật phụ bộ rồi chìm xuống đáy chết hàng loạt chỉ sau vài giờ (tôm chết nhưng thân và gan tuỵ ban đầu chưa biến đổi màu rõ)",
    "Cá bị kích động mạnh, bơi phóng nhanh vòng tròn, giật cục, lật nghiêng thân, mang tiết nhiều nhớt trắng và há miệng co cứng",
    "Các sinh vật tự nhiên nhạy cảm khác trong ao (tép bạc, còng, ấu trùng côn trùng nước) đồng loạt nổi dạt bờ chết cùng thời điểm",
    "Thường xảy ra đột ngột ngay sau khi lấy nước từ kênh nội đồng vào thời điểm ruộng lúa lân cận vừa phun thuốc hoặc sau trận mưa rào lớn đầu tiên cuốn nước ruộng tràn bờ"
  ],
  "causes": [
    "Lấy nước trực tiếp từ kênh mương thuỷ lợi trong mùa phun thuốc trừ sâu, diệt cỏ, diệt ốc bươu vàng trên ruộng lúa mà không qua ao lắng kiểm tra sinh học",
    "Mưa lớn làm nước mặt từ các ruộng lúa lân cận tràn qua bờ bao thấp vào ao nuôi tôm, cá",
    "Cày vùi gốc rạ còn tồn dư thuốc bảo vệ thực vật từ vụ lúa trước mà không rửa ruộng và phân huỷ kỹ trước khi lấy nước thả tôm"
  ],
  "protocol": [
    "Lập tức đóng kín toàn bộ cống cấp nước và ngăn dòng nước tràn từ ruộng lúa bên ngoài vào ao; tăng cường chạy quạt khí và sục khí tối đa để hỗ trợ hô hấp và thúc đẩy phân giải độc chất.",
    "Thay khẩn cấp một phần nước sạch hoàn toàn từ ao lắng dự trữ đã kiểm tra an toàn (nếu có); tuyệt đối không lấy thêm nước từ kênh đang nghi nhiễm thuốc.",
    "Sử dụng các chất hấp phụ và giải độc nước an toàn (như than hoạt tính, Zeolite, chất khử độc hữu cơ) kết hợp bổ sung vôi nông nghiệp thích hợp và cấy men vi sinh phân huỷ hữu cơ để giảm độc tính trong cột nước.",
    "Tạm ngừng cho ăn đến khi đàn tôm, cá ổn định trở lại; sau đó trộn sản phẩm giải độc gan, Vitamin C và chất tăng sức đề kháng để hỗ trợ phục hồi chức năng gan và hệ thần kinh."
  ],
  "prevention": [
    "Theo dõi sát lịch phun thuốc bảo vệ thực vật của khu vực trồng lúa lân cận; tuyệt đối không lấy nước vào ao trong thời điểm kênh rạch vừa xả nước ruộng",
    "Luôn dự trữ nước qua ao lắng và thả thử nghiệm một ít tôm/cá khoẻ (thử sinh học) trước khi cấp nước vào ao nuôi chính",
    "Đắp bờ bao đủ cao chống nước ruộng tràn khi mưa lớn; trong mô hình lúa – tôm áp dụng quản lý dịch hại tổng hợp (IPM) và rửa kỹ nền ruộng trước vụ tôm"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N2]`, `[N4]`, `[N9]`.

#### 48. Ngộ độc phèn sắt – nhôm và nước chua pH thấp ở cá nước ngọt ĐBSCL
```json
{
  "id": "ngo-doc-phen-sat-nhom-ca-ngot",
  "name": "Ngộ độc phèn sắt – nhôm và nước chua pH thấp ở cá nước ngọt ĐBSCL",
  "agent": "Nước nhiễm phèn sắt (Fe²⁺/Fe³⁺), nhôm hoà tan (Al³⁺) và acid sunfuric (pH tụt thấp sâu) đặc thù vùng đất phèn Đồng bằng sông Cửu Long",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-tre", "ca-ro-dong", "ca-sac-ran", "ca-bong-tuong", "ca-keo"],
  "severity": "Rất nguy hiểm",
  "summary": "Vấn đề môi trường nghiêm trọng tại các vùng đất phèn Đồng Tháp Mười, Tứ giác Long Xuyên và Bán đảo Cà Mau, đặc biệt vào đầu mùa mưa khi nước mưa rửa trôi phèn từ bờ bao và ruộng lân cận đổ xuống ao làm cá ngạt mang, tụt nhớt và chết nhanh.",
  "symptoms": [
    "Tơ mang cá phủ lớp kết tủa màu vàng cam hoặc nâu rỉ sắt, tiết rất nhiều dịch nhầy đặc làm cá ngạt thở và nổi đầu kéo dài",
    "Da cá mất độ trơn bóng, sẫm màu hoặc tiết mảng nhớt đục lợn cợn; mắt có thể hơi mờ đục do nước quá chua",
    "Nước ao chuyển màu trong vắt bất thường hoặc có lớp váng ánh dầu màu vàng cam/nâu đỏ dạt ở góc ao, đo pH tụt sâu dưới ngưỡng thích hợp",
    "Cá đột ngột bỏ ăn, bơi cuống cuồng sát mặt nước rồi yếu dần chết rải rác đến hàng loạt ngay sau các cơn mưa đầu mùa hoặc khi cấp nước kênh nhiễm phèn"
  ],
  "causes": [
    "Mưa đầu mùa rửa trôi acid và ion sắt, nhôm từ bờ ao đào trên nền đất phèn tiềm tàng/hoạt động xuống mặt nước ao",
    "Cấp nước trực tiếp từ kênh rạch nội đồng trong đợt rửa phèn đầu mùa mưa vào ao cá",
    "Ao nuôi có độ kiềm quá thấp (nước mềm) nên không có khả năng đệm chống lại sự sụt giảm pH đột ngột"
  ],
  "protocol": [
    "Ngưng ngay việc cấp nước từ kênh rạch đang bị nhiễm phèn; tăng cường chạy quạt khí, bơm đảo nước để hỗ trợ hô hấp cho cá đang bị bám phèn trên mang.",
    "Bón vôi (như vôi nông nghiệp hoặc Dolomite) dọc mặt bờ bao và tạt dần nhiều đợt xuống ao để nâng pH và độ kiềm từ từ về mức trung tính an toàn (tránh nâng pH quá đột ngột gây sốc bổ sung).",
    "Sử dụng chất lắng tụ phèn và kim loại nặng an toàn (như Zeolite, EDTA hoặc chế phẩm sinh học khử phèn) kết hợp thay dần một phần nước sạch từ ao lắng đã xử lý.",
    "Tạm ngưng cho ăn một đến hai ngày, khi cá ăn trở lại cần trộn Vitamin C, sản phẩm hỗ trợ gan và men tiêu hoá để giúp cá phục hồi biểu mô mang và tăng đề kháng chống vi khuẩn cơ hội."
  ],
  "prevention": [
    "Cải tạo ao vùng đất phèn không đào sâu chạm tầng phèn hoạt động; rửa phèn nhiều lần, bón vôi đầy đủ đáy ao và rải vôi dọc bờ bao trước mỗi cơn mưa lớn đầu mùa",
    "Duy trì độ kiềm ổn định trong ao để tăng hệ đệm tự nhiên cho nước",
    "Luôn đo kiểm tra pH và hàm lượng sắt nguồn nước kênh trước khi cấp vào ao, ưu tiên xử lý lắng và khử phèn qua ao chứa trung gian"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N2]`, `[N7]`, `[N9]`.

#### 49. Bệnh cong vẹo cột sống, dị hình xương do thiếu dinh dưỡng ở cá
```json
{
  "id": "benh-cong-veo-cot-song-thieu-dinh-duong-ca",
  "name": "Bệnh cong vẹo cột sống, dị hình xương do thiếu dinh dưỡng ở cá",
  "agent": "Thiếu hụt Vitamin C, Photpho, Canxi hoặc acid amin thiết yếu (Tryptophan) trong khẩu phần ăn kéo dài",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-loc", "ca-tre", "ca-ro-dong"],
  "severity": "Trung bình",
  "summary": "Rối loạn dinh dưỡng mạn tính thường xuất hiện ở giai đoạn cá giống tăng trưởng nhanh hoặc ao nuôi dùng thức ăn tự chế, thức ăn kém chất lượng bảo quản lâu ngày; làm biến dạng khung xương vĩnh viễn, giảm tăng trưởng và giảm mạnh giá bán.",
  "symptoms": [
    "Thân cá bị cong vẹo rõ rệt theo chiều ngang (hình chữ S) hoặc gù lưng, võng lưng lên xuống (cong vẹo cột sống)",
    "Một số cá thể bị biến dạng nắp mang (nắp mang ngắn hở lộ tơ mang), hàm lệch hoặc vây phát triển không cân đối",
    "Cá dị hình bơi lội khó khăn, lắc thân nặng nề, tranh mồi kém nên còi cọc nhỏ hơn hẳn phần còn lại của đàn",
    "Khi mổ kiểm tra khung xương (hoặc bẻ nhẹ xương sườn) thấy xương mềm giòn hơn bình thường, đôi khi xuất huyết nhẹ quanh đốt sống"
  ],
  "causes": [
    "Thức ăn công nghiệp hết hạn, bảo quản nơi nóng ẩm làm phân huỷ hoàn toàn Vitamin C cần thiết cho quá trình tổng hợp collagen xương",
    "Khẩu phần tự chế hoặc thức ăn chất lượng thấp thiếu Photpho dễ tiêu, Canxi, Vitamin D hoặc acid amin Tryptophan",
    "Giai đoạn cá giống tăng trưởng nhanh kết hợp mật độ dày làm nhu cầu vi chất tăng cao nhưng không được bổ sung tương xứng (cần phân biệt thêm với dị hình do cận huyết hoặc nhiễm độc kim loại nặng)"
  ],
  "protocol": [
    "Kiểm tra ngay chất lượng, hạn sử dụng và điều kiện bảo quản lô thức ăn đang dùng; thay thế bằng thức ăn đạt chuẩn dinh dưỡng phù hợp từng cỡ cá.",
    "Bổ sung ngay Vitamin C dạng ổn định, khoáng chất đa – vi lượng (Canxi, Photpho dễ hấp thu) và premix vitamin tổng hợp vào khẩu phần ăn hằng ngày.",
    "Loại bỏ hoặc tách riêng những cá thể đã cong vẹo nặng (tổn thương xương đã cố định không thể thẳng lại) để giảm cạnh tranh thức ăn và tránh ảnh hưởng chất lượng đàn khi thu hoạch.",
    "Kiểm tra thêm các yếu tố môi trường (kim loại nặng, dư lượng thuốc) và nguồn gốc cá giống để loại trừ nguyên nhân cận huyết cho vụ nuôi sau."
  ],
  "prevention": [
    "Sử dụng thức ăn công nghiệp uy tín, đúng độ đạm và khoáng theo giai đoạn phát triển, bảo quản khô thoáng và không lưu kho quá lâu",
    "Định kỳ bổ sung Vitamin C bền nhiệt và khoáng vi lượng trong giai đoạn cá giống tăng trưởng mạnh",
    "Chọn mua cá giống từ trại sản xuất uy tín, có quản lý đàn bố mẹ tránh suy thoái di truyền cận huyết"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N6]`, `[N9]`.

#### 50. Bệnh đục thuỷ tinh thể mắt do thiếu dinh dưỡng ở cá
```json
{
  "id": "benh-duc-thuy-tinh-the-dinh-duong-ca",
  "name": "Bệnh đục thuỷ tinh thể mắt do thiếu dinh dưỡng ở cá",
  "agent": "Thiếu hụt vi chất thiết yếu (Kẽm Zn, Vitamin B2/Riboflavin, Methionine, Histidine) hoặc sử dụng thức ăn chứa chất béo bị oxy hoá ôi khét",
  "group": "Môi trường-dinh dưỡng",
  "species": ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-loc"],
  "severity": "Trung bình",
  "summary": "Bệnh dinh dưỡng gây đục trắng đối xứng cả hai bên thuỷ tinh thể mắt cá (khác với đục mắt một bên do va chạm hay lồi mắt xuất huyết do vi khuẩn); làm cá giảm thị lực, khó bắt mồi, chậm lớn và tăng hệ số thức ăn.",
  "symptoms": [
    "Cả hai mắt cá đều xuất hiện vùng trắng đục tròn nằm sâu bên trong thuỷ tinh thể (đục nhân mắt đối xứng hai bên)",
    "Nhãn cầu không bị sưng lồi to và quanh hốc mắt không có xuất huyết đỏ hay mủ (điểm phân biệt quan trọng với liên cầu khuẩn và Edwardsiella)",
    "Cá giảm khả năng định hướng khi đớp mồi trên mặt nước, hay bơi lạc đàn và phản ứng kém với bóng động bên trên ao",
    "Đàn cá tăng trưởng chậm, gầy dần và hệ số chuyển đổi thức ăn tăng cao kéo dài"
  ],
  "causes": [
    "Thức ăn sử dụng tỷ lệ bột cá thấp hoặc bột thực vật/xương nhiều Canxi và Phytate làm cản trở hấp thu Kẽm (Zn) ở ruột cá",
    "Khẩu phần thiếu Vitamin B2 (Riboflavin), acid amin chứa lưu huỳnh (Methionine) hoặc Histidine trong thời gian dài",
    "Thức ăn bảo quản kém khiến dầu cá và lipid bị oxy hoá ôi khét, sinh gốc tự do phá huỷ mô mắt và gan"
  ],
  "protocol": [
    "Kiểm tra mẫu mắt cá dưới kính lúp để loại trừ ấu trùng sán lá Diplostomum và kiểm tra vi khuẩn nhằm phân biệt chính xác với bệnh mù mắt do ký sinh trùng hoặc liên cầu khuẩn.",
    "Đánh giá ngay chất lượng lô thức ăn hiện tại (mùi dầu ôi khét, hạn sử dụng, nguồn gốc nguyên liệu) và chuyển sang loại thức ăn chất lượng cao, cân đối vi chất.",
    "Trộn bổ sung premix khoáng vi lượng giàu Kẽm hữu cơ, Vitamin nhóm B (đặc biệt Vitamin B2), Vitamin E, Vitamin C và sản phẩm hỗ trợ chức năng gan vào khẩu phần hằng ngày để ngăn bệnh tiến triển sang những cá thể chưa bị nặng.",
    "Cải thiện quản lý cho ăn: rải thức ăn đều khắp mặt ao để các cá thể suy giảm thị lực vẫn dễ tìm thấy mồi."
  ],
  "prevention": [
    "Lựa chọn thức ăn đạt chuẩn dinh dưỡng, giàu vi khoáng hữu cơ và không bị ôi khét chất béo trong quá trình bảo quản",
    "Không tự ý phối trộn thức ăn tự chế thiếu cân đối khoáng (quá thừa bột xương/Canxi gây đối kháng hấp thu Kẽm)",
    "Định kỳ bổ sung premix vitamin tổng hợp và khoáng vi lượng trong các vụ nuôi thâm canh cường độ cao"
  ],
  "productIds": []
}
```
*Nguồn tham chiếu:* `[N4]`, `[N9]`, `[N16]`.

---

## Phần 3: Nguồn Tài Liệu Tham Khảo & Ghi Chú Rà Soát Chuyên Môn

### 3.1. Danh mục nguồn tham khảo uy tín

| Mã nguồn | Cơ quan / Tổ chức / Tạp chí | Tài liệu / Nội dung tham chiếu chính |
| :---: | :--- | :--- |
| `[N1]` | **Bộ Nông nghiệp & Phát triển Nông thôn (Bộ NN&PTNT)** | *Thông tư số 10/2016/TT-BNNPTNT* ngày 01/6/2016 (và các văn bản sửa đổi, bổ sung) ban hành Danh mục thuốc thú y được phép lưu hành, cấm sử dụng tại Việt Nam trong nuôi trồng thuỷ sản. |
| `[N2]` | **Bộ NN&PTNT / Cục Thuỷ sản / Cục Thú y & Trung tâm Khuyến nông Quốc gia** | Các quy trình kỹ thuật tiến bộ và khuyến cáo phòng chống dịch bệnh thuỷ sản tại Việt Nam: kiểm soát bệnh sữa RLB trên tôm hùm bông, giám sát virus mới nổi (*CMNV, ISKNV*), kỹ thuật nuôi và phòng trị bệnh cá rô đồng, cá sặc rằn, quản lý môi trường đất phèn và mô hình lúa – tôm ĐBSCL. |
| `[N3]` | **WOAH (Tổ chức Thú y Thế giới — trước đây là OIE)** | *Manual of Diagnostic Tests for Aquatic Animals* & *Aquatic Animal Health Code* — các chương bệnh giáp xác và cá nước ngọt: *Hepatobacter penaei (NHPB)*, *Hepandensovirus (HPV)*, *Megalocytivirus (ISKNV)* và *Carp Edema Virus (CEV)*. |
| `[N4]` | **FAO (Tổ chức Lương thực và Nông nghiệp Liên Hợp Quốc)** | Tài liệu kỹ thuật về an toàn sinh học trại giống tôm (*Zoea II, Larval Bacterial Necrosis, MCD tôm càng xanh*), bệnh học giáp xác (*HPV, NHP, Microsporidia, Gregarine, Black Death thiếu Vitamin C, Loose Shell, Hemocytic Enteritis*), ký sinh trùng và dinh dưỡng cá nước ngọt (*Diplostomum, Black Spot, Costia, Chilodonella, Sphaerospora, nấm trứng cá, Anguillicola, Edwardsiella tarda cá chình, thiếu Vitamin C/Zn/Riboflavin*) và quản lý rủi ro thuốc BVTV vùng lúa – cá/tôm. |
| `[N6]` | **Viện Nghiên cứu Nuôi trồng Thuỷ sản I (RIA 1)** | Nghiên cứu dịch tễ và tài liệu hướng dẫn phòng trị bệnh cá nước ngọt phía Bắc: *ISKNV* trên cá rô phi, bệnh ngủ cá chép (*CEV*), *Nocardia seriolae*, *Plesiomonas shigelloides*, xuất huyết – viêm ruột cá trắm đen, nấm trứng cá, đỉa cá *Piscicola*, *Costia*, *Chilodonella*, *Diplostomum*, *Sphaerospora* và dị hình xương dinh dưỡng. |
| `[N7]` | **Viện Nghiên cứu Nuôi trồng Thuỷ sản II (RIA 2)** | Các nghiên cứu dịch tễ vùng ĐBSCL về bệnh tôm nước lợ (*HPV, tôm bông, Gregarine, thiếu Vitamin C, vỏ lỏng ốp thân, đóng phèn, viêm ruột tảo lam, phồng nắp mang*), tôm càng xanh (*MCD, đỏ thân vi khuẩn*), cá tra (*Aeromonas veronii, Henneguya*), cá rô đồng, cá bống tượng, cá sặc rằn, cá kèo và quản lý nước ao vùng đất phèn. |
| `[N8]` | **Viện Nghiên cứu Nuôi trồng Thuỷ sản III (RIA 3)** | Công trình nghiên cứu và quy trình tiến bộ kỹ thuật được công nhận về phòng trị bệnh sữa (*Rickettsia-like bacteria*), bệnh đỏ thân (*Vibrio*), bệnh đen mang (*Fusarium*), bệnh phồng/mòn đuôi, hà bám mang (*Octolasmis*) trên tôm hùm bông (*Panulirus ornatus*) và bệnh học trại giống tôm Nam Trung Bộ (*Zoea II*, hoại tử phụ bộ ấu trùng). |
| `[N9]` | **Trường Thuỷ sản (Khoa Bệnh học Thuỷ sản) — Đại học Cần Thơ (CTU)** | Giáo trình Bệnh học thuỷ sản và các công bố trên *Tạp chí Khoa học Đại học Cần Thơ*: bệnh trên tôm nước lợ & tôm càng xanh (*MCD, Gregarine, phèn, tảo lam*), cá tra – rô phi – điêu hồng (*Aeromonas veronii, Plesiomonas, Henneguya, Nocardia*), cá rô đồng (*Megalocytivirus/Trypanosoma, Aeromonas/Streptococcus*), cá bống tượng (*Flavobacterium, Aeromonas*), cá chình bông (*Aeromonas, Edwardsiella tarda, Anguillicola*), cá sặc rằn (*đen thân, xuất huyết*), cá kèo, giun đầu gai *Pallisentis*, ngộ độc phèn và thuốc BVTV vùng lúa – tôm ĐBSCL. |
| `[N10]` | **Viện Nuôi trồng Thuỷ sản — Trường Đại học Nha Trang (NTU)** | Nghiên cứu bệnh học trại sản xuất giống tôm (*Zoea II*, hoại tử phụ bộ ấu trùng), bệnh trên tôm hùm bông nuôi lồng (*RLB, Vibrio, Fusarium, phồng đuôi, hà bám mang*) và bệnh vi khuẩn trên cá chình nuôi bể tại Nam Trung Bộ. |
| `[N11]` | **Trường Đại học Nông Lâm TP.HCM (NLU / HCMUAF)** | Nghiên cứu bệnh học thuỷ sản phía Nam về ký sinh trùng máu/virus gây đen thân cá rô đồng và giun đầu gai (*Pallisentis* / *Acanthocephala*) ký sinh đường ruột cá nước ngọt. |
| `[N12]` | **Học viện Nông nghiệp Việt Nam (VNUA)** | Tài liệu kỹ thuật và nghiên cứu phòng trị bệnh vi khuẩn (*Aeromonas*) trên cá trắm đen và cá nuôi ao/lồng nước ngọt. |
| `[N13]` | **Tạp chí Thuỷ sản Việt Nam & Tạp chí Khoa học Quốc tế (*Aquaculture / Diseases of Aquatic Organisms / JFD*)** | Công bố cập nhật về dịch tễ học *Covert Mortality Nodavirus (CMNV)*, *Hepatobacter penaei (NHPB)*, *Loose Shell Syndrome (LSS)* và giun tròn bóng hơi *Anguillicoloides crassus* trên cá chình. |
| `[N14]` | **Tạp chí Khoa học và Công nghệ Việt Nam (`vjst.vn`) & Đề tài nghiên cứu cấp Bộ** | Các công bố trong nước về phân lập, chẩn đoán phân tử *CMNV*, *ISKNV*, *CEV*, *Aeromonas veronii*, *Plesiomonas shigelloides* và *Nocardia seriolae* trên đối tượng nuôi chủ lực tại Việt Nam. |
| `[N15]` | **Viện Hàn lâm Khoa học và Công nghệ Việt Nam (VAST) & Sở KH&CN các tỉnh ĐBSCL** | Các đề tài nghiên cứu ứng dụng chế phẩm vi sinh bản địa kiểm soát bệnh đen thân trên cá sặc rằn (*Trichopodus pectoralis*) tại Cà Mau và vùng ĐBSCL. |
| `[N16]` | **National Research Council (NRC) — *Nutrient Requirements of Fish and Shrimp*** | Tài liệu tham chiếu chuẩn quốc tế về bệnh lý dinh dưỡng ở cá và tôm (đục thuỷ tinh thể do thiếu Kẽm, Riboflavin, Methionine, Histidine; dị hình xương do thiếu Vitamin C, Photpho, Tryptophan; hội chứng chết đen thiếu Vitamin C ở tôm). |

### 3.2. Ghi chú rà soát & tích hợp

- **Phạm vi phân công rõ ràng (0 chồng chéo với Claude):** Toàn bộ 50 mục chỉ thuộc nhóm **Tôm** (`tom-the`, `tom-su`, `tom-cang-xanh`, `tom-hum-bong`) và **Cá nước ngọt / cá kèo** (`ca-tra`, `ca-ro-phi`, `ca-dieu-hong`, `ca-chep`, `tram-co`, `tram-den`, `ca-me`, `ca-loc`, `ca-tre`, `ca-ro-dong`, `ca-bong-tuong`, `ca-chinh`, `ca-sac-ran`, `ca-keo`); không có bất kỳ bệnh nào của cá biển, cua/ghẹ, nhuyễn thể, ếch, lươn hay ba ba.
- **Khuôn JSON & quy định an toàn:** 50/50 khối JSON đều dùng đúng các trường của `src/catalog.js` với `productIds: []`, có 4 dấu hiệu nhìn thấy rõ ràng, `protocol` chỉ nêu hướng xử lý tổng quát (không ghi liều thuốc/hoá chất cụ thể, không chất cấm theo Thông tư 10/2016/TT-BNNPTNT).
- **Mở rộng danh mục loài khi tích hợp:** Đề xuất bổ sung 6 mã loài mới (`tom-hum-bong`, `tram-den`, `ca-ro-dong`, `ca-bong-tuong`, `ca-chinh`, `ca-sac-ran`) vào `SPECIES` và `GROUPS` trong `src/catalog.js`.
