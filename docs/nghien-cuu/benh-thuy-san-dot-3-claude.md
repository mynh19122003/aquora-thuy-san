# Bệnh thuỷ sản bổ sung đợt 3 — phần Claude tìm (cá biển, cua giống, nhuyễn thể, lươn, ếch, ba ba)

> Claude tổng hợp 09/12/2026. Loài mới đề xuất: `ca-chim-vay-vang` (Cá chim vây vàng), `hau` (Hàu), `tu-hai` (Tu hài), `ba-ba` (Ba ba), `tom-hum` (Tôm hùm bông — nếu Mây chưa thêm).
> Tất cả cần kỹ sư/bác sĩ thú y thuỷ sản rà soát trước khi đưa vào vận hành.

## Bệnh trùng nhung (đốm nhung, Amyloodinium) ở cá biển

```json
{
  "id": "trung-nhung-amyloodinium-ca-bien",
  "name": "Bệnh trùng nhung (đốm nhung, Amyloodinium) ở cá biển",
  "agent": "Trùng roi ký sinh Amyloodinium ocellatum",
  "group": "Ký sinh trùng",
  "species": [
    "ca-mu",
    "ca-chem",
    "ca-bop",
    "ca-chim-vay-vang"
  ],
  "severity": "Rất nguy hiểm",
  "summary": "Trùng roi bám dày trên mang và da làm cá ngạt thở; lây rất nhanh trong lồng/bể mật độ cao, có thể chết gần hết đàn trong vài ngày.",
  "symptoms": [
    "Da và mang có lớp bụi mịn màu vàng nâu như nhung, nhìn rõ khi soi nghiêng dưới nắng",
    "Cá giảm ăn, bơi sát thành lồng hoặc cọ mình vào lưới",
    "Mang nhợt nhạt, nắp mang mở nhanh, cá nổi đầu thở gấp",
    "Màu thân không đều, chết tăng nhanh sau 2–3 ngày"
  ],
  "causes": [
    "Nhiệt độ và độ mặn cao, nước ít lưu thông",
    "Mật độ nuôi dày, cá giống nhiễm sẵn từ trại",
    "Vệ sinh lưới lồng kém, bào nang tích tụ đáy bể"
  ],
  "protocol": [
    "Giảm cho ăn, tăng sục khí/oxy.",
    "Tắm nước ngọt cho cá 5–15 phút tuỳ sức cá (cách được ghi nhận hiệu quả ở cá chim vây vàng), lặp lại theo chu kỳ của trùng.",
    "Thay lưới lồng sạch hoặc chuyển lồng; vệ sinh, sát trùng bể.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Kiểm tra, tắm nước ngọt cá giống trước khi thả",
    "Thay, giặt lưới lồng định kỳ, nuôi mật độ vừa phải",
    "Theo dõi mang cá hằng tuần vào mùa nóng"
  ],
  "productIds": [
    "oxy-vien",
    "vitamin-c-25",
    "beta-glucan"
  ],
  "sources": [
    "Đỗ Thị Hoà và cs. — nghiên cứu ký sinh trùng trên cá chim vây vàng nuôi lồng tại Cát Bà (vjol.info.vn/vinhuni/article/download/100202/84520)",
    "Skretting — Main diseases in farmed marine species"
  ]
}
```

## Bệnh u hạt, nốt trắng nội tạng do Nocardia ở cá biển

```json
{
  "id": "nocardia-ca-bien",
  "name": "Bệnh u hạt, nốt trắng nội tạng do Nocardia ở cá biển",
  "agent": "Vi khuẩn Nocardia seriolae",
  "group": "Vi khuẩn",
  "species": [
    "ca-chem",
    "ca-mu",
    "ca-chim-vay-vang"
  ],
  "severity": "Nguy hiểm",
  "summary": "Bệnh mạn tính, vi khuẩn phát triển chậm tạo nốt u hạt trắng ở gan, thận, lách và mang; khi thấy dấu hiệu thì bệnh đã nặng, chết rải rác kéo dài.",
  "symptoms": [
    "Cá gầy, bơi lờ đờ, bỏ ăn kéo dài",
    "Da có nốt sần, vết loét nhỏ hoặc áp xe ở thân",
    "Mổ thấy nhiều nốt trắng vàng li ti trên gan, thận, lách",
    "Chết rải rác kéo dài nhiều tuần"
  ],
  "causes": [
    "Nhiệt độ thay đổi đột ngột, nước ấm",
    "Mật độ dày, cá stress, thức ăn cá tạp kém chất lượng",
    "Cá bệnh không được loại bỏ, lây qua nước"
  ],
  "protocol": [
    "Vớt bỏ cá bệnh nặng, giảm mật độ, giảm thức ăn.",
    "Gửi mẫu xét nghiệm để xác định đúng vi khuẩn và kháng sinh đồ trước khi điều trị (việc dùng kháng sinh với bệnh này hiệu quả hạn chế).",
    "Bổ sung vitamin C, beta-glucan nâng sức đề kháng.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Chọn giống sạch bệnh, kiểm dịch",
    "Không cho ăn cá tạp ôi, hạn chế xây xước khi san lồng",
    "Duy trì nơi đặt lồng thông thoáng"
  ],
  "productIds": [
    "vitamin-c-25",
    "beta-glucan",
    "bo-gan-plus"
  ],
  "sources": [
    "Nghiên cứu phát hiện Nocardia seriolae trên cá khế nuôi miền Trung (PMC11068540)",
    "The Fish Site — Nocardia seriolae a chronic problem"
  ]
}
```

## Bệnh lở miệng, thối vây, loét da do Tenacibaculum ở cá biển

```json
{
  "id": "tenacibaculum-thoi-vay-ca-bien",
  "name": "Bệnh lở miệng, thối vây, loét da do Tenacibaculum ở cá biển",
  "agent": "Vi khuẩn Tenacibaculum maritimum (trước gọi Flexibacter)",
  "group": "Vi khuẩn",
  "species": [
    "ca-chem",
    "ca-mu",
    "ca-bop",
    "ca-chim-vay-vang"
  ],
  "severity": "Nguy hiểm",
  "summary": "Vi khuẩn dạng sợi ăn mòn da, vây và miệng, thường bùng phát sau khi cá bị xây xước, san lồng hoặc độ mặn tăng.",
  "symptoms": [
    "Miệng lở loét, môi trắng bợt hoặc mòn",
    "Vây, đuôi rách tưa, mép vây trắng hoặc vàng",
    "Vết loét nông màu vàng xám trên thân, mất vảy",
    "Cá bơi yếu, chết rải rác tăng dần"
  ],
  "causes": [
    "Xây xước khi đánh bắt, san lồng, vận chuyển",
    "Độ mặn cao, nhiệt độ cao, nước bẩn",
    "Mật độ dày, cá cắn nhau"
  ],
  "protocol": [
    "Hạn chế thao tác gây xây xước; tách cá bệnh.",
    "Tắm nước ngọt ngắn cho cá còn khoẻ; sát trùng dụng cụ, lưới.",
    "Bổ sung vitamin C; dùng kháng sinh chỉ khi có kết quả xét nghiệm.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Thao tác nhẹ nhàng, san lồng lúc mát trời",
    "Phân cỡ cá đều để giảm cắn nhau",
    "Vệ sinh lưới, giữ lồng thông thoáng"
  ],
  "productIds": [
    "vitamin-c-25",
    "iodine-90",
    "beta-glucan"
  ],
  "sources": [
    "Tổng quan bệnh vi khuẩn ở cá chẽm châu Á (Frontiers in Aquaculture 2025)",
    "Skretting — Main diseases in farmed marine species"
  ]
}
```

## Bệnh xuất huyết, lở loét do Vibrio ở cá chim vây vàng

```json
{
  "id": "vibrio-xuat-huyet-ca-chim-vay-vang",
  "name": "Bệnh xuất huyết, lở loét do Vibrio ở cá chim vây vàng",
  "agent": "Vi khuẩn Vibrio alginolyticus, Vibrio spp.",
  "group": "Vi khuẩn",
  "species": [
    "ca-chim-vay-vang"
  ],
  "severity": "Nguy hiểm",
  "summary": "Bệnh vi khuẩn phổ biến nhất trên cá chim vây vàng nuôi lồng, gây xuất huyết, lở loét và chết hàng loạt khi thời tiết thay đổi.",
  "symptoms": [
    "Thân và gốc vây có đốm, mảng xuất huyết đỏ",
    "Vết loét trên da, mất vảy",
    "Mắt lồi hoặc đục, bụng có thể chướng",
    "Cá bỏ ăn, bơi lờ đờ, chết rải rác rồi tăng nhanh"
  ],
  "causes": [
    "Nhiệt độ, độ mặn biến động sau mưa bão",
    "Mật độ dày, xây xước, thức ăn kém",
    "Nước vùng nuôi ô nhiễm hữu cơ"
  ],
  "protocol": [
    "Giảm hoặc ngưng cho ăn 1–2 ngày, vớt cá chết.",
    "Gửi mẫu xét nghiệm, làm kháng sinh đồ trước khi dùng kháng sinh được phép.",
    "Bổ sung vitamin C, men tiêu hoá vào thức ăn.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Chọn giống khoẻ, tắm sát trùng trước khi thả",
    "Mật độ hợp lý, vệ sinh lồng",
    "Tăng cường sức đề kháng trước mùa mưa bão"
  ],
  "productIds": [
    "vitamin-c-25",
    "men-tieu-hoa",
    "florfenicol-10"
  ],
  "sources": [
    "Nghiên cứu cá chim vây vàng nhiễm V. alginolyticus, âm tính VNN/Iridovirus (vjol.info.vn/vinhuni/article/download/92266/78085)"
  ]
}
```

## Bệnh phát sáng ở ấu trùng và cua giống

```json
{
  "id": "phat-sang-au-trung-cua",
  "name": "Bệnh phát sáng ở ấu trùng và cua giống",
  "agent": "Vi khuẩn Vibrio harveyi",
  "group": "Vi khuẩn",
  "species": [
    "cua-bien"
  ],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh nghiêm trọng trong trại sản xuất giống cua, ấu trùng nhiễm khuẩn phát sáng trong tối và chết hàng loạt.",
  "symptoms": [
    "Tắt đèn thấy ấu trùng, bể nuôi phát sáng xanh lục",
    "Ấu trùng bơi yếu, ăn kém, tụ đáy",
    "Thân ấu trùng đục, chậm lột xác chuyển giai đoạn",
    "Chết hàng loạt trong 1–3 ngày"
  ],
  "causes": [
    "Nước, thức ăn tươi sống (luân trùng, artemia) nhiễm Vibrio",
    "Bể, dụng cụ vệ sinh kém",
    "Nhiệt độ cao, mật độ ấu trùng dày"
  ],
  "protocol": [
    "Kiểm tra mật độ Vibrio trong nước và thức ăn tươi sống.",
    "Thay nước đã xử lý, giảm mật độ; bể nhiễm nặng nên huỷ và sát trùng.",
    "Xử lý theo hướng dẫn trại giống, dùng chế phẩm vi sinh cạnh tranh.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Xử lý nước cấp, sát trùng bể và dụng cụ giữa các đợt",
    "Làm sạch, khử trùng artemia và luân trùng trước khi cho ăn",
    "Dùng men vi sinh định kỳ"
  ],
  "productIds": [
    "chlorine-70",
    "men-vi-sinh-nuoc",
    "iodine-90"
  ],
  "sources": [
    "Nghiên cứu tác nhân bệnh phát sáng ở ấu trùng cua xanh Scylla serrata (vjs.ac.vn/index.php/jmst/article/download/8456/7180/31804)"
  ]
}
```

## Bệnh nấm ấu trùng (Lagenidium) ở cua giống

```json
{
  "id": "nam-lagenidium-au-trung-cua",
  "name": "Bệnh nấm ấu trùng (Lagenidium) ở cua giống",
  "agent": "Nấm Lagenidium spp.",
  "group": "Nấm",
  "species": [
    "cua-bien"
  ],
  "severity": "Rất nguy hiểm",
  "summary": "Nấm phát triển bên trong trứng và ấu trùng cua trong trại giống, có thể làm chết tới 100%.",
  "symptoms": [
    "Ấu trùng có sợi nấm như lông tơ trắng mờ",
    "Ấu trùng ngừng bơi, thân ngày càng đục trắng",
    "Trứng trên cua mẹ đổi màu, không nở",
    "Chết đồng loạt trong bể"
  ],
  "causes": [
    "Nguồn nước, cua mẹ mang nấm",
    "Bể và dụng cụ không được khử trùng",
    "Nhiệt độ cao, chất lượng nước kém"
  ],
  "protocol": [
    "Huỷ ấu trùng bệnh và nước nuôi đúng cách.",
    "Khử trùng toàn bộ bể, dụng cụ trước khi nuôi lại.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Tắm sát trùng cua mẹ trước khi cho đẻ",
    "Xử lý nước cấp, lọc kỹ",
    "Vệ sinh khử trùng định kỳ trại giống"
  ],
  "productIds": [
    "chlorine-70",
    "iodine-90"
  ],
  "sources": [
    "Fisheries and Oceans Canada — Lagenidium spp. (Fungus Disease) of Crabs",
    "First report of Lagenidium thermophilum from mud crab eggs and larvae (UMS)"
  ]
}
```

## Hàu chết hàng loạt (ký sinh Perkinsus, Vibrio, sốc môi trường)

```json
{
  "id": "hau-chet-hang-loat-perkinsus",
  "name": "Hàu chết hàng loạt (ký sinh Perkinsus, Vibrio, sốc môi trường)",
  "agent": "Ký sinh trùng Perkinsus olseni, vi khuẩn Vibrio spp., kết hợp độ mặn cao và mật độ dày",
  "group": "Ký sinh trùng",
  "species": [
    "hau"
  ],
  "severity": "Rất nguy hiểm",
  "summary": "Hàu nuôi chết rải rác rồi hàng loạt trên diện rộng, từng gây thiệt hại hàng chục tỷ đồng ở Quảng Ninh, Cà Mau.",
  "symptoms": [
    "Vỏ hàu hé mở, khép chậm khi chạm vào",
    "Thịt hàu teo, nhợt nhạt, chảy nước",
    "Nhiều hàu chết hở vỏ trên giàn",
    "Hàu chậm lớn, gầy"
  ],
  "causes": [
    "Độ mặn cao kéo dài, nắng nóng",
    "Mật độ treo dày, giống không rõ nguồn gốc",
    "Ký sinh trùng Perkinsus và vi khuẩn Vibrio"
  ],
  "protocol": [
    "Báo ngay cơ quan thú y/thuỷ sản địa phương để lấy mẫu.",
    "Giãn mật độ, di chuyển giàn tới vùng nước thông thoáng nếu được.",
    "Vớt bỏ hàu chết, không vứt xuống vùng nuôi."
  ],
  "prevention": [
    "Chọn giống rõ nguồn gốc, có kiểm dịch",
    "Không treo quá dày, theo dõi độ mặn mùa nắng",
    "Theo dõi cảnh báo của ngành chuyên môn"
  ],
  "productIds": [],
  "sources": [
    "Hà Tĩnh — Ngành chuyên môn cảnh báo nguy cơ hàu, ngao chết hàng loạt (hatinh.gov.vn)",
    "Tuổi Trẻ — Xác định nguyên nhân hàng ngàn tấn hàu chết tại Quảng Ninh"
  ]
}
```

## Bệnh giun đục vỏ, phồng rộp vỏ ở hàu

```json
{
  "id": "giun-duc-vo-hau",
  "name": "Bệnh giun đục vỏ, phồng rộp vỏ ở hàu",
  "agent": "Giun nhiều tơ Polydora spp.",
  "group": "Ký sinh trùng",
  "species": [
    "hau"
  ],
  "severity": "Trung bình",
  "summary": "Giun đục lỗ trong vỏ tạo các bọng bùn đen, hàu yếu, gầy và giảm giá trị.",
  "symptoms": [
    "Mặt trong vỏ có bọng phồng chứa bùn đen",
    "Vỏ có nhiều lỗ nhỏ, giòn dễ vỡ",
    "Thịt hàu gầy, kém béo",
    "Hàu chết rải rác khi nhiễm nặng"
  ],
  "causes": [
    "Nuôi sát đáy bùn, nước đục",
    "Mật độ dày, thời gian nuôi dài",
    "Thiếu vệ sinh giàn, vỏ"
  ],
  "protocol": [
    "Nâng giàn cách xa đáy bùn.",
    "Vệ sinh vỏ, loại bỏ con nhiễm nặng.",
    "Có thể ngâm nước ngọt ngắn theo hướng dẫn kỹ thuật địa phương."
  ],
  "prevention": [
    "Treo hàu cách đáy, nơi nước lưu thông",
    "Vệ sinh giàn, vỏ định kỳ",
    "Thu hoạch đúng vụ, không nuôi quá lâu"
  ],
  "productIds": [],
  "sources": [
    "Tài liệu kỹ thuật nuôi nhuyễn thể — Viện Nghiên cứu Nuôi trồng Thuỷ sản I"
  ]
}
```

## Bệnh sưng vòi ở tu hài

```json
{
  "id": "sung-voi-tu-hai",
  "name": "Bệnh sưng vòi ở tu hài",
  "agent": "Ký sinh trùng Perkinsus spp. và vi khuẩn Vibrio spp.",
  "group": "Ký sinh trùng",
  "species": [
    "tu-hai"
  ],
  "severity": "Rất nguy hiểm",
  "summary": "Dịch sưng vòi năm 2012 ở Vân Đồn ảnh hưởng hơn 800 hộ, thiệt hại gần 1.000 tỷ đồng; tu hài chết hàng loạt.",
  "symptoms": [
    "Vòi tu hài sưng to, mọng nước, không co rút được",
    "Vòi có vết loét, đổi màu",
    "Tu hài ngoi lên mặt đáy, không vùi được",
    "Chết hàng loạt"
  ],
  "causes": [
    "Giống không rõ nguồn gốc, nhập tiểu ngạch",
    "Độ mặn thay đổi lớn",
    "Mật độ dày, đáy ô nhiễm"
  ],
  "protocol": [
    "Báo ngay cơ quan thú y để lấy mẫu xét nghiệm.",
    "Thu hoạch sớm con còn khoẻ nếu dịch lan.",
    "Vớt bỏ con chết, không xả ra vùng nuôi."
  ],
  "prevention": [
    "Chỉ dùng giống có kiểm dịch",
    "Theo dõi độ mặn, tránh mùa mưa lũ",
    "Nuôi mật độ vừa phải, vệ sinh đáy"
  ],
  "productIds": [],
  "sources": [
    "VnExpress — Tu hài chết hàng loạt (Trung tâm Chẩn đoán thú y Trung ương xác định Perkinsus, Vibrio)",
    "Nghiên cứu vai trò độ mặn với bệnh sưng vòi tu hài (nsti.vista.gov.vn)"
  ]
}
```

## Bệnh tuột nhớt ở lươn

```json
{
  "id": "tuot-nhot-luon",
  "name": "Bệnh tuột nhớt ở lươn",
  "agent": "Môi trường xấu kết hợp vi khuẩn, ký sinh trùng ngoài da",
  "group": "Môi trường-dinh dưỡng",
  "species": [
    "luon"
  ],
  "severity": "Trung bình",
  "summary": "Lươn mất lớp nhớt bảo vệ, da khô sần, dễ nhiễm khuẩn thứ phát; hay gặp ở lươn giống.",
  "symptoms": [
    "Lớp nhớt trên thân tuột thành mảng, da khô, sần",
    "Da có vệt trắng đục hoặc đỏ",
    "Lươn bỏ ăn, nằm ngửa hoặc bò lên thành bể",
    "Chết rải rác"
  ],
  "causes": [
    "Nước bể bẩn, nhiều thức ăn thừa",
    "Sốc nhiệt, pH thay đổi",
    "Vận chuyển, san thưa làm xây xước"
  ],
  "protocol": [
    "Thay nước sạch, vớt thức ăn thừa.",
    "Giảm cho ăn, bổ sung vitamin C.",
    "Tách lươn bệnh; nếu có loét, nhờ cán bộ thú y tư vấn.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Thay nước định kỳ, không cho ăn dư",
    "Che mát bể, tránh sốc nhiệt",
    "Thao tác nhẹ khi san thưa"
  ],
  "productIds": [
    "vitamin-c-25",
    "men-vi-sinh-nuoc"
  ],
  "sources": [
    "Tổng hợp bệnh lươn giống — tài liệu Trường ĐH An Giang (apps.agu.edu.vn)"
  ]
}
```

## Bệnh nấm thuỷ mi ở lươn

```json
{
  "id": "nam-thuy-mi-luon",
  "name": "Bệnh nấm thuỷ mi ở lươn",
  "agent": "Nấm Saprolegnia, Achlya",
  "group": "Nấm",
  "species": [
    "luon"
  ],
  "severity": "Trung bình",
  "summary": "Nấm mọc thành búi bông trắng tại vết thương, hay gặp khi nước lạnh và lươn bị xây xước.",
  "symptoms": [
    "Búi sợi trắng như bông gòn trên thân, đầu hoặc đuôi",
    "Vùng nấm bám có vết loét bên dưới",
    "Lươn bơi yếu, bỏ ăn",
    "Chết rải rác"
  ],
  "causes": [
    "Nhiệt độ thấp, mưa lạnh kéo dài",
    "Lươn bị xây xước",
    "Nước bẩn, nhiều chất hữu cơ"
  ],
  "protocol": [
    "Vớt lươn bệnh, thay nước sạch.",
    "Tắm sát trùng theo hướng dẫn kỹ thuật (không dùng xanh malachite).",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Hạn chế xây xước",
    "Giữ nước sạch, che chắn khi trời lạnh",
    "Bổ sung vitamin C mùa lạnh"
  ],
  "productIds": [
    "iodine-90",
    "vitamin-c-25"
  ],
  "sources": [
    "Tổng hợp bệnh lươn giống — tài liệu Trường ĐH An Giang (apps.agu.edu.vn)"
  ]
}
```

## Bệnh phù đầu ở lươn

```json
{
  "id": "phu-dau-luon",
  "name": "Bệnh phù đầu ở lươn",
  "agent": "Vi khuẩn (Aeromonas spp.) kết hợp môi trường xấu",
  "group": "Vi khuẩn",
  "species": [
    "luon"
  ],
  "severity": "Nguy hiểm",
  "summary": "Một trong các bệnh hay gặp nhất ở lươn giống: đầu sưng phù, lươn chết nhanh.",
  "symptoms": [
    "Vùng đầu, hàm sưng to, căng bóng",
    "Miệng có thể xuất huyết đỏ",
    "Lươn ngóc đầu lên mặt nước, bơi yếu",
    "Chết rải rác rồi tăng nhanh"
  ],
  "causes": [
    "Nước bẩn, thức ăn tươi sống ôi",
    "Mật độ dày",
    "Vi khuẩn Aeromonas"
  ],
  "protocol": [
    "Thay nước, giảm thức ăn, vớt lươn chết.",
    "Gửi mẫu xét nghiệm trước khi dùng kháng sinh được phép.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Thức ăn tươi sạch, không dư",
    "Mật độ phù hợp, vệ sinh bể",
    "Bổ sung vitamin C, men tiêu hoá"
  ],
  "productIds": [
    "vitamin-c-25",
    "men-tieu-hoa"
  ],
  "sources": [
    "Tổng hợp bệnh lươn giống — tài liệu Trường ĐH An Giang (apps.agu.edu.vn)"
  ]
}
```

## Bệnh ký sinh trùng ngoài da ở nòng nọc, ếch giống (trùng bánh xe, trùng lông)

```json
{
  "id": "trung-bam-da-nong-noc-ech",
  "name": "Bệnh ký sinh trùng ngoài da ở nòng nọc, ếch giống (trùng bánh xe, trùng lông)",
  "agent": "Ký sinh trùng Trichodina và các loài trùng lông",
  "group": "Ký sinh trùng",
  "species": [
    "ech"
  ],
  "severity": "Trung bình",
  "summary": "Trùng bám da, mang nòng nọc làm nòng nọc nổi đầu, chậm biến thái và hao hụt cao.",
  "symptoms": [
    "Nòng nọc nổi đầu, tụ thành đám ở mặt nước",
    "Da có lớp nhớt trắng đục",
    "Nòng nọc gầy, chậm mọc chân",
    "Hao hụt dần mỗi ngày"
  ],
  "causes": [
    "Mật độ nòng nọc dày",
    "Nước bể bẩn, ít thay",
    "Thức ăn thừa"
  ],
  "protocol": [
    "Thay nước sạch, giảm mật độ.",
    "Tắm hoặc xử lý nước theo hướng dẫn kỹ thuật, dùng thuốc diệt ký sinh được phép.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Thay nước thường xuyên",
    "Ương mật độ phù hợp",
    "Vệ sinh bể trước mỗi đợt"
  ],
  "productIds": [
    "diet-ky-sinh",
    "men-vi-sinh-nuoc"
  ],
  "sources": [
    "Nghiên cứu ký sinh trùng và vi khuẩn trên ếch trương bụng tại Đồng Tháp (ctujsvn.ctu.edu.vn/article/view/4528)"
  ]
}
```

## Bệnh còi xương, cong xương sống ở ếch

```json
{
  "id": "coi-xuong-ech",
  "name": "Bệnh còi xương, cong xương sống ở ếch",
  "agent": "Thiếu canxi, vitamin D, khoáng trong thức ăn",
  "group": "Môi trường-dinh dưỡng",
  "species": [
    "ech"
  ],
  "severity": "Trung bình",
  "summary": "Ếch nuôi bằng thức ăn thiếu khoáng chậm lớn, xương mềm, chân yếu, cong cột sống.",
  "symptoms": [
    "Chân sau yếu, nhảy kém, đi lết",
    "Cột sống cong, thân dị dạng",
    "Ếch gầy, đầu to so với thân",
    "Chậm lớn, không đều cỡ"
  ],
  "causes": [
    "Thức ăn thiếu canxi, phốt pho, vitamin D",
    "Nuôi trong bóng râm hoàn toàn",
    "Mật độ quá dày"
  ],
  "protocol": [
    "Bổ sung khoáng, vitamin vào thức ăn.",
    "Loại bỏ ếch dị dạng nặng.",
    "Kiểm tra lại công thức thức ăn với nhà cung cấp."
  ],
  "prevention": [
    "Dùng thức ăn công nghiệp đạt chất lượng",
    "Bổ sung khoáng định kỳ",
    "Có ánh sáng tự nhiên cho khu nuôi"
  ],
  "productIds": [
    "khoang-an",
    "vitamin-c-25"
  ],
  "sources": [
    "Tài liệu kỹ thuật nuôi ếch thương phẩm — khuyến nông các tỉnh ĐBSCL"
  ]
}
```

## Bệnh bã đậu, lở loét ở ba ba

```json
{
  "id": "ba-dau-lo-loet-ba-ba",
  "name": "Bệnh bã đậu, lở loét ở ba ba",
  "agent": "Vi khuẩn, nấm kết hợp môi trường bẩn",
  "group": "Vi khuẩn",
  "species": [
    "ba-ba"
  ],
  "severity": "Nguy hiểm",
  "summary": "Bệnh hay gặp ở ba ba da trơn nuôi: vết loét xuất huyết hoặc kén trắng như bã đậu trên da và mai.",
  "symptoms": [
    "Vết loét xuất huyết hoặc cục trắng như bã đậu ở đầu, cổ, chân, mép mai",
    "Mai mềm, lõm hoặc thối ở rìa",
    "Mắt đỏ xuất huyết, móng chân cụt",
    "Ba ba kém ăn, gầy yếu, chết"
  ],
  "causes": [
    "Nước bể bẩn, đáy bùn ô nhiễm",
    "Ba ba cắn nhau, xây xước",
    "Mật độ dày, thức ăn ôi"
  ],
  "protocol": [
    "Tách con bệnh, nuôi trong nước sạch.",
    "Rửa vết thương bằng dung dịch sát trùng loãng theo hướng dẫn thú y.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Giữ nước sạch, thay nước định kỳ",
    "Phân cỡ để tránh cắn nhau",
    "Có chỗ phơi nắng, nền sạch"
  ],
  "productIds": [
    "iodine-90",
    "vitamin-c-25"
  ],
  "sources": [
    "Nghiên cứu bệnh bã đậu ở ba ba da trơn tại Nam Định (vjs.ac.vn/index.php/vjbt/article/download/15681/385083/411806)"
  ]
}
```

## Bệnh đỏ cổ, sưng cổ ở ba ba

```json
{
  "id": "do-co-sung-co-ba-ba",
  "name": "Bệnh đỏ cổ, sưng cổ ở ba ba",
  "agent": "Vi khuẩn Aeromonas spp. (nghi ngờ), môi trường bẩn",
  "group": "Vi khuẩn",
  "species": [
    "ba-ba"
  ],
  "severity": "Rất nguy hiểm",
  "summary": "Cổ ba ba sưng đỏ, xuất huyết, ba ba bỏ ăn và chết nhanh, hay gặp khi giao mùa.",
  "symptoms": [
    "Cổ sưng to, da cổ đỏ, xuất huyết",
    "Mặt bụng có đốm đỏ",
    "Ba ba lờ đờ, bò lên bờ, không chịu xuống nước",
    "Chết nhanh trong vài ngày"
  ],
  "causes": [
    "Thời tiết giao mùa, nhiệt độ thay đổi",
    "Nước bẩn, mật độ dày",
    "Thức ăn ôi thiu"
  ],
  "protocol": [
    "Tách con bệnh, thay nước sạch.",
    "Gửi mẫu xét nghiệm trước khi dùng kháng sinh.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Vệ sinh ao, thay nước định kỳ",
    "Thức ăn tươi sạch",
    "Bổ sung vitamin C khi giao mùa"
  ],
  "productIds": [
    "vitamin-c-25",
    "iodine-90"
  ],
  "sources": [
    "Hong Kong AFCD — Good Aquaculture Practices: Disease (GAP4)"
  ]
}
```


# Phần Claude bổ sung lần 2

## Bệnh đỏ thân ở tôm hùm nuôi lồng

```json
{
  "id": "do-than-tom-hum",
  "name": "Bệnh đỏ thân ở tôm hùm nuôi lồng",
  "agent": "Vi khuẩn Vibrio alginolyticus",
  "group": "Vi khuẩn",
  "species": [
    "tom-hum"
  ],
  "severity": "Rất nguy hiểm",
  "summary": "Bệnh phổ biến ở tôm hùm bông nuôi lồng miền Trung, bùng phát khi nắng nóng hoặc nhiệt độ thay đổi, gây chết hàng loạt.",
  "symptoms": [
    "Vỏ và chân tôm chuyển đỏ hồng bất thường",
    "Tôm bỏ ăn, nằm yên một góc lồng",
    "Phản xạ chậm, càng râu yếu",
    "Chết rải rác rồi tăng nhanh"
  ],
  "causes": [
    "Nắng nóng, nhiệt độ nước biến động",
    "Lồng nuôi dày, vệ sinh vùng nuôi kém",
    "Thức ăn tươi (cá tạp) ôi, dư thừa"
  ],
  "protocol": [
    "Điều chỉnh khẩu phần, giảm ăn khoảng 30% khi nhiệt độ dưới 26°C và hạ độ sâu lồng theo quy trình khuyến nông.",
    "Bổ sung men tiêu hoá, vitamin C, chế phẩm sinh học vào thức ăn.",
    "Vớt tôm chết, vệ sinh lồng.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Giảm mật độ lồng, giữ khoảng cách giữa các lồng",
    "Thức ăn tươi sạch, không cho dư",
    "Bổ sung beta-glucan nâng sức đề kháng mùa nóng"
  ],
  "productIds": [
    "vitamin-c-25",
    "men-tieu-hoa",
    "beta-glucan"
  ],
  "sources": [
    "Quy trình kiểm soát bệnh đỏ thân tôm hùm — Trung tâm Khuyến nông Quốc gia (khuyennongvn.gov.vn/.../dothan-tomhum-quytrinh.pdf)",
    "Báo Nông nghiệp — Tuân thủ phác đồ điều trị bệnh trên tôm hùm"
  ]
}
```

## Bệnh sữa ở tôm hùm

```json
{
  "id": "benh-sua-tom-hum",
  "name": "Bệnh sữa ở tôm hùm",
  "agent": "Vi khuẩn dạng Rickettsia (RLB)",
  "group": "Vi khuẩn",
  "species": [
    "tom-hum"
  ],
  "severity": "Rất nguy hiểm",
  "summary": "Thịt và dịch trong cơ thể tôm hùm chuyển trắng đục như sữa, tôm chết rải rác kéo dài, gây thiệt hại lớn ở Khánh Hoà, Phú Yên.",
  "symptoms": [
    "Bụng tôm trắng đục, cắt đốt đuôi thấy dịch trắng như sữa",
    "Tôm bỏ ăn, yếu, ít hoạt động",
    "Vỏ mờ đục, tôm chậm lột xác",
    "Chết rải rác kéo dài"
  ],
  "causes": [
    "Giống nhiễm RLB",
    "Nhiệt độ cao, mật độ dày",
    "Môi trường vùng nuôi ô nhiễm"
  ],
  "protocol": [
    "Theo quy trình khuyến nông: bổ sung chế phẩm sinh học, khoáng vào thức ăn và theo dõi chặt nhiệt độ, chất lượng nước.",
    "Tách, huỷ tôm bệnh nặng; không vứt xác xuống vùng nuôi.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Chọn giống không nhiễm RLB",
    "Nuôi mật độ thưa, vệ sinh lồng",
    "Theo dõi môi trường mùa nóng"
  ],
  "productIds": [
    "khoang-an",
    "beta-glucan",
    "vitamin-c-25"
  ],
  "sources": [
    "Quy trình kiểm soát bệnh sữa tôm hùm (RLB) — Trung tâm Khuyến nông Quốc gia (khuyennongvn.gov.vn/.../quytrinh-benhsua-tomhum-rlb.pdf)"
  ]
}
```

## Bệnh đen mang ở tôm hùm

```json
{
  "id": "den-mang-tom-hum",
  "name": "Bệnh đen mang ở tôm hùm",
  "agent": "Nấm Fusarium sp. bám tơ mang, kết hợp vi khuẩn",
  "group": "Nấm",
  "species": [
    "tom-hum"
  ],
  "severity": "Nguy hiểm",
  "summary": "Mang tôm hùm chuyển đen do nấm, tôm khó thở và chết; rất khó điều trị khi tôm đã yếu.",
  "symptoms": [
    "Mang chuyển nâu rồi đen, nhìn rõ khi lật vỏ đầu ngực",
    "Tôm thở yếu, bám thành lồng",
    "Giảm ăn, chậm chạp",
    "Chết rải rác"
  ],
  "causes": [
    "Nước vùng nuôi bẩn, lồng dày",
    "Nắng nóng làm tôm giảm sức đề kháng",
    "Vết thương ở mang"
  ],
  "protocol": [
    "Phát hiện sớm khi tôm còn ăn; vệ sinh, di dời lồng tới nơi nước thông thoáng.",
    "Bổ sung beta-glucan, vitamin C.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Giảm mật độ lồng",
    "Vệ sinh lồng, thay lưới định kỳ",
    "Theo dõi mang tôm vào mùa nóng"
  ],
  "productIds": [
    "beta-glucan",
    "vitamin-c-25"
  ],
  "sources": [
    "Tuổi Trẻ — Tôm hùm chết hàng loạt vì dịch bệnh",
    "Báo Nông nghiệp — Tuân thủ phác đồ điều trị bệnh trên tôm hùm"
  ]
}
```

## Bệnh giun đầu gai đường ruột ở cá bớp

```json
{
  "id": "giun-dau-gai-ruot-ca-bop",
  "name": "Bệnh giun đầu gai đường ruột ở cá bớp",
  "agent": "Giun đầu gai Leptorhynchoides sp.",
  "group": "Ký sinh trùng",
  "species": [
    "ca-bop"
  ],
  "severity": "Trung bình",
  "summary": "Giun đầu gai bám thành ruột cá bớp nuôi lồng với tỷ lệ nhiễm rất cao (tới 95%), làm cá chậm lớn, gầy.",
  "symptoms": [
    "Cá gầy, chậm lớn dù ăn bình thường",
    "Bụng hơi chướng, phân bất thường",
    "Mổ thấy nhiều giun nhỏ bám chặt thành ruột",
    "Ruột viêm đỏ ở chỗ giun bám"
  ],
  "causes": [
    "Cho ăn cá tạp sống mang ấu trùng",
    "Nuôi lâu ở cùng vùng nước",
    "Không tẩy giun định kỳ"
  ],
  "protocol": [
    "Kiểm tra ruột cá chết/cá mẫu để xác định.",
    "Tẩy ký sinh đường ruột theo hướng dẫn thú y.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Hạn chế cá tạp tươi sống, ưu tiên thức ăn công nghiệp",
    "Kiểm tra ký sinh định kỳ",
    "Luân phiên vị trí lồng"
  ],
  "productIds": [
    "diet-ky-sinh"
  ],
  "sources": [
    "Nghiên cứu ký sinh trùng trên cá bớp nuôi lồng tại Kiên Giang — Tạp chí Khoa học ĐH Cần Thơ 2017 (doaj.org/article/0e201f4e761d4ecbb4171af64d4d2d72)"
  ]
}
```

## Ngộ độc thuốc bảo vệ thực vật ở tôm, cá

```json
{
  "id": "ngo-doc-thuoc-bao-ve-thuc-vat",
  "name": "Ngộ độc thuốc bảo vệ thực vật ở tôm, cá",
  "agent": "Thuốc trừ sâu nhóm lân hữu cơ, carbamate, cúc tổng hợp trôi từ ruộng vào ao",
  "group": "Môi trường",
  "species": [
    "tom-the",
    "tom-su",
    "tom-cang-xanh",
    "ca-tra",
    "ca-ro-phi",
    "ca-dieu-hong",
    "ca-chep",
    "tram-co",
    "ca-me",
    "ca-loc",
    "ca-tre",
    "ca-keo",
    "luon",
    "ech",
    "oc-buou"
  ],
  "severity": "Rất nguy hiểm",
  "summary": "Nước ruộng có thuốc trừ sâu chảy vào ao làm tôm cá chết nhanh, đồng loạt, thường sau đợt phun thuốc hoặc mưa lớn ở vùng lúa.",
  "symptoms": [
    "Cá bơi loạng choạng, mất định hướng, xoay tròn, lật bụng",
    "Cá cong mình, giật lùi, chúi đầu",
    "Tôm búng nhảy lên bờ, co quắp",
    "Chết đồng loạt nhiều loài trong ao, ngay sau khi lấy nước hoặc mưa"
  ],
  "causes": [
    "Lấy nước từ kênh sau đợt phun thuốc trên ruộng",
    "Nước mưa rửa trôi thuốc từ ruộng, vườn",
    "Rửa bình phun gần nguồn nước ao"
  ],
  "protocol": [
    "Ngừng lấy nước ngay; thay nước sạch từ nguồn an toàn nếu có.",
    "Tăng sục khí, ngưng cho ăn.",
    "Rải than hoạt tính/zeolite theo hướng dẫn kỹ thuật; báo cán bộ thú y để lấy mẫu nước."
  ],
  "prevention": [
    "Không lấy nước kênh trong mùa phun thuốc",
    "Có ao lắng xử lý nước trước khi cấp",
    "Đắp bờ cao ngăn nước ruộng tràn vào"
  ],
  "productIds": [
    "zeolite-hat",
    "oxy-vien",
    "vitamin-c-25"
  ],
  "sources": [
    "Các nghiên cứu độc tính thuốc BVTV trên cá, tôm — Tạp chí Khoa học ĐH Cần Thơ (ctujsvn.ctu.edu.vn/.../download/5042/4452)"
  ]
}
```

## Ngộ độc, sốc do hoá chất xử lý ao quá liều

```json
{
  "id": "ngo-doc-hoa-chat-xu-ly-ao",
  "name": "Ngộ độc, sốc do hoá chất xử lý ao quá liều",
  "agent": "Quá liều chlorine, formalin, vôi, thuốc tím, BKC",
  "group": "Môi trường",
  "species": [
    "tom-the",
    "tom-su",
    "tom-cang-xanh",
    "ca-tra",
    "ca-ro-phi",
    "ca-dieu-hong",
    "ca-chep",
    "tram-co",
    "ca-loc",
    "cua-bien",
    "oc-buou",
    "ech",
    "luon"
  ],
  "severity": "Nguy hiểm",
  "summary": "Dùng hoá chất sát trùng sai liều hoặc khi trời nắng gắt làm tôm cá sốc, ngạt, chết trong vài giờ sau khi xử lý.",
  "symptoms": [
    "Tôm cá nổi đầu, bơi hỗn loạn ngay sau khi tạt hoá chất",
    "Mang tôm cá nhợt hoặc tổn thương",
    "Tảo chết đột ngột, nước đổi màu, oxy tụt",
    "Chết nhanh trong 2–12 giờ"
  ],
  "causes": [
    "Tính sai thể tích ao, tạt quá liều",
    "Xử lý lúc nắng nóng hoặc khi oxy thấp",
    "Trộn nhiều hoá chất cùng lúc"
  ],
  "protocol": [
    "Thay nước ngay nếu được, tăng sục khí tối đa.",
    "Ngưng cho ăn, ngưng mọi hoá chất khác.",
    "Sau khi ổn định, cấy lại men vi sinh."
  ],
  "prevention": [
    "Đo diện tích, độ sâu để tính đúng thể tích",
    "Xử lý vào sáng sớm hoặc chiều mát, chạy quạt khí",
    "Đọc kỹ nhãn, không trộn hoá chất tuỳ tiện"
  ],
  "productIds": [
    "oxy-vien",
    "men-vi-sinh-nuoc",
    "vitamin-c-25"
  ],
  "sources": [
    "Hướng dẫn sử dụng hoá chất trong nuôi trồng thuỷ sản — Khuyến nông Quốc gia"
  ]
}
```

## Bệnh giun sán, ký sinh đường ruột ở ba ba

```json
{
  "id": "ky-sinh-duong-ruot-ba-ba",
  "name": "Bệnh giun sán, ký sinh đường ruột ở ba ba",
  "agent": "Giun tròn, nguyên sinh động vật đường ruột",
  "group": "Ký sinh trùng",
  "species": [
    "ba-ba"
  ],
  "severity": "Trung bình",
  "summary": "Ký sinh đường ruột rất phổ biến ở ba ba, rùa nuôi; nhiễm nặng gây tiêu chảy, sụt cân.",
  "symptoms": [
    "Ba ba gầy, mai lép dù vẫn ăn",
    "Phân lỏng, có nhớt",
    "Chậm lớn, không đều cỡ",
    "Có thể thấy giun trong phân"
  ],
  "causes": [
    "Thức ăn tươi sống mang ấu trùng",
    "Ao nuôi lâu năm không cải tạo",
    "Mật độ dày"
  ],
  "protocol": [
    "Tẩy giun theo hướng dẫn thú y.",
    "Vệ sinh ao, thay nước.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Cải tạo ao giữa các vụ",
    "Thức ăn sạch, nấu chín cá tạp nếu có thể",
    "Tẩy giun định kỳ"
  ],
  "productIds": [
    "diet-ky-sinh"
  ],
  "sources": [
    "VCA Animal Hospitals — Common Diseases of Aquatic Turtles"
  ]
}
```

## Bệnh sưng mắt, viêm đường hô hấp ở ba ba

```json
{
  "id": "sung-mat-ho-hap-ba-ba",
  "name": "Bệnh sưng mắt, viêm đường hô hấp ở ba ba",
  "agent": "Thiếu vitamin A, nhiễm khuẩn khi nhiệt độ thấp",
  "group": "Môi trường-dinh dưỡng",
  "species": [
    "ba-ba"
  ],
  "severity": "Trung bình",
  "summary": "Ba ba thiếu vitamin A hoặc bị lạnh dễ sưng mí mắt và viêm đường hô hấp, bỏ ăn, nổi nghiêng trên mặt nước.",
  "symptoms": [
    "Mí mắt sưng húp, mắt nhắm không mở",
    "Chảy nước mũi, thở há miệng",
    "Bơi nghiêng hoặc nổi lệch một bên",
    "Bỏ ăn, lờ đờ"
  ],
  "causes": [
    "Thức ăn thiếu vitamin A",
    "Nhiệt độ thấp, giao mùa",
    "Nước bẩn"
  ],
  "protocol": [
    "Bổ sung vitamin vào thức ăn; giữ ấm khu nuôi.",
    "Tách con bệnh nặng, nhờ thú y khám.",
    "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành."
  ],
  "prevention": [
    "Thức ăn đa dạng, đủ vitamin",
    "Che chắn khi trời lạnh",
    "Giữ nước sạch"
  ],
  "productIds": [
    "vitamin-c-25"
  ],
  "sources": [
    "VCA Animal Hospitals — Common Diseases of Aquatic Turtles",
    "MSD Veterinary Manual — Turtles"
  ]
}
```

## Cua chết do độ mặn thấp và nắng nóng (sốc môi trường ở cua)

```json
{
  "id": "chet-mua-man-thap-cua-bien",
  "name": "Cua chết do độ mặn thấp và nắng nóng (sốc môi trường ở cua)",
  "agent": "Độ mặn giảm đột ngột mùa mưa, nhiệt độ cao mùa nắng",
  "group": "Môi trường",
  "species": [
    "cua-bien"
  ],
  "severity": "Nguy hiểm",
  "summary": "Cua nuôi ao chết nhiều vào mùa nắng nóng hoặc mùa mưa khi độ mặn xuống thấp; cua đang lột dễ rụng càng chân và chết.",
  "symptoms": [
    "Cua bò lên bờ, bám cống, không xuống nước",
    "Cua lột xác dở dang, rụng càng, chân",
    "Cua yếu, phản xạ chậm sau mưa lớn",
    "Chết rải rác tăng sau đợt mưa hoặc nắng gắt"
  ],
  "causes": [
    "Mưa lớn làm độ mặn giảm đột ngột",
    "Ao nông, nước nóng mùa khô",
    "Thiếu nơi trú ẩn khi lột xác"
  ],
  "protocol": [
    "Tháo bớt nước mặt sau mưa, bổ sung nước mặn nếu được.",
    "Bón vôi, khoáng ổn định pH, kiềm.",
    "Tăng độ sâu nước, che mát một phần ao."
  ],
  "prevention": [
    "Giữ mực nước sâu, có mương bao",
    "Có nơi trú ẩn (ống, chà) cho cua lột",
    "Theo dõi độ mặn sau mưa"
  ],
  "productIds": [
    "voi-dolomite",
    "khoang-tat"
  ],
  "sources": [
    "Nguyên lý và kỹ thuật nuôi cua biển — Trường ĐH Cần Thơ (sdmd2045.ctu.edu.vn)"
  ]
}
```

