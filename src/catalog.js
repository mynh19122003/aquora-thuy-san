// Danh mục bệnh và sản phẩm. Phác đồ điều trị được biên soạn sẵn (không do AI tự sinh)
// để đảm bảo khuyến nghị thuốc nhất quán và có kiểm soát. Nội dung cần được kỹ sư
// thuỷ sản / bác sĩ thú y của doanh nghiệp rà soát trước khi đưa vào vận hành.

export const SPECIES = {
  "tom-the": "Tôm thẻ chân trắng",
  "tom-su": "Tôm sú",
  "tom-cang-xanh": "Tôm càng xanh",
  "tom-hum-bong": "Tôm hùm bông",
  "ca-tra": "Cá tra",
  "ca-ro-phi": "Cá rô phi",
  "ca-chep": "Cá chép",
  "tram-co": "Cá trắm cỏ",
  "tram-den": "Cá trắm đen",
  "ca-loc": "Cá lóc",
  "ca-tre": "Cá trê",
  "ca-me": "Cá mè (mè trắng, mè hoa)",
  "ca-dieu-hong": "Cá điêu hồng",
  "ca-ro-dong": "Cá rô đồng",
  "ca-bong-tuong": "Cá bống tượng",
  "ca-chinh": "Cá chình",
  "ca-sac-ran": "Cá sặc rằn",
  "ca-mu": "Cá mú",
  "ca-chem": "Cá chẽm (vược)",
  "ca-bop": "Cá bớp",
  "ca-keo": "Cá kèo",
  "ca-chim-vay-vang": "Cá chim vây vàng",
  "oc-buou": "Ốc bươu, ốc nhồi",
  "oc-huong": "Ốc hương",
  "ech": "Ếch",
  "cua-bien": "Cua biển",
  luon: "Lươn đồng",
  "ngheu-so": "Nghêu, sò huyết",
  hau: "Hàu",
  "tu-hai": "Tu hài",
  "ba-ba": "Ba ba",
};

// Nhóm lớn hiển thị trên web và app. Nhóm chưa có loài nào sẽ được bổ sung khi có nội dung chuyên môn.
export const GROUPS = [
  {
    id: "ca",
    name: "Cá",
    subgroups: [
      {
        id: "ca-nuoc-ngot",
        name: "Cá nước ngọt",
        species: [
          "ca-tra", "ca-ro-phi", "ca-chep", "tram-co", "ca-loc", "ca-tre", "ca-me", "ca-dieu-hong",
          "tram-den", "ca-ro-dong", "ca-bong-tuong", "ca-chinh", "ca-sac-ran",
        ],
      },
      { id: "ca-nuoc-man", name: "Cá biển, cá nước lợ", species: ["ca-mu", "ca-chem", "ca-bop", "ca-keo", "ca-chim-vay-vang"] },
    ],
  },
  { id: "tom", name: "Tôm", subgroups: [{ id: "tom", name: "Tôm", species: ["tom-the", "tom-su", "tom-cang-xanh", "tom-hum-bong"] }] },
  { id: "oc", name: "Ốc", subgroups: [{ id: "oc", name: "Ốc", species: ["oc-buou", "oc-huong"] }] },
  { id: "ech", name: "Ếch", subgroups: [{ id: "ech", name: "Ếch", species: ["ech"] }] },
  { id: "cua", name: "Cua", subgroups: [{ id: "cua", name: "Cua", species: ["cua-bien"] }] },
  { id: "luon", name: "Lươn", subgroups: [{ id: "luon", name: "Lươn đồng", species: ["luon"] }] },
  {
    id: "nhuyen-the",
    name: "Nhuyễn thể hai mảnh vỏ",
    subgroups: [
      { id: "ngheu-so", name: "Nghêu, sò huyết", species: ["ngheu-so"] },
      { id: "hau", name: "Hàu", species: ["hau"] },
      { id: "tu-hai", name: "Tu hài", species: ["tu-hai"] },
    ],
  },
  { id: "bo-sat", name: "Bò sát", subgroups: [{ id: "ba-ba", name: "Ba ba", species: ["ba-ba"] }] },
];

// Sản phẩm mang thương hiệu là tên miền của website — đặt BRAND_DOMAIN khi có tên miền chính thức.
export const BRAND = process.env.BRAND_DOMAIN || "aquora.vn";

export const diseases = [
  {
    id: "dom-trang",
    name: "Bệnh đốm trắng",
    agent: "Virus WSSV (White Spot Syndrome Virus)",
    group: "Virus",
    species: ["tom-the", "tom-su"],
    severity: "Rất nguy hiểm",
    summary:
      "Bệnh do virus, lây lan nhanh, có thể gây chết 80–100% đàn trong 3–10 ngày. Chưa có thuốc đặc trị — trọng tâm là phát hiện sớm và kiểm soát.",
    symptoms: [
      "Đốm trắng tròn 0,5–2 mm dưới vỏ, rõ nhất ở vỏ đầu ngực và đốt bụng",
      "Tôm bỏ ăn đột ngột, bơi lờ đờ sát bờ hoặc mặt nước",
      "Thân có thể chuyển hồng hoặc đỏ nhạt",
      "Chết rải rác rồi tăng nhanh sau 2–3 ngày",
    ],
    causes: [
      "Con giống mang mầm bệnh",
      "Giáp xác hoang dã, cua, còng vào ao",
      "Nhiệt độ dao động mạnh, mưa lớn làm sốc môi trường",
    ],
    protocol: [
      "Ngưng cho ăn 1–2 ngày, tuyệt đối không xả nước ao bệnh ra môi trường chung.",
      "Lấy mẫu gửi xét nghiệm PCR để xác định chắc chắn.",
      "Nếu tôm đủ cỡ: thu hoạch sớm. Nếu nhiễm nặng: xử lý chlorine 30 ppm toàn ao trước khi xả.",
      "Ao chưa nhiễm lân cận: tăng sục khí, ổn định pH và kiềm, sát trùng nước bằng Iodine.",
      "Bổ sung Vitamin C và Beta-glucan vào thức ăn để tăng sức đề kháng cho ao chưa nhiễm.",
    ],
    prevention: [
      "Chọn giống sạch bệnh, có giấy xét nghiệm PCR âm tính WSSV",
      "Rào lưới chắn giáp xác, cua còng quanh ao",
      "Duy trì kiềm 120–180 mg/L, hạn chế dao động nhiệt độ",
    ],
    productIds: ["iodine-90", "vitamin-c-25", "beta-glucan", "chlorine-70"],
  },
  {
    id: "hoai-tu-gan-tuy",
    name: "Hoại tử gan tuỵ cấp (EMS/AHPND)",
    agent: "Vi khuẩn Vibrio parahaemolyticus mang gen độc lực",
    group: "Vi khuẩn",
    species: ["tom-the", "tom-su"],
    severity: "Rất nguy hiểm",
    summary:
      "Thường xảy ra 10–45 ngày sau thả giống. Gan tuỵ teo, nhạt màu; tôm chết hàng loạt dưới đáy ao.",
    symptoms: [
      "Gan tuỵ teo nhỏ, nhạt màu hoặc trắng, khó vỡ khi bóp",
      "Ruột rỗng hoặc đứt khúc, tôm chậm lớn",
      "Vỏ mềm, màu sắc nhợt nhạt",
      "Tôm chết chìm đáy, tập trung ở giai đoạn đầu vụ",
    ],
    causes: [
      "Mật độ Vibrio cao do đáy ao nhiều chất hữu cơ",
      "Cho ăn dư thừa, thức ăn kém chất lượng",
      "Con giống yếu, không được kiểm dịch",
    ],
    protocol: [
      "Giảm 30–50% lượng thức ăn trong 3–5 ngày.",
      "Diệt khuẩn nước bằng Iodine 1 lít/1.500–2.000 m³, tạt vào buổi tối.",
      "Sau 48 giờ, cấy lại men vi sinh xử lý nước và đáy để cạnh tranh với Vibrio.",
      "Trộn bổ gan và men tiêu hoá vào thức ăn 7–10 ngày.",
      "Trường hợp nặng: sử dụng kháng sinh được phép theo kết quả kháng sinh đồ và hướng dẫn của cán bộ thú y, tuân thủ thời gian ngưng thuốc.",
    ],
    prevention: [
      "Xử lý đáy ao kỹ trước vụ, phơi đáy",
      "Định kỳ dùng men vi sinh 5–7 ngày/lần",
      "Kiểm tra Vibrio trong nước định kỳ (< 10³ CFU/mL)",
    ],
    productIds: ["iodine-90", "men-vi-sinh-nuoc", "bo-gan-plus", "men-tieu-hoa"],
  },
  {
    id: "phan-trang",
    name: "Bệnh phân trắng",
    agent: "Vibrio spp., vi bào tử trùng EHP, gregarine",
    group: "Vi khuẩn / ký sinh",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary:
      "Xuất hiện các sợi phân màu trắng nổi trên mặt nước và góc ao, tôm giảm ăn, chậm lớn, hao hụt kéo dài.",
    symptoms: [
      "Phân trắng nổi thành từng sợi trên mặt nước, gom ở cuối hướng gió",
      "Ruột tôm trắng đục hoặc đứt đoạn",
      "Gan tuỵ nhạt màu, tôm giảm ăn",
    ],
    causes: [
      "Nhiễm khuẩn đường ruột do thức ăn và đáy ao bẩn",
      "Ký sinh trùng EHP hoặc gregarine",
      "Tảo độc phát triển mạnh",
    ],
    protocol: [
      "Giảm 30% lượng thức ăn, vớt bỏ phân trắng nổi trên mặt nước.",
      "Diệt khuẩn bằng Iodine, sau 48 giờ cấy lại vi sinh.",
      "Trộn men tiêu hoá và bổ gan vào thức ăn liên tục 7 ngày.",
      "Xét nghiệm EHP để loại trừ nguyên nhân do vi bào tử trùng.",
    ],
    prevention: [
      "Không cho ăn dư thừa, kiểm tra nhá thường xuyên",
      "Bổ sung men tiêu hoá định kỳ",
      "Siphon đáy ao đều đặn",
    ],
    productIds: ["iodine-90", "men-tieu-hoa", "bo-gan-plus", "men-vi-sinh-day"],
  },
  {
    id: "dau-vang",
    name: "Bệnh đầu vàng",
    agent: "Virus YHV (Yellow Head Virus)",
    group: "Virus",
    species: ["tom-su", "tom-the"],
    severity: "Rất nguy hiểm",
    summary:
      "Phần đầu ngực chuyển vàng, mang vàng nhạt. Tôm ăn mạnh bất thường rồi bỏ ăn và chết nhanh.",
    symptoms: [
      "Vỏ đầu ngực và gan tuỵ có màu vàng",
      "Mang chuyển vàng nhạt hoặc nâu",
      "Tôm ăn nhiều bất thường rồi ngưng ăn đột ngột",
      "Bơi lờ đờ ở mép ao trước khi chết",
    ],
    causes: ["Con giống nhiễm virus", "Vật chủ trung gian xâm nhập", "Môi trường biến động"],
    protocol: [
      "Không có thuốc đặc trị. Lấy mẫu xét nghiệm PCR để khẳng định.",
      "Thu hoạch sớm nếu tôm đạt kích cỡ thương phẩm.",
      "Khử trùng nước ao bệnh bằng chlorine trước khi xả thải.",
      "Ao lân cận: tăng cường sát trùng nước, bổ sung Vitamin C, hạn chế thay nước.",
    ],
    prevention: ["Giống sạch bệnh có xét nghiệm PCR", "Ngăn vật chủ trung gian", "Ổn định môi trường"],
    productIds: ["chlorine-70", "iodine-90", "vitamin-c-25"],
  },
  {
    id: "mem-vo",
    name: "Bệnh mềm vỏ",
    agent: "Thiếu khoáng, pH và kiềm thấp",
    group: "Môi trường / dinh dưỡng",
    species: ["tom-the", "tom-su"],
    severity: "Trung bình",
    summary:
      "Vỏ tôm mềm, mỏng, nhăn nheo kéo dài sau khi lột. Thường gặp khi kiềm thấp hoặc sau mưa lớn.",
    symptoms: [
      "Vỏ mềm, nhăn, không cứng lại sau 2–3 ngày lột xác",
      "Tôm yếu, dễ bị con khác ăn thịt",
      "Màu vỏ nhợt, giảm sức ăn",
    ],
    causes: ["Kiềm < 80 mg/L, pH thấp", "Thiếu canxi, magie, kali", "Thay nước quá nhiều"],
    protocol: [
      "Đo kiềm và pH, nâng kiềm lên 120–180 mg/L bằng vôi Dolomite hoặc khoáng tạt.",
      "Tạt khoáng tổng hợp vào ban đêm, liên tục 3–5 ngày.",
      "Trộn khoáng ăn vào thức ăn 2 cữ/ngày.",
    ],
    prevention: ["Theo dõi kiềm 2 lần/tuần", "Bổ sung khoáng định kỳ, nhất là sau mưa"],
    productIds: ["khoang-tat", "khoang-an", "voi-dolomite"],
  },
  {
    id: "den-mang",
    name: "Bệnh đen mang",
    agent: "Đáy ao ô nhiễm, nấm, vi khuẩn",
    group: "Môi trường",
    species: ["tom-the", "tom-su"],
    severity: "Trung bình",
    summary:
      "Mang tôm chuyển nâu hoặc đen do bám chất bẩn và nhiễm khuẩn. Tôm nổi đầu vào sáng sớm vì thiếu oxy.",
    symptoms: [
      "Mang có màu nâu đến đen",
      "Tôm nổi đầu, tập trung quạt nước vào sáng sớm",
      "Giảm ăn, chậm lớn",
    ],
    causes: ["Bùn đáy tích tụ, khí độc H₂S, NH₃", "Oxy hoà tan thấp", "Nhiễm khuẩn, nấm"],
    protocol: [
      "Tăng cường quạt khí, đặc biệt từ 0–6 giờ sáng.",
      "Siphon đáy và dùng men vi sinh xử lý đáy liên tục 3 ngày.",
      "Sát trùng nước bằng Iodine, sau 48 giờ cấy lại vi sinh.",
      "Sử dụng Zeolite hấp thụ khí độc.",
    ],
    prevention: ["Siphon đáy định kỳ", "Đảm bảo oxy hoà tan ≥ 5 mg/L"],
    productIds: ["men-vi-sinh-day", "zeolite-hat", "iodine-90", "oxy-vien"],
  },
  {
    id: "dong-rong",
    name: "Bệnh đóng rong, nhớt",
    agent: "Nguyên sinh động vật Zoothamnium, Vorticella",
    group: "Ký sinh",
    species: ["tom-the", "tom-su"],
    severity: "Trung bình",
    summary:
      "Lớp nhớt, rong xanh nâu bám trên vỏ và mang tôm, làm tôm khó lột xác và khó hô hấp.",
    symptoms: [
      "Vỏ tôm phủ lớp nhớt, lông tơ màu xanh hoặc nâu",
      "Tôm khó lột xác, chậm lớn",
      "Nổi đầu vào sáng sớm khi bám nhiều ở mang",
    ],
    causes: ["Nước giàu chất hữu cơ", "Ít thay nước, tôm chậm lột"],
    protocol: [
      "Diệt ký sinh bằng Iodine hoặc chế phẩm diệt nguyên sinh động vật theo liều hướng dẫn.",
      "Kích thích tôm lột xác bằng khoáng tạt và thay 20–30% nước.",
      "Cấy vi sinh xử lý nước để giảm hữu cơ.",
    ],
    prevention: ["Kiểm soát lượng thức ăn", "Định kỳ dùng vi sinh xử lý nước"],
    productIds: ["iodine-90", "khoang-tat", "men-vi-sinh-nuoc"],
  },
  {
    id: "gan-than-mu",
    name: "Bệnh gan thận mủ",
    agent: "Vi khuẩn Edwardsiella ictaluri",
    group: "Vi khuẩn",
    species: ["ca-tra"],
    severity: "Nguy hiểm",
    summary:
      "Đốm trắng li ti trên gan, thận, lá lách. Phổ biến khi nhiệt độ nước 25–28 °C, mùa mưa lũ.",
    symptoms: [
      "Gan, thận, lá lách có nhiều đốm trắng nhỏ như mủ",
      "Cá bỏ ăn, bơi lờ đờ trên mặt nước",
      "Bên ngoài ít dấu hiệu, đôi khi xuất huyết nhẹ",
    ],
    causes: ["Nhiệt độ nước thấp và dao động", "Mật độ nuôi cao, nước ô nhiễm"],
    protocol: [
      "Giảm 50% lượng thức ăn trong thời gian điều trị.",
      "Dùng kháng sinh được phép (ví dụ Florfenicol) theo kháng sinh đồ và hướng dẫn của thú y, liên tục 5–7 ngày; tuân thủ thời gian ngưng thuốc trước thu hoạch.",
      "Sát trùng nước bằng Iodine hoặc BKC.",
      "Sau điều trị: bổ gan, Vitamin C và men tiêu hoá 7–10 ngày.",
    ],
    prevention: ["Vaccine phòng gan thận mủ cho cá giống", "Giảm mật độ vào mùa lũ"],
    productIds: ["florfenicol-10", "bkc-80", "bo-gan-plus", "vitamin-c-25"],
  },
  {
    id: "xuat-huyet",
    name: "Bệnh xuất huyết",
    agent: "Vi khuẩn Aeromonas di động, gồm Aeromonas hydrophila và Aeromonas veronii",
    group: "Vi khuẩn",
    species: ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co", "ca-dieu-hong"],
    severity: "Nguy hiểm",
    summary: "Xuất hiện các đốm đỏ, mảng xuất huyết trên thân, vây, quanh miệng và hậu môn.",
    symptoms: [
      "Đốm đỏ, mảng xuất huyết trên da, gốc vây, quanh miệng",
      "Hậu môn sưng đỏ, bụng chướng có dịch",
      "Mắt lồi, đục; vây rách",
      "Tổn thương ngoài da có thể tiến triển thành vết loét sâu, gan và thận sưng hoặc xuất huyết",
    ],
    causes: [
      "Nước ô nhiễm hữu cơ",
      "Cá bị xây xát, sốc môi trường",
    ],
    protocol: [
      "Sát trùng nước bằng BKC hoặc Iodine, 2 lần cách nhau 2 ngày.",
      "Dùng kháng sinh được phép theo kháng sinh đồ và hướng dẫn của thú y, 5–7 ngày.",
      "Bổ sung Vitamin C và Beta-glucan để phục hồi.",
    ],
    prevention: [
      "Hạn chế xây xát khi đánh bắt, vận chuyển",
      "Quản lý chất lượng nước ổn định",
    ],
    productIds: ["bkc-80", "florfenicol-10", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "trung-banh-xe",
    name: "Bệnh trùng bánh xe",
    agent: "Ký sinh trùng Trichodina",
    group: "Ký sinh",
    species: ["ca-tra", "ca-ro-phi"],
    severity: "Trung bình",
    summary: "Ký sinh trên da và mang, làm cá tiết nhiều nhớt, mang nhợt, cá cọ mình vào thành ao.",
    symptoms: [
      "Da có lớp nhớt trắng đục, mất màu sáng bóng",
      "Cá cọ mình vào thành ao, bơi giật cục",
      "Mang nhợt, nhiều nhớt; cá nổi đầu",
    ],
    causes: ["Mật độ cao, nước bẩn", "Giao mùa, nhiệt độ thấp"],
    protocol: [
      "Tắm hoặc tạt muối ăn 2–3% (tắm 10–15 phút) hoặc chế phẩm diệt ký sinh theo liều hướng dẫn.",
      "Tăng sục khí trong thời gian xử lý.",
      "Sau 2 ngày cấy lại vi sinh xử lý nước.",
    ],
    prevention: ["Tắm cá giống trước khi thả", "Giữ mật độ hợp lý"],
    productIds: ["diet-ky-sinh", "men-vi-sinh-nuoc", "oxy-vien"],
  },
  {
    id: "nam-thuy-mi",
    name: "Bệnh nấm thuỷ mi",
    agent: "Nấm Saprolegnia, Achlya",
    group: "Nấm",
    species: ["ca-tra", "ca-ro-phi"],
    severity: "Trung bình",
    summary: "Vết thương trên da xuất hiện các sợi nấm trắng xám như bông, thường vào mùa lạnh.",
    symptoms: [
      "Sợi nấm trắng hoặc xám mọc thành búi như bông trên da, vây",
      "Thường bắt đầu từ vết xây xát",
      "Cá bơi yếu, giảm ăn",
    ],
    causes: ["Nhiệt độ nước thấp < 22 °C", "Cá bị xây xát"],
    protocol: [
      "Tắm muối 2–3% trong 10–15 phút cho cá bị bệnh.",
      "Xử lý nước bằng chế phẩm diệt nấm hoặc BKC theo liều hướng dẫn.",
      "Bổ sung Vitamin C giúp lành vết thương.",
    ],
    prevention: ["Tránh xây xát khi thao tác", "Duy trì nhiệt độ ổn định mùa lạnh"],
    productIds: ["bkc-80", "vitamin-c-25"],
  },
  {
    id: "lien-cau-khuan",
    name: "Bệnh liên cầu khuẩn",
    agent: "Vi khuẩn Streptococcus agalactiae / iniae",
    group: "Vi khuẩn",
    species: ["ca-ro-phi"],
    severity: "Nguy hiểm",
    summary: "Cá bơi xoay tròn mất phương hướng, mắt lồi đục. Bùng phát khi nhiệt độ nước trên 30 °C.",
    symptoms: [
      "Cá bơi xoắn, mất định hướng, cong thân",
      "Mắt lồi, đục, có thể xuất huyết",
      "Bụng chướng, xuất huyết vây và nắp mang",
    ],
    causes: ["Nhiệt độ nước cao > 30 °C", "Mật độ dày, oxy thấp"],
    protocol: [
      "Giảm 50% thức ăn, tăng sục khí, che mát nếu nuôi lồng bè.",
      "Dùng kháng sinh được phép theo kháng sinh đồ và hướng dẫn của thú y.",
      "Sát trùng nước bằng Iodine, bổ sung Vitamin C và Beta-glucan.",
    ],
    prevention: ["Vaccine Streptococcus cho cá giống", "Giảm mật độ vào mùa nóng"],
    productIds: ["iodine-90", "florfenicol-10", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "vi-bao-tu-trung-ehp",
    name: "Bệnh vi bào tử trùng (EHP)",
    agent: "Vi bào tử trùng Enterocytozoon hepatopenaei",
    group: "Ký sinh trùng",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary: "Ký sinh trong tế bào biểu mô ống gan tuỵ làm tôm chậm lớn rõ rệt, phân đàn mạnh dù vẫn ăn, gây thiệt hại kinh tế nặng và thường đi kèm bệnh phân trắng.",
    symptoms: [
      "Đàn tôm phân cỡ rất lớn, nhiều con còi cọc dù nuôi lâu ngày",
      "Vỏ tôm mềm, màu sắc nhợt nhạt hoặc hơi đục",
      "Đường ruột rỗng, đứt khúc hoặc xoắn dạng lò xo, có thể kèm sợi phân trắng",
      "Gan tuỵ nhạt màu, teo nhỏ hoặc mềm nhũn"
    ],
    causes: [
      "Tôm giống mang bào tử EHP từ trại giống (lây từ bố mẹ hoặc thức ăn tươi sống chưa xử lý)",
      "Bào tử EHP tồn lưu trong bùn đáy ao từ vụ trước chưa cải tạo kỹ",
      "Tôm ăn phải phân hoặc xác tôm nhiễm EHP trong ao nuôi"
    ],
    protocol: [
      "Lấy mẫu tôm gửi xét nghiệm PCR để xác nhận EHP và định lượng mức độ nhiễm.",
      "Hiện chưa có thuốc đặc trị tiêu diệt hoàn toàn EHP trong cơ thể tôm; không lạm dụng kháng sinh.",
      "Nếu nhiễm nhẹ và tôm còn tăng trưởng: xi-phông đáy ao mỗi ngày để loại bỏ bào tử trong phân, tăng cường men tiêu hoá, bổ gan, Vitamin C và Beta-glucan vào thức ăn.",
      "Sát trùng nước định kỳ bằng Iodine, sau 48 giờ cấy lại men vi sinh xử lý đáy và nước.",
      "Nếu nhiễm nặng, tôm ngừng lớn kéo dài: cân nhắc thu tỉa/thu sớm để giảm lỗ thức ăn; sau thu hoạch dùng vôi sống (CaO) nâng pH nền đáy > 11 và phơi đáy kỹ để diệt bào tử (cần chuyên gia xác nhận quy trình khử trùng từng nền đất)."
    ],
    prevention: [
      "Chọn tôm giống sạch bệnh, có kết quả xét nghiệm PCR âm tính EHP",
      "Cải tạo ao triệt để giữa các vụ: vét sạch bùn đen, bón vôi nung (CaO) khử đáy và phơi khô",
      "Không dùng thức ăn tươi sống chưa qua xử lý nhiệt hoặc chưa xét nghiệm EHP",
      "Duy trì xi-phông đáy và cấy vi sinh định kỳ để giảm tích tụ hữu cơ"
    ],
    productIds: ["iodine-90", "men-vi-sinh-day", "men-tieu-hoa", "bo-gan-plus", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "hoai-tu-co-imnv",
    name: "Bệnh hoại tử cơ (IMNV)",
    agent: "Virus IMNV (Infectious Myonecrosis Virus)",
    group: "Virus",
    species: ["tom-the"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus gây đục trắng rồi hoại tử đỏ ở cơ bụng và cơ đuôi tôm thẻ chân trắng, bùng phát mạnh khi sốc môi trường với tỷ lệ chết 40–70%.",
    symptoms: [
      "Cơ phần bụng cuối và đốt đuôi chuyển màu trắng đục rõ rệt, mất độ trong suốt",
      "Vùng cơ đục chuyển sang màu đỏ cam như tôm chín khi bệnh tiến triển nặng",
      "Đuôi có thể sưng nhẹ, hoại tử cục bộ ở các đốt cuối",
      "Tôm bơi lờ đờ rồi chết rải rác kéo dài, tăng đột biến sau mưa lớn hoặc kéo lưới"
    ],
    causes: [
      "Con giống mang mầm bệnh IMNV",
      "Sốc môi trường đột ngột (biến động độ mặn, nhiệt độ, oxy hoà tan thấp)",
      "Kéo chài, đánh bắt hoặc thay nước quá nhanh gây stress mạnh cho đàn tôm",
      "Tôm khoẻ ăn xác tôm bệnh trong ao"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus IMNV; lấy mẫu xét nghiệm RT-PCR để phân biệt với đục cơ do thiếu khoáng.",
      "Không xả nước ao bệnh chưa xử lý ra ngoài; tránh gây sốc thêm (hạn chế kéo lưới, thay nước đột ngột).",
      "Tăng cường chạy quạt đảm bảo oxy hoà tan ≥ 5 mg/L, ổn định độ mặn, pH và kiềm.",
      "Giảm 30–40% lượng thức ăn, trộn Vitamin C, Beta-glucan và khoáng ăn giúp hạn chế tôm chết rải rác; sát trùng nhẹ nước ao bằng Iodine.",
      "Nếu tôm đã đạt cỡ thương phẩm và tỷ lệ chết tăng nhanh: thu hoạch sớm, sau đó khử trùng nước bằng Chlorine 30 ppm trước khi xả thải."
    ],
    prevention: [
      "Chọn giống sạch bệnh có xét nghiệm RT-PCR âm tính IMNV",
      "Quản lý môi trường ổn định, che chắn hoặc chuẩn bị nước dự trữ tránh sốc độ mặn khi mưa lớn",
      "Duy trì oxy hoà tan cao và bổ sung khoáng, Vitamin C định kỳ",
      "Sát trùng kỹ dụng cụ, ao lắng và hạn chế động vật trung gian vào ao"
    ],
    productIds: ["iodine-90", "chlorine-70", "vitamin-c-25", "beta-glucan", "khoang-an", "oxy-vien"],
  },
  {
    id: "hoi-chung-taura-tsv",
    name: "Bệnh hội chứng Taura (TSV)",
    agent: "Virus TSV (Taura Syndrome Virus)",
    group: "Virus",
    species: ["tom-the"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh do virus thường xuất hiện ở giai đoạn tôm thẻ 14–40 ngày tuổi, gây đỏ đuôi, mềm vỏ và chết cấp tính 40–90%; giai đoạn mạn tính để lại các đốm đen trên vỏ.",
    symptoms: [
      "Quạt đuôi và chân bơi chuyển đỏ nhạt đến đỏ sậm, phồng nhẹ (giai đoạn cấp tính)",
      "Vỏ tôm mềm, đường ruột rỗng, tôm bơi lờ đờ tấp mé bờ",
      "Xuất hiện nhiều đốm đen nhỏ không đều trên vỏ thân ở tôm sống sót (giai đoạn mạn tính)",
      "Tôm chết tập trung vào thời điểm lột xác"
    ],
    causes: [
      "Tôm giống mang virus TSV",
      "Lây lan ngang qua nguồn nước, chim ăn tôm hoặc côn trùng thuỷ sinh mang virus giữa các ao",
      "Môi trường ao biến động làm tôm suy yếu trong giai đoạn lột xác"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus; lấy mẫu gửi xét nghiệm RT-PCR để xác định chắc chắn.",
      "Cách ly ao bệnh, không xả nước sống ra kênh cấp chung, dùng lưới chắn chim và giáp xác.",
      "Nếu tôm đủ cỡ: thu hoạch sớm; nếu tôm nhỏ chết hàng loạt: xử lý Chlorine 30 ppm toàn ao trước khi xả bỏ.",
      "Với ao chưa nhiễm lân cận: sát trùng nước bằng Iodine, giữ kiềm 120–180 mg/L, bổ sung Vitamin C và Beta-glucan tăng sức đề kháng."
    ],
    prevention: [
      "Thả tôm giống có kiểm dịch và xét nghiệm PCR âm tính TSV",
      "Cải tạo ao kỹ, diệt giáp xác tạp và chim cá tạp quanh ao",
      "Ổn định môi trường ao nuôi, đặc biệt trong 45 ngày đầu sau thả"
    ],
    productIds: ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan", "voi-dolomite"],
  },
  {
    id: "hoai-tu-duoi-vo-ihhnv",
    name: "Bệnh còi, biến dạng chủy (IHHNV)",
    agent: "Virus IHHNV (Infectious Hypodermal and Hematopoietic Necrosis Virus)",
    group: "Virus",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary: "Gây hội chứng còi cọc và dị hình chủy (RDS) phổ biến trên tôm thẻ chân trắng và tôm sú, làm đàn tôm phân cỡ rất lớn và giảm mạnh giá trị thương phẩm.",
    symptoms: [
      "Chủy đầu tôm cong vẹo sang một bên hoặc ngắn bất thường",
      "Râu tôm bị quăn queo, gãy ngắn, vỏ đầu ngực gồ ghề hoặc nhăn nheo",
      "Đốt bụng thứ 6 có thể dị hình, thân tôm còi nhỏ không đồng đều",
      "Tôm sú nhiễm nặng có thể chuyển màu xanh đục, bơi lờ đờ rồi chìm đáy"
    ],
    causes: [
      "Lây truyền dọc từ tôm bố mẹ nhiễm virus sang ấu trùng",
      "Tôm giống không qua xét nghiệm PCR",
      "Tồn lưu mầm bệnh từ giáp xác tự nhiên trong ao nuôi"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus IHHNV; gửi mẫu xét nghiệm PCR để khẳng định nguyên nhân còi.",
      "Không xả nước ao nhiễm sang các ao khác; vớt loại bỏ tôm dị hình, yếu để giảm lây lan qua ăn thịt lẫn nhau.",
      "Bổ sung men tiêu hoá, Vitamin C, Beta-glucan và khoáng ăn nhằm hỗ trợ các cá thể còn phát triển đạt cỡ thương phẩm.",
      "Duy trì chất lượng nước ổn định, cấy vi sinh định kỳ tránh bội nhiễm vi khuẩn Vibrio."
    ],
    prevention: [
      "Bắt buộc chọn tôm giống có xét nghiệm PCR âm tính IHHNV từ cơ sở uy tín",
      "Xử lý nước cấp qua ao lắng và lưới lọc mịn ngăn giáp xác hoang dã",
      "Cải tạo, sát trùng đáy ao triệt để giữa các vụ nuôi"
    ],
    productIds: ["iodine-90", "men-tieu-hoa", "vitamin-c-25", "beta-glucan", "khoang-an"],
  },
  {
    id: "phat-sang-tom",
    name: "Bệnh phát sáng trên tôm",
    agent: "Vi khuẩn Vibrio harveyi (và một số loài Vibrio phát sáng)",
    group: "Vi khuẩn",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary: "Thường gặp ở giai đoạn tôm giống và tôm nuôi 1–2 tháng đầu khi ao giàu chất hữu cơ; thân tôm và nước ao phát ánh sáng xanh lục trong bóng tối.",
    symptoms: [
      "Quan sát ban đêm (tắt đèn) thấy thân tôm hoặc mặt nước phát ánh sáng màu xanh lục",
      "Tôm giảm ăn, bơi lờ đờ tấp mé bờ, màu thân sậm hoặc nhợt nhạt",
      "Gan tuỵ nhợt màu, teo nhẹ, đường ruột ít thức ăn",
      "Tôm chết rải rác dưới đáy, tỷ lệ hao hụt cao ở tôm nhỏ"
    ],
    causes: [
      "Đáy ao tích tụ nhiều bùn đen, thức ăn thừa và xác tảo tàn",
      "Độ mặn cao, nhiệt độ cao tạo điều kiện cho Vibrio harveyi phát triển mạnh",
      "Nguồn nước cấp chưa xử lý diệt khuẩn kỹ hoặc con giống đã nhiễm từ trại ương"
    ],
    protocol: [
      "Giảm 30–50% lượng thức ăn trong 3–5 ngày, tăng sục khí và xi-phông đáy ao.",
      "Diệt khuẩn nước bằng Iodine vào buổi tối theo liều hướng dẫn.",
      "Sau 48 giờ diệt khuẩn, cấy men vi sinh xử lý nước và đáy liều cao để cạnh tranh mật độ Vibrio.",
      "Trộn bổ gan, men tiêu hoá và Vitamin C vào thức ăn liên tục 7 ngày.",
      "Nếu nhiễm nặng không giảm: kiểm tra mật độ Vibrio trên đĩa TCBS và tham vấn cán bộ thú y để dùng kháng sinh được phép theo kháng sinh đồ (không dùng kháng sinh cấm), tuân thủ thời gian ngưng thuốc."
    ],
    prevention: [
      "Chọn tôm giống khoẻ, kiểm tra phát sáng trong tối trước khi thả",
      "Quản lý thức ăn chặt chẽ, tránh dư thừa gây bẩn đáy ao",
      "Định kỳ cấy men vi sinh 5–7 ngày/lần và theo dõi mật độ Vibrio (< 10³ CFU/mL)"
    ],
    productIds: ["iodine-90", "men-vi-sinh-nuoc", "men-vi-sinh-day", "bo-gan-plus", "men-tieu-hoa", "vitamin-c-25"],
  },
  {
    id: "cong-than-duc-co",
    name: "Bệnh cong thân, đục cơ",
    agent: "Thiếu khoáng (Ca, Mg, K) và sốc môi trường (nhiệt độ, độ mặn, oxy thấp)",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su"],
    severity: "Trung bình",
    summary: "Thớ cơ bụng chuyển trắng đục và thân tôm co cong cứng không duỗi thẳng được, thường xảy ra sau nắng nóng gắt, thiếu oxy cục bộ hoặc kiểm tra nhá giữa trưa.",
    symptoms: [
      "Phần cơ dọc lưng và bụng chuyển màu trắng đục thay vì trong suốt",
      "Thân tôm cong gập sát đuôi vào ngực, cứng đơ không tự duỗi thẳng được",
      "Xảy ra đồng loạt sau khi kéo nhá dưới nắng nóng hoặc khi quạt khí ngừng đột ngột",
      "Không có đốm đỏ hoại tử ở đuôi (điểm phân biệt ban đầu với IMNV)"
    ],
    causes: [
      "Thiếu hụt khoáng thiết yếu (Canxi, Magie, Kali) trong nước ao hoặc thức ăn",
      "Oxy hoà tan thấp, nhiệt độ nước tăng cao bất thường hoặc chênh lệch nhiệt độ nước và không khí lớn",
      "Thao tác kéo lưới, nhấc nhá kiểm tra vào lúc trời nắng gắt làm tôm giật mình co cơ"
    ],
    protocol: [
      "Kiểm tra ngay oxy hoà tan, độ kiềm, độ mặn và chạy tối đa hệ thống quạt khí; rải oxy viên nếu oxy thấp cấp tính.",
      "Tạt khoáng tổng hợp (giàu Ca, Mg, K) vào buổi tối liên tục 3–5 ngày.",
      "Trộn khoáng ăn và Vitamin C vào thức ăn 2 cữ/ngày trong 5–7 ngày.",
      "Hạn chế nhấc nhá, kéo lưới vào khung giờ nắng gắt (10–15 giờ); nếu tình trạng đục cơ kéo dài kèm chết tăng dần, gửi mẫu PCR loại trừ IMNV."
    ],
    prevention: [
      "Duy trì oxy hoà tan ≥ 5 mg/L và độ kiềm 120–180 mg/L",
      "Bổ sung khoáng tạt và khoáng ăn định kỳ, nhất là giai đoạn tôm lột xác và khi nuôi độ mặn thấp",
      "Kiểm tra nhá nhẹ nhàng vào sáng sớm hoặc chiều mát"
    ],
    productIds: ["khoang-tat", "khoang-an", "voi-dolomite", "vitamin-c-25", "oxy-vien"],
  },
  {
    id: "benh-coi-mbv",
    name: "Bệnh còi trên tôm sú (MBV)",
    agent: "Virus MBV (Monodon Baculovirus / Penaeus monodon nudivirus)",
    group: "Virus",
    species: ["tom-su"],
    severity: "Nguy hiểm",
    summary: "Virus ký sinh trong nhân tế bào gan tuỵ tôm sú gây còi cọc mạn tính, phân đàn mạnh, dễ đóng rong và làm tăng cao hệ số thức ăn.",
    symptoms: [
      "Tôm sú chậm lớn rõ rệt, kích cỡ đàn chênh lệch rất lớn sau 1–2 tháng nuôi",
      "Màu thân sậm tối hoặc xanh xám, vỏ dễ bám rong nhớt do ít lột xác",
      "Gan tuỵ teo nhỏ, nhạt màu hơn bình thường",
      "Tôm ăn yếu, hoạt động chậm chạp, chết rải rác khi môi trường xấu"
    ],
    causes: [
      "Tôm giống nhiễm MBV truyền từ tôm bố mẹ (chất thải bám vỏ trứng trong trại giống)",
      "Lây ngang qua phân và xác tôm bệnh trong ao nuôi mật độ cao",
      "Môi trường nước xấu, thiếu oxy làm bệnh bùng phát rõ hơn"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus MBV; kiểm tra thể ẩn trong gan tuỵ dưới kính hiển vi hoặc gửi xét nghiệm PCR để khẳng định.",
      "Duy trì môi trường ao sạch, tăng sục khí và cấy men vi sinh định kỳ để tránh bội nhiễm vi khuẩn, ký sinh bám vỏ.",
      "Trộn men tiêu hoá, bổ gan, Vitamin C và Beta-glucan vào thức ăn giúp cải thiện tăng trưởng ở đàn nhiễm nhẹ.",
      "Nếu tỷ lệ còi quá cao không còn hiệu quả kinh tế: thu sớm và cải tạo, sát trùng ao bằng Chlorine 30 ppm trước khi thả vụ mới."
    ],
    prevention: [
      "Chọn tôm sú giống có kiểm dịch và xét nghiệm PCR âm tính MBV",
      "Cơ sở sản xuất giống cần rửa trứng sạch bằng nước biển đã sát trùng đúng quy trình",
      "Cải tạo ao kỹ, nuôi mật độ hợp lý và tránh gây stress môi trường"
    ],
    productIds: ["iodine-90", "chlorine-70", "bo-gan-plus", "men-tieu-hoa", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "trang-gan-trang-mang-ca-tra",
    name: "Bệnh trắng gan, trắng mang ở cá tra",
    agent: "Rối loạn môi trường (khí độc NH₃, NO₂, tảo độc), thiếu dinh dưỡng, có thể kết hợp ký sinh trùng hoặc nhiễm khuẩn kế phát",
    group: "Môi trường-dinh dưỡng",
    species: ["ca-tra"],
    severity: "Nguy hiểm",
    summary: "Thường xảy ra trên cá tra nuôi thâm canh khi nước ao ô nhiễm khí độc hoặc thiếu sắt, vitamin; mang và gan cá chuyển trắng bệch do thiếu máu và tổn thương tế bào gan.",
    symptoms: [
      "Mang cá chuyển màu hồng nhợt đến trắng bệch, có thể kèm nhiều nhớt",
      "Khi mổ khám thấy gan chuyển màu trắng nhạt hoặc vàng nhạt, dễ bở",
      "Cơ thịt cá có màu nhợt hoặc hơi vàng, cá giảm ăn và bơi lờ đờ gần mặt nước",
      "Cá chết rải rác tăng dần nếu không cải thiện nước kịp thời"
    ],
    causes: [
      "Mật độ nuôi cao, đáy ao tích tụ bùn hữu cơ sinh khí độc NH₃, NO₂, H₂S",
      "Mật độ tảo dày, biến động pH mạnh hoặc thiếu oxy cục bộ",
      "Thức ăn kém chất lượng, thiếu khoáng vi lượng (sắt), vitamin hoặc bị nhiễm độc tố nấm mốc",
      "Ký sinh trùng bám mang (trùng bánh xe, sán lá đơn chủ) hoặc nhiễm khuẩn kế phát làm mất máu"
    ],
    protocol: [
      "Kiểm tra ngay các chỉ tiêu nước (NH₃, NO₂, pH, oxy hoà tan) và soi tươi mang cá để loại trừ sán lá đơn chủ/trùng bánh xe.",
      "Thay 30–50% nước sạch từ từ, tăng cường sục khí/quạt nước; dùng Zeolite và men vi sinh xử lý đáy để giảm khí độc.",
      "Giảm 30–50% lượng thức ăn trong 3–5 ngày, kiểm tra loại bỏ thức ăn có dấu hiệu ẩm mốc.",
      "Trộn bổ gan, Vitamin C, men tiêu hoá và khoáng vi lượng (nhất là khoáng sắt/vitamin nhóm B — cần chuyên gia xác nhận liều theo cỡ cá) liên tục 7–10 ngày.",
      "Nếu phát hiện ký sinh trùng mang hoặc nhiễm khuẩn kế phát: xử lý sát trùng nước (Iodine/BKC) và điều trị theo hướng dẫn cán bộ thú y."
    ],
    prevention: [
      "Thay nước định kỳ, hút bùn đáy và cấy men vi sinh giữ môi trường ao sạch",
      "Kiểm soát mật độ nuôi hợp lý, bảo quản thức ăn nơi khô ráo tránh nấm mốc",
      "Định kỳ bổ sung bổ gan và Vitamin C vào khẩu phần ăn, nhất là lúc giao mùa"
    ],
    productIds: ["zeolite-hat", "men-vi-sinh-day", "bo-gan-plus", "vitamin-c-25", "men-tieu-hoa", "iodine-90"],
  },
  {
    id: "benh-tilv-ca-ro-phi",
    name: "Bệnh do virus TiLV ở cá rô phi",
    agent: "Virus TiLV (Tilapia Lake Virus / Tilapia tilapinevirus)",
    group: "Virus",
    species: ["ca-ro-phi"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus nguy hiểm hàng đầu trên cá rô phi nuôi ao và lồng bè tại Việt Nam, gây lồi đục mắt, tróc vảy, xuất huyết da và tỷ lệ chết có thể lên tới 70–90%.",
    symptoms: [
      "Cá bơi lờ đờ, tụ đàn trên mặt nước, mất phản xạ tránh người",
      "Mắt cá lồi, đục giác mạc hoặc teo lõm mắt, da sẫm màu",
      "Da xuất huyết, tróc vảy, xuất hiện các vết loét nông trên thân và gốc vây",
      "Bụng có thể chướng hơi hoặc tích dịch; mổ khám thấy gan nhạt màu, teo hoặc xuất huyết"
    ],
    causes: [
      "Cá giống mang virus TiLV (lây dọc từ cá bố mẹ hoặc lây ngang trong trại ương)",
      "Biến động nhiệt độ nước mạnh (đặc biệt giai đoạn giao mùa hoặc nắng nóng trên 28–32 °C)",
      "Mật độ nuôi dày, chất lượng nước kém, vận chuyển gây stress"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus TiLV; tuyệt đối không lạm dụng kháng sinh nếu không có bội nhiễm vi khuẩn.",
      "Lấy mẫu cá bệnh gửi phòng xét nghiệm RT-PCR để khẳng định TiLV và loại trừ liên cầu khuẩn.",
      "Vớt bỏ ngay cá chết, cá yếu đem chôn với vôi hoặc tiêu huỷ đúng quy định; không xả nước ao bệnh chưa xử lý ra nguồn chung.",
      "Giảm 50% lượng thức ăn, tăng sục khí, sát trùng nước bằng Iodine và bổ sung Vitamin C, Beta-glucan cho đàn cá còn lại.",
      "Nếu đàn cá đủ cỡ thương phẩm: cân nhắc thu hoạch sớm để giảm thiệt hại; sát trùng kỹ ao/lồng bè trước vụ mới."
    ],
    prevention: [
      "Chọn mua cá rô phi giống sạch bệnh từ trại uy tín, có kiểm tra PCR âm tính TiLV",
      "Giảm mật độ thả vào thời điểm nắng nóng và giao mùa",
      "Tăng cường an toàn sinh học: khử trùng dụng cụ, không dùng chung vợt giữa các ao/lồng bè",
      "Bổ sung định kỳ Vitamin C và Beta-glucan nâng cao miễn dịch không đặc hiệu"
    ],
    productIds: ["iodine-90", "chlorine-70", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "benh-khv-ca-chep",
    name: "Bệnh virus herpes ở cá chép (KHV)",
    agent: "Virus KHV (Koi Herpesvirus / Cyprinid herpesvirus 3)",
    group: "Virus",
    species: ["ca-chep"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus cực kỳ nguy hiểm trên cá chép thương phẩm và cá chép Koi, bùng phát mạnh ở nhiệt độ nước 22–27 °C với tỷ lệ chết 80–100% trong 1–2 tuần.",
    symptoms: [
      "Mang cá có các mảng lốm đốm đỏ trắng xen kẽ, tơ mang hoại tử và tiết nhiều nhớt",
      "Mắt cá trũng sâu vào hốc mắt (dấu hiệu rất đặc trưng)",
      "Da mất nhớt trở nên thô ráp hoặc bong tróc từng mảng, màu thân sậm lại",
      "Cá bơi lờ đờ sát mặt nước, tách đàn, thở gấp rồi chết hàng loạt"
    ],
    causes: [
      "Thả cá giống hoặc cá mới mang mầm bệnh KHV mà không cách ly kiểm dịch",
      "Nhiệt độ nước rơi vào ngưỡng thuận lợi cho virus (22–27 °C, mùa xuân và mùa thu ở miền Bắc)",
      "Lây lan nhanh qua nguồn nước chung, dụng cụ đánh bắt, lồng bè liền kề"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus KHV; báo ngay cơ quan thú y địa phương và lấy mẫu xét nghiệm PCR.",
      "Cách ly nghiêm ngặt ao/lồng bệnh, vớt xác cá tiêu huỷ bằng vôi sống hoặc chôn lấp an toàn, không vứt ra sông hồ.",
      "Không di chuyển cá từ ao/lồng bệnh sang nơi khác; khử trùng dụng cụ bằng Chlorine hoặc Iodine.",
      "Ngưng hoặc giảm mạnh thức ăn, tăng sục khí; sát trùng nước bằng Iodine để giảm bội nhiễm vi khuẩn.",
      "Nếu ổ dịch nặng: thu tiêu huỷ theo hướng dẫn cơ quan thú y, xử lý ao bằng Chlorine 30 ppm và phơi ao tối thiểu 2–3 tuần trước khi nuôi lại."
    ],
    prevention: [
      "Mua cá chép giống sạch bệnh từ cơ sở uy tín, cách ly theo dõi ít nhất 2–3 tuần trước khi ghép đàn",
      "Vệ sinh, sát trùng ao và lưới lồng kỹ trước mỗi vụ nuôi",
      "Bổ sung Vitamin C và Beta-glucan tăng sức đề kháng trước các đợt chuyển mùa (nhiệt độ 20–28 °C)"
    ],
    productIds: ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "xuat-huyet-virus-tram-co",
    name: "Bệnh xuất huyết do virus ở cá trắm cỏ (GCRV)",
    agent: "Virus GCRV (Grass Carp Reovirus)",
    group: "Virus",
    species: ["tram-co"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus gây chết hàng loạt trên cá trắm cỏ giống và cá dưới 1 năm tuổi khi nhiệt độ nước 25–30 °C, đặc trưng bởi xuất huyết đỏ cơ thịt, gốc vây và ruột.",
    symptoms: [
      "Xuất huyết đỏ ở quanh miệng, nắp mang, gốc các vây và hốc mắt",
      "Da chuyển sẫm đen, khi bóc da thấy cơ thịt xuất huyết đỏ từng điểm hoặc mảng đỏ sẫm",
      "Tơ mang nhạt màu hoặc có chấm xuất huyết",
      "Mổ khám thấy ruột viêm đỏ chứa dịch lẫn máu (không thối rữa như viêm ruột vi khuẩn), cá bỏ ăn chết nhanh"
    ],
    causes: [
      "Cá giống mang virus GCRV từ vùng dịch",
      "Bùng phát mạnh vào mùa xuân–hè và mùa thu khi nhiệt độ nước 25–30 °C",
      "Ao nuôi kém vệ sinh, mật độ dày, cá bị xây xát hoặc stress thời tiết"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus GCRV; lấy mẫu xét nghiệm RT-PCR để phân biệt với xuất huyết do vi khuẩn Aeromonas.",
      "Vớt bỏ cá chết tiêu huỷ hợp vệ sinh, không xả nước ao bệnh chưa khử trùng ra môi trường.",
      "Giảm 50% lượng thức ăn, tăng cường sục khí và sát trùng nước ao bằng Iodine hoặc BKC để ngăn bội nhiễm vi khuẩn.",
      "Trộn Vitamin C, Beta-glucan và thảo dược tăng miễn dịch (cần chuyên gia xác nhận chế phẩm phù hợp) cho đàn cá còn ăn được.",
      "Chỉ sử dụng kháng sinh được phép khi có xác nhận bội nhiễm vi khuẩn từ cán bộ thú y."
    ],
    prevention: [
      "Tiêm phòng vaccine xuất huyết cho cá trắm cỏ giống trước khi thả nuôi (nếu nguồn vaccine được cấp phép tại địa phương)",
      "Cải tạo ao kỹ bằng vôi bột, chọn giống khoẻ không mang mầm bệnh",
      "Định kỳ sát trùng nước và bổ sung Vitamin C vào các thời điểm giao mùa"
    ],
    productIds: ["iodine-90", "bkc-80", "vitamin-c-25", "beta-glucan", "chlorine-70"],
  },
  {
    id: "thoi-mang-vi-khuan",
    name: "Bệnh thối mang do vi khuẩn",
    agent: "Vi khuẩn Flavobacterium columnare",
    group: "Vi khuẩn",
    species: ["tram-co", "ca-chep", "ca-ro-phi", "ca-tra"],
    severity: "Nguy hiểm",
    summary: "Vi khuẩn tấn công trực tiếp làm rách nát, thối rữa các tơ mang và bám nhiều bùn nhớt; cá ngạt thở, bơi tách đàn và chết rải rác đến hàng loạt.",
    symptoms: [
      "Tơ mang bị thối rữa, xơ rách từng mảng, chuyển màu trắng nhợt hoặc nâu bẩn",
      "Nắp mang có thể xuất huyết nhẹ hoặc ăn mòn, mang bám nhiều bùn và dịch nhầy",
      "Trên da gần đầu và gốc vây đôi khi có mảng trắng xám hình yên ngựa",
      "Cá bơi lờ đờ sát mặt nước, tản đàn, đớp khí do thiếu oxy"
    ],
    causes: [
      "Ao nuôi giàu chất hữu cơ, nhiều bùn lơ lửng và khí độc",
      "Nhiệt độ nước cao (> 25 °C) hoặc dao động mạnh lúc giao mùa",
      "Cá bị tổn thương mang do ký sinh trùng (trùng bánh xe, sán lá đơn chủ) hoặc đánh bắt xây xát"
    ],
    protocol: [
      "Kiểm tra mang để loại trừ hoặc xử lý đồng thời ký sinh trùng bám mang.",
      "Sát trùng nước ao bằng Iodine hoặc BKC (2 lần cách nhau 2–3 ngày), kết hợp chạy quạt tăng oxy.",
      "Giảm 30–50% thức ăn; trộn kháng sinh được phép (như Florfenicol hoặc Oxytetracycline) theo kết quả kháng sinh đồ và hướng dẫn của cán bộ thú y trong 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
      "Sau đợt dùng thuốc: cấy lại men vi sinh xử lý nước và bổ sung Vitamin C, men tiêu hoá giúp cá hồi phục."
    ],
    prevention: [
      "Cải tạo ao kỹ, quản lý lượng thức ăn và cỏ tươi (với cá trắm cỏ) tránh dư thừa gây thối nước",
      "Định kỳ dùng men vi sinh giữ nước sạch, hạn chế bùn lơ lửng",
      "Phòng trị kịp thời ngoại ký sinh trùng để không tạo vết thương hở ở mang"
    ],
    productIds: ["iodine-90", "bkc-80", "florfenicol-10", "men-vi-sinh-nuoc", "vitamin-c-25"],
  },
  {
    id: "viem-ruot-tram-co",
    name: "Bệnh viêm ruột ở cá trắm cỏ, cá chép",
    agent: "Vi khuẩn Aeromonas punctata / Aeromonas hydrophila",
    group: "Vi khuẩn",
    species: ["tram-co", "ca-chep"],
    severity: "Nguy hiểm",
    summary: "Bệnh nhiễm khuẩn đường tiêu hoá phổ biến vào mùa xuân–hè ở cá trắm cỏ và cá chép, gây sưng đỏ hậu môn, bụng chướng dịch vàng và ruột xuất huyết thối rữa.",
    symptoms: [
      "Hậu môn cá sưng đỏ lồi ra ngoài, ấn nhẹ vào bụng thấy dịch vàng lẫn máu chảy ra",
      "Bụng cá phình to, có chấm xuất huyết đỏ trên thân và gốc vây",
      "Cá bỏ ăn, thân chuyển màu đen sậm, bơi tách đàn lờ đờ sát bờ",
      "Mổ khám thấy thành ruột viêm đỏ tím, không có thức ăn, chứa nhiều dịch nhầy mùi hôi"
    ],
    causes: [
      "Cho cá ăn cỏ bị dập nát, ôi thối hoặc thức ăn công nghiệp ẩm mốc",
      "Ao nuôi ô nhiễm hữu cơ, ít thay nước, bùn đáy dày",
      "Thời tiết nắng nóng kéo dài hoặc chuyển mùa làm giảm sức đề kháng"
    ],
    protocol: [
      "Ngưng cho ăn 1–2 ngày đầu, vớt sạch cỏ thừa và rác hữu cơ trong ao.",
      "Thay 20–30% nước sạch, sát trùng nước ao bằng Iodine hoặc BKC.",
      "Trộn kháng sinh được phép (như Florfenicol hoặc Doxycycline) theo kháng sinh đồ và hướng dẫn của cán bộ thú y liên tục 5–7 ngày; tuân thủ thời gian ngưng thuốc trước thu hoạch.",
      "Kết hợp trộn men tiêu hoá, Vitamin C và tỏi xay (hoặc chế phẩm thảo dược được phép) giúp phục hồi niêm mạc ruột."
    ],
    prevention: [
      "Rửa sạch cỏ tươi, không cho ăn thức ăn ôi thiu hay ẩm mốc; vớt bỏ thức ăn dư sau 2–3 giờ",
      "Định kỳ bón vôi, cấy men vi sinh làm sạch đáy ao và nước",
      "Bổ sung men tiêu hoá và Vitamin C định kỳ vào thức ăn"
    ],
    productIds: ["iodine-90", "bkc-80", "florfenicol-10", "men-tieu-hoa", "vitamin-c-25", "men-vi-sinh-day"],
  },
  {
    id: "san-la-don-chu-ca-ngot",
    name: "Bệnh sán lá đơn chủ ở cá nước ngọt",
    agent: "Sán lá đơn chủ Dactylogyrus spp. (ký sinh mang) và Gyrodactylus spp. (ký sinh da)",
    group: "Ký sinh trùng",
    species: ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co"],
    severity: "Trung bình",
    summary: "Sán dùng móc bám vào tơ mang và da làm tổn thương biểu mô, tăng tiết nhớt khiến cá ngạt thở và mở đường cho vi khuẩn, nấm xâm nhập.",
    symptoms: [
      "Mang cá sưng phồng, nhợt màu và phủ lớp nhớt dày; nắp mang khép không kín",
      "Cá thường xuyên nổi đầu, đớp khí trên mặt nước dù oxy không quá thấp",
      "Cá bơi giật cục, cọ thân vào thành ao hoặc lồng bè, da có thể trầy xước đục nhớt",
      "Cá giống chậm lớn, gầy yếu và chết rải rác"
    ],
    causes: [
      "Mật độ nuôi dày, ao nuôi nhiều chất hữu cơ, ít thay nước",
      "Cá giống mang sẵn sán lá không được tắm sát trùng trước khi thả",
      "Nhiệt độ giao mùa tạo điều kiện cho trứng sán nở mạnh"
    ],
    protocol: [
      "Soi tươi mẫu nhớt mang và da dưới kính hiển vi để xác định mật độ sán.",
      "Dùng hoạt chất diệt sán được phép tại Việt Nam như Praziquantel (trộn thức ăn hoặc tắm theo hướng dẫn thú y) hoặc chế phẩm diệt ký sinh được phép lưu hành; tuyệt đối không dùng Trichlorfon (Dipterex) hay Cypermethrin.",
      "Có thể tắm muối ăn 2–3% trong 10–15 phút cho cá giống/cá nuôi bể, luôn sục khí mạnh khi xử lý.",
      "Sau 2 ngày xử lý ký sinh: sát trùng nhẹ bằng Iodine để tránh nhiễm khuẩn vết bám, rồi cấy lại men vi sinh nước."
    ],
    prevention: [
      "Tắm muối ăn 2–3% cho cá giống trước khi thả nuôi",
      "Tẩy dọn ao kỹ bằng vôi bột và phơi đáy để diệt trứng sán",
      "Quản lý mật độ hợp lý, kiểm tra định kỳ mang cá"
    ],
    productIds: ["diet-ky-sinh", "iodine-90", "men-vi-sinh-nuoc", "oxy-vien"],
  },
  {
    id: "trung-qua-dua-ca-ngot",
    name: "Bệnh đốm trắng / trùng quả dưa",
    agent: "Trùng lông Ichthyophthirius multifiliis",
    group: "Ký sinh trùng",
    species: ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co"],
    severity: "Nguy hiểm",
    summary: "Ký sinh trùng bám sâu dưới lớp biểu bì da, vây và mang tạo các hạt trắng nhỏ như rắc muối; bùng phát mạnh mùa lạnh (18–25 °C) và gây chết nhanh ở cá giống.",
    symptoms: [
      "Trên da, vây và mang xuất hiện nhiều đốm trắng tròn nhỏ 0,5–1 mm như hạt muối rắc",
      "Da và mang tiết nhiều nhớt trắng đục, màu thân nhợt nhạt",
      "Cá ngứa ngáy, cọ mình mạnh vào bờ ao, bơi lờ đờ rồi tụ thành đám trên mặt nước",
      "Cá giống bỏ ăn và chết hàng loạt nếu không xử lý sớm"
    ],
    causes: [
      "Nhiệt độ nước hạ thấp vào mùa lạnh hoặc chuyển mùa (18–25 °C)",
      "Mật độ ương nuôi dày, chất lượng nước kém",
      "Lây lan qua cá giống nhiễm bệnh, nguồn nước hoặc dụng cụ chưa khử trùng"
    ],
    protocol: [
      "Tuyệt đối không dùng Xanh Malachite (chất cấm tại Việt Nam).",
      "Dùng Formalin (liều được phép theo hướng dẫn kỹ thuật, chạy quạt sục khí mạnh vì Formalin làm giảm oxy) hoặc KMnO₄ / muối ăn (tắm 2–3% cho cá bể, lồng nhỏ) lặp lại 2–3 lần cách nhau 2–3 ngày để cắt vòng đời ấu trùng bơi tự do.",
      "Tăng cường sục khí trong suốt quá trình xử lý và thay 20–30% nước sạch sau 24 giờ dùng hoá chất.",
      "Trộn Vitamin C và Beta-glucan vào thức ăn 5–7 ngày để tăng đề kháng, tránh bội nhiễm nấm thuỷ mi."
    ],
    prevention: [
      "Cải tạo ao kỹ bằng vôi và phơi đáy trước khi thả giống",
      "Tắm muối cho cá giống trước khi thả, tránh thả mật độ quá dày vào mùa lạnh",
      "Khử trùng vợt, lưới bằng thuốc tím hoặc Chlorine khi dùng qua nhiều ao"
    ],
    productIds: ["diet-ky-sinh", "oxy-vien", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "trung-mo-neo",
    name: "Bệnh trùng mỏ neo",
    agent: "Giáp xác ký sinh Lernaea spp. (L. cyprinacea, L. ctenopharyngodontis)",
    group: "Ký sinh trùng",
    species: ["ca-chep", "tram-co"],
    severity: "Trung bình",
    summary: "Con cái dài 6–12 mm cắm đầu hình mỏ neo sâu vào da, gốc vây và mang cá để hút máu, gây sưng đỏ loét và tạo cửa ngõ cho nấm thuỷ mi, vi khuẩn xâm nhập.",
    symptoms: [
      "Nhìn thấy bằng mắt thường các sợi ký sinh mảnh dài 6–12 mm màu trắng ngà hoặc xanh bám trên da, gốc vây, quanh mắt",
      "Vị trí ký sinh sưng đỏ, xuất huyết điểm hoặc hình thành vết loét nhỏ",
      "Cá ngứa ngáy, bơi bất thường, hay cọ thân vào thành ao",
      "Cá giống gầy yếu, chậm lớn, có thể cong vẹo thân nếu nhiễm nặng"
    ],
    causes: [
      "Ao nuôi có nhiều chất hữu cơ, không tẩy dọn kỹ trước vụ",
      "Nhiệt độ nước ấm (25–30 °C) giúp ấu trùng trùng mỏ neo phát triển nhanh",
      "Nguồn nước cấp tự nhiên mang theo giáp xác ký sinh hoặc cá tạp mang mầm bệnh"
    ],
    protocol: [
      "Tuyệt đối không dùng Trichlorfon (Dipterex), Cypermethrin hay Deltamethrin (đều thuộc danh mục chất cấm trong thuỷ sản tại Việt Nam).",
      "Dùng KMnO₄ (thuốc tím) hoặc chế phẩm diệt ký sinh được phép lưu hành theo liều hướng dẫn kỹ thuật, lặp lại sau 5–7 ngày để diệt lứa ấu trùng mới nở (cần chuyên gia xác nhận liều phù hợp theo độ cứng và pH nước).",
      "Với cá bố mẹ hoặc cá cảnh số lượng ít: có thể tắm thuốc tím/muối ăn kết hợp gắp trùng thủ công và chấm Iodine sát trùng vết bám.",
      "Sau xử lý ký sinh: tạt Iodine sát trùng nước ngừa bội nhiễm vi khuẩn/nấm, trộn Vitamin C vào thức ăn 5–7 ngày."
    ],
    prevention: [
      "Tẩy vôi, phơi đáy ao kỹ để diệt ấu trùng và trứng trùng mỏ neo",
      "Lọc nước cấp qua lưới mịn ngăn cá tạp mang ký sinh trùng vào ao",
      "Kiểm tra cá giống kỹ trước khi thả, định kỳ kiểm tra thân cá trong vụ nuôi"
    ],
    productIds: ["diet-ky-sinh", "iodine-90", "vitamin-c-25"],
  },
  {
    id: "hoai-tu-than-kinh-vnn",
    name: "Bệnh hoại tử thần kinh (VNN)",
    agent: "Virus Betanodavirus (họ Nodaviridae)",
    group: "Virus",
    species: ["ca-mu", "ca-chem", "ca-bop"],
    severity: "Rất nguy hiểm",
    summary: "Virus tấn công não và võng mạc mắt, cực kỳ nguy hiểm ở giai đoạn ấu trùng và cá giống (tỷ lệ chết 80–100%), làm cá bơi xoắn mất phương hướng và sẫm màu thân.",
    symptoms: [
      "Cá bơi xoáy trôn ốc, quay tròn mất định hướng, đầu treo ngược hoặc nằm bẹp đáy lồng",
      "Thân cá chuyển màu đen sậm bất thường, mắt có thể đục nhẹ",
      "Bóng hơi căng phồng làm bụng trương nhẹ, cá không lặn xuống được",
      "Cá bỏ ăn đột ngột và chết hàng loạt trong vài ngày, nặng nhất ở cỡ cá giống"
    ],
    causes: [
      "Lây dọc từ cá bố mẹ mang virus sang trứng và ấu trùng",
      "Cá giống không qua xét nghiệm PCR âm tính VNN",
      "Sốc nhiệt độ, độ mặn hoặc mật độ ương nuôi quá dày làm bùng phát virus tiềm ẩn"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus VNN; lấy mẫu não/mắt gửi xét nghiệm RT-PCR để khẳng định.",
      "Vớt ngay cá chết và cá bơi xoắn đem tiêu huỷ xa vùng nuôi, không vứt xuống biển/đầm.",
      "Giảm 50% lượng thức ăn hoặc tạm ngưng 1–2 ngày, tăng sục khí và giữ ổn định môi trường nước.",
      "Bổ sung Vitamin C và Beta-glucan cho đàn cá còn khoẻ; sát trùng dụng cụ nuôi bằng Chlorine hoặc Iodine.",
      "Khử trùng triệt để bể/ao nuôi bằng Chlorine trước khi thả lứa mới."
    ],
    prevention: [
      "Chọn cá giống sạch bệnh từ trại uy tín có sàng lọc PCR âm tính VNN trên cá bố mẹ và cá giống",
      "Áp dụng vaccine phòng VNN cho cá giống nếu được cấp phép lưu hành tại địa phương",
      "Không ương nuôi mật độ quá dày, hạn chế sốc nhiệt độ và độ mặn khi vận chuyển"
    ],
    productIds: ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "benh-iridovirus-ca-bien",
    name: "Bệnh do Iridovirus (cá mú ngủ)",
    agent: "Virus Iridovirus / Megalocytivirus (như RSIV, ISKNV, SGIV)",
    group: "Virus",
    species: ["ca-mu", "ca-chem"],
    severity: "Rất nguy hiểm",
    summary: "Gây hội chứng \"cá mú ngủ\" và hoại tử lá lách, thận ở cá mú, cá chẽm giai đoạn giống đến thương phẩm; cá chết nhiều vào sáng sớm hoặc chiều tối mà bên ngoài ít vết thương.",
    symptoms: [
      "Cá lờ đờ như đang ngủ, nằm ép sát đáy lồng hoặc bơi yếu tấp lưới, đôi khi co giật nhẹ",
      "Vây và đuôi sẫm màu đen, thân có thể tối màu hoặc nhợt nhạt, hầu như không có vết lở loét bên ngoài",
      "Mang nhợt màu rõ rệt do thiếu máu",
      "Mổ khám thấy lá lách sưng rất to màu đỏ sậm, thận sưng và gan tái nhợt"
    ],
    causes: [
      "Cá giống nhiễm virus Iridovirus chưa qua kiểm dịch",
      "Nhiệt độ nước cao và biến động vào mùa nắng nóng hoặc giao mùa",
      "Mật độ nuôi lồng bè dày, nguồn nước vùng nuôi ô nhiễm, lây ngang giữa các lồng"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus; lấy mẫu lá lách/thận gửi xét nghiệm PCR để khẳng định Iridovirus.",
      "Vớt sạch cá chết và cá hấp hối hàng ngày đem tiêu huỷ hợp vệ sinh, tránh để phân huỷ trong lồng.",
      "Giảm 50% thức ăn, tránh vận chuyển hoặc phân cỡ làm cá sốc thêm.",
      "Trộn Vitamin C, Beta-glucan và bổ gan vào thức ăn cho đàn cá còn ăn được; vệ sinh lưới lồng thông thoáng.",
      "Nếu cá đã đạt cỡ thương phẩm và tỷ lệ chết tăng nhanh: thu hoạch sớm để giảm thiệt hại."
    ],
    prevention: [
      "Tiêm phòng vaccine Iridovirus được phép lưu hành cho cá mú, cá chẽm giống theo hướng dẫn kỹ thuật",
      "Chọn cá giống khoẻ mạnh, có xét nghiệm PCR âm tính Iridovirus",
      "Bố trí khoảng cách lồng bè hợp lý, vệ sinh lưới định kỳ và tránh nuôi quá dày"
    ],
    productIds: ["vitamin-c-25", "beta-glucan", "bo-gan-plus", "iodine-90"],
  },
  {
    id: "lo-loet-vibrio-ca-bien",
    name: "Bệnh xuất huyết, lở loét do Vibrio ở cá biển",
    agent: "Vi khuẩn Vibrio alginolyticus, V. harveyi, V. parahaemolyticus, V. anguillarum",
    group: "Vi khuẩn",
    species: ["ca-mu", "ca-chem", "ca-bop", "ca-chim-vay-vang"],
    severity: "Nguy hiểm",
    summary: "Bệnh vi khuẩn phổ biến nhất trên cá biển nuôi ao và lồng bè tại Việt Nam, gây tróc vảy, vết loét đỏ ăn sâu vào cơ, rách vây và đục mắt.",
    symptoms: [
      "Trên thân xuất hiện các mảng đỏ, tróc vảy rồi phát triển thành vết loét đỏ hoặc trắng xám ăn sâu vào thịt",
      "Gốc vây xuất huyết, tia vây bị xơ rách, đuôi mòn cụt",
      "Mắt có thể đục trắng hoặc lồi nhẹ, cá giảm ăn và bơi lờ đờ gần mặt nước",
      "Mổ khám thấy gan xuất huyết hoặc nhạt màu, xoang bụng có thể chứa dịch đỏ",
    ],
    causes: [
      "Cá bị xây xát da do đánh bắt, phân cỡ, cọ lưới hoặc do ngoại ký sinh trùng (sán lá, rận cá) cắn",
      "Vùng nuôi lồng bè ô nhiễm hữu cơ do cá tạp thừa, mật độ lồng quá dày",
      "Thay đổi độ mặn đột ngột sau mưa lớn hoặc nắng nóng kéo dài",
    ],
    protocol: [
      "Tách riêng cá bị loét nặng (nếu điều kiện lồng/ao cho phép) và loại bỏ cá chết khỏi khu nuôi.",
      "Kiểm tra ký sinh trùng bám da/mang vì Vibrio thường bội nhiễm từ vết cắn ký sinh; xử lý ký sinh đồng thời nếu có.",
      "Với ao đất/bể: sát trùng nước bằng Iodine theo liều hướng dẫn; với lồng bè: vệ sinh lưới lồng, có thể tắm Iodine ngắn cho cá (cần chuyên gia xác nhận nồng độ và thời gian tắm theo từng loài).",
      "Giảm 30–50% thức ăn; trộn kháng sinh được phép (như Florfenicol, Oxytetracycline hoặc Doxycycline) theo kháng sinh đồ và chỉ định của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
      "Bổ sung Vitamin C, Beta-glucan và bổ gan 7–10 ngày để lành vết loét và phục hồi sức khoẻ.",
    ],
    prevention: [
      "Thao tác nhẹ nhàng khi san thưa, vận chuyển; tắm sát trùng phòng nhiễm khuẩn sau khi phân cỡ",
      "Quản lý thức ăn cá tạp tươi sạch hoặc dùng thức ăn viên công nghiệp, tránh dư thừa gây ô nhiễm lồng",
      "Định kỳ kiểm soát ngoại ký sinh trùng và bổ sung Vitamin C vào thức ăn",
    ],
    productIds: ["iodine-90", "florfenicol-10", "vitamin-c-25", "beta-glucan", "bo-gan-plus", "men-tieu-hoa"],
    sources: [
      "Nghiên cứu cá chim vây vàng nhiễm V. alginolyticus, âm tính VNN/Iridovirus (vjol.info.vn/vinhuni/article/download/92266/78085)",
    ],
  },
  {
    id: "lien-cau-khuan-ca-bien",
    name: "Bệnh liên cầu khuẩn, mù mắt ở cá biển",
    agent: "Vi khuẩn Streptococcus iniae (và Streptococcus agalactiae)",
    group: "Vi khuẩn",
    species: ["ca-chem", "ca-bop"],
    severity: "Nguy hiểm",
    summary: "Gây đục mắt, lồi mắt dẫn đến mù một hoặc hai bên, kèm bơi xoay tròn mất phương hướng và xuất huyết nắp mang ở cá chẽm, cá bớp nuôi lồng mùa nắng nóng.",
    symptoms: [
      "Mắt cá đục trắng, sưng lồi, xuất huyết quanh hốc mắt; nặng có thể vỡ nhãn cầu gây mù",
      "Cá bơi xoay tròn, nghiêng thân hoặc bơi vòng sát mặt nước do tổn thương thần kinh",
      "Xuất huyết đỏ ở gốc vây, nắp mang và vùng quanh hậu môn",
      "Thân cá chuyển sẫm màu, bụng có thể chướng nhẹ, cá bỏ ăn chết rải rác kéo dài"
    ],
    causes: [
      "Nhiệt độ nước tăng cao (> 29–30 °C) kết hợp oxy hoà tan giảm vào mùa nắng nóng",
      "Mật độ nuôi dày trong lồng bè hoặc ao, dòng chảy kém",
      "Cho ăn cá tạp không đảm bảo vệ sinh mang mầm vi khuẩn"
    ],
    protocol: [
      "Vớt bỏ cá đã mù hoàn toàn, cá bơi xoay nặng và cá chết để cắt nguồn lây trong lồng/ao.",
      "Giảm 40–50% lượng thức ăn, tăng thông thoáng lưới lồng hoặc tăng quạt khí trong ao.",
      "Lấy mẫu làm kháng sinh đồ; dùng kháng sinh được phép nhạy cảm với vi khuẩn Gram dương (như Amoxicillin, Florfenicol hoặc Doxycycline) theo chỉ định của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
      "Kết hợp trộn Vitamin C, Beta-glucan và men tiêu hoá; sát trùng nước ao nuôi bằng Iodine."
    ],
    prevention: [
      "Sử dụng vaccine phòng Streptococcus được phép lưu hành cho cá chẽm, cá bớp giống (theo khuyến cáo chuyên môn)",
      "Giảm mật độ nuôi và vệ sinh lồng sạch sẽ trước mùa nắng nóng",
      "Sử dụng thức ăn công nghiệp chất lượng tốt hoặc cá tạp tươi sạch đã xử lý hợp vệ sinh"
    ],
    productIds: ["iodine-90", "florfenicol-10", "vitamin-c-25", "beta-glucan", "men-tieu-hoa"],
  },
  {
    id: "dom-trang-noi-tang-ca-bop",
    name: "Bệnh đốm trắng nội tạng ở cá bớp",
    agent: "Vi khuẩn Photobacterium damselae subsp. piscicida (và nhóm Nocardia sp. gây u hạt tương tự)",
    group: "Vi khuẩn",
    species: ["ca-bop"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh vi khuẩn rất nguy hiểm trên cá bớp nuôi lồng tại miền Trung, đặc trưng bởi vô số nốt đốm trắng nhỏ như hạt tấm trong thận, lá lách và gan; có thể gây chết tới 80–100%.",
    symptoms: [
      "Cá bỏ ăn, thân sậm màu, bơi lờ đờ tách đàn, có thể xuất hiện nốt sần hoặc vết loét trên da (đặc biệt nếu do Nocardia)",
      "Mổ khám thấy rất nhiều đốm trắng hoặc u hạt trắng xám kích thước 0,5–2 mm trên lá lách, thận và gan",
      "Lá lách và thận sưng to, mang nhợt màu",
      "Cá chết tăng nhanh khi nhiệt độ nước thay đổi vào mùa mưa hoặc mùa lạnh"
    ],
    causes: [
      "Mùa mưa lạnh, nhiệt độ và độ mặn vùng nuôi lồng bè biến động mạnh",
      "Nguồn nước ô nhiễm, mật độ lồng nuôi quá dày, cá ăn cá tạp tươi không kiểm soát mầm bệnh",
      "Cá bị suy yếu sau nhiễm ký sinh trùng hoặc xây xát cơ học"
    ],
    protocol: [
      "Chú ý an toàn khi mổ khám: mang găng tay vì Photobacterium damselae có thể gây nhiễm trùng qua vết thương hở ở người.",
      "Gửi mẫu phân lập vi khuẩn và làm kháng sinh đồ để phân biệt Photobacterium damselae với Nocardia sp. (vì Nocardia rất khó trị bằng kháng sinh).",
      "Vớt bỏ ngay cá chết và cá yếu đem tiêu huỷ xa vùng nuôi; giảm 50% lượng thức ăn.",
      "Nếu xác định do Photobacterium damselae ở giai đoạn sớm: dùng kháng sinh được phép (như Florfenicol hoặc Oxytetracycline/Doxycycline) theo kháng sinh đồ và hướng dẫn của cán bộ thú y 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
      "Bổ sung bổ gan, Vitamin C và Beta-glucan 7–10 ngày để hỗ trợ phục hồi."
    ],
    prevention: [
      "Hạn chế tối đa cho ăn cá tạp ươn bẩn; ưu tiên thức ăn viên công nghiệp chất lượng cao",
      "Nuôi mật độ vừa phải, vệ sinh lưới lồng định kỳ và tránh di chuyển lồng vào vùng nước ô nhiễm",
      "Tăng cường Vitamin C và Beta-glucan trước mùa mưa lạnh"
    ],
    productIds: ["florfenicol-10", "bo-gan-plus", "vitamin-c-25", "beta-glucan", "iodine-90"],
  },
  {
    id: "san-la-don-chu-ca-bien",
    name: "Bệnh sán lá đơn chủ ở cá biển",
    agent: "Sán lá đơn chủ Neobenedenia spp., Benedenia spp. (da, mắt) và Diplectanum / Pseudorhabdosynochus (mang)",
    group: "Ký sinh trùng",
    species: ["ca-mu", "ca-chem"],
    severity: "Trung bình",
    summary: "Sán ký sinh trên da, mắt và mang cá biển gây đục mắt, tróc vảy, cá cọ mình vào lưới lồng và dễ dẫn đến bội nhiễm lở loét do Vibrio.",
    symptoms: [
      "Cá hay cọ thân vào thành lồng lưới, bơi giật cục, nhảy lên mặt nước",
      "Mắt cá có màng trắng đục; khi ngâm cá trong nước ngọt 3–5 phút thấy các phiến sán trắng đục dẹt rơi ra đáy thau",
      "Da tiết nhiều nhớt, có mảng trầy xước, tróc vảy hoặc đốm đỏ nhẹ",
      "Mang nhợt màu nhiều nhớt, cá giảm ăn và chậm lớn"
    ],
    causes: [
      "Lưới lồng lâu ngày không vệ sinh tạo nơi bám cho trứng sán lá",
      "Mật độ nuôi dày, dòng chảy kém trong vịnh/đầm kín",
      "Cá giống mang sẵn sán lá không được tắm nước ngọt trước khi thả lồng"
    ],
    protocol: [
      "Tắm nước ngọt sạch (không chứa chlorine) có sục khí mạnh trong 5–10 phút để sán bong rụng khỏi da và mắt (theo dõi sát phản ứng của cá, vớt ra ngay nếu cá ngửa bụng).",
      "Vệ sinh, phơi nắng lưới lồng sạch để loại bỏ trứng sán bám trên lưới.",
      "Trường hợp nhiễm nặng ở mang: có thể dùng Praziquantel trộn thức ăn hoặc tắm H₂O₂ / Formalin theo liều được phép và hướng dẫn của kỹ sư thuỷ sản (cần chuyên gia xác nhận nồng độ tắm phù hợp nhiệt độ và cỡ cá); tuyệt đối không dùng Trichlorfon hay Cypermethrin.",
      "Sau tắm ký sinh: trộn Vitamin C và theo dõi vết trầy xước để phòng bội nhiễm Vibrio."
    ],
    prevention: [
      "Tắm nước ngọt định kỳ cho cá giống trước khi thả và định kỳ 2–4 tuần/lần trong mùa dịch",
      "Thay rửa, phơi khô lưới lồng thường xuyên để cắt vòng đời trứng sán",
      "Nuôi mật độ hợp lý tại vùng có dòng chảy lưu thông tốt"
    ],
    productIds: ["diet-ky-sinh", "iodine-90", "vitamin-c-25", "oxy-vien"],
  },
  {
    id: "trung-qua-dua-bien",
    name: "Bệnh đốm trắng / trùng quả dưa biển",
    agent: "Trùng lông Cryptocaryon irritans",
    group: "Ký sinh trùng",
    species: ["ca-mu", "ca-bop"],
    severity: "Nguy hiểm",
    summary: "Ký sinh trùng đơn bào nước mặn tạo dày đặc chấm trắng li ti như hạt muối trên da, vây và mang; gây ngạt thở và chết nhanh ở cá giống, cá nuôi mật độ cao.",
    symptoms: [
      "Trên da, vây và mang nổi nhiều đốm trắng nhỏ li ti 0,5–1 mm như rắc muối",
      "Da tiết nhiều nhớt đục, mắt có thể mờ đục, vây rách nhẹ",
      "Mang nhợt nhạt nhiều nhớt, cá thở gấp, nổi đầu sát dòng nước chảy",
      "Cá bỏ ăn, cọ mình vào lồng/thành bể và chết nhanh nếu nhiễm nặng"
    ],
    causes: [
      "Nhiệt độ nước ấm (24–30 °C) kết hợp mật độ nuôi dày trong bể/ao/lồng vùng nước tù",
      "Đáy bể hoặc lưới lồng bẩn lưu giữ bào nang ký sinh trùng",
      "Lây lan nhanh qua nguồn nước và cá mới nhập không cách ly"
    ],
    protocol: [
      "Với cá nuôi bể/ao: hạ thấp mật độ, chuyển cá sang bể sạch định kỳ 2–3 ngày/lần (phương pháp luân chuyển bể để cắt vòng đời bào nang) hoặc tắm Formalin / CuSO₄ được phép theo hướng dẫn kỹ thuật, chạy sục khí mạnh (cần chuyên gia xác nhận liều CuSO₄ theo độ kiềm nước biển).",
      "Với cá nuôi lồng bè: tắm nước ngọt 5–10 phút có sục khí mạnh kết hợp thay lưới sạch và di chuyển lồng ra khu vực nước lưu thông tốt hơn nếu có thể.",
      "Tuyệt đối không sử dụng Xanh Malachite (chất cấm tại Việt Nam).",
      "Trộn Vitamin C và Beta-glucan vào thức ăn 5–7 ngày để tăng sức đề kháng, phòng bội nhiễm Vibrio."
    ],
    prevention: [
      "Cách ly và kiểm tra kỹ cá giống trước khi thả chung vùng nuôi",
      "Thay lưới lồng định kỳ, giữ đáy ao/bể sạch sẽ và mật độ nuôi vừa phải",
      "Tránh để nước nuôi biến động nhiệt độ đột ngột"
    ],
    productIds: ["diet-ky-sinh", "oxy-vien", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "ran-ca-bien",
    name: "Bệnh rận cá biển",
    agent: "Giáp xác ký sinh Caligus spp. (rận biển) và nhóm chân đều Isopoda",
    group: "Ký sinh trùng",
    species: ["ca-bop", "ca-mu", "ca-chem"],
    severity: "Trung bình",
    summary: "Giáp xác bám chặt lên da, vây, mang và khoang miệng cá để hút máu, gây xuất huyết điểm, gầy yếu và tạo vết thương cho vi khuẩn Vibrio tấn công.",
    symptoms: [
      "Quan sát bằng mắt thường thấy các con rận dẹt màu trắng trong, nâu nhạt hoặc xám (dài 3–15 mm) bám trên da, đầu, gốc vây hoặc trong miệng cá",
      "Vị trí rận bám bị xuất huyết đỏ, tróc vảy hoặc loét nhỏ",
      "Cá ngứa ngáy, quẫy mạnh, nhảy lên mặt nước và cọ vào lưới lồng",
      "Cá gầy yếu, chậm lớn, mang nhợt màu khi nhiễm dày"
    ],
    causes: [
      "Vùng nuôi lồng bè mật độ cao, dòng chảy yếu và nước giàu hữu cơ",
      "Lây từ cá biển hoang dã xung quanh lồng bè",
      "Không kiểm tra và vệ sinh lưới lồng định kỳ"
    ],
    protocol: [
      "Tuyệt đối không dùng Trichlorfon (Dipterex), Cypermethrin hay Deltamethrin (đều bị cấm sử dụng trong thuỷ sản tại Việt Nam).",
      "Tắm nước ngọt sạch có sục khí mạnh trong 5–10 phút giúp rận Caligus bong rụng; với rận lớn Isopoda bám trong miệng/mang có thể kết hợp gắp cơ học nhẹ nhàng cho cá lớn.",
      "Hoặc tắm H₂O₂ / chế phẩm diệt ký sinh được phép lưu hành tại Việt Nam theo đúng hướng dẫn kỹ thuật (cần chuyên gia xác nhận liều theo nhiệt độ nước và loài cá).",
      "Vệ sinh lưới lồng ngay sau khi tắm cá; trộn Vitamin C và theo dõi ngừa bội nhiễm Vibrio tại vết cắn."
    ],
    prevention: [
      "Vệ sinh, thay lưới lồng định kỳ để giảm nơi trú ẩn của ấu trùng rận",
      "Kiểm tra thân, mang và khoang miệng cá định kỳ hàng tuần",
      "Đảm bảo mật độ nuôi và khoảng cách giữa các lồng hợp lý"
    ],
    productIds: ["diet-ky-sinh", "iodine-90", "vitamin-c-25", "oxy-vien"],
  },
  {
    id: "sung-voi-oc-buou",
    name: "Bệnh sưng vòi ở ốc bươu, ốc nhồi",
    agent: "Vi khuẩn cơ hội Aeromonas spp., Vibrio spp. trong bùn đáy ô nhiễm (cần chuyên gia xác nhận định danh chủng theo từng vùng nuôi)",
    group: "Vi khuẩn",
    species: ["oc-buou"],
    severity: "Nguy hiểm",
    summary: "Bệnh rất hay gặp ở ao đất tù đọng và bể bạt nuôi ốc bươu đen; vòi ốc sưng phù, tấy đỏ hoặc lở loét khiến ốc không ăn được, nổi nghiêng và chết hàng loạt.",
    symptoms: [
      "Vòi ốc sưng to bất thường, tấy đỏ hoặc có vết loét, không thụt gọn vào vỏ được",
      "Mài ốc khép không kín, tiết nhiều dịch nhớt trắng đục và có mùi hôi",
      "Ốc nổi nghiêng hoặc nổi lơ lửng trên mặt nước, dạt vào bờ, bỏ ăn",
      "Ốc chết rải rác rồi lan nhanh sang cả ao nếu nước không được thay xử lý"
    ],
    causes: [
      "Đáy ao hoặc bể bạt tích tụ nhiều thức ăn thừa, phân ốc và bùn thối",
      "Nước ao tù đọng lâu ngày không thay, khí độc NH₃, H₂S cao",
      "Mật độ thả quá dày, mưa nắng thất thường làm sốc pH và nhiệt độ"
    ],
    protocol: [
      "Vớt bỏ ngay toàn bộ ốc chết, ốc bệnh nặng nổi mặt nước đem tiêu huỷ xa ao.",
      "Ngưng cho ăn 1–2 ngày; thay từ từ 30–50% lượng nước sạch đã lắng lọc (tránh thay 100% gây sốc), hút bỏ bùn và thức ăn thừa dưới đáy bể/ao.",
      "Sát trùng nước bằng Iodine hoặc BKC liều nhẹ phù hợp cho nhuyễn thể theo hướng dẫn kỹ thuật (cần chuyên gia xác nhận liều an toàn cho ốc bươu ở từng mật độ).",
      "Sau 24–48 giờ sát trùng: cấy men vi sinh xử lý đáy và nước để phân huỷ hữu cơ.",
      "Khi ốc ăn trở lại: giảm 50% thức ăn trong 3–5 ngày, trộn Vitamin C và men tiêu hoá vào thức ăn mềm."
    ],
    prevention: [
      "Cải tạo ao kỹ trước vụ, vét bùn và bón vôi bột khử đáy",
      "Thay nước định kỳ 20–30%/tuần, vớt sạch thức ăn thừa sau 3–4 giờ cho ăn",
      "Duy trì mật độ nuôi hợp lý, thả bèo tấm/bèo tây che mát 40–50% mặt ao và cấy vi sinh định kỳ"
    ],
    productIds: ["iodine-90", "men-vi-sinh-day", "men-vi-sinh-nuoc", "vitamin-c-25", "men-tieu-hoa"],
  },
  {
    id: "mon-dit-thoi-vo-oc-buou",
    name: "Bệnh mòn đít, thối vỏ ở ốc bươu",
    agent: "Thiếu khoáng (Canxi, Magie), pH thấp/nước phèn, kết hợp vi sinh vật ăn mòn vỏ",
    group: "Môi trường-dinh dưỡng",
    species: ["oc-buou"],
    severity: "Trung bình",
    summary: "Chóp đuôi (đít) vỏ ốc bị ăn mòn thành rãnh hoặc lỗ thủng, vỏ giòn mỏng và dễ vỡ; thường gặp ở bể bạt, bể xi măng hoặc ao vùng đất phèn thiếu khoáng.",
    symptoms: [
      "Phần chóp đuôi vỏ ốc bị ăn mòn trắng bệch, có rãnh sâu hoặc thủng lỗ nhỏ",
      "Vỏ ốc mỏng, giòn, dễ sứt mẻ ở vành miệng, bề mặt vỏ xỉn màu",
      "Mài ốc mỏng yếu, ốc chậm lớn, còi cọc",
      "Trường hợp nặng, vết thủng ăn sâu vào thịt gây nhiễm khuẩn làm ốc chết rải rác"
    ],
    causes: [
      "Nước nuôi có pH thấp (< 6,5), nhiễm phèn hoặc độ kiềm quá thấp",
      "Thiếu hụt Canxi, Magie trong nước và khẩu phần ăn (nhất là khi nuôi bể bạt không có nền đất)",
      "Đáy ao tích tụ hữu cơ phân huỷ sinh axit ăn mòn lớp vỏ canxi"
    ],
    protocol: [
      "Đo pH và độ kiềm; bón vôi Dolomite hoặc CaCO₃ liều vừa phải để nâng và ổn định pH ở mức 7,0–8,0.",
      "Tạt khoáng tổng hợp giàu Canxi, Magie định kỳ 3–5 ngày/lần vào buổi chiều tối để ốc hấp thu tái tạo vỏ.",
      "Thay 20–30% nước sạch nếu nước nhiễm phèn hoặc giàu hữu cơ, cấy men vi sinh làm sạch đáy.",
      "Bổ sung bèo tấm, rau xanh giàu dinh dưỡng kết hợp trộn khoáng ăn và Vitamin C vào thức ăn trong 7–10 ngày."
    ],
    prevention: [
      "Kiểm tra pH và kiềm hàng tuần, bón vôi định kỳ sau mưa lớn",
      "Tạt khoáng định kỳ (đặc biệt quan trọng với mô hình nuôi bể bạt, bể xi măng)",
      "Cung cấp thức ăn đa dạng (bèo tấm, lá sắn, bầu bí, cám bổ sung khoáng)"
    ],
    productIds: ["voi-dolomite", "khoang-tat", "khoang-an", "vitamin-c-25", "men-vi-sinh-day"],
  },
  {
    id: "benh-duong-ruot-oc-buou",
    name: "Bệnh đường ruột ở ốc bươu",
    agent: "Vi khuẩn đường ruột cơ hội (như Aeromonas spp.) do thức ăn ôi thiu, nấm mốc",
    group: "Vi khuẩn",
    species: ["oc-buou"],
    severity: "Nguy hiểm",
    summary: "Thường phát sinh khi cho ốc ăn thức ăn ôi thiu, dư thừa hoặc nước thay đổi đột ngột; ốc bỏ ăn, tiết nhớt nhiều, nổi nghiêng và chết rải rác đến hàng loạt.",
    symptoms: [
      "Ốc bỏ ăn hoặc ăn rất ít, nằm nổi nghiêng trên mặt nước hoặc bám lờ đờ trên giá thể",
      "Tiết nhiều dịch nhớt trắng đục quanh miệng vỏ, phân lỏng hoặc đứt khúc",
      "Khi tách vỏ kiểm tra thấy ống ruột trống rỗng, đứt đoạn hoặc sưng nhão có mùi hôi",
      "Tỷ lệ hao hụt tăng dần sau các đợt mưa lớn hoặc sau khi đổi nguồn thức ăn"
    ],
    causes: [
      "Cho ăn rau củ quả bị dập úng, lên men, thức ăn công nghiệp ẩm mốc hoặc tồn dư thuốc bảo vệ thực vật",
      "Thức ăn thừa phân huỷ ngay dưới đáy ao tạo ổ vi khuẩn đường ruột",
      "Thay nước hoặc chuyển đổi thức ăn quá đột ngột làm rối loạn tiêu hoá"
    ],
    protocol: [
      "Ngưng cho ăn 1–2 ngày, vớt bỏ hoàn toàn thức ăn thừa và ốc chết nổi trên mặt nước.",
      "Thay 30% nước sạch từ từ, cấy men vi sinh xử lý đáy và nước; nếu ao quá bẩn có thể sát trùng nhẹ bằng Iodine trước khi cấy vi sinh 24–48 giờ.",
      "Khi cho ăn lại: dùng thức ăn tươi sạch (ưu tiên bèo tấm rửa sạch hoặc cám mịn) trộn men tiêu hoá và Vitamin C liên tục 5–7 ngày.",
      "Không tự ý dùng kháng sinh bừa bãi cho ốc; trường hợp chết hàng loạt cần lấy mẫu gửi cơ quan thú y xác định tác nhân (cần chuyên gia xác nhận)."
    ],
    prevention: [
      "Chỉ cho ăn rau củ tươi sạch, không thuốc trừ sâu, không ẩm mốc",
      "Cho ăn lượng vừa đủ vào buổi sáng sớm và chiều mát, vớt bỏ thức ăn dư thừa",
      "Định kỳ trộn men tiêu hoá 2–3 lần/tuần và thay nước giữ môi trường sạch"
    ],
    productIds: ["men-tieu-hoa", "vitamin-c-25", "men-vi-sinh-day", "iodine-90"],
  },
  {
    id: "dong-rong-ky-sinh-oc-buou",
    name: "Bệnh đóng rong, ký sinh bám vỏ ở ốc bươu",
    agent: "Rong rêu, tảo sợi bám vỏ và ngoại ký sinh trùng (trùng lông, giun sán nhỏ)",
    group: "Ký sinh trùng",
    species: ["oc-buou"],
    severity: "Trung bình",
    summary: "Vỏ ốc phủ dày rong rêu và sinh vật bám, kèm các rãnh nhỏ li ti trên vỏ và mài mỏng do ký sinh trùng, làm ốc nặng nề, chậm lớn và suy yếu.",
    symptoms: [
      "Vỏ ốc bị phủ lớp rong rêu, tảo xanh hoặc nhớt nâu dày đặc, sờ thấy nhám nặng",
      "Mép vỏ, nắp mài hoặc chóp vỏ có các đường rãnh li ti ăn mòn, nắp mài mỏng đi",
      "Ốc di chuyển chậm chạp, bám cụm một chỗ, giảm sức ăn",
      "Một số con thịt mềm nhão, nổi đầu chết rải rác khi nhiễm nặng"
    ],
    causes: [
      "Ao nuôi tù đọng, ít thay nước, giàu chất hữu cơ và ánh nắng chiếu gắt trực tiếp",
      "Mật độ nuôi quá dày, không thả đủ bèo che bóng mát mặt nước",
      "Không cải tạo, rắc vôi diệt trứng ký sinh trùng trước khi thả giống"
    ],
    protocol: [
      "Thay 30% nước sạch, vớt bớt rong tảo trôi nổi và điều chỉnh mật độ bèo che phủ khoảng 40–50% mặt ao.",
      "Sát trùng nước bằng Iodine hoặc BKC theo liều an toàn cho ốc (cần chuyên gia xác nhận liều cụ thể với từng cỡ ốc), sau 48 giờ cấy men vi sinh làm sạch nước.",
      "Bón vôi CaCO₃ hoặc Dolomite định kỳ để ổn định pH và hạn chế rong bám phát triển.",
      "Trộn Vitamin C và khoáng ăn vào thức ăn 5–7 ngày giúp ốc khoẻ và cứng vỏ."
    ],
    prevention: [
      "Vét bùn, bón vôi và phơi đáy ao kỹ trước vụ để diệt mầm ký sinh trùng",
      "Thay nước định kỳ, tránh nuôi quá dày và giữ độ che phủ mặt nước hợp lý",
      "Quản lý lượng thức ăn không để dư thừa làm phú dưỡng nguồn nước"
    ],
    productIds: ["iodine-90", "voi-dolomite", "men-vi-sinh-nuoc", "vitamin-c-25", "khoang-an"],
  },
  {
    id: "sung-voi-rung-voi-oc-huong",
    name: "Bệnh sưng vòi, đơ vòi, rụng vòi ở ốc hương",
    agent: "Vi khuẩn Vibrio spp. (như V. alginolyticus, V. parahaemolyticus) kết hợp đáy cát ô nhiễm",
    group: "Vi khuẩn",
    species: ["oc-huong"],
    severity: "Rất nguy hiểm",
    summary: "Hội chứng bệnh nguy hiểm và phổ biến nhất trong nghề nuôi ốc hương tại Việt Nam; vòi ốc sưng phù, đơ cứng, chảy nhớt rồi hoại tử rụng vòi gây chết hàng loạt.",
    symptoms: [
      "Vòi ốc sưng phồng bất thường, có chấm đỏ hoặc vết loét, đơ cứng không co rút vào vỏ được",
      "Giai đoạn nặng vòi mủn nát rồi rụng đứt khỏi thân, chảy nhiều dịch nhầy trắng có mùi hôi",
      "Ốc bỏ ăn, không vùi mình xuống cát, nằm lộ trên mặt cát hoặc bò lên thành bể/bạt",
      "Nắp mài mở hở không khép kín, ốc chết rải rác rồi lan nhanh thành hàng loạt"
    ],
    causes: [
      "Nền cát đáy ao/bể tích tụ lâu ngày thức ăn cá tạp dư thừa, phân ốc sinh khí độc H₂S, NH₃",
      "Mật độ vi khuẩn Vibrio tăng cao trong nước và tầng cát đáy",
      "Nắng nóng kéo dài làm độ mặn tăng cao (> 35–37‰) hoặc mưa lớn giảm độ mặn đột ngột gây sốc"
    ],
    protocol: [
      "Vớt bỏ ngay toàn bộ ốc chết, ốc đã rụng vòi hoặc mở mài đem tiêu huỷ xa vùng nuôi.",
      "Ngưng cho ăn 2–3 ngày (hoặc giảm 50% lượng ăn khi ốc mới chớm bệnh) để giảm ô nhiễm đáy cát.",
      "Thay 30–50% nước biển sạch đã lắng lọc, tăng sục khí và xới rửa nền cát nhẹ nhàng (với bể xi măng có thể chuyển ốc khoẻ sang bể cát sạch).",
      "Sát trùng nước bằng Iodine liều phù hợp cho nhuyễn thể; sau 24–48 giờ cấy men vi sinh xử lý đáy (Bacillus spp.) phân huỷ chất thải trong cát.",
      "Khi ốc bắt đầu ăn lại: rửa sạch thức ăn tươi, trộn Vitamin C, men tiêu hoá; chỉ dùng kháng sinh được phép (như Oxytetracycline/Doxycycline) khi có kết quả phân lập/kháng sinh đồ và chỉ định của cán bộ thú y (cần chuyên gia xác nhận liều và thời gian ngưng thuốc trên ốc hương)."
    ],
    prevention: [
      "Rửa sạch, sát trùng và phơi kỹ nền cát trước mỗi vụ nuôi; định kỳ xới cát và cấy vi sinh đáy 5–7 ngày/lần",
      "Dùng thức ăn tươi sống (cá tạp, giáp xác) còn tươi sạch, vớt bỏ toàn bộ xương và thức ăn thừa sau 2–3 giờ",
      "Quản lý ổn định độ mặn (25–33‰) và nhiệt độ, không thả nuôi mật độ quá dày"
    ],
    productIds: ["iodine-90", "men-vi-sinh-day", "men-vi-sinh-nuoc", "vitamin-c-25", "men-tieu-hoa"],
  },
  {
    id: "trang-than-thoi-thit-oc-huong",
    name: "Bệnh trắng thân, thối thịt ở ốc hương",
    agent: "Vi khuẩn Vibrio spp. bội nhiễm sau sốc môi trường (độ mặn, nhiệt độ, khí độc đáy)",
    group: "Vi khuẩn",
    species: ["oc-huong"],
    severity: "Rất nguy hiểm",
    summary: "Cơ chân và phần thịt ốc hương chuyển trắng bệch, mềm nhũn rồi thối rữa có mùi hôi nồng; thường bùng phát vào mùa mưa lũ hoặc nắng nóng gay gắt.",
    symptoms: [
      "Phần cơ chân và thân mềm của ốc chuyển màu trắng bệch, mất hoa văn sắc nét bình thường",
      "Thịt ốc mềm nhũn, dễ rách nát, nặng thì thối rữa bốc mùi hôi thối",
      "Ốc nằm lộ trên mặt cát, không vùi đáy, phản xạ co rút rất yếu khi chạm vào",
      "Tỷ lệ chết tăng rất nhanh nếu đáy cát đen bẩn và độ mặn dao động mạnh"
    ],
    causes: [
      "Mưa lớn kéo dài làm độ mặn giảm đột ngột dưới ngưỡng thích hợp của ốc hương",
      "Nền cát đáy đen hôi, tích tụ khí độc H₂S, NH₃ và vi khuẩn Vibrio mật độ cao",
      "Cho ăn thức ăn tươi ươn thối hoặc không vớt thức ăn thừa"
    ],
    protocol: [
      "Thu gom sạch ốc chết và ốc thối thịt hàng ngày đem chôn vôi xa khu nuôi để tránh làm bùng phát vi khuẩn.",
      "Cắt giảm hoàn toàn thức ăn trong 2 ngày đầu, tăng cường chạy sục khí đáy.",
      "Điều chỉnh dần độ mặn về ngưỡng ổn định (25–33‰) bằng cách thay 30–50% nước biển sạch đã xử lý; với bể nuôi cần rửa hoặc thay lớp cát sạch.",
      "Sát trùng nước bằng Iodine, sau 24–48 giờ cấy men vi sinh xử lý đáy và Zeolite hấp thụ khí độc.",
      "Trộn Vitamin C và Beta-glucan vào thức ăn khi ốc hồi phục; trường hợp nhiễm khuẩn nặng tham vấn cán bộ thú y về kháng sinh đồ và thuốc được phép."
    ],
    prevention: [
      "Dự trữ nước biển sạch độ mặn ổn định để cấp bổ sung khi mưa lớn kéo dài",
      "Kiểm soát chặt chất lượng thức ăn tươi, vệ sinh sàng ăn và vớt thức ăn thừa đúng giờ",
      "Cấy men vi sinh xử lý nền cát định kỳ và kiểm tra mật độ Vibrio trong nước"
    ],
    productIds: ["iodine-90", "men-vi-sinh-day", "zeolite-hat", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "giun-duc-vo-polydora-oc-huong",
    name: "Bệnh giun nhiều tơ đục vỏ ở ốc hương",
    agent: "Giun nhiều tơ đục vỏ Polydora spp. (nhóm Polychaeta)",
    group: "Ký sinh trùng",
    species: ["oc-huong"],
    severity: "Trung bình",
    summary: "Giun nhiều tơ đục các hang nhỏ li ti trên vỏ đá vôi của ốc hương làm vỏ giòn rỗ, dễ vỡ, khiến ốc chậm lớn và giảm mạnh giá trị thương phẩm.",
    symptoms: [
      "Trên bề mặt vỏ ốc xuất hiện các lỗ nhỏ li ti, rãnh đục hình chữ U hoặc mảng rỗ xù xì",
      "Mặt trong vỏ có thể xuất hiện các túi bùn màu nâu đen tại vị trí giun đục xuyên sâu",
      "Vỏ ốc trở nên giòn, dễ nứt vỡ khi thu hoạch hoặc vận chuyển",
      "Ốc giảm tốc độ tăng trưởng, gầy yếu và dễ bị vi khuẩn xâm nhập nếu vỏ bị thủng"
    ],
    causes: [
      "Nền cát đáy ao/bể lâu ngày nhiều bùn hữu cơ tạo môi trường cho giun nhiều tơ sinh sôi",
      "Nước cấp không được lọc kỹ để ấu trùng giun nhiều tơ từ biển vào ao",
      "Mật độ nuôi dày, không vệ sinh nền cát định kỳ giữa các giai đoạn nuôi"
    ],
    protocol: [
      "Rửa sạch nền cát, thay nước biển đã lọc qua túi lọc mịn để loại bỏ ấu trùng giun lơ lửng.",
      "Áp dụng biện pháp ngâm/tắm nước muối ưu trương hoặc nước ngọt ngắn (cần chuyên gia xác nhận nồng độ và thời gian ngâm an toàn cho từng cỡ ốc hương để diệt Polydora mà không làm sốc chết ốc).",
      "Tuyệt đối không sử dụng hoá chất diệt giun/côn trùng nằm trong danh mục cấm (như Trichlorfon, Cypermethrin).",
      "Tạt khoáng bổ sung Canxi, Magie giúp ốc dày vỏ và cấy men vi sinh đáy giữ nền cát sạch."
    ],
    prevention: [
      "Phơi khô, rửa sạch và xử lý cát đáy bằng Chlorine kỹ trước khi thả giống mới",
      "Lọc nước cấp qua hệ thống ao lắng và túi lọc vải mịn để ngăn ấu trùng sinh vật đục vỏ",
      "Kiểm tra định kỳ vỏ ốc và mật độ giun tạp trong nền cát"
    ],
    productIds: ["chlorine-70", "khoang-tat", "men-vi-sinh-day"],
  },
  {
    id: "mon-vo-oc-huong",
    name: "Bệnh mòn vỏ, vỏ xù xì ở ốc hương",
    agent: "pH và độ kiềm thấp, thiếu khoáng (Ca, Mg), nền cát tích tụ H₂S/axit",
    group: "Môi trường-dinh dưỡng",
    species: ["oc-huong"],
    severity: "Trung bình",
    summary: "Lớp vỏ ngoài của ốc hương mất độ bóng, bị ăn mòn trắng bạc hoặc xù xì từ chóp vỏ, làm ốc yếu, giảm giá bán và dễ vỡ vỏ khi thu hoạch.",
    symptoms: [
      "Bề mặt vỏ ốc mất độ bóng, chuyển màu trắng phấn, xù xì, đặc biệt rõ ở phần chóp vỏ",
      "Vành miệng vỏ mỏng, mềm hoặc sứt mẻ, ốc khó phát triển thêm vòng xoắn mới",
      "Màu hoa văn nâu đặc trưng của vỏ ốc bị mờ nhạt",
      "Ốc chậm lớn, tỷ lệ phân cỡ cao"
    ],
    causes: [
      "Độ kiềm thấp (< 100 mg/L) và pH dao động thấp do mưa nhiều hoặc nền cát nhiễm phèn, tích tụ axit hữu cơ",
      "Thiếu khoáng Canxi, Magie trong nước nuôi mật độ cao",
      "Nền đáy nhiều chất hữu cơ phân huỷ yếm khí sinh H₂S"
    ],
    protocol: [
      "Kiểm tra pH, độ kiềm và khí độc đáy; bón vôi Dolomite hoặc CaCO₃ để duy trì pH 7,8–8,3 và kiềm 120–160 mg/L.",
      "Tạt khoáng tổng hợp giàu Canxi, Magie định kỳ 3–5 ngày/lần vào buổi tối.",
      "Thay 30% nước biển sạch, kết hợp Zeolite và men vi sinh xử lý đáy cát để khử khí độc và chất hữu cơ.",
      "Bổ sung khoáng ăn và Vitamin C vào thức ăn trong 7–10 ngày."
    ],
    prevention: [
      "Kiểm tra pH và kiềm định kỳ 2 lần/tuần, xử lý vôi ngay sau các trận mưa lớn",
      "Bổ sung khoáng tạt định kỳ trong suốt chu kỳ nuôi, nhất là giai đoạn ốc lớn nhanh",
      "Cải tạo nền cát sạch, không để bùn đen tích tụ dưới đáy"
    ],
    productIds: ["voi-dolomite", "khoang-tat", "khoang-an", "zeolite-hat", "men-vi-sinh-day", "vitamin-c-25"],
  },
  {
    id: "do-chan-lo-loet-ech",
    name: "Bệnh đỏ chân, đỏ đùi, lở loét ở ếch",
    agent: "Vi khuẩn Aeromonas hydrophila (và Pseudomonas spp.)",
    group: "Vi khuẩn",
    species: ["ech"],
    severity: "Nguy hiểm",
    summary: "Bệnh nhiễm khuẩn huyết phổ biến nhất ở ếch nuôi vèo và bể xi măng, gây xuất huyết đỏ rực mặt trong đùi, cẳng chân và lở loét da sâu.",
    symptoms: [
      "Mặt trong đùi, cẳng chân, kẽ ngón chân và vùng bụng xuất hiện các đốm đỏ hoặc mảng tụ huyết sưng tấy",
      "Trên da lưng, miệng, đùi xuất hiện các vết lở loét nông đến sâu, nặng có thể mòn cụt ngón chân",
      "Ếch bỏ ăn, nằm lì trên giá thể hoặc bơi yếu lờ đờ",
      "Mổ khám thấy gan, thận sưng xuất huyết, xoang bụng tích dịch vàng lẫn máu"
    ],
    causes: [
      "Nước bể/vèo ô nhiễm nặng do phân ếch và thức ăn thừa lâu ngày không thay",
      "Mật độ nuôi quá dày, ếch cắn nhau hoặc nhảy va đập do tiếng động lớn gây trầy xước da",
      "Thay đổi thời tiết đột ngột, nắng mưa thất thường làm ếch bị sốc"
    ],
    protocol: [
      "Vớt cách ly ngay những con bị lở loét nặng và loại bỏ ếch chết đem chôn vôi, không vứt ra nguồn nước chung.",
      "Thay nước sạch hoàn toàn (với bể) hoặc thay nước ao/giữ dòng chảy sạch (với vèo); sát trùng nước và giá thể bằng Iodine theo liều hướng dẫn.",
      "Giảm 30–50% lượng thức ăn; dùng kháng sinh được phép (như Florfenicol, Doxycycline hoặc Oxytetracycline) trộn thức ăn theo kháng sinh đồ và hướng dẫn của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc; tuyệt đối không dùng Enrofloxacin, Ciprofloxacin hay Chloramphenicol.",
      "Kết hợp trộn Vitamin C, bổ gan và men tiêu hoá 7–10 ngày giúp nhanh lành vết loét."
    ],
    prevention: [
      "Thay nước bể/vèo hàng ngày hoặc định kỳ, vệ sinh sàn ăn và giá thể sạch sẽ",
      "Phân cỡ định kỳ để giảm tình trạng ếch lớn cắn ếch nhỏ, đặt vèo nơi yên tĩnh tránh ếch giật mình nhảy vèo",
      "Định kỳ sát trùng nước bằng Iodine và bổ sung Vitamin C vào thức ăn"
    ],
    productIds: ["iodine-90", "florfenicol-10", "bo-gan-plus", "vitamin-c-25", "men-tieu-hoa"],
  },
  {
    id: "mu-mat-veo-co-xoe-tay-ech",
    name: "Bệnh mù mắt, vẹo cổ, xoè tay ở ếch",
    agent: "Vi khuẩn Elizabethkingia miricola / E. meningoseptica và Streptococcus agalactiae",
    group: "Vi khuẩn",
    species: ["ech"],
    severity: "Rất nguy hiểm",
    summary: "Hội chứng viêm màng não và tổn thương võng mạc rất nguy hiểm trên ếch nuôi tại ĐBSCL, làm ếch đục mù mắt, cổ vẹo nghiêng một bên, xoè tay co cứng và bơi xoay tròn.",
    symptoms: [
      "Một hoặc cả hai mắt sưng lồi, có màng trắng đục hoặc mủ trong mắt dẫn đến mù, không bắt được mồi",
      "Cổ ếch vẹo nghiêng hẳn sang một bên (quẹo cổ/niễng), cột sống cong lệch",
      "Hai chi trước xoè rộng, co cứng bất thường (xoè tay), mất thăng bằng khi bơi",
      "Ếch bơi xoay tròn hoặc lật ngửa bụng, chết rải rác kéo dài với tỷ lệ hao hụt rất cao"
    ],
    causes: [
      "Nước nuôi ô nhiễm hữu cơ, khí độc NH₃ cao, ít sát trùng vèo/bể",
      "Nuôi mật độ dày, thời tiết giao mùa nắng mưa thất thường gây sốc nhiệt",
      "Ếch giống yếu hoặc đồng huyết (cận huyết) từ trại giống kém chất lượng làm giảm miễn dịch"
    ],
    protocol: [
      "Lọc loại bỏ ngay những con đã mù hai mắt, vẹo cổ nặng, xoè tay không còn khả năng bắt mồi đem tiêu huỷ hợp vệ sinh vì không thể hồi phục và là ổ phát tán vi khuẩn.",
      "Thay nước sạch, giảm mật độ vèo/bể và sát trùng môi trường nước, giá thể bằng Iodine hoặc BKC.",
      "Lấy mẫu ếch mới chớm bệnh gửi phòng thí nghiệm làm kháng sinh đồ (vi khuẩn Elizabethkingia rất dễ kháng thuốc); dùng kháng sinh được phép nhạy cảm (như Florfenicol, Doxycycline hoặc Amoxicillin) theo chỉ định của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
      "Giảm 30–50% thức ăn trong thời gian trị bệnh, trộn thêm Vitamin C, Beta-glucan, bổ gan và vitamin A/khoáng tổng hợp (cần chuyên gia xác nhận hàm lượng vitamin A phù hợp)."
    ],
    prevention: [
      "Chọn mua ếch giống khoẻ từ cơ sở uy tín, tránh giống cận huyết",
      "Giữ nước sạch, thay nước và sát trùng bể/vèo định kỳ 5–7 ngày/lần",
      "Không nuôi quá dày, tăng cường Vitamin C và Beta-glucan vào lúc chuyển mùa"
    ],
    productIds: ["iodine-90", "bkc-80", "florfenicol-10", "vitamin-c-25", "beta-glucan", "bo-gan-plus"],
  },
  {
    id: "chuong-bung-ech",
    name: "Bệnh chướng bụng, đường ruột ở ếch",
    agent: "Vi khuẩn đường ruột (Aeromonas hydrophila, Pseudomonas spp.) kết hợp trùng lông đường ruột (Balantidium spp., Cepedea spp.)",
    group: "Vi khuẩn",
    species: ["ech"],
    severity: "Nguy hiểm",
    summary: "Bụng ếch phình căng chứa đầy hơi hoặc dịch nước, hậu môn có thể lồi đỏ, ếch nổi lềnh bềnh mất khả năng lặn và chết hàng loạt nếu không xử lý sớm.",
    symptoms: [
      "Bụng ếch căng phồng to tròn bất thường, sờ thấy mềm chứa hơi hoặc dịch lỏng",
      "Ếch nổi lềnh bềnh trên mặt nước hoặc nằm ngửa, khó lặn xuống đáy",
      "Đi phân lỏng, phân trắng hoặc phân sống; một số con bị lồi hậu môn, xuất huyết quanh hậu môn",
      "Mổ khám thấy ruột sưng đỏ, chứa nhiều dịch nhầy bọt khí và thức ăn không tiêu"
    ],
    causes: [
      "Cho ếch ăn quá no, không đúng cử hoặc dùng thức ăn ẩm mốc, ôi thiu, hết hạn sử dụng",
      "Nước nuôi bẩn, nhiều thức ăn thừa phân huỷ làm vi khuẩn và ký sinh trùng đường ruột phát triển mạnh",
      "Nhiệt độ môi trường giảm đột ngột sau mưa làm rối loạn tiêu hoá của ếch"
    ],
    protocol: [
      "Ngưng cho ăn hoàn toàn 1–2 ngày đầu để giảm áp lực tiêu hoá, sau đó chỉ cho ăn lại 50% khẩu phần.",
      "Vớt bỏ ếch chết, thay nước sạch và sát trùng bể/vèo bằng Iodine.",
      "Trộn men tiêu hoá liều cao, Vitamin C và tỏi xay/chế phẩm thảo dược đường ruột được phép vào thức ăn 5–7 ngày.",
      "Nếu đàn ếch tiếp tục chết và mổ khám có xuất huyết ruột nặng: dùng kháng sinh được phép theo kháng sinh đồ và chỉ định của cán bộ thú y (tuyệt đối KHÔNG dùng Enrofloxacin, Ciprofloxacin hay Metronidazole vì đều thuộc danh mục cấm tại Việt Nam)."
    ],
    prevention: [
      "Cho ăn đúng nguyên tắc 4 định, không cho ăn quá no vào buổi tối lạnh hoặc khi trời mưa lớn",
      "Bảo quản thức ăn nơi khô ráo, tuyệt đối không dùng cám ẩm mốc",
      "Định kỳ trộn men tiêu hoá 2–3 lần/tuần và thay nước giữ vèo/bể sạch"
    ],
    productIds: ["iodine-90", "men-tieu-hoa", "vitamin-c-25", "florfenicol-10"],
  },
  {
    id: "gan-than-mu-ech",
    name: "Bệnh gan thận mủ ở ếch",
    agent: "Vi khuẩn Edwardsiella spp. (E. tarda / E. ictaluri — cần chuyên gia xác nhận chủng gây bệnh phổ biến theo từng vùng)",
    group: "Vi khuẩn",
    species: ["ech"],
    severity: "Nguy hiểm",
    summary: "Bệnh nội tạng gây hao hụt lớn trên ếch nuôi thịt; bên ngoài ếch gầy yếu da nhợt nhạt, khi mổ khám thấy chi chít đốm mủ trắng li ti trên gan và thận.",
    symptoms: [
      "Ếch bỏ ăn, da nhợt màu, gầy yếu, nằm tách đàn trên giá thể, bụng có thể chướng nhẹ",
      "Đôi khi có xuất huyết rải rác vùng bụng hoặc gốc đùi",
      "Mổ khám thấy gan sưng to, tái nhợt hoặc bầm sậm, trên gan và thận có nhiều đốm trắng nhỏ như hạt tấm",
      "Ếch chết rải rác tăng dần qua nhiều ngày nếu không phát hiện mổ khám sớm"
    ],
    causes: [
      "Môi trường nước ao/vèo nuôi ô nhiễm, nuôi chung ao với cá da trơn nhiễm bệnh hoặc dùng nguồn nước sông bị nhiễm khuẩn",
      "Thức ăn kém chất lượng, dư thừa gây thối nước",
      "Thời tiết giao mùa, mưa lũ làm giảm sức đề kháng của đàn ếch"
    ],
    protocol: [
      "Tách riêng đàn bệnh, vớt bỏ ếch chết đem chôn vôi và giảm 50% lượng thức ăn.",
      "Thay nước sạch, sát trùng nước và giá thể bằng Iodine hoặc BKC.",
      "Dùng kháng sinh được phép (như Florfenicol hoặc Oxytetracycline/Doxycycline) trộn thức ăn theo kháng sinh đồ và hướng dẫn của cán bộ thú y liên tục 5–7 ngày, tuân thủ thời gian ngưng thuốc.",
      "Sau đợt dùng thuốc: trộn bổ gan, men tiêu hoá và Vitamin C 7–10 ngày để phục hồi chức năng gan thận."
    ],
    prevention: [
      "Không nuôi vèo ếch trong ao cá đang có dịch gan thận mủ; xử lý sạch nguồn nước cấp",
      "Quản lý tốt lượng thức ăn và vệ sinh bể/vèo thường xuyên",
      "Định kỳ bổ sung bổ gan, Vitamin C và men tiêu hoá vào khẩu phần ăn"
    ],
    productIds: ["iodine-90", "bkc-80", "florfenicol-10", "bo-gan-plus", "men-tieu-hoa", "vitamin-c-25"],
  },
  {
    id: "nam-da-ech",
    name: "Bệnh nấm da (nấm thuỷ mi) ở ếch",
    agent: "Nấm Saprolegnia spp., Achlya spp.",
    group: "Nấm",
    species: ["ech"],
    severity: "Trung bình",
    summary: "Thường bùng phát vào mùa lạnh hoặc sau khi ếch bị xây xát da; trên lưng, đầu, bẹn và kẽ ngón chân mọc các búi sợi nấm trắng xám như bông gòn.",
    symptoms: [
      "Trên da vùng đầu, lưng, bẹn, nách hoặc kẽ ngón chân mọc các búi sợi nấm trắng đục hoặc xám như bông gòn",
      "Các búi nấm thường bám ngay trên vết trầy xước hoặc vết cắn cũ",
      "Ếch ngứa ngáy, cọ quậy nhiều, bơi lội yếu và giảm ăn",
      "Nếu kéo dài có thể bội nhiễm vi khuẩn gây loét da và chết rải rác"
    ],
    causes: [
      "Nhiệt độ nước xuống thấp vào mùa lạnh hoặc mưa kéo dài (< 22 °C)",
      "Ếch bị xây xát da do nuôi quá dày, cắn nhau hoặc thao tác vận chuyển mạnh tay",
      "Nước bể/vèo bẩn, ít ánh nắng và giá thể ẩm mốc"
    ],
    protocol: [
      "Tuyệt đối không dùng Xanh Malachite hay Trifluralin (đều bị cấm trong thuỷ sản tại Việt Nam).",
      "Thay nước sạch, vệ sinh và phơi nắng giá thể/sàn nghỉ của ếch.",
      "Tắm cho ếch bị bệnh bằng dung dịch muối ăn 2–3% trong 5–10 phút (quan sát phản ứng của ếch, rút ngắn nếu ếch bị sốc) hoặc sát trùng bằng Iodine / KMnO₄ liều nhẹ theo hướng dẫn kỹ thuật (cần chuyên gia xác nhận liều tắm an toàn cho ếch non).",
      "Trộn Vitamin C và Beta-glucan vào thức ăn 5–7 ngày để hỗ trợ lành da và ngừa nhiễm khuẩn kế phát."
    ],
    prevention: [
      "Tránh làm trầy xước ếch khi san thưa, phân cỡ; không nuôi mật độ quá dày",
      "Giữ bể/vèo sạch, có ánh nắng chiếu vừa phải và che chắn giữ ấm vào mùa lạnh",
      "Định kỳ sát trùng nước và sàn nghỉ bằng Iodine"
    ],
    productIds: ["iodine-90", "bkc-80", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "dom-trang-cua-bien",
    name: "Bệnh đốm trắng ở cua biển",
    agent: "Virus WSSV (White Spot Syndrome Virus)",
    group: "Virus",
    species: ["cua-bien"],
    severity: "Rất nguy hiểm",
    summary: "Virus đốm trắng có khả năng lây truyền qua lại giữa tôm và cua biển trong cùng vuông nuôi quảng canh; cua bỏ ăn, xuất hiện đốm trắng dưới mai và chết nhanh trong 2–7 ngày.",
    symptoms: [
      "Mặt trong vỏ mai đầu ngực xuất hiện các đốm trắng tròn kích thước 0,5–2 mm (rõ nhất khi tách mai kiểm tra)",
      "Cua bỏ ăn đột ngột, phản xạ kẹp yếu, bò lờ đờ lên bờ hoặc dạt mé vuông",
      "Vỏ mai có thể hơi đổi màu hồng nhạt hoặc sẫm bất thường",
      "Cua chết rải rác rồi tăng nhanh thành hàng loạt, nhất là khi nuôi ghép trong vuông tôm đang có dịch WSSV"
    ],
    causes: [
      "Cua giống mang virus WSSV hoặc lây chéo từ tôm, giáp xác hoang dã trong cùng vuông nuôi",
      "Cua bị suy yếu do nhiễm đồng thời ký sinh trùng và biến động môi trường (mưa lớn, nhiệt độ giảm sâu)",
      "Cho ăn thức ăn tươi sống (tôm, còng, cua tạp) mang mầm bệnh WSSV"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus WSSV; gửi mẫu kiểm tra PCR để khẳng định và phân biệt với bệnh ký sinh trùng.",
      "Không xả nước vuông bệnh chưa xử lý ra kênh rạch chung; vớt bỏ cua chết đem chôn vôi.",
      "Nếu cua đạt kích cỡ thương phẩm: thu hoạch sớm để giảm thiệt hại.",
      "Với vuông/ao chưa nhiễm lân cận: hạn chế thay nước trong thời điểm vùng xung quanh có dịch, sát trùng nước cấp bằng Chlorine 30 ppm ở ao lắng trước khi cấp, ổn định pH và kiềm.",
      "Bổ sung Vitamin C và Beta-glucan (nếu nuôi bán thâm canh/nuôi hộp có cho ăn) để nâng sức đề kháng."
    ],
    prevention: [
      "Chọn cua giống khoẻ từ trại sản xuất uy tín, có kiểm tra mầm bệnh PCR âm tính WSSV",
      "Không cho cua ăn tôm, cua tạp chết không rõ nguồn gốc từ vùng dịch",
      "Cải tạo, diệt giáp xác tạp và sát trùng vuông/ao kỹ giữa các vụ, tránh nuôi liên tục kiểu thu tỉa thả bù kéo dài"
    ],
    productIds: ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "den-mang-cua-bien",
    name: "Bệnh đen mang ở cua biển",
    agent: "Đáy ao ô nhiễm (bùn đen, H₂S, NH₃) kết hợp vi khuẩn Vibrio spp., nấm (Fusarium) hoặc ký sinh bám mang",
    group: "Môi trường-dinh dưỡng",
    species: ["cua-bien"],
    severity: "Trung bình",
    summary: "Lá mang cua chuyển từ trắng ngà sang xám nâu rồi đen toàn bộ do bám chất bẩn, nấm và vi khuẩn; cua khó thở, bò lên bờ, bị ốp thịt và chết rải rác.",
    symptoms: [
      "Lật mai kiểm tra thấy các lá mang chuyển màu xám, nâu sậm hoặc đen đốm/đen toàn bộ",
      "Cua bò nhiều lên mé bờ hoặc tập trung chỗ nước nông, sủi bọt miệng do thiếu oxy",
      "Cua bỏ ăn, hoạt động chậm chạp, cầm lên thấy nhẹ tay (cua ốp)",
      "Chết rải rác, tăng mạnh vào những ngày thời tiết oi bức hoặc sau mưa lớn làm xáo trộn bùn đáy"
    ],
    causes: [
      "Bùn đáy vuông/ao tích tụ lâu năm, yếm khí sinh khí độc H₂S, NH₃ cao",
      "Nước giàu chất hữu cơ, ít thay nước hoặc hàm lượng oxy hoà tan thấp",
      "Nấm, vi khuẩn và nguyên sinh động vật bám phát triển dày trên tơ mang"
    ],
    protocol: [
      "Kiểm tra đáy ao và oxy hoà tan; thay 20–30% nước sạch đã lắng lọc nếu điều kiện vuông nuôi cho phép, tăng sục khí (với ao/hộp nuôi).",
      "Rải Zeolite hấp thụ khí độc và cấy men vi sinh xử lý đáy liên tục 3 ngày để phân huỷ bùn hữu cơ.",
      "Với ao/bể nuôi thâm canh: sát trùng nước bằng Iodine (hoặc tắm Formalin liều được phép theo hướng dẫn kỹ thuật cho cua nuôi bể — cần chuyên gia xác nhận liều tắm an toàn), sau 48 giờ cấy lại men vi sinh.",
      "Tuyệt đối không dùng Xanh Malachite hay Trifluralin; bổ sung Vitamin C vào thức ăn (nếu cho ăn) để cua phục hồi."
    ],
    prevention: [
      "Sên vét bùn đáy, bón vôi và phơi đáy ao kỹ trước khi thả cua giống",
      "Định kỳ sử dụng men vi sinh xử lý đáy và duy trì chất lượng nước ổn định",
      "Không cho ăn cá tạp dư thừa gây thối đáy ao/hộp nuôi"
    ],
    productIds: ["men-vi-sinh-day", "zeolite-hat", "iodine-90", "oxy-vien", "vitamin-c-25"],
  },
  {
    id: "mem-vo-lot-xac-cua-bien",
    name: "Bệnh mềm vỏ, lột xác không hoàn toàn ở cua biển",
    agent: "Thiếu khoáng (Ca, Mg, P), pH và độ kiềm thấp, sốc độ mặn hoặc dinh dưỡng kém",
    group: "Môi trường-dinh dưỡng",
    species: ["cua-bien"],
    severity: "Trung bình",
    summary: "Cua sau lột xác có mai mềm nhũn kéo dài không cứng lại được hoặc bị dính vỏ cũ không thoát ra hết, rất dễ bị cua khác ăn thịt hoặc suy kiệt chết.",
    symptoms: [
      "Vỏ mai cua mềm nhũn, bóp nhẹ lún sâu kéo dài quá 2–3 ngày sau khi lột xác",
      "Một số con bị kẹt vỏ cũ ở càng hoặc chân bò (lột xác không hoàn toàn), dễ rụng càng/chân",
      "Màu vỏ nhợt nhạt, cua nằm yếu một chỗ, dễ bị đồng loại tấn công",
      "Thường xuất hiện nhiều sau mưa lớn làm tụt độ mặn, tụt kiềm hoặc trong hệ thống nuôi cua hộp thiếu khoáng"
    ],
    causes: [
      "Độ kiềm nước quá thấp (< 80 mg/L), pH thấp, thiếu Canxi và Magie hoà tan",
      "Độ mặn biến động đột ngột vào mùa mưa",
      "Thức ăn thiếu khoáng chất, vitamin (đặc biệt ở mô hình nuôi thâm canh/nuôi hộp tuần hoàn)"
    ],
    protocol: [
      "Đo pH, độ kiềm và độ mặn; bón vôi Dolomite để nâng kiềm lên 120–160 mg/L và ổn định pH 7,5–8,5.",
      "Tạt khoáng tổng hợp giàu Canxi, Magie vào buổi tối liên tục 3–5 ngày để hỗ trợ cua cứng vỏ.",
      "Nếu nuôi hộp/thâm canh: trộn thêm khoáng ăn và Vitamin C vào thức ăn (hoặc bổ sung thức ăn tự nhiên giàu vỏ canxi như tép, ốc nghiền tươi sạch).",
      "Tăng nơi trú ẩn (chà, rong, ống nhựa) trong ao để hạn chế cua cứng vỏ ăn thịt cua mềm vỏ."
    ],
    prevention: [
      "Kiểm tra độ kiềm, pH và độ mặn định kỳ, bón vôi và tạt khoáng ngay sau mưa lớn",
      "Cung cấp khẩu phần ăn đủ khoáng và đạm chất lượng tốt",
      "Tạo nhiều giá thể trú ẩn và tránh thả mật độ quá dày"
    ],
    productIds: ["voi-dolomite", "khoang-tat", "khoang-an", "vitamin-c-25"],
  },
  {
    id: "benh-sua-duc-co-cua-bien",
    name: "Bệnh sữa, đục cơ ở cua biển",
    agent: "Trùng roi ký sinh máu Hematodinium spp. (có thể đồng nhiễm vi khuẩn Vibrio spp.)",
    group: "Ký sinh trùng",
    species: ["cua-bien"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh gây chết hàng loạt cua biển ở Cà Mau và ĐBSCL vào mùa nắng nóng độ mặn cao; dịch máu cua chuyển trắng đục như sữa, cơ thịt bở nhũn và có vị đắng.",
    symptoms: [
      "Khi bẻ khớp chân hoặc tách mai thấy dịch máu cua không trong mà chuyển màu trắng đục như sữa",
      "Các khớp chân và phần bụng (yếm) nhìn từ bên ngoài có ánh trắng đục bất thường, màu vỏ nhợt nhạt",
      "Cơ thịt cua bị đục, mềm nhũn, cua ốp nhẹ cân, mất phản xạ kẹp, bò lờ đờ lên bờ",
      "Cua chết rải rác tăng mạnh vào mùa khô (tháng 2–6) khi độ mặn cao (17–31‰)"
    ],
    causes: [
      "Nhiễm trùng roi hai roi ký sinh trong máu (Hematodinium spp.) lây lan qua nước và qua ăn xác cua bệnh",
      "Độ mặn tăng cao và nhiệt độ nước nóng kéo dài trong mùa khô kích thích ký sinh trùng bùng phát",
      "Tập quán nuôi quảng canh \"thu tỉa, thả bù\" liên tục không ngắt vụ làm mầm bệnh tồn lưu quanh năm"
    ],
    protocol: [
      "Hiện chưa có thuốc đặc trị hiệu quả trong ao nuôi đối với Hematodinium; gửi mẫu soi tươi dịch máu/PCR tại cơ quan thú y hoặc ĐH Cần Thơ để xác định chính xác.",
      "Vớt bỏ ngay cua chết và cua yếu bò bờ đem tiêu huỷ xa vuông nuôi để cắt nguồn lây qua tập tính ăn đồng loại.",
      "Thu hoạch sớm số cua khoẻ đã đạt cỡ thương phẩm; không thả bổ sung con giống mới khi vuông đang có cua chết.",
      "Sau thu hoạch: cải tạo triệt để, tháo cạn phơi đáy và sát trùng bằng Chlorine/vôi để ngắt vòng đời mầm bệnh (cần chuyên gia xác nhận thời gian ngắt vụ tối ưu tại từng địa phương).",
      "Nếu đang nuôi chưa thể thu: giữ mực nước sâu ổn định nhiệt độ, hạn chế độ mặn tăng quá cao và cấy vi sinh cải thiện đáy ao."
    ],
    prevention: [
      "Áp dụng nuôi theo vụ rõ ràng, có thời gian cải tạo và ngắt vụ thay vì thu tỉa thả bù liên tục",
      "Chủ động điều tiết mực nước vuông nuôi vào mùa nắng nóng (tháng 2–6) để tránh độ mặn và nhiệt độ tăng sốc",
      "Chọn cua giống sạch bệnh từ trại giống có xử lý nước tốt (lọc, ozone/UV)"
    ],
    productIds: ["chlorine-70", "men-vi-sinh-day", "men-vi-sinh-nuoc", "iodine-90"],
  },
  {
    id: "ky-sinh-trung-cua-bien",
    name: "Bệnh ký sinh trùng bám mang và nội ký sinh ở cua biển",
    agent: "Hà bám mang (Octolasmis spp.), nguyên sinh động vật (Epistylis, Acineta) và giáp xác nội ký sinh xoang thân (Portunion conformis, Sacculina spp.)",
    group: "Ký sinh trùng",
    species: ["cua-bien"],
    severity: "Nguy hiểm",
    summary: "Nhóm ký sinh trùng gây chết cua diện rộng tại Cà Mau: hà Octolasmis bám kín mang gây ngạt, còn nội ký sinh Portunion/Sacculina làm tiêu thịt (cua ốp bộp) và biến đổi hình thái yếm.",
    symptoms: [
      "Lật mai thấy nhiều chùm sinh vật nhỏ màu trắng đục có cuống (hà Octolasmis) bám dày trên tơ mang",
      "Hoặc dưới yếm cua xuất hiện khối túi ký sinh màu vàng/nâu (Sacculina), hoặc mở mai thấy khối nội ký sinh mềm trong khoang thân (Portunion)",
      "Cua bị ốp bộp (thịt tiêu biến, rất nhẹ cân), màu vỏ nhợt nhạt, cua đực có thể bị biến đổi hình dạng yếm rộng gần giống cua cái",
      "Cua yếu ớt, hoạt động chậm, dạt bờ và chết rải rác đến hàng loạt vào mùa khô độ mặn cao"
    ],
    causes: [
      "Độ mặn cao kéo dài (17–31‰, tháng 2–6) thuận lợi cho giáp xác ký sinh và vật chủ trung gian (giáp xác chân chèo) phát triển",
      "Vuông nuôi quảng canh ít cải tạo, thả nuôi nối tiếp không có thời gian ngắt vòng đời ký sinh trùng",
      "Nguồn nước cấp tự nhiên không qua lưới lọc mịn mang theo ấu trùng ký sinh"
    ],
    protocol: [
      "Với nội ký sinh xoang thân (Portunion, Sacculina): chưa có thuốc điều trị đặc hiệu; vớt loại bỏ cua bệnh nặng đem tiêu huỷ, thu hoạch sớm cua khoẻ và ngắt vụ cải tạo vuông để cắt vòng đời vật chủ trung gian.",
      "Với ngoại ký sinh bám mang (Octolasmis, Epistylis) ở ao bán thâm canh/bể: cải thiện chất lượng nước, kích thích cua lột xác bằng khoáng tạt để rũ bỏ vỏ và ký sinh bám cũ; có thể sát trùng nước bằng Iodine hoặc chế phẩm diệt ký sinh được phép theo hướng dẫn kỹ thuật (cần chuyên gia xác nhận liều an toàn trên cua biển; tuyệt đối không dùng Trichlorfon, Cypermethrin hay Deltamethrin).",
      "Định kỳ cấy men vi sinh xử lý đáy và nước để giảm hữu cơ, giữ mực nước sâu mát trong mùa khô."
    ],
    prevention: [
      "Cắt bỏ tập quán thu tỉa thả bù liên tục; tháo cạn, sên vét và bón vôi cải tạo vuông giữa các vụ",
      "Cấp nước qua lưới lọc mịn nhiều lớp để hạn chế vật chủ trung gian và ấu trùng ký sinh vào ao",
      "Chọn cua giống khoẻ từ trại ương sạch bệnh, không bám bẩn dị hình"
    ],
    productIds: ["diet-ky-sinh", "iodine-90", "khoang-tat", "men-vi-sinh-day", "chlorine-70"],
  },
  // Kho bệnh bổ sung đợt 2, theo docs/nghien-cuu/benh-thuy-san-bo-sung.md.
  {
    id: "benh-mo-duc-tpd-tom",
    name: "Bệnh mờ đục hậu ấu trùng (TPD / tôm thuỷ tinh)",
    agent: "Vi khuẩn Vibrio parahaemolyticus mang gen độc tố Vhvp (chủng độc lực cao mới nổi)",
    group: "Vi khuẩn",
    species: ["tom-the"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh mới nổi nguy hiểm ở giai đoạn hậu ấu trùng (PL4–PL12) và tôm mới thả ao ương, làm gan tuỵ và đường ruột mất màu trở nên trong suốt như thuỷ tinh, gây chết 80–100% chỉ trong 1–3 ngày.",
    symptoms: [
      "Thân tôm giống nhợt nhạt, trong suốt bất thường như thuỷ tinh khi soi dưới ánh sáng",
      "Gan tuỵ teo nhỏ, mất sắc tố vàng nâu chuyển sang trắng nhợt hoặc gần như trong suốt",
      "Đường ruột rỗng hoàn toàn không có thức ăn, tôm giảm bơi và chìm xuống đáy bể/ao ương",
      "Hao hụt tăng đột biến chỉ sau 24–72 giờ từ khi phát hiện dấu hiệu đầu tiên"
    ],
    causes: [
      "Tôm giống nhiễm mầm bệnh từ trại sản xuất giống hoặc thức ăn tươi sống (Artemia, tảo, giun nhiều tơ) chưa kiểm dịch",
      "Nước ương và dụng cụ trại giống không được khử trùng triệt để giữa các đợt ương",
      "Nhiệt độ nước cao và mật độ ương dày làm vi khuẩn độc lực nhân lên nhanh"
    ],
    protocol: [
      "Cách ly ngay bể ương hoặc ao gièo có tôm nghi nhiễm TPD, tuyệt đối không xả nước trực tiếp ra môi trường chung.",
      "Lấy mẫu tôm gửi phòng xét nghiệm thú y/viện nghiên cứu để xác định bằng PCR (phân biệt với AHPND và các bệnh đường ruột sớm).",
      "Nếu tỷ lệ hao hụt cao ở giai đoạn tôm giống mới thả: tiêu huỷ ổ dịch, khử trùng nước và dụng cụ bằng hoá chất sát trùng được phép theo hướng dẫn của cơ quan thú y địa phương trước khi xả thải.",
      "Với ao/bể lân cận chưa có dấu hiệu bệnh: siết chặt an toàn sinh học, tăng sục khí, giảm mật độ cho ăn tạm thời, bổ sung men vi sinh và tăng cường sức đề kháng bằng Vitamin C, Beta-glucan."
    ],
    prevention: [
      "Chỉ mua tôm giống tại cơ sở uy tín, có kết quả xét nghiệm âm tính với TPD, AHPND, WSSV và EHP",
      "Kiểm dịch và khử trùng kỹ nguồn nước cấp, ao ương và thức ăn tươi sống trước khi sử dụng",
      "Vệ sinh, sát trùng toàn bộ dụng cụ ương nuôi riêng biệt cho từng bể/ao để tránh lây nhiễm chéo"
    ],
    productIds: ["chlorine-70", "iodine-90", "men-vi-sinh-nuoc", "vitamin-c-25", "beta-glucan"]
  },
  {
    id: "benh-virus-anh-kim-div1",
    name: "Bệnh virus ánh kim (DIV1)",
    agent: "Virus ánh kim giáp xác Decapod Iridescent Virus 1 (DIV1 — họ Iridoviridae)",
    group: "Virus",
    species: ["tom-the", "tom-cang-xanh"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus nguy hiểm có thể lây trên cả tôm thẻ chân trắng và tôm càng xanh, gây tổn thương mô tạo máu và gan tuỵ, tỷ lệ chết luỹ tích có thể lên tới 80% nếu xâm nhập ao nuôi.",
    symptoms: [
      "Tôm bơi lờ đờ, mất định hướng rồi chìm xuống đáy ao, bỏ ăn nhanh",
      "Thân tôm thẻ thường chuyển màu hơi đỏ nhạt, vỏ mềm, đường ruột rỗng",
      "Gan tuỵ teo nhỏ, chuyển màu vàng nhạt hoặc trắng bệch",
      "Ở tôm càng xanh thường thấy vùng tam giác trắng đục đặc trưng ở gốc chủy đầu ngực"
    ],
    causes: [
      "Con giống mang mầm bệnh hoặc không rõ nguồn gốc kiểm dịch",
      "Cho ăn thức ăn tươi sống (giun nhiều tơ, giáp xác tạp, nhuyễn thể) chưa qua kiểm dịch hoặc xử lý nhiệt",
      "Nuôi ghép hoặc lấy chung nguồn nước giữa ao tôm thẻ và ao tôm càng xanh, cua, còng hoang dã mang virus"
    ],
    protocol: [
      "Chưa có thuốc đặc trị; lập tức khoanh vùng cách ly ao bệnh, không cấp thoát nước sang ao khác và báo cơ quan thú y địa phương.",
      "Lấy mẫu tôm sống có dấu hiệu bệnh gửi xét nghiệm PCR khẳng định DIV1.",
      "Nếu tôm đã đạt cỡ thương phẩm: thu hoạch sớm để giảm thiệt hại; trường hợp tôm nhỏ chết nhiều cần khử trùng toàn bộ nước ao bằng hoá chất sát trùng được phép theo hướng dẫn thú y trước khi xả bỏ.",
      "Ao lân cận chưa nhiễm: tăng cường an toàn sinh học, ổn định môi trường, bổ sung Vitamin C và Beta-glucan vào khẩu phần để nâng cao đề kháng."
    ],
    prevention: [
      "Kiểm dịch PCR âm tính DIV1 đối với tôm giống và đàn tôm bố mẹ trước khi thả",
      "Không sử dụng thức ăn tươi sống chưa qua xử lý nhiệt hoặc chưa xét nghiệm sạch bệnh",
      "Rào lưới chắn giáp xác hoang dã, không nuôi ghép tôm thẻ với tôm càng xanh trong cùng hệ thống nước"
    ],
    productIds: ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"]
  },
  {
    id: "benh-dom-den-tom",
    name: "Bệnh đốm đen, ăn mòn vỏ trên tôm",
    agent: "Vi khuẩn phân giải kitin (Vibrio spp., Aeromonas spp., Pseudomonas spp.) kết hợp tổn thương vỏ",
    group: "Vi khuẩn",
    species: ["tom-the", "tom-su"],
    severity: "Trung bình",
    summary: "Xuất hiện các đốm hoặc mảng màu nâu đen trên vỏ thân, phụ bộ và đuôi do vi khuẩn ăn mòn lớp kitin và phản ứng tạo sắc tố melanin, làm giảm mạnh giá trị thương phẩm và gây chết rải rác khi nhiễm nặng.",
    symptoms: [
      "Trên vỏ đầu ngực, các đốt bụng, chân bơi hoặc đuôi có nhiều chấm hay mảng đen sậm không đều",
      "Râu tôm bị gãy ngắn, đuôi và chân bò mòn cụt có viền nâu đen",
      "Vết đốm đen ăn sâu vào lớp vỏ kitin, bề mặt vỏ thô ráp, tôm khó lột xác",
      "Tôm giảm ăn, hoạt động yếu, dễ chết rải rác khi môi trường đáy ao xấu"
    ],
    causes: [
      "Mật độ nuôi quá dày làm tôm va chạm, cắn nhau gây trầy xước vỏ",
      "Đáy ao tích tụ nhiều bùn đen, chất hữu cơ, khí độc NH₃ và H₂S tạo điều kiện cho vi khuẩn ăn mòn vỏ phát triển",
      "Tôm thiếu khoáng chất và Vitamin C khiến vỏ mỏng, lâu hồi phục sau lột xác"
    ],
    protocol: [
      "Kiểm tra các chỉ tiêu nước và nền đáy; tăng cường siphon đáy, thay một phần nước sạch đã lắng lọc nếu có điều kiện.",
      "Sát trùng nước ao bằng chế phẩm sát trùng được phép để giảm mật độ vi khuẩn ăn mòn vỏ, sau đó cấy lại men vi sinh xử lý nước và đáy.",
      "Bổ sung khoáng tạt và kích thích tôm lột xác đồng loạt để loại bỏ lớp vỏ cũ mang đốm đen (khi sức khoẻ tôm còn đảm bảo).",
      "Trộn Vitamin C, khoáng ăn và men tiêu hoá vào thức ăn để hỗ trợ tái tạo vỏ mới; chỉ cân nhắc kháng sinh được phép theo kháng sinh đồ và hướng dẫn thú y nếu bội nhiễm toàn thân nặng."
    ],
    prevention: [
      "Duy trì mật độ thả hợp lý, hạn chế kéo lưới hoặc gây xây xát cơ học cho tôm",
      "Siphon đáy định kỳ, dùng men vi sinh giữ nền đáy sạch và kiểm soát mật độ Vibrio",
      "Bổ sung định kỳ khoáng chất và Vitamin C giúp vỏ tôm chắc khoẻ, lột xác đều"
    ],
    productIds: ["iodine-90", "men-vi-sinh-day", "khoang-tat", "khoang-an", "vitamin-c-25"]
  },
  {
    id: "benh-do-than-vi-khuan-tom",
    name: "Bệnh đỏ thân, hoại tử phụ bộ do vi khuẩn trên tôm",
    agent: "Vi khuẩn Vibrio spp. (V. harveyi, V. alginolyticus, V. parahaemolyticus) gây nhiễm trùng huyết",
    group: "Vi khuẩn",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary: "Nhiễm khuẩn toàn thân do Vibrio làm thân và các phụ bộ tôm chuyển đỏ hồng, đuôi phồng rộp hoặc cụt dần, dễ nhầm với bệnh đốm trắng WSSV nhưng không có đốm trắng dưới vỏ.",
    symptoms: [
      "Thân tôm, chân bơi và quạt đuôi chuyển màu hồng nhạt đến đỏ sậm nhưng không xuất hiện đốm trắng tròn dưới vỏ đầu ngực",
      "Phụ bộ (râu, chân bò, đuôi) bị sưng, phồng rộp hoặc mòn cụt dần",
      "Gan tuỵ sưng hoặc nhạt màu, đường ruột ít thức ăn hoặc rỗng",
      "Tôm bơi lờ đờ tấp mé bờ, giảm ăn rõ rệt và chết rải rác tăng dần"
    ],
    causes: [
      "Mật độ vi khuẩn Vibrio trong nước và bùn đáy ao tăng cao vượt ngưỡng an toàn",
      "Tôm bị stress kéo dài do thời tiết nắng nóng, mưa lớn, sụp tảo hoặc thiếu oxy đáy",
      "Xây xát cơ học sau kéo lưới, san thưa mở đường cho vi khuẩn xâm nhập vào máu"
    ],
    protocol: [
      "Lấy mẫu xét nghiệm PCR để loại trừ bệnh đốm trắng (WSSV) và hội chứng Taura (TSV) trước khi quyết định hướng xử lý.",
      "Giảm lượng thức ăn tạm thời, tăng cường quạt khí và siphon loại bỏ chất thải, tôm yếu/chết đáy ao.",
      "Sát trùng nước ao bằng chế phẩm được phép để hạ mật độ Vibrio, sau đó cấy lại men vi sinh phân huỷ hữu cơ.",
      "Bổ sung bổ gan, Vitamin C, Beta-glucan và men tiêu hoá vào thức ăn; trường hợp nặng cần làm kháng sinh đồ và dùng kháng sinh được phép theo hướng dẫn của cán bộ thú y, tuân thủ thời gian ngưng thuốc."
    ],
    prevention: [
      "Kiểm soát chặt mật độ vi khuẩn Vibrio định kỳ trong nước ao nuôi",
      "Duy trì màu nước, pH, kiềm và oxy hoà tan ổn định, tránh để tảo tàn đột ngột",
      "Cải tạo phơi đáy kỹ trước vụ và sử dụng men vi sinh định kỳ"
    ],
    productIds: ["iodine-90", "men-vi-sinh-nuoc", "bo-gan-plus", "vitamin-c-25", "beta-glucan"]
  },
  {
    id: "benh-nam-dong-tien-fusarium-tom",
    name: "Bệnh nấm đồng tiền, nấm mang (Fusarium) trên tôm",
    agent: "Nấm sợi Fusarium spp. (chủ yếu Fusarium solani, Fusarium moniliforme)",
    group: "Nấm",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary: "Nấm phát triển thành từng mảng tròn màu trắng xám bám dày trên bạt ao, ống oxy (nấm đồng tiền) và xâm nhập mang, vỏ, đường ruột tôm khi tôm ăn phải mảng nấm bong tróc, gây đen mang, phân trắng và hao hụt kéo dài.",
    symptoms: [
      "Trên bạt bờ ao, vỉ oxy và giá thể nổi nhiều mảng bám hình tròn như đồng tiền màu trắng ngà, xám hoặc nâu xanh, có mùi tanh đặc trưng",
      "Mang tôm chuyển màu nâu đen cục bộ, có vết tổn thương đen ở gốc chân hoặc khớp vỏ",
      "Đường ruột tôm đứt khúc, trống rỗng hoặc kèm phân lỏng, phân trắng do ngộ độc độc tố nấm",
      "Tôm ăn yếu, chậm lớn, ốp thân và chết rải rác nhất là sau khi lột xác"
    ],
    causes: [
      "Ao bạt tích tụ nhiều chất hữu cơ, màng sinh học bám thành bạt, vệ sinh bạt không triệt để giữa các vụ",
      "Nước ao độ mặn cao, nhiều chất lơ lửng và ít thay nước",
      "Chà rửa mảng nấm trực tiếp trong ao đang nuôi làm bào tử nấm phát tán mạnh và tôm ăn phải"
    ],
    protocol: [
      "Tuyệt đối không chà mạnh các mảng nấm đồng tiền trực tiếp xuống nước khi đang có tôm trong ao vì sẽ làm bào tử nấm lan rộng và tôm ăn phải gây ngộ độc ruột.",
      "Vớt bỏ nhẹ nhàng mảng nấm nổi, tăng cường siphon đáy và thay một phần nước sạch đã xử lý.",
      "Sử dụng chế phẩm sát trùng/diệt nấm được phép lưu hành trong thuỷ sản theo hướng dẫn kỹ thuật, sau đó cấy lại men vi sinh liều tăng cường để cạnh tranh dinh dưỡng trên bề mặt bạt.",
      "Trộn bổ gan, men tiêu hoá và Vitamin C vào thức ăn để hỗ trợ giải độc gan tuỵ và phục hồi đường ruột tôm."
    ],
    prevention: [
      "Sau mỗi vụ nuôi: vệ sinh sạch bạt, xử lý vôi/sát trùng bề mặt bạt và phơi nắng kỹ để diệt triệt để bào tử nấm",
      "Hạn chế dư thừa thức ăn, siphon đáy hàng ngày và định kỳ đánh men vi sinh làm sạch nhớt bạt",
      "Giữ độ trong và hàm lượng oxy hoà tan ổn định, tránh để chất hữu cơ bám dày trên thiết bị quạt khí"
    ],
    productIds: ["iodine-90", "bkc-80", "men-vi-sinh-day", "bo-gan-plus", "men-tieu-hoa"]
  },
  {
    id: "benh-nam-au-trung-lagenidium-tom",
    name: "Bệnh nấm ấu trùng (Lagenidium) trên tôm giống",
    agent: "Nấm thuỷ sinh Oomycetes (Lagenidium callinectes, Sirolpidium spp., Haliphthoros spp.)",
    group: "Nấm",
    species: ["tom-the", "tom-su"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh nấm nguy hiểm bậc nhất ở giai đoạn ấu trùng (Zoea, Mysis) và hậu ấu trùng mới chuyển giai đoạn, sợi nấm phát triển rất nhanh lấp đầy khoang thân làm tôm giống chết hàng loạt trong 1–2 ngày.",
    symptoms: [
      "Tôm giống bơi yếu, lơ lửng gần đáy bể, mất phản xạ hướng sáng và ngừng bắt mồi",
      "Cơ thể ấu trùng chuyển màu trắng đục bất thường, các phụ bộ dính bẩn và co cứng",
      "Quan sát qua kính lúp hoặc kính hiển vi thấy mạng lưới sợi nấm trong suốt lan dày trong cơ thịt và phần phụ",
      "Tỷ lệ chết tăng rất nhanh, có thể mất trắng cả bể ương chỉ trong 24–48 giờ"
    ],
    causes: [
      "Tôm mẹ hoặc trứng mang bào tử nấm truyền dọc sang ấu trùng",
      "Nguồn nước biển cấp vào trại giống không được lọc và khử trùng kỹ",
      "Mật độ ương quá cao, nhiều thức ăn dư thừa và xác lột không được vệ sinh sạch"
    ],
    protocol: [
      "Cách ly ngay bể ương có dấu hiệu nhiễm nấm, dùng riêng vợt, ống siphon và dụng cụ để tránh lây sang các bể khác.",
      "Loại bỏ ổ bệnh nặng nếu tỷ lệ nhiễm quá cao để bảo vệ toàn trại giống; khử trùng toàn bộ nước bể và thiết bị bằng chất sát trùng được phép trước khi xả bỏ.",
      "Tuyệt đối không sử dụng Trifluralin hay Malachite green vì là hoá chất cấm trong nuôi trồng thuỷ sản tại Việt Nam.",
      "Với các bể chưa nhiễm hoặc nghi ngờ rất nhẹ: thay nước sạch đã khử trùng kỹ, giảm thức ăn dư và tham khảo cán bộ kỹ thuật trại giống về biện pháp xử lý nước bằng chế phẩm được phép."
    ],
    prevention: [
      "Rửa trứng và sát trùng Nauplius đúng quy trình kỹ thuật bằng chế phẩm được phép trước khi thả bể ương",
      "Xử lý nước cấp trại giống qua hệ thống lắng lọc, UV/Ozone và kiểm tra vi sinh định kỳ",
      "Khử trùng triệt để bể ương, đường ống khí và dụng cụ giữa các đợt sản xuất giống"
    ],
    productIds: ["iodine-90", "chlorine-70", "men-vi-sinh-nuoc"]
  },
  {
    id: "benh-rot-cuc-thit-dinh-vo-tom",
    name: "Bệnh rớt cục thịt, lột xác dính vỏ trên tôm",
    agent: "Rối loạn lột xác do thiếu khoáng chất (Ca, Mg, K), độ kiềm thấp, sốc môi trường hoặc khí độc đáy ao",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary: "Tôm không thể thoát hoàn toàn khỏi lớp vỏ cũ khi lột xác (dính vỏ ở đầu ngực, chân hoặc đuôi), bị suy kiệt và chết chìm đáy theo từng đợt lột xác (thường gọi là rớt cục thịt).",
    symptoms: [
      "Vỏ cũ vẫn dính chặt ở vùng đầu ngực, chân bơi hoặc đốt đuôi sau khi tôm lột xác",
      "Thấy nhiều tôm chết mềm nhũn, vỏ nhăn nheo hoặc mất một phần thân (do đồng loại ăn) tập trung ở khu vực gom thải/rốn ao",
      "Tôm còn sống yếu ớt, màu vỏ xỉn, râu và chân dễ gãy, giảm sức ăn sau mỗi chu kỳ lột",
      "Thường bùng phát mạnh vào ban đêm, ngày rằm/mùng một hoặc sau mưa lớn kéo dài"
    ],
    causes: [
      "Hàm lượng khoáng hoà tan (Canxi, Magie, Kali) và độ kiềm nước quá thấp, đặc biệt ở ao nuôi độ mặn thấp",
      "Thiếu oxy hoà tan ở tầng đáy vào ban đêm khi tôm lột xác cần nhu cầu oxy tăng gấp đôi",
      "Sốc pH, sốc độ mặn sau mưa lớn hoặc tôm bị nhiễm ký sinh bám vỏ/khí độc đáy ao cao làm cản trở quá trình tách vỏ"
    ],
    protocol: [
      "Đo ngay pH, độ kiềm, độ mặn, oxy đáy và khí độc NH₃/NO₂⁻/H₂S để xác định yếu tố gây sốc.",
      "Tăng cường chạy quạt nước và sục khí đáy tối đa vào ban đêm và rạng sáng; rải oxy viên cấp cứu nếu oxy hoà tan thấp.",
      "Bón vôi Dolomite ổn định pH, nâng độ kiềm về ngưỡng thích hợp và tạt khoáng tổng hợp giàu Ca, Mg, K vào buổi tối trong nhiều ngày liên tiếp.",
      "Siphon loại bỏ xác tôm chết đáy ao ngay để tránh ô nhiễm nước và lây nhiễm khuẩn cơ hội; trộn thêm khoáng ăn và Vitamin C vào thức ăn."
    ],
    prevention: [
      "Theo dõi độ kiềm, pH và khoáng định kỳ hàng tuần, chủ động bổ sung khoáng trước và trong các chu kỳ lột xác",
      "Giữ oxy tầng đáy luôn đầy đủ, đặc biệt từ nửa đêm đến sáng sớm",
      "Quản lý tốt nền đáy, không để rong nhớt bám vỏ làm cản trở quá trình lột xác"
    ],
    productIds: ["khoang-tat", "khoang-an", "voi-dolomite", "oxy-vien", "vitamin-c-25"]
  },
  {
    id: "benh-trang-duoi-duc-co-mrnv-tom-cang-xanh",
    name: "Bệnh trắng đuôi, đục cơ (MrNV/XSV) ở tôm càng xanh",
    agent: "Macrobrachium rosenbergii nodavirus (MrNV) kết hợp virus vệ tinh Extra Small Virus (XSV)",
    group: "Virus",
    species: ["tom-cang-xanh"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus nguy hiểm nhất trên tôm càng xanh ở giai đoạn ấu trùng, hậu ấu trùng và tôm giống mới thả; cơ bụng và đuôi chuyển trắng sữa đục rồi lan ra toàn thân, có thể gây chết tới 100% đàn trong 2–5 ngày.",
    symptoms: [
      "Phần cơ ở đốt bụng cuối và đuôi chuyển từ trong suốt sang màu trắng đục như sữa",
      "Vùng trắng đục lan dần từ đuôi lên toàn bộ cơ bụng và phần đầu ngực, đuôi có thể hoại tử cụt dần",
      "Một số con xuất hiện hiện tượng phồng đầu ngực hoặc nổi bóng nước bất thường",
      "Tôm bơi lờ đờ, mất thăng bằng, bỏ ăn và chết hàng loạt rất nhanh ở giai đoạn giống"
    ],
    causes: [
      "Lây truyền dọc từ tôm bố mẹ mang virus MrNV/XSV sang ấu trùng",
      "Lây truyền ngang qua nguồn nước, dụng cụ trại giống hoặc ăn phải xác tôm bệnh",
      "Môi trường ương nuôi biến động mạnh (nhiệt độ, độ mặn, pH) kích hoạt bệnh bùng phát"
    ],
    protocol: [
      "Hiện chưa có thuốc đặc trị virus MrNV/XSV; cách ly ngay bể ương hoặc ao giống có tôm bệnh, không xả nước trực tiếp ra kênh rạch chung.",
      "Lấy mẫu tôm gửi phòng xét nghiệm để chẩn đoán chính xác bằng RT-PCR (phân biệt với đục cơ do vi khuẩn Lactococcus hoặc sốc môi trường).",
      "Nếu tỷ lệ hao hụt cao ở giai đoạn giống: tiêu huỷ đàn bệnh, khử trùng triệt để nước ao/bể và toàn bộ dụng cụ bằng chất sát trùng được phép theo hướng dẫn cơ quan thú y.",
      "Với ao nuôi lân cận chưa nhiễm: tăng cường sục khí, giữ môi trường ổn định, bổ sung Vitamin C và Beta-glucan vào thức ăn để nâng sức đề kháng."
    ],
    prevention: [
      "Sàng lọc RT-PCR âm tính với MrNV và XSV đối với cả tôm bố mẹ và tôm giống trước khi thả nuôi",
      "Áp dụng quy trình an toàn sinh học nghiêm ngặt tại trại giống, dùng riêng dụng cụ cho từng bể",
      "Ổn định nhiệt độ, pH và độ mặn trong suốt giai đoạn ương và mới thả giống"
    ],
    productIds: ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"]
  },
  {
    id: "benh-duc-co-vi-khuan-lactococcus-tom-cang-xanh",
    name: "Bệnh đục cơ do vi khuẩn Lactococcus ở tôm càng xanh",
    agent: "Vi khuẩn Gram dương Lactococcus garvieae (trước đây gọi là Enterococcus seriolicida)",
    group: "Vi khuẩn",
    species: ["tom-cang-xanh"],
    severity: "Nguy hiểm",
    summary: "Thường gặp trên tôm càng xanh giai đoạn nuôi thịt (tôm lớn) vào mùa nắng nóng hoặc giao mùa, làm cơ thân đục trắng, gan tuỵ sưng nhợt và gây chết rải rác kéo dài.",
    symptoms: [
      "Cơ phần bụng và đuôi tôm chuyển màu trắng đục mờ, mất độ trong bình thường nhưng tiến triển chậm hơn so với virus MrNV",
      "Tôm kém ăn, phản xạ chậm chạp, bò tấp mé bờ hoặc nằm im dưới đáy ao",
      "Gan tuỵ sưng to hoặc chuyển màu vàng nhợt, cơ thịt mềm nhão",
      "Tôm chết rải rác kéo dài nhiều ngày, tăng mạnh khi nhiệt độ nước cao hoặc sau mưa lớn"
    ],
    causes: [
      "Nước ao ô nhiễm hữu cơ, ít thay nước, nhiệt độ nước cao kéo dài trong mùa nắng nóng",
      "Mật độ nuôi dày, thiếu giá thể trú ẩn làm tôm cắn nhau gây vết thương cho vi khuẩn xâm nhập",
      "Thức ăn kém chất lượng hoặc môi trường pH, oxy biến động mạnh làm giảm miễn dịch của tôm"
    ],
    protocol: [
      "Gửi mẫu tôm xét nghiệm phân biệt với bệnh trắng đuôi do virus MrNV và làm kháng sinh đồ nếu cần thiết.",
      "Giảm lượng thức ăn, vớt bỏ ngay tôm yếu/chết để tránh lây lan do tập tính ăn đồng loại.",
      "Thay một phần nước sạch, tăng cường quạt khí và sát trùng nước ao bằng chế phẩm được phép, sau đó cấy lại men vi sinh xử lý đáy.",
      "Trộn Vitamin C, bổ gan và men tiêu hoá vào thức ăn; trường hợp nhiễm nặng có thể cân nhắc sử dụng kháng sinh được phép theo kết quả kháng sinh đồ và chỉ định của cán bộ thú y, tuân thủ thời gian ngưng thuốc."
    ],
    prevention: [
      "Giữ mực nước ao đủ sâu vào mùa nắng nóng để tránh sốc nhiệt, bố trí đủ giá thể trú ẩn cho tôm lột xác",
      "Quản lý mật độ nuôi hợp lý và không cho ăn dư thừa gây thối đáy",
      "Định kỳ dùng men vi sinh làm sạch đáy ao và bổ sung Vitamin C, khoáng chất"
    ],
    productIds: ["iodine-90", "men-vi-sinh-day", "bo-gan-plus", "vitamin-c-25", "men-tieu-hoa"]
  },
  {
    id: "benh-dom-nau-hoai-tu-vo-tom-cang-xanh",
    name: "Bệnh đốm nâu, ăn mòn vỏ ở tôm càng xanh",
    agent: "Vi khuẩn phân giải kitin (Aeromonas spp., Vibrio spp., Pseudomonas spp., Benekea spp.)",
    group: "Vi khuẩn",
    species: ["tom-cang-xanh"],
    severity: "Nguy hiểm",
    summary: "Xuất hiện các vết đốm nâu đến đen ăn mòn lớp vỏ kitin ở càng, râu, đuôi và thân tôm càng xanh, làm tôm mất giá trị thương phẩm, khó lột xác và dễ chết do bội nhiễm.",
    symptoms: [
      "Trên vỏ giáp đầu ngực, các đốt bụng, càng lớn và quạt đuôi xuất hiện các đốm hoặc mảng màu nâu rỉ sắt đến đen",
      "Càng, chân bò và râu bị ăn mòn, gãy cụt đầu mút, có viền thâm đen quanh vết loét",
      "Vết ăn mòn nặng có thể thủng lớp vỏ làm lộ phần cơ bên dưới dễ bội nhiễm nấm và vi khuẩn",
      "Tôm giảm ăn, hoạt động yếu, khó lột xác và dễ bị con khoẻ hơn tấn công"
    ],
    causes: [
      "Mật độ nuôi dày, thiếu chà/giá thể trú ẩn khiến tôm càng xanh (vốn có tập tính lãnh thổ cao) đánh nhau gây trầy xước vỏ và gãy càng",
      "Nền đáy ao hoặc ruộng tôm-lúa tích tụ nhiều bùn hữu cơ, chất thải thối rữa",
      "Sát thương cơ học khi kéo lưới san thưa, thu tỉa không cẩn thận"
    ],
    protocol: [
      "Cải thiện chất lượng nước bằng cách thay một phần nước sạch đã lắng lọc và tăng cường sục khí.",
      "Sát trùng nước ao bằng chế phẩm sát trùng được phép để giảm mật độ vi khuẩn phân giải kitin, sau đó cấy lại men vi sinh xử lý đáy.",
      "Bổ sung khoáng tạt để hỗ trợ tôm lột xác, thay lớp vỏ tổn thương; trộn thêm Vitamin C và khoáng ăn vào thức ăn.",
      "Bổ sung thêm giá thể trú ẩn (bó chà, lưới, ống nhựa) và hạn chế kéo lưới xáo trộn đàn tôm trong giai đoạn đang bệnh."
    ],
    prevention: [
      "Thả mật độ vừa phải, bố trí nhiều giá thể trú ẩn và phân cỡ hợp lý để giảm tôm cắn nhau",
      "Sên vét, phơi đáy ao kỹ trước vụ nuôi và duy trì men vi sinh đáy định kỳ",
      "Thao tác nhẹ nhàng khi kiểm tra, thu tỉa để tránh làm trầy xước vỏ và gãy càng"
    ],
    productIds: ["iodine-90", "men-vi-sinh-day", "khoang-tat", "khoang-an", "vitamin-c-25"]
  },
  {
    id: "benh-phong-mang-dong-voi-tom-cang-xanh",
    name: "Bệnh phồng mang do giáp xác ký sinh ở tôm càng xanh",
    agent: "Giáp xác chân đều họ Bopyridae ký sinh trong khoang mang (Probopyrus spp., như Probopyrus buitendijki)",
    group: "Ký sinh trùng",
    species: ["tom-cang-xanh"],
    severity: "Trung bình",
    summary: "Giáp xác ký sinh bám trong một bên khoang mang làm vỏ đầu ngực tôm càng xanh phồng lệch rõ rệt, chèn ép tơ mang, hút dịch máu khiến tôm còi cọc, chậm lớn và giảm giá bán.",
    symptoms: [
      "Một bên vỏ giáp đầu ngực phồng to bất thường, nhìn rõ khối u lệch hẳn so với bên còn lại",
      "Khi vạch nắp mang bên bị phồng thấy một cá thể ký sinh màu trắng ngà hoặc vàng xám bám chặt trên tơ mang",
      "Tôm còi cọc, chậm phát triển hơn hẳn đàn cùng lứa, thịt kém chắc",
      "Tôm dễ mệt, nổi đầu hoặc dạt bờ khi hàm lượng oxy hoà tan trong ao giảm"
    ],
    causes: [
      "Cấp nước trực tiếp từ sông, rạch tự nhiên không qua lưới lọc mịn mang theo vật chủ trung gian (giáp xác chân chèo copepod) và ấu trùng ký sinh",
      "Thu gom tôm giống đánh bắt tự nhiên hoặc tôm giống từ nguồn không kiểm soát kỹ",
      "Ao nuôi ít cải tạo, tồn lưu vật chủ trung gian và tôm tép hoang dã mang mầm bệnh"
    ],
    protocol: [
      "Hiện chưa có thuốc diệt trực tiếp giáp xác bopyrid an toàn trong ao thương phẩm mà không ảnh hưởng đến tôm nuôi; tuyệt đối không dùng hoá chất diệt giáp xác bị cấm (Trichlorfon, Cypermethrin, Deltamethrin).",
      "Vớt loại bỏ những con tôm bị phồng mang nặng khi kiểm tra sàng ăn hoặc thu tỉa để giảm nguồn phát tán ấu trùng ký sinh trong ao.",
      "Tăng cường sục khí để bù đắp khả năng hô hấp bị suy giảm và bổ sung dinh dưỡng (Vitamin C, khoáng chất) hỗ trợ đàn tôm khoẻ tăng trưởng.",
      "Sau khi kết thúc vụ nuôi: tháo cạn, vét bùn, bón vôi và phơi đáy ao kỹ để cắt đứt vòng đời vật chủ trung gian."
    ],
    prevention: [
      "Lọc kỹ nước cấp qua túi lọc vải mịn nhiều lớp để ngăn giáp xác chân chèo và tép tạp vào ao",
      "Chọn mua tôm giống sản xuất nhân tạo sạch bệnh, kiểm tra kỹ không bị phồng mang trước khi thả",
      "Cải tạo, diệt tạp và khử trùng ao triệt để giữa các vụ nuôi"
    ],
    productIds: ["chlorine-70", "voi-dolomite", "vitamin-c-25", "khoang-an"]
  },
  {
    id: "benh-vang-da-ca-tra",
    name: "Bệnh vàng da, vàng thịt ở cá tra",
    agent: "Rối loạn gan mật và tán huyết do nội ký sinh trùng đường mật, nhiễm khuẩn thứ cấp, độc tố nấm mốc thức ăn hoặc khí độc đáy ao",
    group: "Môi trường-dinh dưỡng",
    species: ["ca-tra"],
    severity: "Nguy hiểm",
    summary: "Sắc tố mật tích tụ trong máu và mô làm da bụng, vây, mắt và cơ thịt cá tra chuyển màu vàng nghệ; không chỉ gây hao hụt mà còn làm cá bị loại khỏi tiêu chuẩn chế biến xuất khẩu phi lê trắng.",
    symptoms: [
      "Vùng da bụng, gốc các vây, viền mắt và niêm mạc miệng chuyển sang màu vàng nhạt đến vàng nghệ rõ rệt",
      "Khi mổ khám thấy cơ thịt ngả vàng, mỡ nội tạng vàng sậm, túi mật sưng to và ống dẫn mật có thể tắc hoặc viêm",
      "Gan cá đổi màu vàng nhạt, bở hoặc sưng bất thường; mang nhợt màu",
      "Cá giảm ăn, bơi lờ đờ gần mặt nước và chết rải rác kéo dài"
    ],
    causes: [
      "Nội ký sinh trùng (sán lá, giun tròn, thích bào tử trùng) làm tắc nghẽn và viêm ống dẫn mật",
      "Lạm dụng kháng sinh kéo dài gây tổn thương tế bào gan nặng hoặc dùng thức ăn chứa sắc tố carotenoid cao, thức ăn bị ôi dầu, nhiễm độc tố nấm mốc",
      "Nền đáy ao ô nhiễm nặng tích tụ khí độc NH₃, H₂S và tảo độc nở hoa gây suy giảm chức năng gan mật"
    ],
    protocol: [
      "Ngừng ngay các loại kháng sinh đang sử dụng (nếu có) để giảm gánh nặng cho gan; kiểm tra lại chất lượng thức ăn, loại bỏ lô thức ăn ẩm mốc hoặc ôi dầu.",
      "Thu mẫu cá kiểm tra ký sinh trùng đường mật/nội tạng và vi khuẩn tại cơ sở chuyên môn để xử lý đúng nguyên nhân gốc.",
      "Cải thiện mạnh môi trường nước: thay nước sạch định kỳ, hút bùn đáy, sử dụng Zeolite và men vi sinh xử lý đáy để giảm khí độc.",
      "Trộn các chế phẩm hỗ trợ chức năng gan mật (Sorbitol, Methionine, Betaine), Vitamin C và men tiêu hoá vào thức ăn để hỗ trợ phục hồi tế bào gan và thải sắc tố mật."
    ],
    prevention: [
      "Không lạm dụng kháng sinh bừa bãi; định kỳ bổ sung sản phẩm bổ gan và giải độc gan trong quá trình nuôi",
      "Bảo quản thức ăn nơi khô thoáng, kiểm tra chất lượng nguyên liệu không ẩm mốc, không chứa sắc tố vàng cao",
      "Quản lý tốt nền đáy, kiểm soát khí độc và tẩy xổ nội ký sinh trùng định kỳ theo khuyến cáo kỹ thuật"
    ],
    productIds: ["bo-gan-plus", "vitamin-c-25", "men-tieu-hoa", "men-vi-sinh-day", "zeolite-hat"]
  },
  {
    id: "benh-phu-dau-suong-bong-hoi-ca-tra",
    name: "Bệnh phù đầu, trương bóng hơi ở cá tra",
    agent: "Vi khuẩn cơ hội (Aeromonas spp., Edwardsiella spp.) kết hợp rối loạn áp suất khí và stress môi trường nước ô nhiễm",
    group: "Vi khuẩn",
    species: ["ca-tra"],
    severity: "Nguy hiểm",
    summary: "Thường xảy ra trên cá tra giai đoạn giống lớn và cá thịt nuôi mật độ cao khi thời tiết giao mùa; cá sưng phù vùng đầu, bụng phồng căng nổi ngửa mất thăng bằng không lặn xuống được.",
    symptoms: [
      "Vùng đầu và quanh mắt cá sưng phù bất thường, mắt có thể lồi nhẹ hoặc xuất huyết",
      "Bụng cá phồng căng, cá bơi nghiêng hoặc nổi lờ đờ sát mặt nước không tự lặn xuống đáy được",
      "Khi mổ khám thấy bóng hơi căng phồng quá mức, thành bóng hơi xuất huyết đỏ hoặc có dịch đục, xoang bụng tích dịch",
      "Cá bỏ ăn, tấp mé bờ và chết rải rác tăng mạnh vào thời điểm giao mùa hoặc nắng nóng gay gắt"
    ],
    causes: [
      "Nước ao nuôi ô nhiễm hữu cơ nặng, phân tầng nhiệt độ và khí độc đáy ao cao",
      "Vi khuẩn xâm nhập gây viêm nhiễm hệ tuần hoàn và bóng hơi sau khi cá bị sốc môi trường hoặc xây xát khi kéo lưới",
      "Cho ăn dư thừa, thức ăn kém tiêu hoá làm rối loạn tiêu hoá kết hợp bội nhiễm vi khuẩn"
    ],
    protocol: [
      "Giảm mạnh lượng thức ăn hoặc tạm ngưng cho ăn trong 1–2 ngày đầu; vớt bỏ cá chết để tránh ô nhiễm nước.",
      "Thay dần một phần nước sạch từ nguồn nước đã lắng lọc, tăng cường sục khí/quạt nước để phá phân tầng nước.",
      "Sát trùng nước ao bằng chế phẩm được phép, sau đó cấy lại men vi sinh phân huỷ hữu cơ và giảm khí độc đáy.",
      "Gửi mẫu cá làm kháng sinh đồ; nếu xác định nhiễm khuẩn nặng thì sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuân thủ thời gian ngưng thuốc), kết hợp bổ gan, men tiêu hoá và Vitamin C."
    ],
    prevention: [
      "Quản lý mật độ nuôi phù hợp, thay nước định kỳ và hút bùn đáy để giảm tải hữu cơ",
      "Tránh kéo lưới, đánh bắt gây sốc trong những ngày nắng gắt hoặc giao mùa",
      "Bổ sung định kỳ Vitamin C, men tiêu hoá và chế phẩm hỗ trợ gan để tăng sức đề kháng"
    ],
    productIds: ["bkc-80", "iodine-90", "men-vi-sinh-day", "bo-gan-plus", "vitamin-c-25"]
  },
  {
    id: "benh-bao-tu-soi-myxobolus-ca-ngot",
    name: "Bệnh bào tử sợi (Myxobolus, Henneguya) ở cá nước ngọt",
    agent: "Thích bào tử trùng ngành Myxozoa (Myxobolus spp., Henneguya spp.)",
    group: "Ký sinh trùng",
    species: ["ca-tra", "ca-chep", "tram-co", "ca-me", "ca-tre"],
    severity: "Nguy hiểm",
    summary: "Ký sinh trùng tạo ra các bào nang tròn màu trắng đục như hạt gạo bám trên tơ mang, da, gốc vây hoặc nội tạng, làm cá khó thở, gầy yếu và gây hao hụt lớn ở giai đoạn cá giống.",
    symptoms: [
      "Trên tơ mang xuất hiện nhiều hạt/bào nang màu trắng đục kích thước 0,5–3 mm (trông như hạt gạo hoặc hạt tấm, khác với đốm li ti đều của trùng quả dưa)",
      "Nắp mang cá sưng phồng, khép không kín, tơ mang nhợt màu hoặc hoại tử xung quanh bào nang",
      "Một số loài còn tạo khối u trắng nhỏ trên da, quanh miệng, hốc mắt hoặc trong cơ thịt, thận",
      "Cá thường xuyên nổi đầu đớp khí, bơi lờ đờ, gầy yếu và chết rải rác tăng dần ở cá giống",
      "Ở cá tra và cá trê, bào nang do Henneguya có thể thuôn dài dọc theo tơ mang",
    ],
    causes: [
      "Đáy ao nhiều bùn tích tụ là nơi sinh sống của giun ít tơ (Tubifex) — vật chủ trung gian bắt buộc phát tán bào tử ký sinh",
      "Không tẩy dọn, sên vét và phơi đáy ao kỹ giữa các vụ nuôi",
      "Thả mật độ dày, nguồn nước cấp mang theo bào tử từ ao bệnh hoặc thuỷ vực tự nhiên",
    ],
    protocol: [
      "Bào nang Myxobolus có lớp vỏ bảo vệ rất dày nên hoá chất tạt thông thường khó diệt triệt để bào tử bên trong bào nang; trọng tâm là cắt nguồn lây, cải thiện môi trường và ngăn bội nhiễm vi khuẩn.",
      "Vớt bỏ ngay cá bệnh nặng và cá chết đem tiêu huỷ xa ao để ngăn bào tử giải phóng trở lại nền đáy.",
      "Tăng cường sục khí cứu cá khó thở, sát trùng nước bằng chế phẩm được phép để ngăn vi khuẩn xâm nhập vào các vết vỡ bào nang trên mang.",
      "Bổ sung Vitamin C, Beta-glucan và khoáng chất vào thức ăn nâng sức đề kháng; tham khảo cán bộ thú y thuỷ sản về chế phẩm hỗ trợ diệt ký sinh được phép theo thực tế ao nuôi.",
    ],
    prevention: [
      "Cải tạo ao triệt để trước mỗi vụ: tháo cạn, sên vét sạch lớp bùn đáy, bón vôi và phơi khô nứt đáy để tiêu diệt giun ít tơ (vật chủ trung gian)",
      "Kiểm tra kỹ cá giống (đặc biệt phần mang) trước khi thả, không lấy giống từ ao có tiền sử bệnh",
      "Quản lý tốt nền đáy bằng men vi sinh và tránh thả mật độ quá dày",
    ],
    productIds: ["diet-ky-sinh", "iodine-90", "voi-dolomite", "vitamin-c-25", "beta-glucan"],
  },
  {
    id: "benh-francisella-ca-ro-phi",
    name: "Bệnh đốm trắng nội tạng (Francisellosis) ở cá rô phi, điêu hồng",
    agent: "Vi khuẩn nội bào Francisella noatunensis subsp. orientalis (Fno)",
    group: "Vi khuẩn",
    species: ["ca-ro-phi", "ca-dieu-hong"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh nhiễm khuẩn nội bào nguy hiểm thường bùng phát mạnh vào mùa lạnh hoặc thời điểm giao mùa ở cả ao đất và lồng bè; đặc trưng bởi rất nhiều nốt u hạt trắng trên lá lách và thận, rất dễ nhầm với liên cầu khuẩn hoặc Edwardsiella.",
    symptoms: [
      "Bên ngoài cá có thể sậm màu, bơi lờ đờ tách đàn, giảm ăn; một số con lồi mắt, phù đầu hoặc xuất huyết nhẹ quanh gốc vây",
      "Mổ khám thấy lá lách và thận sưng rất to, trên bề mặt chi chít các nốt trắng xám (u hạt) kích thước 0,5–2 mm",
      "Gan cá biến màu tái nhợt hoặc có chấm trắng rải rác, mang nhợt màu do thiếu máu",
      "Cá chết lai rai kéo dài rồi tăng mạnh thành hàng loạt khi nhiệt độ nước hạ thấp hoặc dao động lớn"
    ],
    causes: [
      "Nhiệt độ nước giảm thấp vào mùa đông/giao mùa (đặc biệt khoảng 20–25 °C) là điều kiện lý tưởng để vi khuẩn Fno bùng phát",
      "Con giống mang mầm bệnh ở thể ẩn không biểu hiện triệu chứng",
      "Mật độ nuôi lồng bè hoặc ao đất quá dày, chất lượng nước kém gây stress kéo dài"
    ],
    protocol: [
      "Gửi mẫu cá sống có dấu hiệu bệnh đến phòng xét nghiệm chẩn đoán PCR để phân biệt chính xác với bệnh liên cầu khuẩn (Streptococcus) và virus TiLV.",
      "Giảm lượng thức ăn, vớt bỏ cá chết và cá yếu hàng ngày để hạn chế lây lan qua đường nước.",
      "Tăng cường sục khí, sát trùng nước ao (hoặc treo túi sát trùng nơi đầu dòng với lồng bè) bằng chế phẩm được phép.",
      "Vì là vi khuẩn nội bào khó điều trị dứt điểm, chỉ sử dụng kháng sinh được phép theo kết quả kháng sinh đồ và chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc), đồng thời bổ sung Vitamin C, Beta-glucan và bổ gan."
    ],
    prevention: [
      "Chọn mua cá giống khoẻ từ trại giống kiểm soát tốt bệnh Francisellosis và TiLV",
      "Chủ động giảm mật độ thả, nâng mực nước giữ ấm ao và tăng cường bổ sung Vitamin C, Beta-glucan trước đợt lạnh/giao mùa",
      "Vệ sinh lồng lưới thông thoáng, cải tạo ao kỹ giữa các vụ nuôi"
    ],
    productIds: ["florfenicol-10", "iodine-90", "vitamin-c-25", "beta-glucan", "bo-gan-plus"]
  },
  {
    id: "benh-xuat-huyet-edwardsiella-ca-ro-phi",
    name: "Bệnh xuất huyết, lồi mắt do Edwardsiella ở cá rô phi, điêu hồng",
    agent: "Vi khuẩn Edwardsiella tarda (và Edwardsiella piscicida)",
    group: "Vi khuẩn",
    species: ["ca-ro-phi", "ca-dieu-hong"],
    severity: "Nguy hiểm",
    summary: "Nhiễm khuẩn toàn thân phổ biến trên cá rô phi và cá điêu hồng nuôi ao và lồng bè khi nước ô nhiễm hữu cơ, gây lồi đục mắt, áp-xe cơ, xuất huyết hậu môn và nốt trắng nội tạng.",
    symptoms: [
      "Cá bị lồi một hoặc cả hai mắt, giác mạc đục trắng, quanh hốc mắt xuất huyết đỏ",
      "Trên thân xuất hiện vết loét hoặc ổ áp-xe mềm dưới da, khi rạch có dịch đục mùi hôi thối đặc trưng",
      "Bụng cá chướng to tích dịch, hậu môn sưng đỏ lồi ra ngoài, cá bơi mất thăng bằng",
      "Mổ khám thấy gan, thận, lá lách sưng và có thể xuất hiện các đốm trắng nhỏ dạng hoại tử"
    ],
    causes: [
      "Nước ao hoặc khu vực đặt lồng bè giàu chất hữu cơ, bùn đáy bẩn và nhiệt độ nước cao",
      "Cá bị xây xát trong quá trình sang lồng, phân cỡ hoặc bị ngoại ký sinh trùng tấn công trước đó",
      "Mật độ nuôi cao kết hợp thiếu oxy cục bộ làm cá giảm sức đề kháng"
    ],
    protocol: [
      "Giảm lượng thức ăn tạm thời, vớt bỏ cá chết và vệ sinh sạch lưới lồng/thay một phần nước sạch đối với ao đất.",
      "Sát trùng môi trường nước bằng chế phẩm được phép và xử lý ngoại ký sinh trùng nếu phát hiện đồng nhiễm.",
      "Lấy mẫu làm kháng sinh đồ và sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y, tuân thủ đúng thời gian ngưng thuốc trước thu hoạch.",
      "Sau đợt điều trị, bổ sung bổ gan, men tiêu hoá và Vitamin C để hỗ trợ phục hồi chức năng gan thận."
    ],
    prevention: [
      "Giữ chất lượng nước ao sạch, hút bùn định kỳ và vệ sinh lồng bè đảm bảo dòng chảy thông thoáng",
      "Hạn chế tối đa xây xát khi vận chuyển, phân cỡ cá giống",
      "Quản lý thức ăn vừa đủ và tăng cường miễn dịch định kỳ bằng Vitamin C, Beta-glucan"
    ],
    productIds: ["florfenicol-10", "bkc-80", "iodine-90", "bo-gan-plus", "vitamin-c-25"]
  },
  {
    id: "benh-trung-loa-ken-epistylis-ca-ngot",
    name: "Bệnh trùng loa kèn (đốm trắng sùi da) ở cá nước ngọt",
    agent: "Nguyên sinh động vật có cuống Epistylis spp. (thường bội nhiễm vi khuẩn Aeromonas hydrophila)",
    group: "Ký sinh trùng",
    species: ["ca-ro-phi", "ca-dieu-hong", "ca-tra", "ca-loc"],
    severity: "Trung bình",
    summary: "Tạo thành các búi trắng đục hoặc xám nhạt sùi lên trên vảy, gốc vây, đầu và nắp mang cá; khi bám dày làm tróc vảy, xuất huyết đỏ xung quanh và mở đường cho vi khuẩn gây lở loét nặng.",
    symptoms: [
      "Trên da, đầu, nắp mang và các tia vây xuất hiện các mảng hay búi trắng xám dạng sùi, sờ thấy nhám (khác sợi bông mềm dài của nấm thuỷ mi)",
      "Vùng da dưới búi bám thường bị tấy đỏ, tróc vảy hoặc xuất huyết điểm",
      "Cá ngứa ngáy hay cọ thân vào thành lồng/bờ ao, giảm ăn và bơi lờ đờ",
      "Khi bội nhiễm vi khuẩn, các điểm trắng nhanh chóng chuyển thành vết loét đỏ gây hao hụt rải rác"
    ],
    causes: [
      "Nước nuôi giàu chất hữu cơ lơ lửng, mật độ vi khuẩn trong nước cao là nguồn thức ăn cho trùng loa kèn phát triển",
      "Cá bị xây xát vảy, da do vận chuyển, san thưa hoặc cọ xát vào lưới lồng bẩn",
      "Mật độ nuôi dày, ít thay nước hoặc dòng chảy qua lồng bị tắc nghẽn do rong rêu bám lưới"
    ],
    protocol: [
      "Cải thiện ngay môi trường nước: thay một phần nước sạch (ao đất) hoặc vệ sinh lưới lồng thông thoáng, tăng cường sục khí.",
      "Sử dụng chế phẩm diệt ngoại ký sinh trùng được phép lưu hành trong thuỷ sản theo hướng dẫn kỹ thuật, sau đó sát trùng nước nhẹ để ngăn vi khuẩn Aeromonas bội nhiễm vào vết thương da.",
      "Cấy lại men vi sinh xử lý nước nhằm giảm hàm lượng chất hữu cơ lơ lửng trong ao.",
      "Trộn Vitamin C và Beta-glucan vào thức ăn để hỗ trợ cá mau lành tổn thương da vảy."
    ],
    prevention: [
      "Giữ nước nuôi sạch, giảm chất hữu cơ lơ lửng bằng men vi sinh định kỳ và quản lý thức ăn hợp lý",
      "Vệ sinh lưới lồng thường xuyên, thao tác nhẹ nhàng tránh trầy xước vảy khi phân cỡ cá",
      "Kiểm tra cá định kỳ và tắm sát trùng đúng kỹ thuật trước khi thả giống"
    ],
    productIds: ["diet-ky-sinh", "iodine-90", "men-vi-sinh-nuoc", "vitamin-c-25", "beta-glucan"]
  },
  {
    id: "dom-trang-noi-tang-ca-loc",
    name: "Bệnh đốm trắng nội tạng (gan thận mủ) ở cá lóc",
    agent: "Vi khuẩn Aeromonas schubertii",
    group: "Vi khuẩn",
    species: ["ca-loc"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh nguy hiểm nhất trong nghề nuôi cá lóc thâm canh tại ĐBSCL; gây rất nhiều u hạt trắng như hạt tấm trên gan, thận và lá lách (thường bị nhầm với gan thận mủ cá tra do Edwardsiella ictaluri) và gây hao hụt rất cao.",
    symptoms: [
      "Cá bơi lờ đờ tách đàn, hay treo mình sát mặt nước hoặc dạt góc ao, giảm ăn rồi bỏ ăn",
      "Da thân chuyển màu sậm đen, có thể xuất hiện các mảng trắng nhạt hoặc vết loét nông trên da và gốc vây",
      "Mổ khám thấy gan, thận và lá lách sưng to, chi chít các đốm trắng nhỏ (u hạt) kích thước 0,5–2 mm",
      "Cá chết rải rác rồi tăng nhanh thành hàng loạt, đặc biệt ở giai đoạn cá giống lớn và cá thịt"
    ],
    causes: [
      "Nuôi thâm canh mật độ quá cao, ít thay nước làm tích tụ chất hữu cơ và khí độc đáy ao",
      "Cho ăn cá tạp tươi sống chưa xử lý sạch hoặc thức ăn dư thừa gây ô nhiễm nước",
      "Nhiệt độ nước biến động mạnh vào mùa mưa, giao mùa làm cá sốc và giảm miễn dịch"
    ],
    protocol: [
      "Giảm mạnh lượng thức ăn hoặc tạm ngưng cho ăn trong vài ngày đầu; vớt bỏ ngay cá chết đem tiêu huỷ xa ao.",
      "Lấy mẫu cá bệnh gửi phòng xét nghiệm định danh PCR (Aeromonas schubertii) và làm kháng sinh đồ vì chủng vi khuẩn này thường kháng nhiều loại kháng sinh thông dụng.",
      "Thay một phần nước sạch đã xử lý, tăng sục khí và sát trùng nước ao bằng chế phẩm được phép, sau đó cấy lại men vi sinh xử lý đáy.",
      "Chỉ sử dụng kháng sinh được phép theo đúng kết quả kháng sinh đồ và chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch); kết hợp bổ gan, men tiêu hoá và Vitamin C để hỗ trợ phục hồi."
    ],
    prevention: [
      "Cải tạo ao kỹ, vét bùn và sát trùng đáy giữa các vụ nuôi; kiểm soát mật độ thả vừa phải",
      "Chuyển sang thức ăn viên công nghiệp chất lượng tốt hoặc xử lý vệ sinh kỹ nguồn thức ăn tươi",
      "Định kỳ thay nước, dùng men vi sinh đáy và bổ sung Vitamin C, Beta-glucan lúc giao mùa"
    ],
    productIds: ["florfenicol-10", "iodine-90", "bkc-80", "bo-gan-plus", "vitamin-c-25"]
  },
  {
    id: "hoi-chung-lo-loet-eus-ca-ngot",
    name: "Hội chứng lở loét (EUS) do nấm ở cá nước ngọt",
    agent: "Nấm thuỷ sinh Aphanomyces invadans (thường bội nhiễm vi khuẩn Aeromonas hydrophila và ký sinh trùng)",
    group: "Nấm",
    species: ["ca-loc", "ca-tre", "ca-chep", "tram-co"],
    severity: "Rất nguy hiểm",
    summary: "Dịch bệnh truyền nhiễm nguy hiểm thuộc danh mục giám sát quốc gia (TCVN 8710-14); bào tử nấm đâm sâu vào cơ thịt tạo vết loét sâu đỏ thẫm đến hoại tử lộ xương, nặng nhất ở cá lóc và cá trê vào mùa lạnh, giao mùa.",
    symptoms: [
      "Giai đoạn đầu xuất hiện các chấm đỏ hoặc mảng xám nhạt trên đầu, thân, gốc vây và đuôi, vảy bong tróc",
      "Giai đoạn nặng phát triển thành vết loét tròn sâu ăn thủng vào cơ thịt, tâm vết loét màu xám đen, viền đỏ sậm, nặng có thể lộ xương",
      "Cá bỏ ăn, bơi lờ đờ sát mặt nước, tách đàn, phản ứng chậm chạp",
      "Bùng phát mạnh vào cuối mùa mưa và mùa lạnh khi nhiệt độ nước hạ thấp và dao động lớn"
    ],
    causes: [
      "Bào tử nấm Aphanomyces invadans xâm nhập qua các vết xây xát da do kéo lưới, vận chuyển hoặc do ký sinh trùng bám hút",
      "Nước ao ô nhiễm, mưa lớn rửa trôi phèn làm tụt pH đột ngột và nhiệt độ nước xuống thấp",
      "Nguồn nước cấp từ sông rạch có cá tự nhiên đang mang mầm bệnh EUS"
    ],
    protocol: [
      "Cách ly ao bệnh, tuyệt đối không xả nước ao bệnh trực tiếp ra hệ thống kênh mương chung và báo cơ quan thú y địa phương kiểm tra theo quy trình chẩn đoán EUS.",
      "Vớt bỏ ngay cá bệnh nặng và cá chết đem chôn vôi tiêu huỷ xa nguồn nước để cắt nguồn phát tán bào tử nấm.",
      "Cải thiện môi trường nước: ổn định pH bằng vôi, sát trùng nước ao bằng chế phẩm sát trùng được phép lưu hành; tuyệt đối không dùng Xanh Malachite.",
      "Bổ sung Vitamin C, Beta-glucan và chế phẩm tăng đề kháng vào thức ăn; nếu có bội nhiễm vi khuẩn nặng cần tham khảo cán bộ thú y về hướng xử lý kháng sinh được phép theo kháng sinh đồ và thời gian ngưng thuốc."
    ],
    prevention: [
      "Cải tạo ao triệt để (tát cạn, vét bùn, bón vôi, phơi đáy) và lọc nước cấp ngăn cá tạp hoang dã mang mầm bệnh",
      "Hạn chế tối đa kéo lưới đánh bắt gây xây xát da vào mùa lạnh/giao mùa",
      "Ổn định pH và kiềm sau các đợt mưa lớn, chủ động phòng ngoại ký sinh trùng để tránh tạo vết thương hở trên da cá"
    ],
    productIds: ["iodine-90", "bkc-80", "voi-dolomite", "vitamin-c-25", "beta-glucan"]
  },
  {
    id: "benh-nam-mang-branchiomyces-ca-ngot",
    name: "Bệnh nấm mang (thối mang do nấm) ở cá nước ngọt",
    agent: "Nấm mang Branchiomyces sanguinis và Branchiomyces demigrans",
    group: "Nấm",
    species: ["ca-loc", "ca-chep", "tram-co", "ca-me", "ca-tra"],
    severity: "Nguy hiểm",
    summary: "Sợi nấm xâm nhập trực tiếp vào mạch máu tơ mang gây tắc mạch và hoại tử tơ mang từng mảng (tạo hình loang lổ đỏ – trắng xám), làm cá ngạt thở cấp tính và chết nhanh trong mùa nắng nóng.",
    symptoms: [
      "Tơ mang loang lổ xen kẽ vùng đỏ sẫm và vùng trắng bệch hoặc xám nâu (hiện tượng mang vân đá)",
      "Một số đoạn tơ mang bị hoại tử rụng cụt, tiết nhiều nhớt đục và dính cặn bẩn",
      "Cá thường xuyên nổi đầu, đớp khí dồn dập trên mặt nước, tập trung nơi có dòng nước chảy hoặc máy sục khí",
      "Cá bỏ ăn, bơi yếu và chết nhanh vào thời điểm nắng nóng khi hàm lượng hữu cơ ao cao"
    ],
    causes: [
      "Ao nuôi tích tụ nhiều phân hữu cơ, thức ăn thừa phân huỷ và tảo nở hoa dày đặc",
      "Nhiệt độ nước cao kéo dài kết hợp pH thấp cục bộ và thiếu oxy đáy ao",
      "Không dọn đáy kỹ khiến bào tử nấm tồn lưu từ xác cá bệnh vụ trước phát triển mạnh"
    ],
    protocol: [
      "Ngừng cho ăn tạm thời để giảm tải chất hữu cơ và giảm nhu cầu tiêu thụ oxy của cá.",
      "Tăng cường sục khí, quạt nước tối đa và thay dần một phần nước sạch giàu oxy để cấp cứu cá đang ngạt thở.",
      "Vớt bỏ cá chết đem tiêu huỷ xa ao; sát trùng nước ao bằng chế phẩm diệt nấm/sát trùng được phép trong thuỷ sản (tuyệt đối không dùng Xanh Malachite), sau đó cấy lại men vi sinh xử lý đáy và nước.",
      "Khi cá bắt đầu ăn lại, trộn Vitamin C và Beta-glucan để hỗ trợ hồi phục mô mang."
    ],
    prevention: [
      "Không bón phân chuồng tươi chưa ủ hoai xuống ao nuôi cá; quản lý chặt lượng thức ăn tránh dư thừa",
      "Sên vét bùn đáy, bón vôi và phơi khô ao kỹ giữa các vụ nuôi",
      "Duy trì oxy hoà tan đầy đủ và định kỳ sử dụng men vi sinh phân huỷ hữu cơ trong mùa nắng nóng"
    ],
    productIds: ["iodine-90", "bkc-80", "oxy-vien", "men-vi-sinh-day", "vitamin-c-25"]
  },
  {
    id: "benh-ran-ca-nuoc-ngot-argulus",
    name: "Bệnh rận cá (trùng hình đĩa Argulus) ở cá nước ngọt",
    agent: "Giáp xác ký sinh hình đĩa tròn Argulus spp. (Argulus foliaceus, Argulus japonicus)",
    group: "Ký sinh trùng",
    species: ["ca-chep", "tram-co", "ca-me", "ca-loc"],
    severity: "Trung bình",
    summary: "Rận cá nhìn thấy rõ bằng mắt thường bám hút máu trên da, vây và khoang miệng cá nước ngọt; gây ngứa ngáy dữ dội, xuất huyết tại điểm chích và mở đường cho vi khuẩn, nấm xâm nhập gây lở loét.",
    symptoms: [
      "Nhìn thấy bằng mắt thường các con rận dẹt hình đĩa tròn đường kính 3–8 mm, màu trắng trong đến xanh xám bám bò trên da, gốc vây và đầu cá",
      "Tại vị trí rận bám xuất hiện các chấm xuất huyết đỏ, sưng tấy, tróc vảy hoặc vết loét nhỏ",
      "Cá ngứa ngáy dữ dội, hay phóng nhảy lên khỏi mặt nước, cọ mình mạnh vào bờ ao hoặc giá thể",
      "Cá giảm ăn, gầy yếu, mang nhợt màu do mất máu và dễ bội nhiễm nấm thuỷ mi hoặc xuất huyết vi khuẩn"
    ],
    causes: [
      "Nước ao tù đọng, giàu chất hữu cơ, nhiều giá thể cứng/cây cỏ là nơi rận cá đẻ trứng",
      "Nguồn nước cấp tự nhiên hoặc cá giống mới thả mang theo rận cá chưa qua kiểm tra, xử lý",
      "Không cải tạo, phơi đáy ao kỹ giữa các vụ khiến trứng rận cá tồn lưu"
    ],
    protocol: [
      "Cải thiện chất lượng nước ao, phát quang bớt cỏ rác, cành cây ngập nước ven bờ nơi rận thường bám đẻ trứng.",
      "Sử dụng chế phẩm diệt ngoại ký sinh trùng được phép lưu hành trong thuỷ sản theo đúng hướng dẫn kỹ thuật (lặp lại chu kỳ để cắt lớp ấu trùng mới nở từ trứng); tuyệt đối không sử dụng các hoá chất cấm như Trichlorfon/Dipterex, Cypermethrin hay Deltamethrin.",
      "Sau xử lý ký sinh, sát trùng nước nhẹ bằng chế phẩm được phép để ngăn vi khuẩn và nấm xâm nhập vào các vết rận chích trên da cá.",
      "Bổ sung Vitamin C và khoáng chất vào thức ăn giúp cá nhanh hồi phục sức khoẻ."
    ],
    prevention: [
      "Tát cạn, bón vôi và phơi khô đáy ao giữa các vụ để tiêu diệt trứng rận cá",
      "Kiểm tra kỹ và tắm sát trùng/tẩy ngoại ký sinh cho cá giống bằng phương pháp được phép trước khi thả",
      "Lọc nước cấp qua lưới mịn để hạn chế cá tạp và ấu trùng rận cá xâm nhập ao"
    ],
    productIds: ["diet-ky-sinh", "iodine-90", "voi-dolomite", "vitamin-c-25"]
  },
  {
    id: "benh-dom-do-pseudomonas-ca-ngot",
    name: "Bệnh đốm đỏ, xù vảy do Pseudomonas ở cá trắm, chép, mè",
    agent: "Vi khuẩn Pseudomonas fluorescens (thường kết hợp Pseudomonas putida và Aeromonas spp.)",
    group: "Vi khuẩn",
    species: ["tram-co", "ca-chep", "ca-me"],
    severity: "Nguy hiểm",
    summary: "Bệnh vi khuẩn rất phổ biến ở miền Bắc và miền Trung vào mùa xuân và mùa thu (nhiệt độ mát); làm thân cá xuất huyết đỏ từng mảng, vảy dựng xù lên như trái thông, rụng vảy và vây rách xơ.",
    symptoms: [
      "Trên hai bên thân, vùng bụng và gốc vây xuất hiện các mảng xuất huyết màu đỏ tươi, ranh giới không đều",
      "Vảy cá dựng đứng xù lên (như trái thông), gốc vảy phù nề chứa dịch hồng, chạm nhẹ vảy rất dễ bong tróc",
      "Các tia vây lưng, vây ngực và vây đuôi bị xuất huyết ở gốc, rìa vây trắng đục rồi rách xơ dần",
      "Cá bơi lờ đờ sát bờ, bỏ ăn, bụng có thể chướng nhẹ và chết rải rác tăng nhanh khi trời trở mát"
    ],
    causes: [
      "Nhiệt độ nước mát mẻ dao động vào mùa xuân hoặc cuối thu (khoảng 18–25 °C) thuận lợi cho Pseudomonas phát triển",
      "Cá bị xây xát vảy trong quá trình kéo lưới, vận chuyển, chuyển ao hoặc bị ký sinh trùng (trùng mỏ neo, rận cá) gây tổn thương da",
      "Ao nuôi tích tụ bùn đáy bẩn, mật độ nuôi cao và thiếu dinh dưỡng"
    ],
    protocol: [
      "Giảm lượng thức ăn tạm thời, vớt bỏ cá chết và hạn chế tuyệt đối việc kéo lưới gây bong tróc thêm vảy cá.",
      "Kiểm tra đồng nhiễm ký sinh trùng (trùng mỏ neo, rận cá, sán lá); nếu có cần xử lý ngoại ký sinh bằng chế phẩm được phép trước.",
      "Sát trùng nước ao bằng chế phẩm sát trùng được phép, sau đó cấy lại men vi sinh xử lý nước và đáy.",
      "Trộn Vitamin C, bổ gan và Beta-glucan vào thức ăn; trường hợp bệnh tiến triển nặng cần gửi mẫu làm kháng sinh đồ và dùng kháng sinh được phép theo hướng dẫn cán bộ thú y, tuân thủ thời gian ngưng thuốc."
    ],
    prevention: [
      "Thao tác thật nhẹ nhàng khi đánh bắt, sang ao, tránh làm trầy xước vảy cá nhất là trước mùa xuân – thu",
      "Cải tạo ao kỹ, bón vôi định kỳ ổn định pH và duy trì chất lượng nước sạch",
      "Bổ sung định kỳ Vitamin C và chế phẩm tăng cường miễn dịch vào các thời điểm giao mùa"
    ],
    productIds: ["bkc-80", "iodine-90", "florfenicol-10", "vitamin-c-25", "beta-glucan"]
  },
  {
    id: "benh-san-day-bothriocephalus-ca-ngot",
    name: "Bệnh sán dây đường ruột ở cá chép, trắm, mè",
    agent: "Sán dây Châu Á Bothriocephalus acheilognathi (và các loài sán dây Khawia spp.)",
    group: "Ký sinh trùng",
    species: ["ca-chep", "tram-co", "ca-me"],
    severity: "Trung bình",
    summary: "Sán dây dài màu trắng ngà ký sinh thành búi lớn trong ruột cá, hút chất dinh dưỡng gây tắc ruột, thủng ruột và làm cá giống gầy tóp đầu to đuôi nhỏ, chết rải rác kéo dài.",
    symptoms: [
      "Cá giống gầy còm rõ rệt, phần đầu to còn thân teo tóp (dáng đầu to đuôi nhỏ), chậm lớn dù vẫn bắt mồi",
      "Bụng cá có thể phình bất thường ở đoạn ruột trước do búi sán làm căng tắc ruột",
      "Khi mổ khám tách ống ruột thấy nhiều dải sán dẹt phân đốt màu trắng đục dài vài cm đến hơn chục cm cuộn kín lòng ruột",
      "Thành ruột mỏng đi, viêm đỏ hoặc xuất huyết, cá bơi yếu tấp bờ và hao hụt nhiều ở cỡ cá hương, cá giống"
    ],
    causes: [
      "Vật chủ trung gian là giáp xác chân chèo (Cyclops) trong ao ăn trứng sán, sau đó cá hương/cá giống ăn phải giáp xác nhiễm ấu trùng",
      "Không tẩy dọn, phơi đáy ao kỹ giữa các vụ nuôi làm tồn lưu trứng sán và vật chủ trung gian",
      "Thả ghép hoặc cấp nước từ ao có cá bố mẹ/cá thịt mang sán dây trưởng thành"
    ],
    protocol: [
      "Kiểm tra mổ khám đại diện để xác định mức độ nhiễm sán dây trước khi can thiệp.",
      "Tham khảo cán bộ thú y thuỷ sản để sử dụng thuốc tẩy xổ nội ký sinh trùng được phép lưu hành (như nhóm Praziquantel theo hướng dẫn kỹ thuật và thời gian ngưng thuốc) trộn vào thức ăn.",
      "Sau khi tẩy xổ sán, kết hợp vệ sinh nước ao, cấy men vi sinh và trộn men tiêu hoá, Vitamin C để phục hồi niêm mạc ruột cho cá.",
      "Với ao giống bị nhiễm nặng: sau thu hoạch bắt buộc tháo cạn, rắc vôi và phơi đáy kỹ để diệt trứng sán và giáp xác trung gian."
    ],
    prevention: [
      "Cải tạo, bón vôi và phơi đáy ao thật kỹ trước mỗi vụ ương cá giống",
      "Tẩy xổ nội ký sinh định kỳ cho đàn cá bố mẹ và kiểm tra cá giống trước khi thả nuôi",
      "Lọc nước cấp và không dùng chung dụng cụ giữa ao cá thịt và ao ương cá giống"
    ],
    productIds: ["diet-ky-sinh", "men-tieu-hoa", "vitamin-c-25", "voi-dolomite"]
  },
  {
    id: "benh-virus-xuan-svc-ca-chep",
    name: "Bệnh xuất huyết mùa xuân (SVC) ở cá chép, mè, trắm",
    agent: "Virus xuất huyết mùa xuân cá chép Spring Viraemia of Carp Virus (SVCV — họ Rhabdoviridae)",
    group: "Virus",
    species: ["ca-chep", "ca-me", "tram-co"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus nguy hiểm thuộc danh mục báo cáo của WOAH, thường bùng phát vào mùa xuân hoặc cuối đông khi nhiệt độ nước 10–20 °C (miền Bắc Việt Nam), gây xuất huyết lan toả, phù bụng và chết hàng loạt ở cá chép, cá mè.",
    symptoms: [
      "Da cá chuyển màu sẫm tối, bụng căng chướng to do tích nhiều dịch trong xoang bụng, mắt lồi rõ",
      "Xuất huyết điểm hoặc mảng đỏ ở da, gốc vây, mang và quanh hậu môn; hậu môn sưng đỏ lồi và thường kéo theo sợi phân nhầy trắng dài",
      "Mang nhợt màu kèm các chấm xuất huyết; khi mổ khám thấy bóng hơi và nội tạng có nhiều điểm xuất huyết đỏ tươi",
      "Cá bơi lờ đờ mất thăng bằng, tụ đàn gần bờ hoặc cống nước và chết hàng loạt khi thời tiết mát lạnh"
    ],
    causes: [
      "Cá giống hoặc cá bố mẹ mang virus ở thể ẩn, kích hoạt bùng phát khi nhiệt độ nước xuống thấp cuối đông – đầu xuân",
      "Lây truyền ngang qua nguồn nước, phân cá bệnh và qua các vật trung gian hút máu như rận cá (Argulus), đỉa cá",
      "Sức đề kháng cá giảm sút sau mùa đông kéo dài, nuôi mật độ dày và chất lượng nước kém"
    ],
    protocol: [
      "Hiện chưa có thuốc đặc trị virus SVC; lập tức cách ly ao bệnh, không xả nước trực tiếp ra kênh rạch chung và báo cơ quan thú y địa phương.",
      "Gửi mẫu cá sống có dấu hiệu bệnh xét nghiệm RT-PCR để phân biệt với bệnh virus KHV và bệnh xuất huyết vi khuẩn Aeromonas/Pseudomonas.",
      "Vớt bỏ cá chết hàng ngày đem tiêu huỷ đúng quy định; kiểm soát ký sinh trùng hút máu (rận cá, đỉa cá) để cắt đường truyền virus cơ học.",
      "Ổn định môi trường, tăng cường Vitamin C và Beta-glucan cho ao lân cận chưa nhiễm; sau khi xử lý ổ dịch phải khử trùng toàn bộ ao và dụng cụ bằng chất sát trùng được phép."
    ],
    prevention: [
      "Chọn cá giống sạch bệnh từ cơ sở được kiểm dịch, không nhập giống từ vùng đang có dịch SVC",
      "Phòng trị triệt để rận cá và ngoại ký sinh trùng hút máu để ngăn vật trung gian truyền virus",
      "Chăm sóc dinh dưỡng tốt, bổ sung Vitamin C và nâng mực nước ổn định nhiệt độ qua mùa đông – xuân"
    ],
    productIds: ["chlorine-70", "iodine-90", "vitamin-c-25", "beta-glucan"]
  },
  {
    id: "benh-nut-so-ca-tre",
    name: "Bệnh nứt sọ, vỡ sọ ở cá trê",
    agent: "Thiếu hụt Vitamin C và khoáng chất (Canxi, Phốt pho) kéo dài, có thể kế phát nhiễm khuẩn Edwardsiella hoặc Aeromonas",
    group: "Môi trường-dinh dưỡng",
    species: ["ca-tre"],
    severity: "Nguy hiểm",
    summary: "Hội chứng đặc trưng rất hay gặp trên cá trê nuôi thâm canh mật độ cao; vùng đỉnh đầu giữa hai mắt xuất hiện khe nứt đỏ chạy dọc xương sọ, cá bơi treo đứng đầu hướng lên mặt nước rồi chết rải rác đến hàng loạt.",
    symptoms: [
      "Trên đỉnh đầu giữa hai mắt xuất hiện vết lõm hoặc khe nứt đỏ dọc theo đường khớp xương sọ (nhìn rõ như đầu bị tách đôi)",
      "Vùng vết nứt có thể tấy đỏ, xuất huyết hoặc loét trắng nếu bị vi khuẩn bội nhiễm",
      "Cá thường xuyên bơi thẳng đứng (đầu ngóc lên mặt nước, đuôi chúi xuống đáy), bơi quay tròn mất định hướng",
      "Cá giảm ăn, một số con có biểu hiện cong vẹo cột sống hoặc mềm xương đầu và chết rải rác tăng dần"
    ],
    causes: [
      "Khẩu phần thức ăn tự chế (cá tạp, phụ phẩm lò mổ, cám gạo) mất cân đối dinh dưỡng, thiếu nghiêm trọng Vitamin C, Canxi và Phốt pho",
      "Thức ăn công nghiệp bảo quản lâu ngày ở nơi nóng ẩm làm phân huỷ Vitamin C",
      "Mật độ nuôi quá dày, nước ao ô nhiễm gây stress làm tăng nhu cầu Vitamin C và tạo điều kiện cho vi khuẩn Edwardsiella/Aeromonas xâm nhập vùng sọ yếu"
    ],
    protocol: [
      "Rà soát ngay nguồn thức ăn hiện tại; ngưng dùng thức ăn bảo quản quá hạn hoặc tự chế thiếu cân đối, chuyển sang thức ăn đủ dưỡng chất.",
      "Bổ sung ngay Vitamin C bền nhiệt, khoáng ăn (giàu Ca, P) và vitamin tổng hợp trộn vào thức ăn liên tục nhiều ngày để phục hồi quá trình tạo xương sụn.",
      "Thay một phần nước sạch, sát trùng nhẹ nước ao bằng chế phẩm được phép để ngăn vi khuẩn xâm nhập vào vết nứt hở trên đầu cá.",
      "Nếu mổ khám thấy nội tạng có dấu hiệu nhiễm khuẩn bội nhiễm, tham khảo cán bộ thú y để xử lý kháng sinh được phép theo hướng dẫn và tuân thủ thời gian ngưng thuốc."
    ],
    prevention: [
      "Sử dụng thức ăn cân đối dinh dưỡng, bảo quản nơi khô mát và bổ sung định kỳ Vitamin C, khoáng chất (đặc biệt khi dùng thức ăn tự chế)",
      "Không nuôi mật độ quá dày và quản lý chất lượng nước ao ổn định tránh gây stress kéo dài",
      "Thường xuyên quan sát vùng đỉnh đầu của cá giống và cá đang lớn để phát hiện sớm dấu hiệu lõm sọ"
    ],
    productIds: ["vitamin-c-25", "khoang-an", "iodine-90", "beta-glucan"]
  },
  {
    id: "benh-trang-da-tuot-nhot-ca-tre",
    name: "Bệnh trắng da, tuột nhớt, thối đuôi ở cá trê",
    agent: "Vi khuẩn Flavobacterium columnare (và vi khuẩn cơ hội Aeromonas spp.)",
    group: "Vi khuẩn",
    species: ["ca-tre"],
    severity: "Nguy hiểm",
    summary: "Bệnh ngoài da rất phổ biến ở cá trê giống và cá trê thương phẩm; da mất nhớt chuyển thành các mảng khoang trắng bạc quanh lưng, đầu và đuôi, vây đuôi mòn rách cụt, dễ bội nhiễm nấm thuỷ mi.",
    symptoms: [
      "Trên da vùng đầu, lưng, gốc vây hoặc cuống đuôi xuất hiện các mảng trắng xám, mất độ trơn bóng (tuột nhớt, trắng mình)",
      "Vây lưng, vây ngực và vây đuôi bị rách xơ, đầu tia vây trắng đục rồi ăn mòn cụt dần",
      "Râu cá trê có thể bị xoăn, mòn ngắn hoặc xuất huyết đỏ ở gốc râu",
      "Cá bơi lờ đờ gần mặt nước, tụ đám nơi góc ao, bỏ ăn và chết nhanh ở giai đoạn cá giống"
    ],
    causes: [
      "Đáy ao tích tụ nhiều bùn hữu cơ, nước tù đọng, khí độc NH₃ và H₂S cao",
      "Cá bị xây xát lớp nhớt bảo vệ da khi kéo lưới phân cỡ, vận chuyển hoặc do nuôi quá dày cắn nhau",
      "Thời tiết giao mùa, pH và nhiệt độ nước dao động mạnh"
    ],
    protocol: [
      "Giảm lượng thức ăn tạm thời, vớt bỏ cá chết và thay dần một phần nước sạch đã xử lý để cải thiện môi trường ao.",
      "Sát trùng nước ao bằng chế phẩm sát trùng được phép (hoặc tắm muối/chế phẩm sát trùng được phép đối với cá giống nuôi bể theo hướng dẫn kỹ thuật), sau đó cấy lại men vi sinh xử lý đáy.",
      "Kiểm tra đồng nhiễm nấm thuỷ mi hoặc ký sinh trùng ngoài da để xử lý đồng bộ.",
      "Nếu bệnh lan rộng và cá chết tăng: gửi mẫu làm kháng sinh đồ và sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuân thủ thời gian ngưng thuốc), kết hợp bổ sung Vitamin C và men tiêu hoá."
    ],
    prevention: [
      "Hạn chế tối đa xây xát lớp nhớt bảo vệ da cá trê trong quá trình bắt giống, phân cỡ và vận chuyển",
      "Quản lý mật độ nuôi phù hợp, thay nước định kỳ và dùng men vi sinh xử lý nền đáy",
      "Bổ sung định kỳ Vitamin C và Beta-glucan giúp tăng sức đề kháng da và niêm mạc"
    ],
    productIds: ["bkc-80", "iodine-90", "men-vi-sinh-day", "vitamin-c-25", "florfenicol-10"]
  },
  {
    id: "benh-chuong-bung-xuat-huyet-ca-tre",
    name: "Bệnh chướng bụng, xuất huyết râu ở cá trê",
    agent: "Vi khuẩn Aeromonas hydrophila và Edwardsiella tarda",
    group: "Vi khuẩn",
    species: ["ca-tre"],
    severity: "Nguy hiểm",
    summary: "Nhiễm khuẩn đường ruột và toàn thân phổ biến trên cá trê nuôi ao đất hoặc bể bạt cho ăn phụ phẩm tươi sống kém vệ sinh; bụng cá căng tròn chứa dịch vàng/máu, gốc râu và hậu môn xuất huyết đỏ.",
    symptoms: [
      "Bụng cá trê phình to căng tròn bất thường, sờ vào mềm nhão do tích dịch hoặc hơi trong xoang bụng và ruột",
      "Gốc các râu, quanh miệng, mặt bụng và gốc vây xuất huyết đỏ rõ rệt; râu dễ bị ăn mòn cụt",
      "Hậu môn sưng đỏ lồi ra ngoài, ấn nhẹ vào bụng chảy dịch vàng đục hoặc lẫn máu mùi hôi",
      "Cá bỏ ăn, bơi ngửa hoặc treo đầu sát mặt nước rồi chết rải rác tăng dần"
    ],
    causes: [
      "Sử dụng thức ăn tươi sống (phụ phẩm gia cầm, cá tạp) bị ôi thiu, nhiễm khuẩn nặng hoặc cho ăn quá dư thừa",
      "Môi trường nước ao tù đọng, bùn đáy dày tích tụ khí độc và mật độ vi khuẩn cao",
      "Không vệ sinh đáy ao/bể định kỳ, thả nuôi mật độ quá dày"
    ],
    protocol: [
      "Ngừng cho ăn ngay trong 1–2 ngày để làm sạch đường ruột và kiểm tra lại toàn bộ nguồn thức ăn; loại bỏ thức ăn ôi thiu.",
      "Thay một phần nước sạch đã lắng lọc, siphon chất thải (nếu nuôi bể) và sát trùng nước bằng chế phẩm được phép.",
      "Trộn men tiêu hoá, bổ gan và Vitamin C vào thức ăn khi cá ăn trở lại; với trường hợp nhiễm khuẩn nặng cần tham khảo cán bộ thú y để sử dụng kháng sinh được phép theo kháng sinh đồ và tuân thủ thời gian ngưng thuốc.",
      "Cấy lại men vi sinh xử lý đáy sau khi sát trùng để ổn định hệ vi sinh ao nuôi."
    ],
    prevention: [
      "Ưu tiên thức ăn viên công nghiệp chất lượng tốt; nếu dùng phụ phẩm tươi phải rửa sạch, nấu chín hoặc xử lý vệ sinh kỹ trước khi cho ăn",
      "Quản lý lượng thức ăn vừa đủ, không để tồn đọng dưới đáy ao",
      "Định kỳ bổ sung men tiêu hoá, bổ gan và thay nước giữ môi trường nuôi sạch"
    ],
    productIds: ["bkc-80", "iodine-90", "men-tieu-hoa", "bo-gan-plus", "florfenicol-10"]
  },
  {
    id: "benh-xuat-huyet-do-bung-luon",
    name: "Bệnh xuất huyết, đỏ bụng, sưng hậu môn ở lươn",
    agent: "Vi khuẩn Aeromonas hydrophila (và Edwardsiella tarda)",
    group: "Vi khuẩn",
    species: ["luon"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh vi khuẩn nguy hiểm và gây hao hụt lớn nhất trong mô hình nuôi lươn không bùn tại ĐBSCL; gây xuất huyết đỏ dọc bụng, sưng lồi hậu môn, sình bụng và chết nhanh hàng loạt nếu không xử lý sớm.",
    symptoms: [
      "Mặt bụng, quanh miệng, mang và dọc thân lươn xuất hiện nhiều chấm hoặc vệt xuất huyết đỏ rõ rệt",
      "Hậu môn lươn sưng đỏ, lồi ra ngoài, bụng có thể chướng to mềm nhũn",
      "Lươn bỏ ăn, rời giá thể bơi lờ đờ trên mặt nước hoặc treo đầu bám góc bể, phản xạ yếu",
      "Mổ khám thấy gan, thận và lá lách sưng to, đỏ bầm hoặc mềm nhũn, ruột viêm đỏ chứa dịch nhầy"
    ],
    causes: [
      "Nước bể nuôi ô nhiễm do thức ăn dư thừa, phân lươn không được thay rửa sạch kịp thời",
      "Lươn bị trầy xước da do phân cỡ, vận chuyển hoặc giá thể (dây nilon, vỉ tre) sắc cạnh bẩn nhớt",
      "Nhiệt độ nước thay đổi đột ngột, mật độ nuôi quá dày gây stress kéo dài"
    ],
    protocol: [
      "Cách ly ngay những con lươn yếu, tách riêng bể bệnh và vớt bỏ lươn chết để tránh lây lan qua nguồn nước.",
      "Ngừng hoặc giảm mạnh lượng thức ăn trong 1–2 ngày đầu; thay nước sạch đã lắng lọc (đảm bảo cùng nhiệt độ để tránh sốc nhiệt) và vệ sinh sạch giá thể.",
      "Sát trùng nước bể nuôi bằng chế phẩm sát trùng được phép lưu hành, tăng cường sục khí nhẹ tạo dòng nước thoáng.",
      "Gửi mẫu làm kháng sinh đồ để chọn kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuyệt đối không dùng các kháng sinh cấm nhóm Fluoroquinolones như Enrofloxacin, Ciprofloxacin, Flumequine), tuân thủ thời gian ngưng thuốc và kết hợp bổ sung Vitamin C, men tiêu hoá, bổ gan."
    ],
    prevention: [
      "Thay nước sạch hàng ngày đúng giờ, vệ sinh giá thể định kỳ và không cho ăn dư thừa",
      "Phân cỡ nhẹ nhàng, chọn giống đồng đều khoẻ mạnh và tắm sát trùng nhẹ đúng kỹ thuật trước khi thả",
      "Định kỳ bổ sung Vitamin C, men tiêu hoá và Beta-glucan giúp lươn tăng sức đề kháng"
    ],
    productIds: ["iodine-90", "florfenicol-10", "men-tieu-hoa", "bo-gan-plus", "vitamin-c-25"]
  },
  {
    id: "benh-lo-loet-thoi-duoi-luon",
    name: "Bệnh tuột nhớt, lở loét, thối đuôi ở lươn",
    agent: "Vi khuẩn Aeromonas spp., Flavobacterium spp. và Pseudomonas spp. (thường bội nhiễm nấm thuỷ mi)",
    group: "Vi khuẩn",
    species: ["luon"],
    severity: "Nguy hiểm",
    summary: "Thường gặp ở cả lươn giống và lươn nuôi thương phẩm trong bể xi măng/bể bạt; trên thân và đuôi hình thành các mảng trắng tuột nhớt rồi phát triển thành vết loét đỏ ăn sâu, cụt đuôi.",
    symptoms: [
      "Trên lưng, hai bên thân hoặc phần đuôi xuất hiện các mảng trắng đục mất nhớt, sau đó tấy đỏ thành vết loét tròn hoặc bầu dục",
      "Đoạn đuôi lươn bị trắng bệch, hoại tử mềm rữa rồi mòn cụt dần (thối đuôi)",
      "Vết loét nặng ăn sâu vào lớp cơ thịt, dễ có thêm sợi nấm trắng bám xung quanh",
      "Lươn yếu ớt, nằm tách khỏi giá thể, ít ăn hoặc bỏ ăn và chết rải rác kéo dài",
      "Lươn giống bị tuột nhớt có thể nằm ngửa hoặc bò lên thành bể",
    ],
    causes: [
      "Lươn cắn nhau do không đồng cỡ hoặc bị trầy xước khi thu hoạch, phân loại, vận chuyển",
      "Đáy bể và giá thể bám nhiều nhớt bẩn, chất thải hữu cơ làm vi khuẩn cơ hội bùng phát",
      "Nước cấp không sạch hoặc nguồn nước giếng khoan chứa nhiều sắt/phèn gây kích ứng tuột nhớt da lươn",
    ],
    protocol: [
      "Tách riêng những con lươn bị lở loét nặng sang bể riêng để dễ chăm sóc và tránh lây nhiễm sang đàn khoẻ.",
      "Vệ sinh sạch đáy bể, giặt rửa và sát trùng giá thể; thay nước sạch đã được xử lý lắng lọc và ổn định pH.",
      "Sát trùng nước bể bằng chế phẩm sát trùng được phép theo hướng dẫn kỹ thuật để làm sạch vết loét và ngăn nấm bội nhiễm.",
      "Giảm lượng thức ăn tạm thời, bổ sung Vitamin C và Beta-glucan; trường hợp lở loét nặng lan rộng cần tham khảo cán bộ thú y về hướng dùng kháng sinh được phép theo kháng sinh đồ và thời gian ngưng thuốc.",
    ],
    prevention: [
      "Định kỳ phân cỡ lươn đồng đều để hạn chế cắn nhau gây vết thương ngoài da",
      "Xử lý nước cấp sạch (khử phèn, ổn định pH) và giữ bề mặt bể, giá thể nhẵn mịn không gây trầy xước",
      "Vệ sinh giá thể thường xuyên và không nuôi mật độ quá dày",
    ],
    productIds: ["iodine-90", "bkc-80", "vitamin-c-25", "beta-glucan", "florfenicol-10", "men-vi-sinh-nuoc"],
    sources: [
      "Tổng hợp bệnh lươn giống — tài liệu Trường ĐH An Giang (apps.agu.edu.vn)",
    ],
  },
  {
    id: "benh-giun-tron-duong-ruot-luon",
    name: "Bệnh giun tròn, nội ký sinh đường ruột ở lươn",
    agent: "Giun tròn (Camallanus spp.), giun đầu gai (Pallisentis spp.) và sán dây đường ruột (Caryophyllaeus spp.)",
    group: "Ký sinh trùng",
    species: ["luon"],
    severity: "Trung bình",
    summary: "Khảo sát tại ĐBSCL cho thấy lươn nuôi thương phẩm rất hay nhiễm giun tròn và sán đường ruột; ký sinh trùng hút máu và dinh dưỡng làm lươn ăn nhiều nhưng còi cọc, hậu môn đỏ, dễ kế phát viêm ruột vi khuẩn.",
    symptoms: [
      "Lươn gầy ốm rõ rệt, phần đầu to còn thân teo nhỏ, chậm lớn kéo dài dù vẫn ăn bình thường",
      "Đôi khi thấy sợi giun nhỏ màu đỏ hồng thò ra ở lỗ hậu môn (đặc trưng của giun tròn Camallanus)",
      "Phân lươn lỏng, màu bất thường hoặc lẫn chất nhầy trắng; hậu môn hơi sưng đỏ",
      "Khi mổ khám ống ruột thấy nhiều giun tròn mảnh màu đỏ/trắng hoặc sán bám chặt vào niêm mạc ruột gây viêm xuất huyết"
    ],
    causes: [
      "Sử dụng lươn giống đánh bắt tự nhiên hoặc lươn chưa được tẩy xổ ký sinh trước khi đưa vào nuôi thương phẩm",
      "Cho ăn thức ăn tươi sống (trùn quế, cá tạp, ốc bươu, tép tươi) chưa qua xử lý vệ sinh mang theo ấu trùng ký sinh",
      "Không vệ sinh đáy bể thường xuyên tạo điều kiện tái nhiễm trứng giun sán qua phân"
    ],
    protocol: [
      "Kiểm tra mổ khám vài cá thể còi cọc đại diện để xác định nhóm giun sán đường ruột đang nhiễm.",
      "Tham khảo cán bộ thú y thuỷ sản lựa chọn thuốc tẩy xổ nội ký sinh trùng được phép lưu hành phù hợp để trộn thức ăn theo đúng liệu trình và tuân thủ thời gian ngưng thuốc.",
      "Sau mỗi cử tẩy xổ, xả thay sạch nước đáy bể và rửa giá thể ngay để loại bỏ giun sán và trứng bị đào thải ra ngoài, tránh lươn ăn lại tái nhiễm.",
      "Trộn men tiêu hoá, Vitamin C và bổ gan vào thức ăn trong nhiều ngày tiếp theo để làm lành tổn thương niêm mạc ruột."
    ],
    prevention: [
      "Ưu tiên dùng lươn giống sản xuất nhân tạo sạch bệnh và nuôi bằng thức ăn viên công nghiệp hoàn toàn",
      "Nếu sử dụng thức ăn tươi sống cần rửa sạch, xử lý nhiệt/vệ sinh kỹ trước khi phối trộn",
      "Thực hiện tẩy xổ nội ký sinh định kỳ theo hướng dẫn chuyên môn trong giai đoạn đầu vụ nuôi"
    ],
    productIds: ["diet-ky-sinh", "men-tieu-hoa", "bo-gan-plus", "vitamin-c-25"]
  },
  {
    id: "benh-sot-nong-cuon-bay-luon",
    name: "Bệnh sốt nóng, ngóc đầu cuộn bầy ở lươn",
    agent: "Sốc sinh lý do nước bể ô nhiễm, mật độ quá dày và nhiệt độ cao làm lươn tiết nhớt ồ ạt gây lên men nóng cục bộ và ngạt oxy",
    group: "Môi trường-dinh dưỡng",
    species: ["luon"],
    severity: "Nguy hiểm",
    summary: "Hội chứng cấp tính đặc thù trong mô hình nuôi lươn không bùn mật độ cao khi thời tiết nắng nóng hoặc chậm thay nước; lươn tiết nhớt đặc quánh, quấn chặt thành búi nóng cục bộ, sưng đầu và chết dồn rất nhanh.",
    symptoms: [
      "Lươn bị kích động bất thường, quấn chặt vào nhau thành từng búi lớn ở góc bể, sờ vào nước trong búi thấy nhớt đặc và ấm nóng hơn bình thường",
      "Cơ thể lươn tiết rất nhiều dịch nhầy trắng đục rồi tuột nhớt từng mảng, nước bể đục và có bọt mùi tanh nồng",
      "Lươn liên tục ngóc đầu cao lên khỏi mặt nước để đớp khí, phần đầu có biểu hiện sưng phồng",
      "Nếu không giải cứu kịp, lươn kiệt sức chết dồn hàng loạt chỉ trong vòng 1–2 ngày"
    ],
    causes: [
      "Nuôi mật độ quá dày trong bể nhỏ, thiếu che mát vào những ngày nắng nóng oi bức kéo dài",
      "Chậm thay nước khiến thức ăn thừa, chất thải và khí độc NH₃, H₂S tích tụ kích thích lươn tiết nhớt ồ ạt",
      "Lớp dịch nhầy phân huỷ mạnh tiêu thụ cạn oxy và làm nhiệt độ trong búi lươn tăng vọt tạo vòng xoắn bệnh lý"
    ],
    protocol: [
      "Ngừng cho ăn ngay lập tức và tiến hành thay nước sạch mát dần dần nhiều lần (tránh xả nước lạnh đột ngột gây sốc nhiệt) để rửa trôi lớp dịch nhầy đặc quánh và khí độc.",
      "San thưa mật độ sang bể sạch dự phòng nếu bể đang nuôi quá chật; tăng cường sục khí nhẹ và bổ sung lưới che mát giảm nhiệt độ bể.",
      "Sát trùng nhẹ nước bể bằng chế phẩm được phép để ngăn vi khuẩn Aeromonas tấn công vùng da đã bị tuột nhớt.",
      "Khi lươn ổn định và ăn trở lại, trộn Vitamin C chống sốc, Beta-glucan và men tiêu hoá để giúp lươn hồi phục lớp nhớt bảo vệ."
    ],
    prevention: [
      "Duy trì mật độ nuôi hợp lý theo cỡ lươn và bố trí đủ diện tích giá thể để lươn không bị dồn cục",
      "Che mát bể nuôi tốt trong mùa nắng nóng, thay nước sạch đều đặn sau mỗi cữ cho ăn",
      "Trộn bổ sung Vitamin C định kỳ vào những đợt thời tiết nắng nóng oi bức hoặc giao mùa"
    ],
    productIds: ["iodine-90", "oxy-vien", "vitamin-c-25", "beta-glucan", "men-tieu-hoa"]
  },
  {
    id: "benh-xuat-huyet-lien-cau-khuan-ca-keo",
    name: "Bệnh xuất huyết (đỏ thân) do liên cầu khuẩn ở cá kèo",
    agent: "Vi khuẩn Streptococcus dysgalactiae (thường đồng nhiễm Vibrio spp., Aeromonas spp.)",
    group: "Vi khuẩn",
    species: ["ca-keo"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh phổ biến và gây thiệt hại nặng nhất trên cá bống kèo nuôi thâm canh ở Bạc Liêu, Sóc Trăng, Cà Mau (thường bùng phát mạnh từ tháng nuôi thứ 2); làm xuất huyết đỏ toàn thân, bụng, vây và gây tỷ lệ hao hụt rất cao.",
    symptoms: [
      "Trên da thân, vùng bụng, nắp mang, gốc các vây và quanh hậu môn xuất hiện nhiều đốm và mảng xuất huyết màu đỏ tươi đến đỏ sậm",
      "Thân cá mất nhớt, màu da sậm tối hoặc loang lổ, cá bơi lờ đờ dạt mé bờ, phản ứng chậm",
      "Khi mổ khám thấy xoang bụng chứa dịch có mùi hôi, gan xuất huyết hoặc trắng nhợt, lá lách sưng to, thận mềm nhũn",
      "Cá giảm ăn rõ rệt và chết rải rác tăng nhanh thành hàng loạt khi nắng nóng hoặc giao mùa"
    ],
    causes: [
      "Mật độ thả nuôi thâm canh rất cao làm áp lực chất thải hữu cơ và khí độc đáy ao tăng mạnh",
      "Ít thay nước mà chỉ cấp bù nước khiến mầm bệnh vi khuẩn tích tụ dày đặc trong ao",
      "Sốc môi trường sau mưa lớn, nắng nóng kéo dài hoặc cá bị xây xát khi kiểm tra, sang ao"
    ],
    protocol: [
      "Giảm lượng thức ăn tạm thời, vớt bỏ cá chết và thay một phần nước sạch đã lắng lọc có độ mặn tương đương để tránh sốc.",
      "Tăng cường sục khí/quạt nước và sát trùng nước ao bằng chế phẩm được phép, sau đó cấy lại men vi sinh xử lý đáy.",
      "Lấy mẫu cá gửi làm kháng sinh đồ và sử dụng kháng sinh được phép theo chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc trước khi thu hoạch).",
      "Kết hợp bổ sung Vitamin C, bổ gan và men tiêu hoá vào thức ăn để hỗ trợ phục hồi nội tạng."
    ],
    prevention: [
      "Thả mật độ vừa phải, không thả quá dày vượt khả năng tự làm sạch của ao đất",
      "Cải tạo phơi đáy kỹ giữa các vụ, định kỳ thay nước và sử dụng men vi sinh xử lý nền đáy",
      "Bổ sung Vitamin C và Beta-glucan vào các thời điểm giao mùa hoặc nắng nóng gay gắt"
    ],
    productIds: ["florfenicol-10", "iodine-90", "men-vi-sinh-day", "bo-gan-plus", "vitamin-c-25"]
  },
  {
    id: "benh-lo-loet-rot-nhot-ca-keo",
    name: "Bệnh lở loét, rớt nhớt, thối đuôi ở cá kèo",
    agent: "Vi khuẩn Vibrio spp. và Aeromonas spp. (có thể kế phát nấm và ngoại ký sinh trùng)",
    group: "Vi khuẩn",
    species: ["ca-keo"],
    severity: "Nguy hiểm",
    summary: "Thường gặp trên cá kèo nuôi ao nước lợ mật độ cao khi nền đáy bùn đen bẩn; da cá bị tuột nhớt, nổi mảng trắng xám rồi ăn sâu thành vết loét đỏ và thối cụt vây đuôi.",
    symptoms: [
      "Da cá bị mất lớp nhớt trơn bóng (rớt nhớt), sờ nhám tay, xuất hiện các mảng trắng đục hoặc xám trên thân",
      "Các mảng tổn thương phát triển thành vết loét đỏ ăn sâu vào cơ thịt, viền vết loét thâm đen",
      "Vây lưng, vây ngực và đặc biệt là vây đuôi bị rách xơ, trắng đục và ăn mòn cụt dần",
      "Cá bơi yếu sát mặt nước hoặc chui dạt vào mé bờ, giảm ăn và chết rải rác kéo dài"
    ],
    causes: [
      "Bùn đáy ao tích tụ dày, phân huỷ yếm khí sinh khí độc H₂S, NH₃ làm tổn thương trực tiếp lớp nhớt da cá kèo (vốn sống sát đáy)",
      "Ngoại ký sinh trùng (trùng bánh xe, sán lá) bám đốt tạo vết thương hở cho vi khuẩn Vibrio/Aeromonas xâm nhập",
      "Độ mặn và pH biến động đột ngột vào mùa mưa"
    ],
    protocol: [
      "Kiểm tra mẫu da và mang để loại trừ hoặc xử lý đồng thời ngoại ký sinh trùng bằng chế phẩm được phép nếu phát hiện nhiễm kèm.",
      "Cải thiện đáy ao: thay một phần nước sạch, rải Zeolite hấp thụ khí độc và tăng cường chạy quạt nước.",
      "Sát trùng nước ao bằng chế phẩm sát trùng được phép, sau đó cấy lại men vi sinh xử lý đáy để phân huỷ bùn hữu cơ.",
      "Trộn Vitamin C, Beta-glucan vào thức ăn; trường hợp lở loét lan rộng cần tham khảo cán bộ thú y về hướng sử dụng kháng sinh được phép theo kháng sinh đồ và thời gian ngưng thuốc."
    ],
    prevention: [
      "Sên vét sạch bùn đen, bón vôi và phơi đáy ao kỹ trước mỗi vụ thả giống",
      "Định kỳ sử dụng men vi sinh đáy và giữ ổn định độ mặn, pH ao nuôi",
      "Kiểm tra cá định kỳ nhằm phát hiện sớm ngoại ký sinh trùng trước khi bội nhiễm lở loét"
    ],
    productIds: ["iodine-90", "bkc-80", "zeolite-hat", "men-vi-sinh-day", "vitamin-c-25"]
  },
  {
    id: "benh-chuong-bung-duong-ruot-ca-keo",
    name: "Bệnh chướng bụng, đường ruột ở cá kèo",
    agent: "Vi khuẩn đường ruột (Vibrio spp., Aeromonas spp.) kết hợp thức ăn kém chất lượng và đáy ao ô nhiễm",
    group: "Vi khuẩn",
    species: ["ca-keo"],
    severity: "Nguy hiểm",
    summary: "Bệnh đường tiêu hoá rất hay gặp trên cá kèo nuôi công nghiệp (ghi nhận tới khoảng 50% ao nuôi khảo sát tại ĐBSCL); bụng cá trương phồng to chứa dịch và hơi, hậu môn đỏ, cá nổi ngửa chết rải rác.",
    symptoms: [
      "Bụng cá kèo phình căng to bất thường, da bụng mỏng có thể thấy ánh dịch vàng hoặc hơi bên trong",
      "Hậu môn sưng đỏ lồi ra, ấn nhẹ vào bụng chảy dịch nhầy lỏng màu vàng đục hoặc có bọt khí",
      "Cá bơi lờ đờ mất thăng bằng, hay nằm nghiêng hoặc nổi bụng lên mặt nước, bỏ ăn",
      "Mổ khám thấy ống ruột sưng đỏ, thành ruột mỏng dễ đứt, không có thức ăn mà chứa dịch nhầy mùi hôi"
    ],
    causes: [
      "Cho ăn thức ăn dư thừa tích tụ dưới đáy ao bị ôi thiu hoặc thức ăn bảo quản ẩm mốc",
      "Tảo tàn, đáy ao nhiều bùn đen làm cá ăn phải thức ăn lẫn chất bẩn chứa mật độ vi khuẩn Vibrio cao",
      "Thay đổi loại thức ăn hoặc kích cỡ viên thức ăn đột ngột gây rối loạn tiêu hoá"
    ],
    protocol: [
      "Ngừng cho ăn ngay trong 1–2 ngày để đường ruột cá nghỉ ngơi, đồng thời kiểm tra chất lượng thức ăn và điều chỉnh lại khẩu phần.",
      "Thay một phần nước sạch, tăng cường quạt khí và xử lý đáy ao bằng men vi sinh, Zeolite.",
      "Sát trùng nước ao bằng chế phẩm được phép để hạ mật độ vi khuẩn gây hại trong nước.",
      "Khi cá bắt đầu ăn lại, cho ăn ít một kèm men tiêu hoá, bổ gan và Vitamin C; nếu viêm ruột vi khuẩn nặng cần tham khảo cán bộ thú y dùng kháng sinh được phép theo hướng dẫn và tuân thủ thời gian ngưng thuốc."
    ],
    prevention: [
      "Quản lý chặt lượng thức ăn theo sức ăn thực tế, không để thức ăn thừa chìm lâu dưới đáy ao",
      "Bảo quản thức ăn khô thoáng, không dùng thức ăn ẩm mốc hoặc quá hạn",
      "Trộn bổ sung men tiêu hoá định kỳ và giữ nền đáy ao sạch bằng men vi sinh"
    ],
    productIds: ["men-tieu-hoa", "bo-gan-plus", "iodine-90", "men-vi-sinh-day", "vitamin-c-25"]
  },
  {
    id: "benh-phu-thung-bong-nuoc-ech",
    name: "Bệnh phù thũng, tích nước dưới da (bóng nước) ở ếch",
    agent: "Suy giảm chức năng thận và gan do nước nuôi ô nhiễm khí độc NH₃, độc tố thức ăn, hoặc kế phát nhiễm khuẩn/virus (Ranavirus)",
    group: "Môi trường-dinh dưỡng",
    species: ["ech"],
    severity: "Nguy hiểm",
    summary: "Chất dịch tích tụ nhiều trong khoang dưới da lưng, đùi và bụng làm thân ếch phồng tròn như quả bóng nước, di chuyển nặng nề; khác với bệnh chướng hơi đường ruột ở chỗ dịch nằm ngay dưới lớp da mỏng.",
    symptoms: [
      "Toàn thân ếch (đặc biệt là vùng bụng, hai bên hông, đùi và dưới cằm) sưng phồng tròn mọng như túi nước",
      "Da ếch căng mỏng bóng láng, khi chạm nhẹ thấy mềm bùng nhùng và rung dịch bên dưới da",
      "Ếch di chuyển chậm chạp, nằm lì trên vèo/giá thể, khó bơi lặn và giảm ăn rõ rệt",
      "Trường hợp nặng, dịch tích dưới da có thể chuyển đục hoặc lẫn máu, ếch chết rải rác kéo dài"
    ],
    causes: [
      "Nguồn nước nuôi ô nhiễm kéo dài, tích tụ khí độc NH₃ và chất thải gây suy giảm chức năng lọc của thận",
      "Lạm dụng kháng sinh hoặc dùng thức ăn ẩm mốc gây tổn thương gan thận mãn tính",
      "Nhiễm trùng máu do vi khuẩn hoặc virus Ranavirus làm tăng tính thấm thành mạch gây thoát dịch dưới da"
    ],
    protocol: [
      "Tách riêng những con ếch bị phù nước sang vèo/bể cách ly riêng có nước sạch, mực nước nông vừa phải và giá thể khô ráo.",
      "Cải thiện triệt để môi trường nước: thay nước sạch định kỳ, vệ sinh đáy bể/vèo, sát trùng nhẹ nước bằng chế phẩm được phép và rải Zeolite/cấy men vi sinh nếu nuôi ao đất.",
      "Ngừng các loại kháng sinh không cần thiết, kiểm tra loại bỏ thức ăn ẩm mốc; trộn bổ gan, men tiêu hoá và Vitamin C để hỗ trợ phục hồi chức năng gan thận.",
      "Nếu tỷ lệ phù thũng kèm xuất huyết tăng nhanh, gửi mẫu ếch kiểm tra tại cơ quan thú y để loại trừ nhiễm khuẩn hoặc virus Ranavirus."
    ],
    prevention: [
      "Giữ nguồn nước bể/vèo nuôi ếch luôn sạch, thay nước đều đặn hàng ngày và hạn chế khí độc NH₃",
      "Bảo quản thức ăn khô thoáng, không lạm dụng kháng sinh dài ngày gây hại thận gan",
      "Bổ sung định kỳ chế phẩm bổ gan, Vitamin C và khoáng chất vào khẩu phần ăn của ếch"
    ],
    productIds: ["bo-gan-plus", "vitamin-c-25", "men-tieu-hoa", "iodine-90", "zeolite-hat"]
  },
  {
    id: "benh-giun-san-duong-ruot-ech",
    name: "Bệnh giun sán, ký sinh trùng đường ruột ở ếch",
    agent: "Giun tròn (Oswaldocruzia spp., Rhabdias spp.), sán lá đường ruột và nguyên sinh động vật ký sinh",
    group: "Ký sinh trùng",
    species: ["ech"],
    severity: "Trung bình",
    summary: "Ký sinh trùng bám trong đường tiêu hoá và phổi làm ếch ăn nhiều nhưng gầy rộc, chậm lớn, phân sống hoặc lỏng kéo dài và dễ bội nhiễm vi khuẩn đường ruột.",
    symptoms: [
      "Ếch gầy ốm rõ rệt, xương sống và xương chậu nhô cao, chậm lớn dù vẫn bắt mồi đều",
      "Đàn ếch phân cỡ rất mạnh, nhiều con còi cọc, da xỉn màu và kém linh hoạt",
      "Phân ếch lỏng, có lẫn thức ăn chưa tiêu hoặc dịch nhầy trắng",
      "Khi mổ khám ống ruột (hoặc phổi) thấy giun tròn mảnh hay sán nhỏ bám trên niêm mạc gây viêm đỏ nhẹ"
    ],
    causes: [
      "Cho ếch ăn thức ăn tươi sống (cá tạp, tép, côn trùng) hoặc ốc chưa xử lý mang theo ấu trùng giun sán",
      "Bể nuôi, vèo lưới không được vệ sinh sạch phân thải làm trứng ký sinh tái nhiễm liên tục",
      "Không định kỳ tẩy xổ giun sán trong quá trình nuôi từ giai đoạn ếch giống đến ếch thịt"
    ],
    protocol: [
      "Mổ khám kiểm tra vài con ếch gầy còi đại diện để xác nhận có nhiễm giun sán đường ruột.",
      "Tham khảo cán bộ thú y thuỷ sản lựa chọn thuốc tẩy xổ nội ký sinh trùng được phép lưu hành trộn vào thức ăn theo đúng liệu trình và tuân thủ thời gian ngưng thuốc trước thu hoạch.",
      "Sau mỗi đợt tẩy xổ, xả thay sạch nước bể và vệ sinh kỹ vèo lưới/giá thể để loại bỏ giun sán cùng trứng bị thải ra ngoài.",
      "Trộn bổ sung men tiêu hoá, Vitamin C và khoáng ăn trong nhiều ngày tiếp theo để phục hồi niêm mạc ruột và giúp ếch tăng trọng trở lại."
    ],
    prevention: [
      "Sử dụng thức ăn viên công nghiệp sạch, hạn chế cho ăn mồi sống chưa qua kiểm soát vệ sinh",
      "Vệ sinh vèo lưới, thay nước thường xuyên để loại bỏ phân thải tích tụ",
      "Định kỳ kiểm tra và tẩy xổ ký sinh trùng đường ruột theo khuyến cáo kỹ thuật ở đầu chu kỳ nuôi"
    ],
    productIds: ["diet-ky-sinh", "men-tieu-hoa", "vitamin-c-25", "khoang-an"]
  },
  {
    id: "benh-run-chan-ngu-mcrv-cua-bien",
    name: "Bệnh run chân, ngủ lịm (Reovirus MCRV) ở cua biển",
    agent: "Virus Mud Crab Reovirus (MCRV — họ Reoviridae; đôi khi liên quan tác nhân nội bào giống Rickettsia)",
    group: "Virus",
    species: ["cua-bien"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus nguy hiểm gây chết hàng loạt cua biển (Scylla paramamosain) tại các vùng nuôi ĐBSCL vào mùa nắng nóng; cua mất phản xạ như đang ngủ lịm, các chân bò run rẩy và không tự lật lại được khi bị lật ngửa.",
    symptoms: [
      "Cua lờ đờ như đang ngủ lịm, nằm im bất động hoặc bò yếu lên mé bờ vuông, mất phản xạ giơ càng tự vệ khi chạm vào",
      "Các chân bò run rẩy không kiểm soát; khi đặt cua nằm ngửa thì cua không thể tự lật sấp lại được",
      "Cua bỏ ăn, mai và thịt bên trong nhợt nhạt, cầm lên nhẹ tay; gan tuỵ teo nhạt màu hoặc có màu xám đục khi tách mai",
      "Cua chết rải rác rồi tăng rất nhanh thành hàng loạt (tỷ lệ hao hụt rất cao) khi thời tiết nắng nóng kéo dài hoặc môi trường biến động mạnh"
    ],
    causes: [
      "Cua giống mang virus MCRV từ nguồn giống tự nhiên hoặc trại sản xuất giống không kiểm soát dịch bệnh",
      "Lây lan nhanh qua nước và tập tính ăn thịt cua yếu/cua chết trong vuông nuôi",
      "Nhiệt độ nước tăng cao mùa khô, độ mặn và pH biến động đột ngột làm bùng phát virus"
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus MCRV; vớt bỏ ngay cua yếu bò bờ và cua chết đem tiêu huỷ xa vuông nuôi để cắt đường lây qua tập tính ăn đồng loại.",
      "Lấy mẫu cua sống có triệu chứng run chân gửi phòng xét nghiệm chẩn đoán PCR (phân biệt với WSSV và bệnh sữa Hematodinium).",
      "Thu hoạch sớm số cua khoẻ đã đạt cỡ thương phẩm; không xả nước vuông đang có dịch trực tiếp sang vuông lân cận và không thả bổ sung con giống mới khi dịch chưa dứt.",
      "Sau thu hoạch: tháo cạn, sên vét bùn, bón vôi và khử trùng kỹ bằng hoá chất sát trùng được phép, ngắt vụ cải tạo vuông trước khi thả lứa mới."
    ],
    prevention: [
      "Chọn cua giống khoẻ, phản xạ kẹp mạnh, không lờ đờ từ trại giống có kiểm soát an toàn sinh học",
      "Giữ mực nước vuông nuôi đủ sâu vào mùa nắng nóng để hạn chế tăng nhiệt và sốc độ mặn",
      "Nuôi theo vụ rõ ràng có giai đoạn cải tạo ngắt vụ, tránh nuôi liên tục thu tỉa thả bù quanh năm"
    ],
    productIds: ["chlorine-70", "iodine-90", "men-vi-sinh-day", "vitamin-c-25"]
  },
  {
    id: "benh-dom-nau-an-mon-vo-cua-bien",
    name: "Bệnh đốm nâu, rỉ sắt, ăn mòn vỏ mai ở cua biển",
    agent: "Vi khuẩn phân giải kitin (Vibrio spp., Aeromonas spp., Pseudomonas spp.)",
    group: "Vi khuẩn",
    species: ["cua-bien"],
    severity: "Trung bình",
    summary: "Hội chứng đốm vỏ rất hay gặp trên cua nuôi thâm canh, cua nuôi vỗ gạch hoặc cua nuôi hộp tuần hoàn; mai, yếm và càng cua xuất hiện nhiều đốm nâu rỉ sắt ăn mòn thủng vỏ làm giảm giá trị thương phẩm và gây chết khi bội nhiễm.",
    symptoms: [
      "Trên mai, yếm bụng và mặt trong các càng cua xuất hiện nhiều chấm hoặc mảng màu nâu rỉ sắt, vàng nâu đến đen",
      "Bề mặt vết đốm bị ăn mòn lõm xuống, thô ráp; nặng có thể thủng xuyên lớp vỏ kitin để lộ màng mềm bên dưới",
      "Cua giảm sức ăn, khó lột xác (dễ dính vỏ cũ tại vị trí loét), cua thương phẩm bị thương lái đánh rớt loại",
      "Khi bội nhiễm sâu vào khoang thân, cua yếu dần, dễ rụng càng và chết rải rác"
    ],
    causes: [
      "Vỏ cua bị trầy xước do đánh bắt, buộc dây, vận chuyển hoặc cua cắn nhau khi nuôi mật độ dày",
      "Đáy ao/hệ thống nuôi hộp ô nhiễm chất hữu cơ, thức ăn tươi (cá tạp, ốc) dư thừa làm mật độ vi khuẩn ăn mòn vỏ tăng cao",
      "Nước nuôi ít thay, tích tụ khí độc H₂S và NH₃ kéo dài"
    ],
    protocol: [
      "Tách riêng cua bị loét vỏ nặng (đặc biệt trong mô hình nuôi hộp/nuôi vỗ) để tránh lây lan và giảm nguy cơ cắn nhau.",
      "Cải thiện chất lượng nước: thay một phần nước sạch đã lắng lọc, siphon sạch chất thải hữu cơ đáy hộp/ao và cấy men vi sinh xử lý đáy.",
      "Sát trùng nước bằng chế phẩm sát trùng được phép để hạ mật độ vi khuẩn phân giải kitin trong môi trường nuôi.",
      "Với cua nuôi còn chu kỳ lột xác: bổ sung khoáng tạt, khoáng ăn và Vitamin C để hỗ trợ cua lột xác thay lớp vỏ mới lành lặn."
    ],
    prevention: [
      "Thao tác nhẹ nhàng khi thu gom, vận chuyển và nuôi vỗ để tránh làm trầy xước vỏ mai",
      "Không cho ăn cá tạp dư thừa gây thối nước; định kỳ xử lý vi sinh làm sạch đáy ao và hệ thống lọc",
      "Thả mật độ hợp lý, tạo nhiều chà/giá thể trú ẩn trong vuông nuôi để giảm cua cắn nhau"
    ],
    productIds: ["iodine-90", "men-vi-sinh-day", "khoang-tat", "khoang-an", "vitamin-c-25"]
  },
  {
    id: "benh-soc-nuoc-phen-ph-oc-buou",
    name: "Bệnh sốc nước, ngộ độc phèn và pH thấp ở ốc bươu",
    agent: "Nước mưa rửa trôi phèn (ion Fe²⁺, Al³⁺), pH và độ kiềm tụt thấp đột ngột kết hợp khí độc đáy ao",
    group: "Môi trường-dinh dưỡng",
    species: ["oc-buou"],
    severity: "Nguy hiểm",
    summary: "Vấn đề môi trường cực kỳ phổ biến vào đầu mùa mưa ở các ao nuôi ốc bươu đen trên đất phèn hoặc ao mới đào; làm ốc khép mài bỏ ăn, nổi nghiêng hàng loạt, vỏ bị bám vàng phèn và chết rộ sau mưa lớn.",
    symptoms: [
      "Ốc đồng loạt nổi nghiêng hoặc nổi lờ đờ trên mặt nước, dạt vào mép bờ ngay sau các cơn mưa lớn hoặc sau khi thay nước mới",
      "Nắp mài ốc đóng kín kéo dài hoặc mở hé yếu ớt, ốc ngừng bám ăn bèo/thức ăn và tiết nhiều dịch nhớt trắng quanh miệng vỏ",
      "Vỏ ốc bị bám lớp cặn màu vàng cam (phèn sắt), bề mặt vỏ xỉn màu, lâu ngày dễ dẫn đến mòn vỏ, thủng đít",
      "Nước ao chuyển trong đột ngột hoặc có váng vàng nâu, đo pH tụt sâu dưới ngưỡng thích hợp cho ốc"
    ],
    causes: [
      "Mưa lớn đầu mùa rửa trôi phèn từ bờ ao xuống làm tụt pH đột ngột và giải phóng ion sắt, nhôm gây độc cho mang ốc",
      "Bơm cấp trực tiếp nước giếng khoan chứa nhiều phèn sắt hoặc nước sông bị ô nhiễm thuốc bảo vệ thực vật vào ao/bể nuôi ốc",
      "Ao mới đào không được thau rửa phèn kỹ trước khi thả ốc giống"
    ],
    protocol: [
      "Ngừng cho ăn ngay và xả bớt lớp nước mưa tầng mặt (nếu trời vừa mưa to); không cấp thêm nước chưa qua xử lý lắng lọc.",
      "Đo ngay pH và độ kiềm; bón vôi Dolomite hoặc vôi nông nghiệp từng bước để nâng và ổn định pH về ngưỡng thích hợp cho ốc (tránh nâng pH quá đột ngột trong một lần).",
      "Rải Zeolite hoặc chế phẩm lắng tụ phèn/giải độc nước được phép kết hợp tăng cường sục khí nhẹ và bổ sung khoáng tạt giàu Canxi.",
      "Vớt bỏ ốc chết ngay để tránh thối nước gây kế phát bệnh sưng vòi; sau khi nước ổn định thì cấy lại men vi sinh làm sạch đáy."
    ],
    prevention: [
      "Thau rửa phèn, bón vôi và gây màu nước kỹ trước khi thả giống; rắc vôi trên bờ ao trước dự báo mưa lớn để trung hoà nước mưa chảy tràn",
      "Xây dựng ao/bể lắng xử lý khử phèn nước giếng khoan trước khi cấp vào bể nuôi ốc",
      "Theo dõi pH định kỳ hàng tuần và duy trì thực vật thuỷ sinh (bèo tấm, lục bình) che mát ổn định môi trường nước"
    ],
    productIds: ["voi-dolomite", "zeolite-hat", "khoang-tat", "men-vi-sinh-day", "vitamin-c-25"]
  },
  {
    id: "benh-phong-mang-ao-noi-dau-oc-huong",
    name: "Bệnh phồng màng áo, ngộ độc đáy cát ở ốc hương",
    agent: "Nền đáy cát ô nhiễm yếm khí sinh khí độc H₂S, NH₃ kết hợp sốc độ mặn và vi khuẩn cơ hội Vibrio spp.",
    group: "Môi trường-dinh dưỡng",
    species: ["oc-huong"],
    severity: "Nguy hiểm",
    summary: "Thường gặp trong các ao đất lót cát hoặc bể xi măng nuôi ốc hương lâu ngày không vệ sinh cát đáy; lớp cát chuyển đen bốc mùi trứng thối làm ốc không vùi đáy, phồng màng áo, yếu sức và chết rải rác tăng dần.",
    symptoms: [
      "Ốc đồng loạt ngoi lên nằm lộ trên mặt cát hoặc bò dạt lên thành bạt/thành bể, không chịu vùi mình xuống lớp cát đáy",
      "Phần màng áo quanh vành miệng vỏ sưng phồng nhợt nhạt, tiết nhiều dịch nhầy dính hạt cát, nắp mài không khép chặt",
      "Khi cào lớp cát đáy thấy cát chuyển màu đen sậm và bốc mùi hôi thối đặc trưng của khí H₂S",
      "Ốc bỏ ăn, phản xạ co rút vào vỏ chậm khi chạm tay vào, chết rải rác tăng nhanh nếu không cải tạo đáy kịp thời"
    ],
    causes: [
      "Cho ăn cá tạp, giáp xác tươi dư thừa phân huỷ ngay trong lớp cát đáy làm đáy cát bị đen, yếm khí sinh H₂S và NH₃ cao",
      "Mật độ nuôi quá dày, hệ thống sục khí đáy yếu khiến oxy không thấm xuống được lớp cát",
      "Mưa lớn làm phân tầng độ mặn kết hợp đáy cát bẩn gây sốc toàn diện cho ốc hương"
    ],
    protocol: [
      "Ngừng cho ăn ngay và vớt sạch toàn bộ thức ăn thừa, vỏ ốc chết trên mặt cát.",
      "Thay nước sạch đã lắng lọc có độ mặn tương đương, tăng cường sục khí mạnh để giải phóng khí độc và nâng oxy tầng đáy.",
      "Rải Zeolite hấp thụ khí độc kết hợp cấy men vi sinh xử lý đáy liên tục trong nhiều ngày để phân giải chất hữu cơ trong lớp cát; với bể xi măng nên xịt rửa/siphon sạch nền cát hoặc chuyển ốc sang bể cát sạch dự phòng nếu nền đáy đã quá đen bẩn.",
      "Nếu ốc có dấu hiệu bội nhiễm vi khuẩn (nhớt mùi hôi, loét vòi), sát trùng nhẹ nước bằng chế phẩm được phép theo hướng dẫn kỹ thuật, sau đó cấy lại men vi sinh."
    ],
    prevention: [
      "Kiểm soát chặt khẩu phần ăn, thu gom sạch xương và thức ăn thừa sau mỗi cữ cho ăn",
      "Định kỳ cào xới nhẹ làm thoáng lớp cát đáy kết hợp dùng men vi sinh xử lý đáy suốt vụ nuôi",
      "Thay rửa, phơi khô và khử trùng triệt để toàn bộ cát đáy giữa các vụ nuôi ốc hương"
    ],
    productIds: ["zeolite-hat", "men-vi-sinh-day", "oxy-vien", "iodine-90"]
  },
  {
    id: "benh-ky-sinh-perkinsus-ngheu-so",
    name: "Bệnh ký sinh trùng Perkinsus ở nghêu, sò huyết",
    agent: "Trùng bào tử nội bào Perkinsus olseni (và các loài Perkinsus spp.)",
    group: "Ký sinh trùng",
    species: ["ngheu-so"],
    severity: "Rất nguy hiểm",
    summary: "Tác nhân ký sinh trùng nguy hiểm hàng đầu nằm trong danh mục phải giám sát/công bố dịch, liên quan trực tiếp đến nhiều đợt nghêu trắng (Meretrix lyrata) và sò huyết chết hàng loạt tại Bến Tre, Trà Vinh, Tiền Giang, Cần Giờ.",
    symptoms: [
      "Nghêu, sò trồi lên nằm lộ trên mặt bãi cát/bùn, há miệng yếu ớt, vỏ khép chậm hoặc không khép kín khi chạm vào",
      "Khi tách vỏ thấy cơ thịt gầy teo rạc (nhiều nước, không đầy vỏ), xoang cơ thể ngậm nhiều cát bẩn",
      "Trên màng áo và mang xuất hiện các đốm hoặc mảng nhỏ màu trắng kem dạng nốt viêm; tuyến tiêu hoá chuyển vàng nhợt",
      "Tỷ lệ chết rải rác tăng vọt thành hàng loạt (có thể lên rất cao) vào mùa nắng nóng khi độ mặn và nhiệt độ bãi nuôi tăng cao"
    ],
    causes: [
      "Nhiễm trùng bào tử nội bào Perkinsus olseni lây truyền trực tiếp qua nguồn nước vùng bãi triều khi nghêu, sò chết phân huỷ giải phóng bào tử",
      "Nuôi thả mật độ quá dày ở vùng bãi cạn, thời gian phơi bãi nắng nóng kéo dài và độ mặn tăng cao vào mùa khô",
      "Con giống mang mầm bệnh di chuyển giữa các vùng nuôi mà không qua kiểm dịch"
    ],
    protocol: [
      "Hiện chưa có thuốc điều trị đặc hiệu đối với Perkinsus ở quy mô bãi nuôi ngoài tự nhiên; tuyệt đối không xả hoá chất bừa bãi ra vùng bãi triều ven biển.",
      "Gửi mẫu nghêu/sò sống yếu đến cơ quan thú y hoặc Viện nghiên cứu (xét nghiệm RFTM/PCR) để khẳng định mức độ nhiễm Perkinsus và báo cáo địa phương.",
      "Thu gom sạch toàn bộ nghêu, sò chết trên bãi đem xử lý xa vùng nuôi để cắt nguồn phát tán bào tử ký sinh qua thuỷ triều.",
      "Nếu nghêu, sò đã đạt kích cỡ thương phẩm: chủ động thu hoạch sớm chạy dịch; với cỡ nhỏ cần san thưa mật độ và di dời ra vùng bãi sâu hơn có dòng nước lưu thông tốt."
    ],
    prevention: [
      "Kiểm dịch chọn con giống khoẻ, sạch mầm bệnh Perkinsus và không lấy giống từ bãi đang có dịch",
      "Thả nuôi mật độ hợp lý, định kỳ san thưa và bố trí phân vùng bãi nuôi theo độ sâu tránh phơi bãi nắng gắt kéo dài",
      "Quan trắc định kỳ chất lượng nước và mẫu nghêu/sò trước cao điểm mùa khô để chủ động kế hoạch thu hoạch"
    ],
    productIds: ["men-vi-sinh-day"]
  },
  {
    id: "benh-hoai-tu-vibrio-soc-nhiet-ngheu-so",
    name: "Bệnh hoại tử mô do Vibrio và sốc nhiệt – độ mặn ở nghêu, sò huyết",
    agent: "Vi khuẩn Vibrio spp. (V. parahaemolyticus, V. alginolyticus, V. vulnificus) bội nhiễm khi sốc nhiệt độ, độ mặn hoặc ô nhiễm đáy bãi",
    group: "Vi khuẩn",
    species: ["ngheu-so"],
    severity: "Rất nguy hiểm",
    summary: "Hội chứng gây chết hàng loạt trên nghêu bãi triều và sò huyết nuôi ao/vuông quảng canh khi nắng nóng gay gắt, phơi bãi lâu, mưa trái mùa tụt độ mặn đột ngột hoặc tiếp nhận nước thải giàu hữu cơ làm mật độ Vibrio tăng vọt.",
    symptoms: [
      "Nghêu, sò trồi hẳn lên mặt bùn/cát, há vỏ, phản xạ khép vỏ rất yếu hoặc không còn phản xạ khi gõ nhẹ",
      "Khi mở vỏ thấy cơ thịt mềm nhão, nhợt màu, mang và màng áo bị hoại tử dễ rách nát, chảy dịch đục có mùi hôi thối",
      "Tuyến tiêu hoá nhũn nát đổi màu bất thường; mặt bãi nuôi có nhiều vỏ trống mới chết đồng loạt",
      "Thường bùng phát đột ngột sau các đợt nắng nóng kéo dài, thuỷ triều rút cạn lâu hoặc sau mưa lớn làm độ mặn giảm mạnh"
    ],
    causes: [
      "Sốc nhiệt độ cao (nhiệt độ mặt bãi cát/bùn tăng cao lúc triều kiệt) hoặc sốc giảm độ mặn đột ngột sau mưa lớn, xả lũ",
      "Nền bãi/đáy ao sò huyết tích tụ nhiều bùn hữu cơ đen, yếm khí sinh H₂S từ nước thải vùng nuôi lân cận",
      "Mật độ vi khuẩn Vibrio tăng rất cao xâm nhập vào mô mang và ống tiêu hoá khi nhuyễn thể bị suy yếu"
    ],
    protocol: [
      "Nhanh chóng thu gom toàn bộ xác nghêu, sò chết đem tiêu huỷ xa vùng nuôi để ngăn phân huỷ làm bùng phát thêm vi khuẩn Vibrio và khí độc.",
      "Với mô hình sò huyết nuôi ao/vuông: điều tiết giữ mực nước sâu ổn định nhiệt độ và độ mặn, không cấp nước lúc nguồn nước ngoài kênh đang ô nhiễm hoặc độ mặn chênh lệch lớn; có thể dùng men vi sinh xử lý đáy và Zeolite cải thiện nền bùn.",
      "Với bãi nuôi nghêu ngoài tự nhiên: san thưa khu vực mật độ dày, di chuyển nghêu sang bãi sâu ngập nước ổn định hơn và thu hoạch sớm đối với cỡ đã đạt thương phẩm.",
      "Lấy mẫu nước và mẫu nhuyễn thể gửi cơ quan chuyên môn kiểm tra mật độ Vibrio và loại trừ đồng nhiễm Perkinsus."
    ],
    prevention: [
      "Cải tạo mặt bãi/đáy ao sò huyết bằng cách cày xới làm thoáng bùn, phơi đáy và bón vôi giữa các vụ nuôi",
      "Bố trí mật độ thả phù hợp sức tải của bãi nuôi hoặc vuông nuôi, tránh thả dày ở khu vực bãi cao phơi nắng lâu",
      "Theo dõi sát diễn biến thuỷ triều, thời tiết và độ mặn để chủ động điều tiết nước (vuông sò) hoặc thu hoạch trước đợt thời tiết cực đoan"
    ],
    productIds: ["men-vi-sinh-day", "zeolite-hat", "voi-dolomite"]
  },
  {
    id: "ngo-doc-khi-doc-nh3",
    name: "Ngộ độc khí độc Amoniac (NH₃) ở tôm, cá",
    agent: "Khí độc Amoniac không ion hoá (NH₃) tích tụ từ phân huỷ thức ăn thừa, phân thải và tảo tàn trong điều kiện pH và nhiệt độ nước cao",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-tre", "ca-chep", "tram-co", "luon"],
    severity: "Rất nguy hiểm",
    summary: "Vấn đề môi trường phổ biến bậc nhất trong ao nuôi thâm canh giai đoạn giữa và cuối vụ; NH₃ tự do thấm trực tiếp qua mang làm tổn thương tơ mang, rối loạn thần kinh, giảm miễn dịch và gây chết hàng loạt khi pH buổi chiều tăng cao.",
    symptoms: [
      "Cá, tôm nổi đầu tập trung gần mặt nước hoặc sát dòng quạt khí, thở gấp dù đo oxy hoà tan không quá thấp",
      "Mang cá sưng đỏ sậm hoặc chuyển màu tím tái, tiết rất nhiều nhớt; mang tôm sưng, đổi màu xỉn",
      "Cá có thể bơi hỗn loạn, giật cục, mất thăng bằng; tôm nhảy tấp bờ, bỏ ăn đột ngột",
      "Nước ao thường có màu xanh đậm, nhiều bọt lâu tan, mùi khai/hôi nhẹ; tôm cá chết tăng mạnh vào buổi chiều khi pH và nhiệt độ nước lên đỉnh"
    ],
    causes: [
      "Cho ăn dư thừa kéo dài, mật độ nuôi cao làm tích tụ lượng lớn đạm hữu cơ từ phân và thức ăn thừa dưới đáy ao",
      "Hệ vi khuẩn nitrat hoá yếu do lạm dụng chất sát trùng diệt mất vi sinh có lợi hoặc thiếu oxy đáy ao",
      "pH buổi chiều tăng cao và nhiệt độ nước nóng làm tỷ lệ khí độc NH₃ tự do tăng vọt so với dạng NH₄⁺ ít độc"
    ],
    protocol: [
      "Giảm mạnh hoặc ngừng cho ăn ngay trong 1–2 ngày để cắt nguồn phát sinh chất thải giàu đạm mới.",
      "Tăng cường chạy quạt nước, sục khí tối đa và thay dần một phần nước sạch đã lắng lọc có pH phù hợp.",
      "Sử dụng Zeolite hoặc chế phẩm hấp thụ khí độc (như chiết xuất Yucca được phép) kết hợp điều chỉnh giảm pH buổi chiều về ngưỡng an toàn; tuyệt đối không bón vôi sống/vôi nung khi NH₃ đang cao vì tăng pH sẽ làm độc tính NH₃ tăng mạnh hơn.",
      "Bổ sung men vi sinh xử lý nước và đáy chứa nhóm vi khuẩn nitrat hoá, đồng thời trộn Vitamin C chống sốc và bổ gan khi tôm cá ăn trở lại."
    ],
    prevention: [
      "Quản lý chặt khẩu phần ăn, kiểm tra sàng/nhá thường xuyên để không dư thừa thức ăn",
      "Siphon đáy định kỳ, duy trì men vi sinh phân huỷ hữu cơ và kiểm soát mật độ tảo ổn định pH",
      "Đo kiểm tra chỉ tiêu NH₃ và pH định kỳ nhiều lần mỗi tuần, đặc biệt từ giữa vụ nuôi trở đi"
    ],
    productIds: ["zeolite-hat", "men-vi-sinh-day", "men-vi-sinh-nuoc", "oxy-vien", "vitamin-c-25"]
  },
  {
    id: "ngo-doc-khi-doc-no2",
    name: "Ngộ độc khí độc Nitrit (NO₂⁻ — bệnh máu nâu) ở tôm, cá",
    agent: "Khí độc Nitrit (NO₂⁻) tích tụ do quá trình nitrat hoá bị gián đoạn ở ao nuôi mật độ cao, thiếu oxy đáy hoặc ít vi sinh chuyển hoá",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-chep", "tram-co"],
    severity: "Rất nguy hiểm",
    summary: "Nitrit xâm nhập vào máu biến đổi sắc tố vận chuyển oxy khiến tôm cá bị ngạt thở từ bên trong (ở cá tạo dấu hiệu máu và mang chuyển màu nâu sô-cô-la rất đặc trưng), gây rớt đáy ở tôm và chết ngạt kéo dài ở cá.",
    symptoms: [
      "Ở cá: tơ mang và máu chuyển từ đỏ tươi sang màu nâu sậm như màu sô-cô-la (bệnh máu nâu), cá nổi đầu đớp khí kéo dài dù oxy trong nước vẫn đủ",
      "Ở tôm: tôm nổi đầu, bơi lờ đờ tấp mé bờ, chậm lớn, vỏ mềm kéo dài và chết rải rác tăng mạnh vào thời điểm lột xác",
      "Tôm, cá giảm ăn rõ rệt, phản xạ chậm và dễ bùng phát đồng thời các bệnh vi khuẩn cơ hội",
      "Thường xuất hiện vào giữa và cuối vụ nuôi thâm canh, đặc biệt tại các ao nước ngọt hoặc ao tôm độ mặn thấp (ít ion Cl⁻)"
    ],
    causes: [
      "Chu trình nitrat hoá bị tắc nghẽn ở bước chuyển NO₂⁻ sang NO₃⁻ do thiếu oxy đáy ao, kiềm thấp hoặc mật độ vi khuẩn Nitrobacter yếu",
      "Chất thải hữu cơ, bùn đáy tích tụ nhiều và thường xuyên đánh chất diệt khuẩn mạnh làm chết hệ vi sinh có lợi",
      "Ao nuôi nước ngọt hoặc độ mặn thấp thiếu ion Clorua (Cl⁻) cạnh tranh hấp thu với NO₂⁻ qua mang làm độc tính Nitrit tăng gấp nhiều lần"
    ],
    protocol: [
      "Giảm lượng thức ăn ngay lập tức và tăng cường chạy quạt khí, sục khí đáy tối đa để bổ sung oxy cho tôm cá và thúc đẩy quá trình oxy hoá NO₂⁻ thành NO₃⁻.",
      "Thay dần một phần nước sạch giàu oxy và siphon sạch bùn thải hữu cơ đáy ao.",
      "Với ao cá nước ngọt hoặc tôm độ mặn thấp: tham khảo kỹ sư thuỷ sản bổ sung muối ăn (NaCl) ở ngưỡng an toàn theo loài để ion Cl⁻ cạnh tranh giảm hấp thu NO₂⁻ qua mang; bổ sung khoáng tạt và giữ kiềm ổn định.",
      "Cấy tăng cường men vi sinh chuyên xử lý khí độc (chứa nhóm vi khuẩn chuyển hoá Nitrit) kết hợp Vitamin C chống sốc vào thức ăn."
    ],
    prevention: [
      "Đảm bảo oxy tầng đáy luôn đầy đủ suốt ngày đêm và duy trì độ kiềm ổn định giúp vi khuẩn nitrat hoá hoạt động mạnh",
      "Siphon đáy thường xuyên, không lạm dụng chất sát trùng mạnh phá vỡ hệ vi sinh ao nuôi",
      "Kiểm tra định kỳ chỉ tiêu NO₂⁻ bằng bộ test nước để can thiệp ngay khi có xu hướng tăng"
    ],
    productIds: ["men-vi-sinh-day", "men-vi-sinh-nuoc", "oxy-vien", "khoang-tat", "vitamin-c-25"]
  },
  {
    id: "ngo-doc-khi-doc-h2s",
    name: "Ngộ độc khí độc Hydro sunfua (H₂S) ở tôm, cá, lươn, cua",
    agent: "Khí độc Hydro sunfua (H₂S) sinh ra từ phân huỷ yếm khí bùn đáy, chất hữu cơ và đất phèn giàu sunfat trong điều kiện pH thấp và thiếu oxy đáy",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-keo", "luon", "cua-bien"],
    severity: "Rất nguy hiểm",
    summary: "Cực độc ngay cả ở nồng độ rất nhỏ, ức chế hô hấp tế bào cực nhanh; đặc biệt nguy hiểm với các loài sống sát đáy như tôm, cua biển, cá kèo, lươn khi xáo trộn bùn đáy đen hoặc sau mưa lớn tụt pH.",
    symptoms: [
      "Bùn đáy ao chuyển màu đen kịt, khi khuấy lên hoặc lúc quạt nước chạy thấy sủi bọt khí đen bốc mùi trứng thối rất đặc trưng",
      "Tôm, cá, cua đột ngột bỏ ăn, ngoi lên tầng mặt hoặc bò dạt lên mé bờ; tôm chết rải rác đến hàng loạt ngay dưới đáy ao (tôm mềm vỏ, mang đen/xám)",
      "Cá có biểu hiện mang tím sậm hoặc nhợt màu, bơi cuống cuồng rồi lật ngửa chết nhanh",
      "Thường xảy ra đột ngột vào rạng sáng, sau mưa lớn làm tụt pH đột ngột hoặc ngay sau khi kéo lưới/siphon làm xáo trộn mạnh lớp bùn đen"
    ],
    causes: [
      "Lớp bùn đáy ao tích tụ quá dày, thiếu oxy tạo vùng yếm khí cho vi khuẩn khử sunfat sinh khí H₂S",
      "Ao đào trên vùng đất phèn tiềm tàng giàu hợp chất lưu huỳnh, cải tạo và phơi đáy không kỹ",
      "pH nước tụt thấp (nhất là dưới 7,5) làm phần lớn sunfua chuyển sang dạng khí H₂S tự do cực độc"
    ],
    protocol: [
      "Ngừng cho ăn ngay; bật toàn bộ quạt nước, sục khí tầng đáy hết công suất và rải oxy viên cấp cứu để nhanh chóng oxy hoá khí H₂S và cứu thuỷ sản ngạt thở.",
      "Tuyệt đối không khuấy đảo mạnh lớp bùn đáy đen khi đang có tôm cá bị ngộ độc vì sẽ giải phóng thêm lượng lớn khí H₂S.",
      "Kiểm tra pH ngay: nếu pH thấp cần bón vôi nâng ổn định pH về ngưỡng an toàn (vì pH cao hơn làm giảm tỷ lệ dạng H₂S độc); kết hợp rải Zeolite hấp thụ khí độc và thay dần nước sạch tầng đáy.",
      "Cấy men vi sinh xử lý đáy (chứa nhóm vi khuẩn quang dưỡng/phân giải đáy) đều đặn và bổ sung Vitamin C chống sốc cho đàn nuôi."
    ],
    prevention: [
      "Sên vét sạch bùn đen, bón vôi và phơi khô kỹ nền đáy giữa các vụ nuôi để oxy hoá hoàn toàn các hợp chất sunfua",
      "Bố trí hệ thống quạt khí và sục khí đáy hợp lý không để góc chết yếm khí; siphon đáy thường xuyên",
      "Giữ ổn định pH nước ao (nhất là sau mưa lớn) và sử dụng men vi sinh xử lý đáy định kỳ"
    ],
    productIds: ["oxy-vien", "zeolite-hat", "men-vi-sinh-day", "voi-dolomite", "vitamin-c-25"]
  },
  {
    id: "thieu-oxy-hoa-tan-cap-tinh",
    name: "Thiếu oxy hoà tan cấp tính (nổi đầu, ngạt thở) ở tôm, cá",
    agent: "Hàm lượng oxy hoà tan (DO) giảm sâu đột ngột do mật độ nuôi dày, tảo quá dày/sụp tảo, thời tiết âm u đứng gió hoặc sự cố hệ thống quạt khí",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-me", "ca-mu", "ca-chem", "ca-bop"],
    severity: "Rất nguy hiểm",
    summary: "Tình huống cấp cứu thường gặp nhất vào khoảng 2–6 giờ sáng, những ngày trời âm u không gió hoặc ngay sau khi tảo tàn/mất điện; nếu không xử lý trong thời gian ngắn có thể gây chết trắng toàn bộ ao hoặc lồng bè.",
    symptoms: [
      "Toàn đàn cá đồng loạt nổi đầu lên sát mặt nước, há miệng đớp không khí liên tục (đớp bóng nước) và tụ dày quanh máy quạt nước hoặc đầu ống cấp nước",
      "Tôm nổi đầu, bơi lờ đờ sát mặt nước hoặc dạt kín mép bờ, phản ứng chậm khi soi đèn hay gõ nhẹ",
      "Cá lớn và tôm lớn (nhu cầu oxy cao nhất) thường có biểu hiện mệt và chết trước tiên; cá chết thường há rộng miệng và nắp mang banh rộng",
      "Thường xuất hiện rõ nhất lúc rạng sáng (2–6 giờ), sau cơn mưa rào chiều tối, ngày âm u kéo dài hoặc khi mất điện ngừng quạt khí"
    ],
    causes: [
      "Mật độ tảo trong ao quá dày tiêu thụ lượng lớn oxy vào ban đêm hoặc tảo tàn đột ngột phân huỷ cạn oxy",
      "Mật độ thả nuôi vượt quá khả năng cung cấp oxy của hệ thống quạt/sục khí, hoặc mất điện/hỏng máy sục khí đột ngột",
      "Nuôi lồng bè đặt quá dày trên sông/vịnh lúc nước đứng (triều kiệt, không có dòng chảy) hoặc sau mưa lớn nước phân tầng đảo lộn đáy"
    ],
    protocol: [
      "Ngừng cho ăn hoàn toàn ngay lập tức vì quá trình tiêu hoá làm tăng mạnh nhu cầu tiêu thụ oxy của tôm cá.",
      "Vận hành ngay toàn bộ quạt nước, máy sục khí, máy thổi khí dự phòng (hoặc dùng máy bơm phun mưa tạo bọt trên mặt ao) để cấp oxy khẩn cấp.",
      "Rải ngay oxy viên giải phóng oxy nhanh (Sodium percarbonate) tại khu vực tôm cá đang tụ dày để cứu đàn kịp thời.",
      "Cấp bổ sung nước mới sạch giàu oxy nếu có nguồn nước sẵn sàng; sau khi qua cơn nguy kịch cần kiểm tra nguyên nhân gốc (mật độ tảo, bùn đáy, khí độc) để xử lý triệt để tránh tái diễn đêm hôm sau."
    ],
    prevention: [
      "Luôn có máy phát điện dự phòng, oxy viên dự trữ và kiểm tra hệ thống quạt khí trước mỗi tối",
      "Kiểm soát mật độ tảo hợp lý (giữ độ trong nước chuẩn), không nuôi mật độ quá dày và tăng quạt khí từ nửa đêm đến sáng sớm",
      "Đo oxy hoà tan (DO) định kỳ vào rạng sáng và điều chỉnh giảm cữ ăn chiều trong những ngày thời tiết âm u kéo dài"
    ],
    productIds: ["oxy-vien", "men-vi-sinh-nuoc", "zeolite-hat", "vitamin-c-25"]
  },
  {
    id: "soc-moi-truong-ph-do-man-nhiet-do",
    name: "Sốc môi trường (sốc pH, độ mặn, nhiệt độ) ở tôm, cá",
    agent: "Biến động đột ngột các yếu tố thuỷ lý hoá (pH, độ mặn, nhiệt độ nước) sau mưa lớn, nắng gắt, xả lũ, thay nước quá mức hoặc giao mùa",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-keo", "ca-mu", "ca-chem", "ca-bop"],
    severity: "Nguy hiểm",
    summary: "Sự thay đổi đột ngột của môi trường vượt ngưỡng thích nghi làm tôm cá rối loạn điều hoà áp suất thẩm thấu, tụt miễn dịch nhanh, gây chết sốc tức thời (nhất là con giống) và là ngòi nổ kích hoạt hàng loạt dịch bệnh virus, vi khuẩn.",
    symptoms: [
      "Tôm, cá đột ngột bỏ ăn hoặc giảm ăn rõ rệt ngay sau mưa lớn, nắng gắt bất thường, gió lạnh tràn về hoặc sau khi thay nước lượng lớn",
      "Tôm bơi tấp mé bờ, nhảy loạn xạ, một số con bị cong thân, đục cơ hoặc lột xác rộ đồng loạt rồi mềm vỏ, rớt đáy",
      "Cá bơi lờ đờ tụ đàn ở góc ao/góc lồng, màu thân chuyển sẫm hoặc nhợt nhạt bất thường, da tiết nhiều nhớt đục",
      "Đo nước thấy biên độ pH sáng – chiều chênh lệch lớn (> 0,5 đơn vị), hoặc độ mặn/nhiệt độ thay đổi đột ngột trong thời gian ngắn"
    ],
    causes: [
      "Mưa lớn kéo dài làm nước tầng mặt ngọt hoá và tụt pH nhanh, tạo phân tầng nhiệt độ – độ mặn trong ao nuôi",
      "Thay nước quá nhiều trong một lần bằng nguồn nước có pH, nhiệt độ hoặc độ mặn chênh lệch lớn so với ao đang nuôi",
      "Thuần hoá con giống quá nhanh khi thả giống mà không cân bằng nhiệt độ, độ mặn và pH"
    ],
    protocol: [
      "Giảm hoặc ngừng cho ăn trong thời điểm thời tiết biến động mạnh để tránh gây thêm áp lực chuyển hoá cho tôm cá.",
      "Bật quạt nước, sục khí liên tục để phá phân tầng nước (trộn đều tầng nước mưa trên mặt với tầng nước đáy) và xả bớt nước mưa tầng mặt nếu ao có ống tràn.",
      "Đo ngay pH, độ kiềm, độ mặn và nhiệt độ: bón vôi Dolomite hoặc khoáng tạt để ổn định hệ đệm kiềm và khoáng chất; tạt Vitamin C chống sốc xuống nước hoặc trộn thức ăn khi đàn ăn lại.",
      "Theo dõi sát dấu hiệu bệnh truyền nhiễm trong 3–5 ngày sau đợt sốc để can thiệp sớm nếu vi khuẩn cơ hội bùng phát."
    ],
    prevention: [
      "Giữ mực nước ao đủ sâu để tăng sức đệm nhiệt độ và hạn chế pha loãng độ mặn khi mưa lớn; duy trì độ kiềm ổn định giúp pH ít dao động",
      "Rắc vôi quanh bờ trước khi mưa lớn và chạy quạt nước ngay trong cơn mưa để chống phân tầng nước",
      "Thay nước từ từ từng phần với nguồn nước đã lắng xử lý tương đồng chỉ tiêu; thuần hoá giống cẩn thận trước khi thả"
    ],
    productIds: ["voi-dolomite", "khoang-tat", "vitamin-c-25", "beta-glucan", "oxy-vien"]
  },
  {
    id: "ngo-doc-tao-doc-sup-tao",
    name: "Ngộ độc tảo độc (tảo lam, tảo giáp, tảo mắt) và sụp tảo",
    agent: "Tảo lam (Microcystis, Anabaena, Oscillatoria), tảo giáp (Dinoflagellates), tảo mắt (Euglena) nở hoa tiết độc tố và phân huỷ gây sụp tảo đột ngột",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-me"],
    severity: "Nguy hiểm",
    summary: "Tảo độc phát triển dày đặc tiết độc tố gây hại gan tuỵ, tắc ruột (kèm phân trắng ở tôm, mùi hôi bùn ở cá); khi tảo chết hàng loạt (sụp tảo) làm nước đục đột ngột, tụt oxy cấp tính và giải phóng khí độc hàng loạt.",
    symptoms: [
      "Mặt nước ao nổi váng dày đặc màu xanh lam như sơn (tảo lam), màu nâu đỏ/trà đậm (tảo giáp) hoặc váng xanh rêu/đỏ gạch (tảo mắt), dạt nhiều cuối hướng gió kèm mùi tanh nồng",
      "Khi sụp tảo: màu nước chuyển đột ngột từ xanh đậm sang xám đục hoặc trong vắt kèm nhiều bọt trắng lâu tan và xác tảo nổi từng mảng",
      "Tôm giảm ăn, ruột đứt khúc hoặc chuyển xanh đen, dễ xuất hiện sợi phân trắng, gan tuỵ nhạt màu; cá nổi đầu sớm, mang dính bọt xanh và thịt cá có mùi hôi bùn",
      "pH nước dao động rất mạnh giữa sáng sớm và buổi chiều, tôm cá yếu và chết rải rác tăng mạnh sau khi tảo tàn"
    ],
    causes: [
      "Ao nuôi dư thừa dinh dưỡng (đặc biệt là phốt pho và đạm từ thức ăn thừa, phân thải) dưới điều kiện nắng nóng kéo dài",
      "Tỷ lệ N:P mất cân đối, ít thay nước và không kiểm soát mật độ tảo bằng men vi sinh định kỳ",
      "Dùng hoá chất cắt tảo quá mạnh một lần làm toàn bộ tảo chết đồng loạt gây sụp tảo và ô nhiễm thứ cấp"
    ],
    protocol: [
      "Giảm mạnh lượng thức ăn và vớt bỏ bớt váng tảo dày gom ở cuối hướng gió vào buổi sáng.",
      "Tăng cường chạy quạt nước, sục khí (đặc biệt ban đêm) và thay dần một phần nước sạch tầng mặt nếu có ao lắng sẵn sàng.",
      "Ưu tiên cắt tảo sinh học bằng men vi sinh đánh vào ban đêm (kết hợp mật rỉ đường theo hướng dẫn kỹ thuật) để tảo giảm từ từ mà không gây sụp tảo đột ngột; tránh đánh hoá chất diệt tảo mạnh khi tảo đang quá dày.",
      "Nếu đã xảy ra sụp tảo: rải oxy viên cứu nổi đầu, rải Zeolite lắng tụ xác tảo, siphon sạch xác tảo đáy ao và trộn bổ gan, men tiêu hoá, Vitamin C giải độc cho tôm cá."
    ],
    prevention: [
      "Quản lý tốt lượng thức ăn, siphon đáy định kỳ để không tích tụ dinh dưỡng dư thừa kích thích tảo độc",
      "Theo dõi màu nước, độ trong và biên độ pH sáng – chiều hàng ngày; sử dụng men vi sinh ổn định hệ tảo có lợi (tảo khuê, tảo lục)",
      "Gây màu nước đúng kỹ thuật ngay từ đầu vụ và giữ độ kiềm ổn định"
    ],
    productIds: ["men-vi-sinh-nuoc", "men-vi-sinh-day", "zeolite-hat", "oxy-vien", "bo-gan-plus"]
  },
  {
    id: "benh-bot-khi-tom-ca",
    name: "Bệnh bọt khí (Gas Bubble Disease) ở tôm, cá giống",
    agent: "Nước bị quá bão hoà khí hoà tan (O₂, N₂, CO₂) do nước giếng khoan bơm trực tiếp, tảo quang hợp quá mạnh lúc nắng gắt hoặc rò rỉ đường ống bơm hút khí",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-chep", "tram-co"],
    severity: "Nguy hiểm",
    summary: "Các bọt khí li ti hình thành dưới da, trong vây, mắt, tơ mang và hệ tuần hoàn của tôm giống, cá hương/cá giống khi khí trong nước vượt mức bão hoà, gây tắc mạch máu, nổi bụng và chết nhanh với tỷ lệ cao.",
    symptoms: [
      "Trên vây, dưới lớp da mỏng, quanh mắt hoặc trên tơ mang cá giống thấy xuất hiện nhiều bóng/bọt khí nhỏ trong suốt li ti; mắt cá có thể lồi bất thường do tụ khí sau nhãn cầu",
      "Trên tôm giống: các bọt khí li ti bám ở mang, đầu ngực và phụ bộ; một số vùng cơ bụng có vệt trắng sáng do bọt khí tích tụ bên trong",
      "Cá giống bơi mất thăng bằng, nổi ngửa bụng hoặc bơi dạt mặt nước không lặn được; tôm giống nổi lơ lửng tấp bờ",
      "Thường bùng phát vào buổi trưa – chiều nắng gắt ở ao tảo rất dày hoặc ngay sau khi cấp nước giếng khoan trực tiếp vào bể ương"
    ],
    causes: [
      "Bơm trực tiếp nước ngầm (giếng khoan) giàu khí N₂ và CO₂ áp suất cao vào bể/ao ương mà không qua giàn mưa hay bể sục khí đuổi khí",
      "Tảo trong ao ương phát triển quá dày, quang hợp mạnh dưới nắng gắt làm oxy hoà tan vượt xa ngưỡng bão hoà vào buổi chiều",
      "Đường ống hút của máy bơm bị hở hút lẫn không khí tạo áp suất cao hoà tan khí quá mức, hoặc đóng túi oxy vận chuyển cá giống sai áp suất"
    ],
    protocol: [
      "Ngừng ngay việc cấp trực tiếp nước giếng khoan chưa qua xử lý vào bể/ao; kiểm tra và khắc phục ngay các điểm rò rỉ khí ở đường ống hút máy bơm.",
      "Với bể ương: chuyển dần tôm cá sang bể có nguồn nước sạch đã sục khí đuổi khí ổn định, kết hợp che lưới lan giảm bức xạ nắng gắt.",
      "Với ao đất quá bão hoà oxy do tảo dày buổi trưa: thay một phần nước sạch từ ao lắng, giảm mật độ tảo bằng men vi sinh và vận hành quạt nước vừa phải để giải phóng bớt khí dư ra khỏi mặt nước.",
      "Trộn bổ sung Vitamin C chống sốc và sát trùng nhẹ nước ao/bể sau đó để phòng vi khuẩn cơ hội xâm nhập vào các vị trí mô bị tổn thương do bọt khí."
    ],
    prevention: [
      "Nước giếng khoan bắt buộc phải qua giàn mưa làm thoáng và bể lắng sục khí đủ thời gian trước khi cấp vào bể ương giống",
      "Kiểm soát mật độ tảo trong ao ương cá hương/tôm giống, giữ mực nước đủ sâu để thuỷ sản có tầng nước áp suất ổn định tránh nắng gắt",
      "Kiểm tra định kỳ độ kín của hệ thống ống hút máy bơm và tuân thủ kỹ thuật đóng bao oxy vận chuyển giống"
    ],
    productIds: ["men-vi-sinh-nuoc", "iodine-90", "vitamin-c-25"]
  },
  {
    id: "benh-gan-nhiem-mo-doc-to-nam-moc",
    name: "Bệnh gan nhiễm mỡ và ngộ độc độc tố nấm mốc (Aflatoxin) ở cá",
    agent: "Rối loạn chuyển hoá dinh dưỡng (thức ăn mất cân đối đạm/chất béo, thiếu Choline, Vitamin E/C) và độc tố nấm mốc (Aflatoxin từ nấm Aspergillus) trong thức ăn bảo quản ẩm mốc",
    group: "Môi trường-dinh dưỡng",
    species: ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-tre", "ca-chep", "tram-co"],
    severity: "Nguy hiểm",
    summary: "Hội chứng dinh dưỡng rất phổ biến ở ao nuôi cá thâm canh cho ăn cường độ cao hoặc dùng thức ăn bảo quản ẩm nóng; gan cá sưng to chuyển vàng nhạt bở nhũn, miễn dịch suy sụp khiến đàn cá dễ chết rộ khi gặp mầm bệnh thứ cấp.",
    symptoms: [
      "Khi mổ khám thấy gan cá sưng rất to, chuyển từ màu nâu đỏ sang màu vàng nhạt, trắng bệch hoặc loang lổ, mô gan rất bở dễ nát và có ánh mỡ khi cắt",
      "Lượng mỡ tích tụ dày đặc bao quanh ống ruột và xoang bụng, túi mật có thể sưng to dịch mật đổi màu",
      "Mang cá nhợt màu do thiếu máu, cá chậm lớn, hệ số chuyển đổi thức ăn (FCR) tăng cao bất thường",
      "Cá ăn yếu dần, bơi lờ đờ và chết rải rác kéo dài, đặc biệt chết tăng vọt khi thời tiết chuyển mùa hoặc có tác nhân vi khuẩn nhẹ"
    ],
    causes: [
      "Thức ăn công nghiệp hoặc nguyên liệu tự chế (bắp, cám, khô dầu) bị ẩm mốc sinh độc tố Aflatoxin, hoặc dầu cá bị oxy hoá ôi khét",
      "Cho cá ăn khẩu phần quá dư năng lượng, chất béo cao kéo dài vượt khả năng chuyển hoá của gan",
      "Khẩu phần thiếu các yếu tố hướng mỡ và chống oxy hoá (Choline, Methionine, Inositol, Vitamin E, Vitamin C)"
    ],
    protocol: [
      "Kiểm tra ngay kho thức ăn: loại bỏ hoàn toàn các bao thức ăn có dấu hiệu ẩm, vón cục, mốc xanh/trắng hoặc có mùi dầu ôi khét; chuyển sang lô thức ăn mới chất lượng tốt.",
      "Giảm tạm thời khẩu phần cho ăn hoặc cho ăn giãn cữ vài ngày để giảm tải chuyển hoá cho gan cá.",
      "Trộn đều các chế phẩm hỗ trợ chức năng gan và giải độc gan (chứa Sorbitol, Methionine, Betaine, Choline), kết hợp Vitamin C, Vitamin E và men tiêu hoá vào thức ăn trong thời gian phục hồi.",
      "Cải thiện môi trường nước (thay một phần nước, đánh men vi sinh đáy) để giảm stress và hạn chế vi khuẩn cơ hội tấn công đàn cá đang suy giảm miễn dịch."
    ],
    prevention: [
      "Bảo quản thức ăn trên kệ kê cao cách ẩm, nơi khô thoáng, tuân thủ nguyên tắc nhập trước – xuất trước và không tích trữ thức ăn quá lâu trong mùa mưa ẩm",
      "Cho ăn đúng định lượng theo cỡ cá và nhiệt độ nước, tránh ép ăn quá mức làm tích mỡ nội tạng",
      "Định kỳ bổ sung sản phẩm bổ gan, giải độc gan và Vitamin C trong suốt chu kỳ nuôi thâm canh"
    ],
    productIds: ["bo-gan-plus", "vitamin-c-25", "men-tieu-hoa", "men-vi-sinh-day"]
  },
  // Bệnh và vấn đề sức khoẻ bổ sung đợt 3.
  {
    id: "hoi-chung-zoea-2-au-trung-tom",
    name: "Hội chứng Zoea II ở ấu trùng tôm giống",
    agent: "Vi khuẩn Vibrio cơ hội (Vibrio alginolyticus, V. harveyi) kết hợp rối loạn tiêu hoá và chất lượng tảo tươi kém",
    group: "Vi khuẩn",
    species: ["tom-the", "tom-su"],
    severity: "Rất nguy hiểm",
    summary: "Hội chứng nguy hiểm tại các trại sản xuất giống tôm thẻ chân trắng và tôm sú, xuất hiện sau khi ấu trùng chuyển sang giai đoạn Zoea II (bắt đầu ăn ngoài), gây tỷ lệ chết hàng loạt rất cao trong thời gian ngắn.",
    symptoms: [
      "Ấu trùng Zoea II đột ngột ngừng bắt mồi, không thấy dây phân kéo dài ở đuôi như ấu trùng khoẻ",
      "Đường ruột ấu trùng trống rỗng hoặc nhạt màu, nhu động ruột rất yếu khi soi kính lúp hoặc kính hiển vi",
      "Ấu trùng bơi yếu, mất phản xạ hướng sáng, tụ thành đám lơ lửng rồi chìm dần xuống đáy bể ương",
      "Quá trình lột xác từ Zoea II sang Zoea III bị đình trệ, ấu trùng chết đồng loạt chỉ sau một đến hai ngày",
    ],
    causes: [
      "Nguồn tảo tươi cho ăn bị nhiễm khuẩn Vibrio, tảo già hoặc mật độ tảo cho ăn mất cân đối",
      "Chất lượng ấu trùng Nauplii yếu từ tôm bố mẹ suy kiệt hoặc điều kiện ấp nở không tối ưu",
      "Nước bể ương không được lọc, tiệt trùng kỹ giữa các vụ sản xuất, dẫn tới tích tụ vi khuẩn cơ hội",
    ],
    protocol: [
      "Cách ly ngay các bể ương có dấu hiệu hội chứng Zoea II, sử dụng bộ dụng cụ riêng biệt để ngăn lây nhiễm chéo sang các bể khác trong trại.",
      "Kiểm tra ngay nguồn tảo tươi, nước bể ương và mẫu ấu trùng dưới kính hiển vi để đánh giá mức độ nhiễm khuẩn và tình trạng gan tuỵ.",
      "Trường hợp bể ương hao hụt quá lớn và ấu trùng ngừng phát triển: huỷ bỏ bể bệnh, khử trùng triệt để nước, thành bể, đường ống sục khí bằng hoá chất sát trùng được phép trước khi xả thải.",
      "Với các bể mới chớm nhẹ hoặc bể kế cận: thay một phần nước sạch đã xử lý, thay thế hoàn toàn lô tảo tươi sạch khuẩn, bổ sung chế phẩm vi sinh đường ruột chuyên dùng cho trại giống và Vitamin C.",
    ],
    prevention: [
      "Chọn nguồn Nauplii khoẻ mạnh từ đàn tôm bố mẹ sạch bệnh, có hoạt lực hướng sáng tốt",
      "Nuôi sinh khối tảo tươi trong điều kiện vô trùng, thu hoạch ở pha tăng trưởng và kiểm tra mật độ Vibrio trước khi cho ăn",
      "Thực hiện nghiêm quy trình sát trùng, phơi khô bể ương, đường ống và thiết bị giữa mỗi đợt sản xuất giống",
    ],
    productIds: [],
  },
  {
    id: "benh-hoai-tu-phu-bo-au-trung-tom",
    name: "Bệnh hoại tử phụ bộ, dính chân ở ấu trùng tôm giống",
    agent: "Vi khuẩn Vibrio spp. kết hợp vi khuẩn dạng sợi (Leucothrix mucor) bám trên vỏ ấu trùng",
    group: "Vi khuẩn",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary: "Thường gặp ở giai đoạn Zoea, Mysis và đầu Postlarvae trong trại giống khi nước ương giàu chất hữu cơ; các phụ bộ (râu, chân bơi, lông tơ) bị ăn mòn thâm đen hoặc dính bết khiến ấu trùng không lột xác được.",
    symptoms: [
      "Đầu mút râu, chân bơi và lông tơ của ấu trùng bị ăn mòn gãy cụt, chuyển màu nâu đen cục bộ",
      "Các phần phụ và chân bơi dính bết vào nhau kèm cặn bẩn li ti hoặc tơ sợi mảnh bao quanh",
      "Ấu trùng bơi giật cục, mất thăng bằng, khó lột xác sang giai đoạn kế tiếp và chìm đáy nhiều",
      "Nước bể ương có nhiều cặn lơ lửng, bọt lâu tan và mùi tanh nhẹ hơn bình thường",
    ],
    causes: [
      "Dư thừa thức ăn tổng hợp, xác Artemia hoặc tảo tàn làm tăng tải hữu cơ và mật độ vi khuẩn trong bể ương",
      "Mật độ ương quá dày kết hợp thay nước không kịp thời tạo điều kiện cho vi khuẩn ăn mòn kitin và vi khuẩn sợi phát triển",
      "Ấu trùng bị sốc nhiệt độ, độ mặn hoặc sục khí quá mạnh gây xây xát các phần phụ mỏng manh",
    ],
    protocol: [
      "Giảm tạm thời lượng thức ăn tổng hợp trong bể ương và xi-phông nhẹ nhàng cặn bẩn, xác ấu trùng dưới đáy bể.",
      "Thay một phần nước sạch đã qua lọc tinh và xử lý tiệt trùng, đảm bảo nhiệt độ và độ mặn tương đồng với nước bể.",
      "Bổ sung chế phẩm vi sinh đối kháng chuyên dùng cho bể ương ấu trùng để ức chế vi khuẩn cơ hội và phân huỷ chất hữu cơ.",
      "Tăng cường dinh dưỡng (Artemia chất lượng tốt, tảo sạch, Vitamin C) để hỗ trợ ấu trùng lột xác bỏ lớp vỏ mang tổn thương; trường hợp nhiễm nặng cần tham vấn kỹ thuật viên trại giống xử lý bằng hoạt chất được phép.",
    ],
    prevention: [
      "Kiểm soát chặt khẩu phần thức ăn tinh và rửa sạch Artemia trước khi cấp vào bể ương",
      "Duy trì chế độ thay nước định kỳ và sử dụng vi sinh ngay từ giai đoạn đầu của chu kỳ ương",
      "Điều chỉnh sục khí êm dịu phù hợp từng giai đoạn ấu trùng để hạn chế xây xát phụ bộ",
    ],
    productIds: [],
  },
  {
    id: "benh-coi-hpv-tom",
    name: "Bệnh còi do virus gan tuỵ (HPV) ở tôm",
    agent: "Virus Hepandensovirus (Hepatopancreatic Parvovirus — HPV, họ Parvoviridae)",
    group: "Virus",
    species: ["tom-su", "tom-the"],
    severity: "Nguy hiểm",
    summary: "Bệnh do virus tấn công tế bào biểu mô ống gan tuỵ từ giai đoạn hậu ấu trùng đến tôm nuôi tháng đầu, làm tôm kém tiêu hoá, còi cọc kéo dài, phân cỡ mạnh và giảm mạnh năng suất thu hoạch.",
    symptoms: [
      "Đàn tôm lớn rất chậm và phân cỡ chênh lệch rõ rệt dù khẩu phần ăn vẫn cung cấp đầy đủ",
      "Gan tuỵ teo nhỏ rõ rệt, chuyển màu trắng nhợt hoặc xám nhạt thay vì nâu vàng bình thường",
      "Thân tôm gầy yếu, màu sắc tối xỉn, vỏ dễ bị bám rong nhớt do chu kỳ lột xác kéo dài bất thường",
      "Tôm giảm sức ăn, hoạt động chậm chạp và chết rải rác kéo dài khi môi trường ao bất lợi",
    ],
    causes: [
      "Lây truyền dọc từ tôm bố mẹ mang virus sang trứng và ấu trùng tại trại giống",
      "Lây truyền ngang qua môi trường nước hoặc hiện tượng tôm khoẻ ăn thịt tôm bệnh trong ao ương mật độ cao",
      "Môi trường nuôi biến động, đáy ao ô nhiễm làm bộc phát triệu chứng lâm sàng trên đàn tôm mang mầm bệnh tiềm ẩn",
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus HPV; lấy mẫu tôm chậm lớn gửi phòng xét nghiệm PCR để khẳng định và phân biệt với EHP, MBV, IHHNV.",
      "Với ao tôm mới thả mà tỷ lệ nhiễm HPV cao, tôm còi cọc nghiêm trọng: cân nhắc loại thải sớm, khử trùng nước ao bằng hoá chất sát trùng được phép trước khi xả bỏ để tránh tốn chi phí thức ăn kéo dài.",
      "Với ao tôm nhiễm nhẹ đã lớn: ổn định tối đa môi trường nước, tăng cường sục khí, quản lý đáy ao bằng vi sinh để hạn chế bội nhiễm vi khuẩn Vibrio.",
      "Bổ sung định kỳ men tiêu hoá, sản phẩm hỗ trợ chức năng gan tuỵ, Vitamin C và khoáng chất giúp nâng cao sức đề kháng cho đàn tôm.",
    ],
    prevention: [
      "Chọn mua tôm giống tại cơ sở uy tín có chứng nhận xét nghiệm PCR âm tính với HPV và các virus gây còi khác",
      "Trại giống cần sàng lọc PCR đàn tôm bố mẹ, rửa trứng và sát trùng kỹ Nauplii trước khi ương",
      "Cải tạo, phơi đáy ao kỹ và diệt tạp triệt để trước mỗi vụ thả nuôi mới",
    ],
    productIds: [],
  },
  {
    id: "benh-virus-chet-am-tham-cmnv-tom",
    name: "Bệnh virus gây chết âm thầm (CMNV) trên tôm",
    agent: "Virus Covert Mortality Nodavirus (CMNV — họ Nodaviridae)",
    group: "Virus",
    species: ["tom-the", "tom-su"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus nguy hiểm được ghi nhận tại nhiều vùng nuôi tôm châu Á và Việt Nam; tôm bệnh chết âm thầm dưới đáy ao (khó thấy tôm nổi bờ), gây hao hụt luỹ tích rất lớn vào giữa vụ khi nhiệt độ và độ mặn cao.",
    symptoms: [
      "Tôm chết rải rác kéo dài nằm chìm hoàn toàn dưới đáy ao (nhiều nhất ở khu vực rốn ao), ít thấy tôm bơi tấp mé bờ",
      "Cơ thịt phần bụng xuất hiện các vùng trắng đục hoại tử không đều, tương tự đục cơ nhưng gan tuỵ đồng thời teo nhỏ nhạt màu",
      "Vỏ tôm mềm, thân gầy, đường ruột trống rỗng hoặc đứt khúc, tôm lớn chậm bất thường",
      "Tỷ lệ hao hụt âm ỉ tăng vọt khi nhiệt độ nước tăng cao hoặc sau các đợt biến động môi trường",
    ],
    causes: [
      "Con giống mang mầm bệnh từ trại giống hoặc lây truyền qua tôm bố mẹ nhiễm CMNV",
      "Vật chủ trung gian hoặc mang trùng tự nhiên (giáp xác nhỏ, cá tạp, động vật đáy trong ao đất) xâm nhập ao nuôi",
      "Nhiệt độ nước cao, độ mặn cao và mật độ nuôi dày làm bệnh tiến triển nhanh hơn",
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus CMNV; không xả nước ao nghi nhiễm ra kênh chung và lập tức kiểm tra sàng ăn, xi-phông rốn ao để đánh giá lượng tôm chết đáy.",
      "Thu mẫu tôm sống có dấu hiệu đục cơ, teo gan gửi phòng thí nghiệm làm xét nghiệm RT-PCR để phân biệt chính xác với IMNV, AHPND và cong thân đục cơ môi trường.",
      "Nếu tôm đã đạt kích cỡ thương phẩm và tỷ lệ rớt đáy tăng dần: nên thu hoạch sớm để bảo toàn vốn; ao nhỏ nhiễm nặng cần xử lý sát trùng triệt để trước khi xả bỏ.",
      "Đối với ao chưa nhiễm lân cận: siết chặt an toàn sinh học, duy trì mực nước sâu chống nóng, ổn định độ mặn/pH và bổ sung Vitamin C, Beta-glucan tăng sức đề kháng.",
    ],
    prevention: [
      "Kiểm dịch con giống sạch bệnh (âm tính CMNV, WSSV, EHP, AHPND) trước khi thả",
      "Lọc nước cấp qua túi lọc mịn, diệt tạp và ngăn chặn giáp xác, cá tạp hoang dã vào ao",
      "Duy trì mực nước ổn định vào mùa nắng nóng, tránh nuôi mật độ quá cao và không cho ăn thức ăn tươi sống chưa kiểm dịch",
    ],
    productIds: [],
  },
  {
    id: "benh-hoai-tu-gan-tuy-nhp-tom",
    name: "Bệnh hoại tử gan tuỵ do vi khuẩn nội bào (NHP) ở tôm thẻ",
    agent: "Vi khuẩn nội bào Gram âm Hepatobacter penaei (NHPB)",
    group: "Vi khuẩn",
    species: ["tom-the"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh thuộc danh mục cần giám sát của Tổ chức Thú y Thế giới (WOAH), do vi khuẩn ký sinh nội bào trong tế bào ống gan tuỵ; thường bùng phát vào mùa nắng nóng, độ mặn cao, gây teo gan tuỵ mạn tính và hao hụt nặng.",
    symptoms: [
      "Gan tuỵ teo nhỏ rõ rệt, mềm nhũn nhiều nước hoặc chuyển màu trắng nhạt, vàng nhạt và đôi khi có các vệt đen nhỏ",
      "Tôm gầy rạc, vỏ mềm nhăn nheo, phần cơ thịt co rút khiến vỏ trông rộng hơn thân",
      "Đường ruột rỗng, phân đứt khúc; mang có thể chuyển màu xám nâu, phụ bộ dễ bị ăn mòn đen đầu mút",
      "Tôm giảm ăn rõ rệt, bơi lờ đờ tấp mé bờ và chết kéo dài nhiều tuần nếu nhiệt độ và độ mặn tiếp tục duy trì ở mức cao",
    ],
    causes: [
      "Mầm bệnh xâm nhập qua tôm bố mẹ, tôm giống không qua kiểm dịch hoặc lây truyền qua phân tôm bệnh thải vào nước ao",
      "Điều kiện nắng nóng kéo dài kết hợp độ mặn cao trong ao nuôi tạo thuận lợi cho vi khuẩn nội bào nhân lên mạnh",
      "Ao nuôi tích tụ nhiều chất thải đáy, ít thay nước và quản lý an toàn sinh học kém",
    ],
    protocol: [
      "Khoanh vùng cách ly ao nghi ngờ, không dùng chung dụng cụ (vợt, nhá, ống xi-phông) sang các ao khác và không xả nước chưa xử lý ra ngoài.",
      "Lấy mẫu tôm sống có dấu hiệu teo gan gửi xét nghiệm PCR để xác định chính xác Hepatobacter penaei và phân biệt với EMS/AHPND, EHP.",
      "Báo cáo cơ quan thú y thuỷ sản địa phương; nếu được chỉ định điều trị ở giai đoạn sớm, chỉ sử dụng kháng sinh được phép lưu hành đúng hướng dẫn của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc), tuyệt đối không dùng chất cấm.",
      "Kết hợp hạ nhiệt nước ao (nâng mực nước, chạy quạt/che lưới), điều chỉnh độ mặn dần nếu có nguồn nước ngọt sạch, giảm lượng thức ăn và bổ sung sản phẩm bổ gan, Vitamin C.",
    ],
    prevention: [
      "Kiểm dịch nghiêm ngặt đàn tôm bố mẹ nhập khẩu và tôm giống (xét nghiệm PCR âm tính NHPB)",
      "Quản lý độ mặn và nhiệt độ nước ổn định trong mùa khô nắng nóng bằng ao lắng trữ nước sạch",
      "Vệ sinh đáy ao định kỳ, xi-phông chất thải và sử dụng chế phẩm vi sinh giữ môi trường sạch",
    ],
    productIds: [],
  },
  {
    id: "benh-tom-bong-vi-bao-tu-co",
    name: "Bệnh tôm bông (cơ trắng bông do vi bào tử trùng)",
    agent: "Vi bào tử trùng ký sinh mô cơ (Agmasoma penaei, Ameson nelsoni, Pleistophora spp.)",
    group: "Ký sinh trùng",
    species: ["tom-the", "tom-su"],
    severity: "Trung bình",
    summary: "Khác với EHP ký sinh gan tuỵ, nhóm vi bào tử trùng này xâm nhập trực tiếp vào bó cơ thân tôm tạo màu trắng đục xốp như bông gòn (tôm bông / tôm sữa), làm giảm nghiêm trọng giá trị thương phẩm và khiến tôm yếu dần.",
    symptoms: [
      "Một phần hoặc toàn bộ cơ thịt bụng và lưng tôm chuyển màu trắng đục như bông gòn hoặc màu trắng sữa, mất hoàn toàn độ trong suốt",
      "Khi bóp nhẹ vào thân thấy cơ thịt mềm xốp, kém săn chắc; một số vùng dọc lưng có thể phồng trắng rõ rệt (tôm bông lưng)",
      "Màu vỏ tôm sẫm xanh hoặc xỉn tối bất thường, các chấm sắc tố trên vỏ giãn rộng",
      "Tôm bị nhiễm thường kém linh hoạt, chậm lớn, dễ bị rớt lại khi thu hoạch và thương lái loại bỏ",
    ],
    causes: [
      "Tôm ăn phải các vật chủ trung gian hoặc cá tạp, động vật đáy mang bào tử ký sinh trùng trong ao đất",
      "Ao nuôi lâu năm không được sên vét bùn đáy, phơi ao và diệt tạp kỹ khiến bào tử tồn lưu trong nền đáy",
      "Tôm khoẻ ăn thịt xác tôm bệnh mang hàng triệu bào tử giải phóng trực tiếp trong ao",
    ],
    protocol: [
      "Chưa có thuốc đặc trị hiệu quả đối với vi bào tử trùng ký sinh sâu trong mô cơ; ưu tiên vớt bỏ ngay những cá thể có thân trắng đục như bông để tránh tôm khoẻ ăn xác làm lây lan.",
      "Lấy mẫu cơ thịt trắng đục kiểm tra dưới kính hiển vi để phân biệt với bệnh đục cơ do virus IMNV hoặc cong thân đục cơ do sốc khoáng.",
      "Tăng cường vệ sinh đáy ao, xi-phông bùn thải và bổ sung Vitamin C, khoáng chất, men tiêu hoá giúp đàn tôm còn lại khoẻ mạnh, tăng sức đề kháng.",
      "Sau khi thu hoạch xong vụ nuôi, bắt buộc cải tạo đáy ao thật kỹ, bón vôi và phơi đáy khô nứt chân chim để cắt đứt nguồn bào tử cho vụ sau.",
    ],
    prevention: [
      "Sên vét sạch bùn đáy, bón vôi khử trùng và phơi đáy ao kỹ trước mỗi vụ nuôi mới",
      "Lọc nước cấp qua lưới mịn và diệt tạp triệt để nhằm loại bỏ cá tạp và vật chủ trung gian truyền bào tử",
      "Không sử dụng thức ăn tươi sống chưa qua xử lý nhiệt trong ao nuôi thương phẩm",
    ],
    productIds: [],
  },
  {
    id: "benh-trung-hai-te-bao-gregarine-tom",
    name: "Bệnh trùng hai tế bào (Gregarine) đường ruột tôm",
    agent: "Nguyên sinh động vật nội ký sinh thuộc bộ Eugregarinida (Nematopsis spp., Cephalolobus spp.)",
    group: "Ký sinh trùng",
    species: ["tom-the", "tom-su"],
    severity: "Trung bình",
    summary: "Ký sinh trùng đơn bào rất phổ biến trong ống tiêu hoá tôm nuôi ao đất và ao bạt có nhiều ốc, hến, giun nhiều tơ; chúng bám làm tổn thương niêm mạc ruột, cản trở hấp thu dinh dưỡng và mở đường cho bệnh phân trắng.",
    symptoms: [
      "Đường ruột tôm không đều màu, thường chuyển vàng nhạt hoặc nâu vàng đứt khúc, phân có nhiều dịch nhầy",
      "Đàn tôm ăn vẫn bình thường hoặc hơi giảm nhưng lớn chậm, hệ số chuyển đổi thức ăn tăng cao",
      "Khi kéo nhá quan sát thấy vỏ tôm hơi xỉn, phân lỏng dễ tan, một số ao kèm theo sợi phân trắng nổi mặt nước",
      "Kiểm tra mô ruột tươi dưới kính hiển vi thấy nhiều thể ký sinh hai tế bào dạng sợi hoặc chuỗi bám dày thành ruột",
    ],
    causes: [
      "Ao nuôi có nhiều vật chủ trung gian (ốc đinh, hến, hai mảnh vỏ, giun nhiều tơ) mang bào tử Gregarine bị tôm ăn phải",
      "Cải tạo đáy ao và lọc nước cấp không kỹ làm ấu trùng nhuyễn thể, giun đáy xâm nhập và phát triển trong ao",
      "Sử dụng thức ăn tươi sống không xử lý hoặc quản lý đáy ao bẩn tạo môi trường thuận lợi cho vật chủ trung gian",
    ],
    protocol: [
      "Kiểm tra mẫu ruột tôm dưới kính hiển vi để xác định mức độ nhiễm Gregarine và kiểm tra đồng thời khả năng đồng nhiễm EHP hoặc Vibrio.",
      "Cắt nguồn vật chủ trung gian trong ao: vệ sinh bờ bạt, lưới lọc, xi-phông đáy ao để loại bỏ ốc nhỏ, hến và giun đáy.",
      "Trộn vào thức ăn các sản phẩm thảo dược hỗ trợ đào thải ký sinh trùng đường ruột được phép lưu hành kết hợp men tiêu hoá, acid hữu cơ và sản phẩm bổ gan để phục hồi niêm mạc ruột.",
      "Ổn định chất lượng nước và cấy vi sinh đáy ao để hạn chế vi khuẩn cơ hội bội nhiễm vào vết tổn thương đường ruột.",
    ],
    prevention: [
      "Cải tạo ao, phơi đáy và xử lý triệt để ốc, hến, nhuyễn thể hai mảnh vỏ trước khi cấp nước thả giống",
      "Lọc nước cấp qua hệ thống túi lọc nhiều lớp và ao lắng để ngăn trứng, ấu trùng vật chủ trung gian vào ao nuôi",
      "Định kỳ kiểm tra đường ruột tôm và bổ sung men tiêu hoá, chiết xuất thảo dược hỗ trợ sức khoẻ đường ruột",
    ],
    productIds: [],
  },
  {
    id: "hoi-chung-chet-den-thieu-vitamin-c-tom",
    name: "Hội chứng chết đen (thiếu Vitamin C) trên tôm",
    agent: "Thiếu hụt Vitamin C (Acid Ascorbic) trong khẩu phần ăn kéo dài",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary: "Bệnh dinh dưỡng kinh điển trên tôm nuôi thâm canh mật độ cao (đặc biệt ao lót bạt ít thức ăn tự nhiên), làm tổn thương tổng hợp collagen dưới biểu mô, xuất hiện các mảng đen dưới lớp vỏ và khiến tôm chết hàng loạt khi lột xác.",
    symptoms: [
      "Xuất hiện các đốm hoặc mảng màu nâu sậm đến đen nằm bên dưới lớp vỏ kitin ở phần bụng, khớp đốt, vỏ đầu ngực và gốc chân bơi",
      "Mặt ngoài vỏ tại vị trí vết đen vẫn nhẵn liền (chưa bị ăn mòn thủng như bệnh đốm đen do vi khuẩn)",
      "Tôm biếng ăn, vỏ mềm lâu cứng sau lột xác, vết thương ngoài da rất lâu lành và màu thân nhợt nhạt",
      "Tôm chết rải rác tăng dần theo các đợt lột xác, nhất là trong các ao nuôi mật độ cao ít tảo tự nhiên",
    ],
    causes: [
      "Thức ăn công nghiệp kém chất lượng, hết hạn sử dụng hoặc bảo quản nơi nóng ẩm làm phân huỷ Vitamin C",
      "Hệ thống nuôi siêu thâm canh, ao lót bạt hoặc bể kín hầu như không có tảo và thức ăn tự nhiên giàu Vitamin C",
      "Giai đoạn tôm tăng trưởng nhanh hoặc bị stress môi trường kéo dài làm nhu cầu Vitamin C tăng đột biến",
    ],
    protocol: [
      "Kiểm tra ngay hạn sử dụng, điều kiện bảo quản và chất lượng lô thức ăn hiện tại; đổi sang thức ăn mới đạt chuẩn nếu thức ăn cũ bị ẩm nóng hoặc lưu kho quá lâu.",
      "Bổ sung ngay Vitamin C dạng bền nhiệt/ổn định vào khẩu phần thức ăn hằng ngày kết hợp chất kết dính để hạn chế thất thoát ra nước.",
      "Bổ sung thêm khoáng chất và chất tăng sức đề kháng giúp hỗ trợ quá trình tạo vỏ và phục hồi mô liên kết dưới vỏ.",
      "Ổn định môi trường nước ao, tăng cường sục khí và dùng vi sinh xử lý đáy để phòng vi khuẩn cơ hội tấn công các vùng tổn thương.",
    ],
    prevention: [
      "Chọn thức ăn công nghiệp uy tín, bảo quản nơi khô ráo thoáng mát và không trữ thức ăn quá lâu",
      "Chủ động trộn bổ sung Vitamin C ổn định định kỳ trong suốt vụ nuôi, đặc biệt ở ao bạt mật độ cao và lúc giao mùa",
      "Duy trì màu nước tảo có lợi ổn định nhằm bổ sung nguồn vi chất tự nhiên cho tôm",
    ],
    productIds: [],
  },
  {
    id: "hoi-chung-vo-long-op-than-tom",
    name: "Hội chứng vỏ lỏng, ốp thân (Loose Shell Syndrome) ở tôm",
    agent: "Rối loạn dinh dưỡng kéo dài, thiếu khoáng/lipid kết hợp độc chất đáy ao và nhiễm mạn tính đường tiêu hoá",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-su", "tom-the"],
    severity: "Nguy hiểm",
    summary: "Hội chứng mạn tính rất hay gặp ở tôm sú và tôm thẻ giai đoạn giữa đến cuối vụ nuôi; lớp vỏ ngoài tách rời lỏng lẻo khỏi phần cơ thịt bị teo nhão bên trong, làm tôm chậm lớn, giảm tỷ trọng thịt và rớt đáy kéo dài.",
    symptoms: [
      "Vỏ tôm mỏng, nhăn và tách hở rõ khỏi phần cơ thịt, khi cầm bóp nhẹ cảm nhận rõ khoảng trống có nước giữa vỏ và thịt",
      "Cơ thịt bên trong bị teo rạc, mềm nhão, kém săn chắc khiến con tôm nhẹ cân bất thường (tôm ốp)",
      "Gan tuỵ teo nhỏ, nhợt màu; ruột rỗng hoặc ít thức ăn, màu sắc vỏ xỉn tối và dễ đóng rong",
      "Tôm hoạt động chậm chạp, khó lột xác hoàn chỉnh và chết rải rác tăng dần vào cuối vụ",
    ],
    causes: [
      "Cho ăn thiếu lượng hoặc thức ăn kém chất lượng, thiếu hụt đạm, lipid, phospholipid và khoáng đa – vi lượng kéo dài",
      "Nền đáy ao ô nhiễm nặng, tích tụ khí độc mạn tính và dư lượng hoá chất làm tôm giảm hấp thu dinh dưỡng",
      "Mắc đồng thời các bệnh đường ruột mạn tính (EHP, phân trắng, Gregarine) làm tổn thương chức năng gan tuỵ",
    ],
    protocol: [
      "Kiểm tra sức khoẻ gan tuỵ, đường ruột và sàng lọc PCR (đặc biệt EHP) để loại trừ nguyên nhân do ký sinh trùng nội bào.",
      "Đánh giá lại chất lượng thức ăn và khẩu phần cho ăn; nâng cấp khẩu phần đầy đủ dinh dưỡng, bổ sung khoáng chất tạt nước kết hợp trộn ăn, Vitamin C, acid amin và sản phẩm bổ gan.",
      "Cải thiện triệt để môi trường đáy ao: thay một phần nước sạch, tăng cường xi-phông bùn thải và bổ sung men vi sinh phân huỷ mùn bã hữu cơ.",
      "Duy trì độ kiềm, độ mặn và pH ổn định để kích thích tôm lột xác đồng đều và nhanh chóng hồi phục cơ thịt.",
    ],
    prevention: [
      "Quản lý khẩu phần cho ăn chính xác theo sức ăn thực tế trên nhá, tránh để tôm đói kéo dài hoặc dùng thức ăn kém chất lượng",
      "Bổ sung định kỳ khoáng chất đa – vi lượng và men tiêu hoá xuyên suốt chu kỳ nuôi",
      "Giữ nền đáy ao sạch, không lạm dụng hoá chất diệt khuẩn mạnh gây sốc và suy giảm hệ vi sinh có lợi",
    ],
    productIds: [],
  },
  {
    id: "benh-mang-vang-dong-phen-tom",
    name: "Bệnh vàng mang, đóng phèn sắt – nhôm ở tôm vùng phèn ĐBSCL",
    agent: "Kết tủa phèn sắt (Fe²⁺/Fe³⁺), nhôm (Al³⁺) và nước chua pH thấp đặc thù vùng đất phèn Đồng bằng sông Cửu Long",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-su", "tom-the", "tom-cang-xanh"],
    severity: "Nguy hiểm",
    summary: "Vấn đề môi trường đặc thù rất phổ biến tại các vùng nuôi tôm đất phèn và lúa – tôm ĐBSCL (Cà Mau, Bạc Liêu, Kiên Giang, Sóc Trăng), nhất là sau các cơn mưa đầu mùa rửa trôi phèn từ bờ bao xuống ao.",
    symptoms: [
      "Mang tôm chuyển màu vàng cam, vàng nâu hoặc đỏ gạch do kết tủa oxit sắt bám dày trên tơ mang",
      "Vỏ đầu ngực, chân bò và thân tôm bị nhuộm màu vàng rỉ sắt, sờ thấy nhám và tôm khó lột xác (vỏ cứng giòn hoặc dính vỏ)",
      "Nước ao đột ngột trong vắt bất thường hoặc có váng màu vàng cam/đỏ gạch nổi ở cuối hướng gió, pH tụt thấp",
      "Tôm giảm ăn, nổi đầu dạt bờ vào sáng sớm, chậm lớn và chết rải rác tăng mạnh sau các trận mưa lớn",
    ],
    causes: [
      "Ao đào trên nền đất phèn tiềm tàng hoặc phèn hoạt động; khi phơi đáy quá lâu hoặc mưa rửa trôi đất bờ làm oxy hoá tầng sinh phèn tạo acid và giải phóng ion sắt, nhôm",
      "Cấp nguồn nước kênh rạch bị nhiễm phèn nặng vào đầu mùa mưa mà không qua ao lắng xử lý",
      "Độ kiềm trong ao quá thấp khiến nước mất khả năng đệm pH khi có mưa axit và phèn tràn xuống",
    ],
    protocol: [
      "Ngưng cấp thêm nước ngoài kênh đang nhiễm phèn; tăng cường chạy quạt nước, sục khí để duy trì oxy hoà tan và giảm ngạt mang cho tôm.",
      "Sử dụng vôi thích hợp (như vôi nông nghiệp hoặc Dolomite) rải bờ và tạt ao từ từ theo từng đợt để nâng dần pH và độ kiềm về ngưỡng an toàn, tránh tăng pH đột ngột gây sốc.",
      "Dùng các sản phẩm khử phèn, lắng tụ kim loại nặng an toàn (như EDTA, Zeolite hoặc vi sinh chuyên khử phèn) kết hợp thay dần một phần nước sạch từ ao lắng.",
      "Giảm tạm thời lượng thức ăn, trộn bổ sung Vitamin C, khoáng chất và sản phẩm hỗ trợ gan để giúp tôm vượt qua sốc và lột bỏ lớp vỏ bám phèn.",
    ],
    prevention: [
      "Cải tạo ao vùng đất phèn đúng kỹ thuật: không cày xới sâu chạm tầng sinh phèn, rửa phèn nhiều lần và bón vôi đầy đủ trên cả đáy ao lẫn mặt bờ bao",
      "Trồng cỏ giữ bờ và chủ động rải vôi dọc bờ ao trước khi dự báo có mưa lớn đầu mùa",
      "Luôn có ao lắng xử lý khử phèn, nâng kiềm và ổn định pH trước khi cấp vào ao nuôi chính",
    ],
    productIds: [],
  },
  {
    id: "benh-viem-ruot-tao-lam-tom",
    name: "Bệnh viêm ruột do ăn tảo lam độc (Hemocytic Enteritis) ở tôm",
    agent: "Độc tố nội bào từ tảo lam dạng sợi bám đáy (Oscillatoria, Schizothrix, Spirulina spp.) khi tôm ăn trực tiếp",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su"],
    severity: "Nguy hiểm",
    summary: "Xảy ra phổ biến ở ao nuôi có độ trong cao làm phát triển tảo lam dạng sợi dưới đáy ao; khi tôm ăn phải sợi tảo độc, niêm mạc ruột giữa bị hoại tử bong tróc, dẫn tới viêm ruột xuất huyết và bội nhiễm vi khuẩn đường ruột.",
    symptoms: [
      "Đường ruột tôm sưng đỏ hoặc chuyển màu xanh đen sẫm, đứt khúc, chứa nhiều dịch nhầy và sợi tảo không tiêu",
      "Phân tôm lỏng, có màu xanh đậm bất thường hoặc chuyển thành sợi phân trắng nhầy nổi trên mặt nước",
      "Dưới đáy ao và trên bạt, thành bờ xuất hiện các mảng tảo sợi màu xanh lam đậm hoặc xanh đen trơn nhớt (rong mền/tảo đáy)",
      "Tôm giảm ăn rõ rệt, gan tuỵ nhạt màu, cơ thịt mềm nhão và chết rải rác tăng dần do bội nhiễm vi khuẩn",
    ],
    causes: [
      "Ao nuôi có độ trong quá lớn (ánh nắng chiếu xuống tận đáy) hoặc mực nước nông tạo điều kiện cho tảo lam đáy phát triển mạnh",
      "Cho ăn thiếu lượng vào giai đoạn tôm lớn khiến tôm đói phải gặm mảng tảo bám đáy và bờ bạt",
      "Mất cân đối dinh dưỡng khoáng (dư photpho, thiếu nitơ) và nền đáy giàu chất hữu cơ thúc đẩy tảo lam bùng phát",
    ],
    protocol: [
      "Giảm khẩu phần ăn tạm thời và tăng cường vệ sinh cơ học: vớt sạch mảng tảo nổi, chà rửa bờ bạt và xi-phông đáy loại bỏ mảng tảo sợi chết.",
      "Cắt tảo lam từ từ bằng biện pháp sinh học (cấy vi sinh liều cao vào ban đêm, dùng chất gây màu hạn chế ánh sáng xuyên đáy) kết hợp thay một phần nước sạch, tránh dùng hoá chất cắt tảo ồ ạt gây sụp tảo và thiếu oxy.",
      "Tăng cường chạy quạt và sục khí liên tục trong quá trình xử lý tảo để giải phóng khí độc và duy trì oxy đáy.",
      "Trộn men tiêu hoá, acid hữu cơ, sản phẩm bổ gan và Vitamin C vào thức ăn nhiều ngày để hỗ trợ phục hồi niêm mạc ruột tổn thương.",
    ],
    prevention: [
      "Duy trì độ sâu mực nước và độ trong hợp lý (gây màu trà hoặc xanh vỏ đậu ổn định) để ánh nắng không chiếu trực tiếp xuống đáy ao",
      "Quản lý tốt khẩu phần thức ăn, tránh dư thừa gây phú dưỡng nhưng cũng không để tôm quá đói ăn tảo đáy",
      "Định kỳ sử dụng men vi sinh xử lý đáy và cân bằng tỷ lệ khoáng chất trong ao nuôi",
    ],
    productIds: [],
  },
  {
    id: "benh-phong-nap-mang-tom",
    name: "Bệnh phồng nắp mang, phồng vỏ đầu ngực ở tôm",
    agent: "Rối loạn điều hoà áp suất thẩm thấu do biến động độ mặn/pH, tổn thương mang hoặc tích dịch – khí dưới vỏ đầu ngực",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-the", "tom-su"],
    severity: "Trung bình",
    summary: "Hiện tượng một hoặc hai bên nắp mang (vỏ đầu ngực) của tôm bị phồng hở bất thường, làm giảm hiệu quả hô hấp, cản trở quá trình lột xác và dễ dẫn tới nhiễm khuẩn thứ cấp ở mang.",
    symptoms: [
      "Một bên hoặc cả hai bên vỏ nắp mang vùng đầu ngực bị phồng cong vênh hở ra ngoài, lộ rõ phần tơ mang bên dưới",
      "Trong khoang mang tại vị trí phồng có thể chứa dịch lỏng đục, cặn bẩn hoặc bóng khí nhỏ li ti",
      "Tôm bơi yếu, giảm ăn, thường tập trung gần quạt khí vào sáng sớm do giảm khả năng trao đổi oxy qua mang",
      "Tôm gặp khó khăn khi lột xác, dễ bị dính vỏ vùng đầu ngực và chậm lớn hơn đàn bình thường",
    ],
    causes: [
      "Độ mặn, pH hoặc độ kiềm thay đổi đột ngột (sau mưa lớn hoặc thay nước sai kỹ thuật) gây rối loạn thẩm thấu",
      "Đáy ao nhiều khí độc và chất lơ lửng kích thích mang tiết nhớt, sưng phù đẩy hở nắp mang",
      "Tôm bị thiếu khoáng chất trong quá trình cứng vỏ sau lột xác làm vỏ nắp mang biến dạng, không ôm sát thân",
    ],
    protocol: [
      "Kiểm tra ngay các chỉ tiêu môi trường nước (pH, độ mặn, kiềm, khí độc, oxy hoà tan) và kiểm tra tơ mang để loại trừ ký sinh trùng bám mang hay bệnh đen mang.",
      "Ổn định nhanh môi trường nước ao, tăng cường quạt khí, thay dần một phần nước sạch có độ mặn tương đồng nếu nước ao quá đục hoặc ô nhiễm.",
      "Bổ sung khoáng chất đa – vi lượng tạt nước kết hợp trộn ăn cùng Vitamin C để hỗ trợ tôm hoàn thiện vỏ mới sau chu kỳ lột xác tiếp theo.",
      "Dùng men vi sinh xử lý nước và đáy ao định kỳ để làm sạch tơ mang và ngăn vi khuẩn cơ hội xâm nhập khoang mang đang bị hở.",
    ],
    prevention: [
      "Kiểm soát chặt biên độ dao động độ mặn, pH và độ kiềm, đặc biệt vào mùa mưa bão",
      "Cung cấp đầy đủ khoáng chất trước và sau mỗi chu kỳ tôm lột xác rộ",
      "Duy trì nền đáy ao sạch, quản lý tốt chất lơ lửng và khí độc trong suốt vụ nuôi",
    ],
    productIds: [],
  },
  {
    id: "benh-chet-au-trung-giua-chu-ky-tom-cang-xanh",
    name: "Bệnh chết ấu trùng giữa chu kỳ (MCD) ở tôm càng xanh giống",
    agent: "Vi khuẩn cơ hội (Enterobacter cloacae, Vibrio spp., Aeromonas spp.) kết hợp rối loạn dinh dưỡng giai đoạn ấu trùng",
    group: "Vi khuẩn",
    species: ["tom-cang-xanh"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh gây thiệt hại nặng nhất tại các trại sản xuất giống tôm càng xanh ở ĐBSCL; xảy ra đặc trưng vào giữa chu kỳ ương (giai đoạn ấu trùng từ ngày thứ 15 đến ngày thứ 22), làm ấu trùng yếu dần, ăn thịt nhau và chết hàng loạt.",
    symptoms: [
      "Ấu trùng chuyển màu xanh xám đục thay vì trong sáng, bơi xoắn ốc lờ đờ và ngừng bắt mồi",
      "Quan sát dưới kính lúp thấy biểu mô gan tuỵ teo nhỏ, ruột rỗng, các phụ bộ dính bẩn và ấu trùng ăn thịt lẫn nhau mạnh",
      "Tốc độ chuyển giai đoạn ấu trùng bị chậm hẳn lại hoặc ngừng hẳn ở giai đoạn giữa chu kỳ ương",
      "Ấu trùng chết chìm dày dưới đáy bể ương, tỷ lệ hao hụt có thể rất cao chỉ trong vài ngày",
    ],
    causes: [
      "Mật độ ương nuôi quá cao, vệ sinh bể và xi-phông thức ăn thừa (trứng nước, thức ăn chế biến, Artemia) không triệt để",
      "Thức ăn chế biến tự làm bị ôi thiu, thiếu acid béo thiết yếu hoặc nhiễm vi khuẩn đường ruột",
      "Chất lượng nước nước lợ pha ương không ổn định, nhiễm vi khuẩn từ nguồn nước cấp hoặc tôm bố mẹ mang mầm bệnh",
    ],
    protocol: [
      "Cách ly ngay các bể ương xuất hiện dấu hiệu MCD, dùng dụng cụ riêng để tránh lây nhiễm sang toàn bộ khu trại giống.",
      "Xi-phông sạch cặn bẩn và xác ấu trùng dưới đáy bể, thay một phần nước lợ sạch đã qua khử trùng và cân bằng nhiệt độ, độ mặn.",
      "Ngưng sử dụng mẻ thức ăn chế biến nghi nhiễm bẩn, chuyển sang cho ăn Artemia mới nở chất lượng cao đã rửa sạch kết hợp bổ sung men vi sinh chuyên dụng cho trại giống và Vitamin C.",
      "Nếu tỷ lệ chết quá lớn không thể phục hồi: tiêu huỷ lô ấu trùng bệnh, khử trùng triệt để bể ương, đường ống và toàn bộ dụng cụ bằng hoá chất sát trùng được phép trước khi sản xuất mẻ mới.",
    ],
    prevention: [
      "Giảm mật độ ương phù hợp và duy trì quy trình xi-phông đáy, thay nước định kỳ nghiêm ngặt",
      "Bảo quản lạnh và chế biến thức ăn tươi sạch mỗi ngày, đảm bảo đầy đủ dinh dưỡng và không bị nhiễm khuẩn",
      "Sát trùng kỹ nước pha độ mặn, tôm mẹ ôm trứng trước khi đẻ và toàn bộ bể ương giữa các chu kỳ sản xuất",
    ],
    productIds: [],
  },
  {
    id: "benh-den-mang-dong-rong-tom-cang-xanh",
    name: "Bệnh đen mang, đóng rong nguyên sinh động vật ở tôm càng xanh",
    agent: "Nguyên sinh động vật bám ngoài (Zoothamnium, Epistylis, Vorticella) kết hợp cặn hữu cơ và tảo sợi",
    group: "Ký sinh trùng",
    species: ["tom-cang-xanh"],
    severity: "Trung bình",
    summary: "Thường gặp ở ao nuôi tôm càng xanh thâm canh và mô hình lúa – tôm càng xanh khi đáy ao giàu mùn bã hữu cơ, ít thay nước; sinh vật bám kín tơ mang và vỏ giáp khiến tôm ngạt thở, khó lột xác và chậm lớn.",
    symptoms: [
      "Tơ mang chuyển màu nâu bẩn đến đen xám, sưng nhẹ và bám đầy lớp nhớt trơn lẫn cặn bùn",
      "Vỏ đầu ngực, càng lớn và các đốt bụng phủ lớp lông tơ mịn màu xanh rêu, xám hoặc nâu bẩn",
      "Tôm nổi đầu, bò dạt lên mé bờ vào sáng sớm và lúc thời tiết oi bức do giảm khả năng hô hấp",
      "Chu kỳ lột xác bị kéo dài, tôm giảm sức ăn, thân gầy và chết rải rác khi oxy hoà tan xuống thấp",
    ],
    causes: [
      "Nền đáy ao tích tụ nhiều bùn đen, rơm rạ phân huỷ (mô hình lúa – tôm) và thức ăn dư thừa",
      "Ít thay nước, mật độ thả dày kết hợp thiếu quạt khí làm nước ao giàu chất hữu cơ lơ lửng",
      "Tôm suy yếu, thiếu khoáng nên lâu lột xác, tạo thời gian cho nguyên sinh động vật sinh sôi dày trên vỏ cũ",
    ],
    protocol: [
      "Tăng cường chạy quạt nước, sục khí và thay một phần nước sạch để giảm ngay hàm lượng chất hữu cơ lơ lửng và cải thiện oxy đáy.",
      "Sử dụng chế phẩm vi sinh xử lý nước và đáy ao kết hợp hoá chất sát trùng nhẹ được phép lưu hành theo hướng dẫn kỹ thuật để giảm mật độ sinh vật bám.",
      "Bổ sung khoáng chất tạt nước kết hợp trộn Vitamin C, khoáng ăn vào khẩu phần nhằm kích thích tôm lột xác đồng loạt để trút bỏ lớp vỏ và mang cũ bị bám bẩn.",
      "Giảm tạm thời lượng thức ăn dư thừa và kiểm tra sàng ăn hằng ngày để tránh tiếp tục làm bẩn nền đáy.",
    ],
    prevention: [
      "Cải tạo ao kỹ trước vụ, quản lý tốt gốc rạ trong mô hình tôm càng xanh – lúa để tránh ô nhiễm hữu cơ",
      "Định kỳ thay nước, bổ sung men vi sinh làm sạch đáy và duy trì oxy hoà tan ổn định",
      "Bổ sung khoáng chất đều đặn giúp tôm lột xác đúng chu kỳ, không tạo điều kiện cho rong nhớt bám dày",
    ],
    productIds: [],
  },
  {
    id: "benh-hoai-tu-gan-tuy-do-than-tom-cang-xanh",
    name: "Bệnh đỏ thân, hoại tử gan tuỵ do vi khuẩn ở tôm càng xanh",
    agent: "Vi khuẩn Aeromonas hydrophila, Aeromonas veronii và Vibrio spp.",
    group: "Vi khuẩn",
    species: ["tom-cang-xanh"],
    severity: "Nguy hiểm",
    summary: "Bệnh nhiễm khuẩn huyết toàn thân phổ biến trên tôm càng xanh nuôi thâm canh tại ĐBSCL vào thời điểm giao mùa nắng mưa; vi khuẩn gây tổn thương nặng gan tuỵ và mô cơ, làm tôm đổi màu đỏ hồng rồi chết rải rác đến hàng loạt.",
    symptoms: [
      "Vỏ đầu ngực, các chân bơi, phần đuôi hoặc toàn thân tôm chuyển màu hồng nhạt đến đỏ sậm bất thường",
      "Gan tuỵ sưng to hoặc chuyển màu vàng nhợt, nhũn nát khi tách vỏ kiểm tra; đường ruột rỗng",
      "Tôm bỏ ăn nhanh, phản xạ chậm chạp, bò lờ đờ lên mé bờ hoặc nằm bất động dưới đáy ao",
      "Tôm chết rải rác tăng dần qua nhiều ngày, thường bùng phát sau mưa lớn kéo dài hoặc khi nước ao ô nhiễm nặng",
    ],
    causes: [
      "Nền đáy ao ô nhiễm nặng, mật độ nuôi cao và thiếu oxy đáy làm vi khuẩn Aeromonas, Vibrio bùng phát",
      "Tôm bị xây xát do đánh bắt tỉa thưa, mật độ dày cắn nhau hoặc sốc nhiệt độ, pH sau mưa",
      "Thức ăn kém chất lượng hoặc cho ăn dư thừa làm suy giảm chức năng gan tuỵ và sức đề kháng",
    ],
    protocol: [
      "Vớt bỏ ngay tôm chết và tôm yếu tấp bờ đem tiêu huỷ xa vùng nuôi; tạm giảm mạnh khẩu phần thức ăn trong vài ngày.",
      "Thay một phần nước sạch từ ao lắng đã xử lý, tăng cường sục khí và sát trùng nước ao bằng hoá chất được phép lưu hành, sau đó cấy lại men vi sinh đáy.",
      "Lấy mẫu tôm sống có dấu hiệu bệnh gửi xét nghiệm vi khuẩn và làm kháng sinh đồ (đồng thời loại trừ virus DIV1).",
      "Nếu có chỉ định của cán bộ thú y thuỷ sản: sử dụng kháng sinh được phép theo kháng sinh đồ kết hợp bổ gan, men tiêu hoá và Vitamin C, tuân thủ nghiêm thời gian ngưng thuốc.",
    ],
    prevention: [
      "Quản lý mật độ nuôi và bố trí đủ giá thể trú ẩn để hạn chế tôm càng xanh cắn nhau khi lột xác",
      "Giữ nền đáy ao sạch bằng men vi sinh định kỳ, ổn định pH và kiềm sau mỗi cơn mưa lớn",
      "Định kỳ bổ sung Vitamin C, Beta-glucan và sản phẩm hỗ trợ chức năng gan tuỵ trong khẩu phần ăn",
    ],
    productIds: [],
  },
  {
    id: "benh-sua-tom-hum-bong",
    name: "Bệnh sữa (hội chứng máu trắng RLB) trên tôm hùm bông",
    agent: "Vi khuẩn nội bào giống Rickettsia (Rickettsia-like bacteria — RLB)",
    group: "Vi khuẩn",
    species: ["tom-hum-bong"],
    severity: "Rất nguy hiểm",
    summary: "Căn bệnh nguy hiểm hàng đầu gây thiệt hại nghiêm trọng cho nghề nuôi tôm hùm bông lồng bè tại Khánh Hoà, Phú Yên, Bình Định; vi khuẩn ký sinh nội bào phá huỷ tế bào máu và mô liên kết làm dịch máu chuyển trắng đục như sữa.",
    symptoms: [
      "Mặt dưới các đốt bụng (màng nối giữa các đốt) chuyển từ màu trắng trong sang màu trắng đục như sữa",
      "Khi kiểm tra dịch máu tôm thấy máu không trong mà đục trắng như sữa và rất khó đông",
      "Cơ thịt bụng mềm nhão, mất độ săn chắc, gan tuỵ nhợt nhạt hoặc hoại tử có mùi hôi nhẹ",
      "Tôm hùm giảm ăn rồi bỏ ăn hoàn toàn, kém linh hoạt, phản xạ co đuôi rất yếu và chết sau khoảng một đến hai tuần",
      "Vỏ có thể mờ đục, tôm chậm lột xác",
    ],
    causes: [
      "Lây lan qua thức ăn tươi sống (cá tạp, cua, ghẹ, giáp xác nhỏ) mang mầm bệnh không qua xử lý",
      "Mật độ đặt lồng bè quá dày tại các vùng vịnh kín kém lưu thông nước, nền đáy tích tụ chất thải hữu cơ nặng",
      "Con giống khai thác tự nhiên hoặc vận chuyển bị stress, xây xát làm suy giảm miễn dịch",
    ],
    protocol: [
      "Lập tức lặn kiểm tra lồng, tách lọc riêng những cá thể có dấu hiệu đục trắng đốt bụng sang lồng cách ly hoặc tiêu huỷ tôm nặng (không vứt xác tôm xuống biển).",
      "Vệ sinh sạch thức ăn thừa, cặn bẩn và sinh vật bám trên lưới lồng; treo túi khử trùng nguồn nước được phép xung quanh lồng theo hướng dẫn kỹ thuật của cơ quan thuỷ sản địa phương.",
      "Rửa sạch và xử lý sát trùng nhẹ nguồn thức ăn tươi sống trước khi cho ăn, kết hợp trộn Vitamin C, men tiêu hoá, Beta-glucan và chất kết dính cho đàn tôm khoẻ.",
      "Lấy mẫu xét nghiệm và tham vấn cơ quan thú y vùng nuôi; trường hợp chớm bệnh ở giai đoạn đầu chỉ sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y, tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch.",
    ],
    prevention: [
      "Bố trí lồng nuôi giãn cách hợp lý tại vùng biển có dòng chảy lưu thông tốt, tránh tập trung dày đặc ở vịnh kín",
      "Chọn nguồn thức ăn tươi sống sạch, rửa kỹ qua nước ngọt hoặc dung dịch sát trùng nhẹ được phép trước khi cho tôm ăn",
      "Thường xuyên lặn vệ sinh lưới lồng, theo dõi sức ăn và bổ sung định kỳ Vitamin C, chất tăng cường miễn dịch vào thời điểm giao mùa",
    ],
    productIds: ["khoang-an", "beta-glucan", "vitamin-c-25"],
    sources: [
      "Quy trình kiểm soát bệnh sữa tôm hùm (RLB) — Trung tâm Khuyến nông Quốc gia (khuyennongvn.gov.vn/.../quytrinh-benhsua-tomhum-rlb.pdf)",
    ],
  },
  {
    id: "benh-do-than-tom-hum-bong",
    name: "Bệnh đỏ thân do Vibrio trên tôm hùm bông",
    agent: "Vi khuẩn Vibrio alginolyticus, Vibrio parahaemolyticus và Vibrio harveyi",
    group: "Vi khuẩn",
    species: ["tom-hum-bong"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh vi khuẩn cấp tính rất phổ biến ở tôm hùm bông nuôi lồng tại Nam Trung Bộ, thường bùng phát vào mùa mưa bão (độ mặn giảm, nước đục) hoặc khi nắng nóng kéo dài, gây tỷ lệ chết nhanh nếu không xử lý sớm.",
    symptoms: [
      "Vùng vỏ giáp đầu ngực, các đốt bụng, chân bò và quạt đuôi chuyển màu hồng tím đến đỏ bầm rõ rệt",
      "Bề mặt vỏ mất độ bóng, tôm yếu ớt, nằm tách đàn ở góc đáy lồng và phản xạ rất chậm khi chạm vào",
      "Tôm giảm ăn đột ngột hoặc bỏ ăn hoàn toàn, khi bóc vỏ kiểm tra thấy gan tuỵ nhợt màu hoặc sưng nhũn",
      "Tôm chết rải rác tăng nhanh thành hàng loạt chỉ sau vài ngày, nhất là sau các đợt mưa lớn làm giảm độ mặn mặt biển",
      "Tôm phản xạ chậm, càng và râu yếu, thường nằm yên ở một góc lồng",
    ],
    causes: [
      "Mật độ vi khuẩn Vibrio tăng vọt khi vùng nuôi ô nhiễm chất hữu cơ từ thức ăn tươi sống dư thừa",
      "Mưa lớn kéo dài làm nước ngọt đổ ra vịnh gây sốc giảm độ mặn, tăng độ đục và giảm oxy cục bộ",
      "Tôm bị xây xát vỏ, gãy râu chân trong quá trình thả giống, san lồng hoặc sau khi lột xác",
    ],
    protocol: [
      "Nhanh chóng tách riêng tôm có dấu hiệu đỏ thân và vớt bỏ toàn bộ tôm chết đưa lên bờ xử lý, tuyệt đối không vứt xuống vùng nuôi.",
      "Hạ lồng xuống tầng nước sâu hơn (nếu có mưa lớn làm ngọt hoá tầng mặt) để ổn định độ mặn và nhiệt độ cho đàn tôm.",
      "Giảm lượng thức ăn tươi sống, vệ sinh sạch đáy lồng và áp dụng biện pháp sát trùng nước quanh lồng bằng chế phẩm được phép theo hướng dẫn chuyên môn.",
      "Gửi mẫu làm kháng sinh đồ; nếu cần dùng kháng sinh điều trị cho đàn tôm còn ăn được, phải dùng hoạt chất được phép theo chỉ định thú y kèm Vitamin C, men tiêu hoá và chất kết dính, đảm bảo đúng thời gian ngưng thuốc.",
    ],
    prevention: [
      "Không nuôi mật độ quá dày, định kỳ vệ sinh lưới lồng và thu gom thức ăn thừa hằng ngày",
      "Chủ động hạ lồng xuống tầng nước ổn định khi dự báo có mưa lớn kéo dài hoặc nắng nóng cực đoan",
      "Bổ sung định kỳ Vitamin C, Beta-glucan và khoáng chất vào thức ăn để tăng sức đề kháng trước mùa mưa bão",
    ],
    productIds: ["vitamin-c-25", "men-tieu-hoa", "beta-glucan"],
    sources: [
      "Quy trình kiểm soát bệnh đỏ thân tôm hùm — Trung tâm Khuyến nông Quốc gia (khuyennongvn.gov.vn/.../dothan-tomhum-quytrinh.pdf)",
      "Báo Nông nghiệp — Tuân thủ phác đồ điều trị bệnh trên tôm hùm",
    ],
  },
  {
    id: "benh-den-mang-nam-fusarium-tom-hum-bong",
    name: "Bệnh đen mang do nấm Fusarium trên tôm hùm bông",
    agent: "Nấm Fusarium spp. (thường bội nhiễm thêm vi khuẩn Vibrio spp.)",
    group: "Nấm",
    species: ["tom-hum-bong"],
    severity: "Nguy hiểm",
    summary: "Bệnh hay gặp ở tôm hùm bông nuôi lồng gần bờ hoặc lồng chìm đáy nơi có nhiều bùn hữu cơ và thức ăn thừa phân huỷ; sợi nấm xâm nhập làm hoại tử tơ mang chuyển màu nâu đen khiến tôm ngạt thở và chết rải rác kéo dài.",
    symptoms: [
      "Các lá mang chuyển từ màu trắng ngà sang nâu xám rồi đen sậm từng mảng hoặc toàn bộ buồng mang",
      "Đầu tơ mang bị hoại tử mủn cụt, bám nhiều cặn bẩn và nhớt đục; đôi khi xuất hiện vết đen ở gốc chân bò",
      "Tôm giảm ăn rõ rệt, hay bò lên phần thành lưới gần mặt nước, ít di chuyển và khó lột xác",
      "Tôm chết rải rác kéo dài nhiều tuần, tăng mạnh vào thời điểm lột xác hoặc khi dòng chảy yếu thiếu oxy",
    ],
    causes: [
      "Lồng nuôi đặt quá sát nền đáy biển nhiều bùn đen, thức ăn thừa và chất thải hữu cơ tích tụ tạo nguồn bào tử nấm",
      "Tơ mang bị tổn thương cơ học do cặn lơ lửng, ký sinh trùng bám mang hoặc hoá chất kích ứng",
      "Mật độ nuôi dày và lưới lồng bị sinh vật bám bịt kín mắt lưới làm giảm mạnh lưu thông nước",
    ],
    protocol: [
      "Nâng cao lồng cách xa nền đáy bùn bẩn hoặc di chuyển lồng sang khu vực có dòng chảy sạch, thoáng hơn.",
      "Thay lưới lồng sạch, vệ sinh toàn bộ cặn thức ăn thừa và tách riêng những con tôm bị đen mang nặng để chăm sóc cách ly.",
      "Tắm sát trùng cho tôm bằng dung dịch sát khuẩn/kháng nấm an toàn được phép lưu hành theo hướng dẫn của cán bộ kỹ thuật thuỷ sản.",
      "Bổ sung Vitamin C, khoáng chất và sản phẩm kích thích lột xác hợp lý vào khẩu phần để hỗ trợ tôm thay lớp vỏ và làm sạch dần khoang mang.",
    ],
    prevention: [
      "Đặt đáy lồng cách nền đáy biển đủ cao, tránh khu vực nước tù đọng nhiều bùn hữu cơ",
      "Thường xuyên thay và chà rửa lưới lồng để đảm bảo nước biển lưu thông mạnh qua lồng nuôi",
      "Cho ăn lượng vừa đủ, dùng khay hoặc sàng cho ăn để dễ thu gom thức ăn thừa mỗi ngày",
    ],
    productIds: ["beta-glucan", "vitamin-c-25"],
    sources: [
      "Tuổi Trẻ — Tôm hùm chết hàng loạt vì dịch bệnh",
      "Báo Nông nghiệp — Tuân thủ phác đồ điều trị bệnh trên tôm hùm",
    ],
  },
  {
    id: "benh-phong-duoi-mon-duoi-tom-hum-bong",
    name: "Bệnh phồng đuôi, mòn đuôi, hoại tử phụ bộ ở tôm hùm bông",
    agent: "Vi khuẩn ăn mòn kitin và cơ hội (Vibrio spp., Aeromonas spp., Pseudomonas spp.)",
    group: "Vi khuẩn",
    species: ["tom-hum-bong"],
    severity: "Nguy hiểm",
    summary: "Thường xuất hiện sau quá trình khai thác, vận chuyển tôm giống, san lồng hoặc khi tôm bị cắn nhau trong lồng nuôi dày; quạt đuôi xuất hiện túi phồng chứa dịch rồi vỡ loét ăn mòn cụt dần, làm giảm mạnh giá trị thương phẩm và gây nhiễm khuẩn huyết.",
    symptoms: [
      "Trên các phiến quạt đuôi xuất hiện các nốt phồng rộp chứa dịch lỏng màu đục hoặc ánh hồng (phồng đuôi)",
      "Các nốt phồng vỡ ra tạo thành vết loét viền nâu đen, ăn mòn làm quạt đuôi bị rách xơ và cụt dần",
      "Râu dài, chân bò và phần viền vỏ bụng có các đốm nâu đen ăn mòn lõm sâu, dễ gãy rụng",
      "Tôm giảm ăn, yếu ớt, hay bị đồng loại tấn công và dễ chết nếu vi khuẩn xâm nhập sâu vào cơ thịt",
    ],
    causes: [
      "Tôm bị xây xát cơ học, gãy râu, rách quạt đuôi trong quá trình đánh bắt, vận chuyển hoặc kiểm tra lồng thô bạo",
      "Mật độ nuôi dày, thiếu thức ăn hoặc kích cỡ không đồng đều dẫn tới tôm cắn nhau gây vết thương hở",
      "Môi trường nước lồng nuôi bẩn, giàu vi khuẩn cơ hội tấn công nhanh vào vị trí tổn thương",
    ],
    protocol: [
      "Phân cỡ và tách ngay những cá thể bị phồng đuôi, mòn phụ bộ sang lồng riêng có mật độ thưa để tránh bị con khoẻ cắn tiếp.",
      "Tắm sát trùng cho tôm bệnh bằng dung dịch sát khuẩn được phép lưu hành theo hướng dẫn kỹ thuật, thao tác thật nhẹ nhàng tránh làm vỡ thêm vết thương.",
      "Vệ sinh lưới lồng sạch sẽ, cung cấp thức ăn tươi sạch đầy đủ dinh dưỡng kết hợp trộn Vitamin C, khoáng chất và chất tăng đề kháng giúp tôm nhanh lành vết thương và tái tạo phụ bộ khi lột xác.",
      "Trường hợp vết loét ăn sâu kèm dấu hiệu nhiễm khuẩn toàn thân: tham vấn cán bộ thú y để sử dụng kháng sinh được phép theo kháng sinh đồ và đúng thời gian ngưng thuốc.",
    ],
    prevention: [
      "Thao tác nhẹ nhàng khi vận chuyển, thả giống và phân cỡ; không thả chung các cỡ tôm quá chênh lệch trong cùng một lồng",
      "Cho ăn đầy đủ, đúng cữ để hạn chế hiện tượng tôm hùm tranh mồi cắn gãy râu và đuôi nhau",
      "Định kỳ vệ sinh lồng lưới và kiểm tra sức khoẻ phụ bộ tôm sau mỗi đợt lột xác",
    ],
    productIds: [],
  },
  {
    id: "benh-ha-ky-sinh-bam-mang-tom-hum-bong",
    name: "Bệnh hà có cuống và sinh vật bám mang ở tôm hùm bông",
    agent: "Giáp xác chân tơ ký sinh — hà có cuống (Octolasmis spp., Lepas spp.) và giun dẹt bám ngoài",
    group: "Ký sinh trùng",
    species: ["tom-hum-bong"],
    severity: "Trung bình",
    summary: "Thường gặp trên tôm hùm bông cỡ lớn (chu kỳ lột xác dài) nuôi lồng tại các vịnh biển độ mặn cao; hàng loạt cá thể hà có cuống bám kín trong khoang mang và trên vỏ đầu ngực làm cản trở hô hấp, khiến tôm suy kiệt và dễ bội nhiễm vi khuẩn.",
    symptoms: [
      "Khi vạch nhẹ nắp mang thấy nhiều chùm sinh vật nhỏ màu trắng ngà hoặc vàng xám có cuống bám dày đặc trên tơ mang",
      "Mặt ngoài vỏ đầu ngực, gốc râu và chân bò bám nhiều vỏ hà cứng, rong rêu hoặc ống giun vôi làm bề mặt vỏ xù xì nặng nề",
      "Tôm di chuyển chậm chạp, giảm ăn, phản ứng yếu và chậm lột xác hơn bình thường",
      "Cơ thịt tôm kém chắc, tỷ lệ hao hụt tăng vào mùa nắng nóng khi hàm lượng oxy hoà tan trong nước biển giảm",
    ],
    causes: [
      "Tôm hùm cỡ lớn có khoảng thời gian giữa hai lần lột xác dài nên ấu trùng hà có đủ thời gian bám và phát triển thành chùm lớn",
      "Lưới lồng nuôi ít được vệ sinh, nhiều hà và sinh vật bám phát triển dày trên khung lồng phát tán ấu trùng liên tục",
      "Mùa khô độ mặn cao và nhiệt độ nước ấm tạo điều kiện thuận lợi cho ấu trùng giáp xác bám sinh sản mạnh",
    ],
    protocol: [
      "Thay ngay lưới lồng sạch, phơi khô và cạo sạch toàn bộ hà, hàu bám trên lưới cũ và phao bè để cắt nguồn phát tán ấu trùng.",
      "Với những cá thể bám nặng trên vỏ ngoài: vệ sinh cơ học nhẹ nhàng lớp bám ngoài vỏ (tránh làm xước màng khớp) hoặc áp dụng tắm nước ngọt/dung dịch sát trùng an toàn trong thời gian ngắn theo đúng hướng dẫn kỹ thuật nuôi tôm hùm.",
      "Cải thiện khẩu phần ăn giàu dinh dưỡng kết hợp bổ sung khoáng chất, Vitamin C để hỗ trợ tôm khoẻ mạnh và rút ngắn thời gian đến kỳ lột xác nhằm trút bỏ hoàn toàn lớp hà bám trong mang.",
      "Di chuyển hoặc bố trí lồng nuôi nơi có độ thông thoáng và hàm lượng oxy hoà tan cao.",
    ],
    prevention: [
      "Định kỳ thay rửa lưới lồng theo chu kỳ ngắn vào mùa nắng nóng để hạn chế hà bám trên hệ thống lồng bè",
      "Kiểm tra định kỳ khoang mang và vỏ tôm hùm cỡ lớn để phát hiện sớm sinh vật bám",
      "Chăm sóc dinh dưỡng tốt giúp tôm tăng trưởng nhanh và lột xác đều đặn",
    ],
    productIds: [],
  },
  {
    id: "benh-virus-isknv-ca-ro-phi",
    name: "Bệnh hoại tử lách và thận truyền nhiễm (ISKNV) ở cá rô phi, điêu hồng",
    agent: "Virus ISKNV (Infectious Spleen and Kidney Necrosis Virus — chi Megalocytivirus, họ Iridoviridae)",
    group: "Virus",
    species: ["ca-ro-phi", "ca-dieu-hong"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus mới nổi cực kỳ nguy hiểm gây chết hàng loạt ở cá rô phi và cá điêu hồng (từ cỡ cá hương, cá giống đến cá nuôi lồng thương phẩm) tại nhiều vùng nuôi ở Việt Nam, thường dễ đồng nhiễm với TiLV hoặc liên cầu khuẩn.",
    symptoms: [
      "Cá bỏ ăn đột ngột, bơi lờ đờ tách đàn gần mặt nước hoặc bám dọc thành lưới lồng, phản xạ rất chậm",
      "Thân cá chuyển sẫm đen (ở cá rô phi) hoặc mất sắc tố nhợt nhạt (ở cá điêu hồng), vảy dễ bong tróc, da tiết nhiều nhớt",
      "Mắt cá lồi rõ, giác mạc có thể đục trắng, mang nhợt nhạt do thiếu máu nặng và bụng chướng to tích dịch",
      "Mổ khám thấy lá lách và thận sưng rất to, màu đỏ sậm hoặc loang lổ hoại tử, xoang bụng chứa dịch trong hoặc ánh vàng",
    ],
    causes: [
      "Con giống mang mầm bệnh từ trại sản xuất giống hoặc đàn cá bố mẹ nhiễm virus tiềm ẩn",
      "Nuôi lồng bè mật độ cao trên sông, hồ chứa dùng chung nguồn nước nên virus phát tán rất nhanh qua dòng chảy",
      "Biến động nhiệt độ nước, vận chuyển san thưa hoặc nhiễm kèm ký sinh trùng làm bùng phát dịch bệnh",
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus ISKNV; lập tức cách ly ao/lồng có dấu hiệu bệnh, không di chuyển cá sống và vớt bỏ toàn bộ cá chết đem chôn hoặc tiêu huỷ đúng quy định (tuyệt đối không vứt xuống sông/kênh).",
      "Thu mẫu cá sống có dấu hiệu điển hình gửi phòng xét nghiệm thú y để chẩn đoán PCR phân biệt ISKNV với TiLV, liên cầu khuẩn và Francisella.",
      "Ngưng hoặc giảm mạnh khẩu phần ăn trong giai đoạn cá chết rộ, tăng cường sục khí/thoáng lồng và áp dụng biện pháp sát trùng nước bằng hoá chất được phép lưu hành để giảm mật độ mầm bệnh thứ cấp.",
      "Trường hợp xét nghiệm phát hiện bội nhiễm vi khuẩn kèm theo: xử lý bội nhiễm theo hướng dẫn của cán bộ thú y kết hợp bổ sung Vitamin C, Beta-glucan và sản phẩm hỗ trợ gan cho đàn cá còn ăn được.",
    ],
    prevention: [
      "Chọn mua cá giống khoẻ mạnh từ cơ sở uy tín có kiểm dịch sạch bệnh ISKNV và TiLV",
      "Giảm mật độ thả nuôi hợp lý, bố trí lồng bè giãn cách và khử trùng dụng cụ (vợt, lưới) riêng cho từng ao/lồng",
      "Định kỳ nâng cao sức đề kháng bằng Vitamin C, men tiêu hoá và chế phẩm tăng miễn dịch trước các đợt chuyển mùa",
    ],
    productIds: [],
  },
  {
    id: "benh-nhiem-khuan-plesiomonas-ca-ngot",
    name: "Bệnh nhiễm khuẩn huyết, tích dịch do Plesiomonas shigelloides ở cá nước ngọt",
    agent: "Vi khuẩn Gram âm Plesiomonas shigelloides",
    group: "Vi khuẩn",
    species: ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "tram-co"],
    severity: "Nguy hiểm",
    summary: "Bệnh vi khuẩn nước ấm hay gặp ở ao nuôi thâm canh mật độ cao có nền đáy giàu hữu cơ; gây xuất huyết nhẹ bên ngoài nhưng tích dịch xoang bụng nặng và tổn thương cơ quan nội tạng, dễ bị nhầm với bệnh xuất huyết do Aeromonas.",
    symptoms: [
      "Bụng cá phình to mềm nhão do tích nhiều dịch trong xoang bụng, hậu môn sưng đỏ và đôi khi lồi nhẹ",
      "Xuất huyết dạng chấm hoặc vệt đỏ ở mặt bụng, gốc vây, quanh miệng và viền nắp mang; mắt có thể hơi lồi",
      "Cá bơi lờ đờ mất thăng bằng, tách đàn nổi gần mặt nước, giảm ăn rõ rệt rồi bỏ ăn",
      "Mổ khám thấy xoang bụng chứa nhiều dịch vàng nhạt hoặc hồng đục, ruột viêm đỏ chứa dịch nhầy không có thức ăn, gan tái nhợt hoặc xuất huyết điểm",
    ],
    causes: [
      "Nhiệt độ nước cao vào mùa nắng nóng kết hợp nền đáy ao ô nhiễm nặng chất thải hữu cơ và phân cá",
      "Hàm lượng oxy hoà tan thấp kéo dài và khí độc cao làm suy yếu hàng rào miễn dịch của cá",
      "Thức ăn kém chất lượng hoặc nguồn nước cấp bị ô nhiễm nước thải sinh hoạt, chăn nuôi",
    ],
    protocol: [
      "Thu gom và tiêu huỷ cá chết đúng cách, tạm giảm khẩu phần ăn và tăng cường sục khí, thay một phần nước sạch cho ao nuôi.",
      "Sát trùng môi trường nước bằng hoá chất được phép lưu hành, sau đó phục hồi hệ vi sinh có lợi trong ao.",
      "Gửi mẫu cá bệnh phân lập vi khuẩn và làm kháng sinh đồ để xác định chính xác tác nhân và tránh nhầm lẫn với các bệnh nhiễm khuẩn huyết khác.",
      "Trộn thức ăn với kháng sinh được phép theo hướng dẫn của cán bộ thú y và kết quả kháng sinh đồ, kết hợp bổ gan, men tiêu hoá và Vitamin C; tuân thủ nghiêm thời gian ngưng thuốc.",
    ],
    prevention: [
      "Cách ly ao nuôi khỏi nguồn nước thải chăn nuôi, sinh hoạt và xử lý nước cấp qua ao lắng",
      "Duy trì oxy hoà tan ổn định, định kỳ sử dụng vi sinh xử lý đáy ao để giảm tích tụ hữu cơ vào mùa nắng nóng",
      "Cho ăn khẩu phần phù hợp, bổ sung định kỳ men tiêu hoá và Vitamin C tăng sức đề kháng",
    ],
    productIds: [],
  },
  {
    id: "benh-san-la-duc-mat-diplostomum-ca-ngot",
    name: "Bệnh đục thuỷ tinh thể, mù mắt do sán lá song chủ (Diplostomum) ở cá nước ngọt",
    agent: "Ấu trùng metacercariae của sán lá song chủ giống Diplostomum (Diplostomum spp.)",
    group: "Ký sinh trùng",
    species: ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-me"],
    severity: "Trung bình",
    summary: "Ấu trùng sán lá xâm nhập qua da rồi di chuyển tới ký sinh trong thuỷ tinh thể mắt cá, gây đục trắng mắt (bệnh mắt mờ/mù mắt ký sinh), làm cá mất khả năng nhìn bắt mồi, còi cọc và hao hụt nhiều ở giai đoạn cá giống.",
    symptoms: [
      "Một hoặc cả hai mắt cá có thuỷ tinh thể chuyển màu trắng đục như hạt cườm (đục nhân mắt rõ rệt khi nhìn trực diện)",
      "Ở giai đoạn cấp tính khi ấu trùng mới xâm nhập, quanh mắt và hốc mắt có thể xuất huyết nhẹ hoặc hơi sưng lồi",
      "Cá mất khả năng định hướng bắt mồi, bơi lờ đờ sát mặt nước, phản xạ chậm khi có bóng người đi qua",
      "Đàn cá phân cỡ mạnh, nhiều con gầy tóp đầu to thân nhỏ do không tìm được thức ăn và dễ chết rải rác",
    ],
    causes: [
      "Ao nuôi có nhiều ốc nước ngọt (vật chủ trung gian thứ nhất) và chim ăn cá như cò, bói cá, mòng biển (vật chủ cuối cùng) thường xuyên lui tới thải phân mang trứng sán",
      "Bờ ao nhiều cỏ rậm, đáy ao bùn dày không được cải tạo tạo nơi trú ẩn lý tưởng cho ốc phát triển",
      "Giai đoạn cá hương, cá giống có lớp da mỏng rất dễ bị ấu trùng đuôi (cercariae) từ ốc phóng thích xuyên qua",
    ],
    protocol: [
      "Kiểm tra nhãn cầu cá dưới kính lúp/kính hiển vi để xác định ấu trùng Diplostomum di động trong thuỷ tinh thể, phân biệt với đục mắt do liên cầu khuẩn hay thiếu dinh dưỡng.",
      "Cắt đứt vòng đời ký sinh trùng là biện pháp cốt lõi: dọn sạch cỏ dại quanh bờ ao, thu gom loại bỏ ốc trong ao và giăng lưới hoặc biện pháp xua đuổi chim ăn cá đậu quanh ao.",
      "Cải thiện môi trường nước, sát trùng nước định kỳ bằng hoá chất được phép lưu hành để giảm mật độ ấu trùng sán tự do trong nước.",
      "Bổ sung Vitamin C, khoáng chất và cung cấp thức ăn mùi thơm, dễ bắt mồi rải đều cho đàn cá giống giảm tỷ lệ hao hụt.",
    ],
    prevention: [
      "Tẩy dọn ao, bón vôi và diệt sạch ốc nước ngọt trước khi cấp nước thả cá giống",
      "Lọc nước cấp qua lưới mịn để ngăn ốc con và ấu trùng sán xâm nhập từ kênh rạch ngoài vào ao",
      "Phát quang bờ ao và giăng dây hoặc lưới chống chim ăn cá tại các ao ương cá giống",
    ],
    productIds: [],
  },
  {
    id: "benh-dom-den-duoi-da-san-la-ca-ngot",
    name: "Bệnh đốm đen dưới da do ấu trùng sán lá (Black Spot) ở cá nước ngọt",
    agent: "Ấu trùng metacercariae của sán lá song chủ (Posthodiplostomum, Centrocestus, Haplorchis spp.)",
    group: "Ký sinh trùng",
    species: ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-me"],
    severity: "Trung bình",
    summary: "Bệnh ký sinh trùng rất phổ biến tại ao nuôi cá nước ngọt có nhiều ốc và chim ăn cá ở Việt Nam; ấu trùng sán lá đóng kén ngay dưới da, vảy và gốc vây tạo các hạt đốm đen li ti, làm cá giống chậm lớn và giảm giá trị thương phẩm (đồng thời có ý nghĩa an toàn thực phẩm với nhóm sán lá nhỏ lây truyền qua cá sống).",
    symptoms: [
      "Trên da thân, dọc đường bên, đầu, nắp mang và các tia vây xuất hiện nhiều nốt tròn nhỏ màu đen sậm như đầu kim hoặc hạt vừng",
      "Khi sờ nhẹ lên bề mặt da cảm nhận các hạt cộm li ti dưới lớp biểu bì và chân vảy",
      "Cá giống nhiễm mật độ dày có biểu hiện còi cọc, bơi yếu, đôi khi cong vẹo nhẹ thân và giảm tốc độ tăng trưởng",
      "Khi tách lớp da hoặc phi-lê cơ thịt có thể thấy các bào nang nhỏ màu xám đen hoặc trắng đục nằm nông trong mô cơ",
    ],
    causes: [
      "Sự hiện diện đồng thời của ốc nước ngọt (ốc mút, ốc gạo, ốc bươu nhỏ) trong ao và chim ăn cá, gia súc/chó mèo thải phân xuống ao",
      "Thải phân tươi chưa ủ hoai mục hoặc nước thải sinh hoạt chưa xử lý vào ao nuôi cá",
      "Không cải tạo đáy ao, không lọc nước cấp khiến quần thể ốc trung gian sinh sôi dày đặc",
    ],
    protocol: [
      "Kiểm tra mẫu nốt đen dưới kính hiển vi để xác định kén ấu trùng sán lá, phân biệt với vết nấm hay đốm sắc tố sinh lý.",
      "Tập trung cắt vòng đời truyền bệnh trong ao: thu gom và loại bỏ ốc nước ngọt trong ao, dọn sạch cỏ bờ và ngăn không cho chim ăn cá, chó mèo phóng uế gần ao.",
      "Sát trùng nước định kỳ bằng hoá chất được phép lưu hành kết hợp thay một phần nước sạch để hạn chế ấu trùng tự do tiếp tục xâm nhập sang cá khoẻ.",
      "Bổ sung dinh dưỡng, Vitamin C và men tiêu hoá nâng cao sức khoẻ đàn cá; đối với tiêu dùng thực phẩm luôn khuyến cáo nấu chín kỹ, tuyệt đối không ăn gỏi cá sống.",
    ],
    prevention: [
      "Cải tạo ao, bón vôi diệt triệt để ốc trung gian và phơi đáy kỹ giữa các vụ nuôi",
      "Tuyệt đối không dùng phân tươi chưa ủ kỹ làm phân bón gây màu và không xây chuồng gia súc, nhà vệ sinh xả thẳng xuống ao cá",
      "Lọc kỹ nguồn nước cấp và bố trí biện pháp hạn chế chim ăn cá tại khu vực ao ương giống",
    ],
    productIds: [],
  },
  {
    id: "benh-trung-roi-costia-ca-giong",
    name: "Bệnh trùng roi tà quản (Costia / Ichthyobodo) ở cá hương, cá giống",
    agent: "Trùng roi đơn bào Ichthyobodo necator (tên cũ Costia necatrix)",
    group: "Ký sinh trùng",
    species: ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co", "ca-me", "ca-loc", "ca-tre"],
    severity: "Nguy hiểm",
    summary: "Ký sinh trùng đơn bào kích thước rất nhỏ tấn công mạnh nhất ở giai đoạn cá bột, cá hương và cá giống nuôi mật độ dày vào mùa mát lạnh hoặc giao mùa; làm da cá phủ màng nhớt xám xanh, bong tróc biểu mô và chết hàng loạt rất nhanh.",
    symptoms: [
      "Da thân và vây cá phủ một lớp màng nhớt mỏng màu trắng đục hoặc xám ánh xanh (hiện tượng mờ da/mốc nhớt), rõ nhất khi nhìn nghiêng dưới nước",
      "Vùng da bị ký sinh nặng có thể chuyển đỏ nhẹ, trầy xước biểu bì và rách đầu tia vây",
      "Mang cá sưng nhợt màu, tiết nhiều nhớt làm cá nổi đầu tụ đám ở góc ao, thở gấp và hay cọ thân xuống đáy hoặc bờ ao",
      "Cá hương, cá giống bỏ ăn, bơi lờ đờ rồi chết rải rác tăng rất nhanh thành hàng loạt nếu không phát hiện sớm",
    ],
    causes: [
      "Mật độ ương cá hương, cá giống quá cao kết hợp chất lượng nước kém và giàu chất hữu cơ",
      "Thời tiết chuyển mát lạnh hoặc biên độ nhiệt ngày đêm chênh lệch lớn làm cá giống suy giảm sức đề kháng",
      "Lây nhiễm từ cá bố mẹ mang trùng hoặc dùng chung lưới, vợt giữa các ao ương chưa sát trùng",
    ],
    protocol: [
      "Lấy mẫu nhớt da và mang cá còn sống (mẫu tươi) soi ngay dưới kính hiển vi ở độ phóng đại lớn để nhận diện trùng roi nhỏ bơi lắc lư đặc trưng.",
      "Cải thiện ngay chất lượng nước ao ương: thay một phần nước sạch có nhiệt độ ổn định, tăng cường sục khí và giảm tạm thời mật độ hoặc lượng thức ăn.",
      "Áp dụng tắm muối ăn hoặc xử lý nước bằng chế phẩm sát trùng, diệt ngoại ký sinh trùng được phép lưu hành theo hướng dẫn của cán bộ kỹ thuật thuỷ sản (tuyệt đối không dùng chất cấm).",
      "Sau xử lý ký sinh trùng, bổ sung Vitamin C, men tiêu hoá và theo dõi sát để ngăn nấm thuỷ mi hoặc vi khuẩn bội nhiễm trên vùng da bị tổn thương.",
    ],
    prevention: [
      "Cải tạo ao ương kỹ, bón vôi và phơi đáy trước khi lấy nước ương cá giống",
      "Duy trì mật độ ương hợp lý, giữ nước sạch và ổn định nhiệt độ trong mùa lạnh",
      "Định kỳ kiểm tra mẫu nhớt da, mang cá giống dưới kính hiển vi và sát trùng dụng cụ riêng biệt cho từng ao",
    ],
    productIds: [],
  },
  {
    id: "benh-trung-qua-le-chilodonella-ca-giong",
    name: "Bệnh trùng quả lê (Chilodonella) ở cá giống nước ngọt",
    agent: "Trùng lông đơn bào Chilodonella piscicola (Chilodonella cyprini)",
    group: "Ký sinh trùng",
    species: ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co", "ca-me", "ca-tre"],
    severity: "Nguy hiểm",
    summary: "Ký sinh trùng đơn bào hình trái tim/quả lê rất phổ biến ở cá giống nước ngọt vào mùa lạnh và giai đoạn giao mùa; chúng bám phá huỷ biểu mô mang và da gây hoại tử tơ mang nặng và chết hàng loạt ở cá hương, cá giống.",
    symptoms: [
      "Trên da phần đầu, lưng và hai bên thân xuất hiện các mảng nhớt dày màu trắng xám hoặc xanh đục không đều",
      "Mang cá sưng nhợt, bám nhiều dịch nhầy đặc, một số vùng tơ mang có dấu hiệu hoại tử xơ rách",
      "Cá giống hay cọ mình, bơi giật cục hoặc nổi đầu lờ đờ sát mặt nước gần bờ, mất phản xạ nhanh nhẹn",
      "Cá bỏ ăn, gầy yếu nhanh và chết hàng loạt vào những ngày trời mát lạnh hoặc sau mưa gió kéo dài",
    ],
    causes: [
      "Nhiệt độ nước hạ thấp vào mùa đông – xuân (miền Bắc) hoặc các đợt không khí lạnh, mưa dầm giao mùa (miền Nam)",
      "Ao ương giàu mùn bã hữu cơ, nước tù đọng ít lưu thông và thả nuôi mật độ quá dày",
      "Cá giống bị xây xát khi kéo lưới đánh tỉa hoặc vận chuyển làm tổn thương lớp nhớt bảo vệ tự nhiên",
    ],
    protocol: [
      "Soi mẫu nhớt da và mang cá tươi dưới kính hiển vi để phát hiện trùng lông hình quả lê trượt chậm trên tiêu bản, phân biệt với trùng bánh xe và trùng roi.",
      "Tăng cường sục khí để bù oxy cho đàn cá đang tổn thương mang, đồng thời thay dần một phần nước sạch có nhiệt độ ổn định.",
      "Tiến hành tắm muối hoặc xử lý nước bằng chế phẩm sát trùng, diệt ngoại ký sinh trùng được phép lưu hành đúng hướng dẫn kỹ thuật chuyên môn.",
      "Kết hợp bổ sung Vitamin C, chất tăng đề kháng vào thức ăn và theo dõi phòng ngừa bội nhiễm nấm thuỷ mi hoặc vi khuẩn thối mang.",
    ],
    prevention: [
      "Cải tạo đáy ao kỹ bằng vôi và phơi ao trước khi thả cá giống",
      "Duy trì mực nước đủ sâu chống lạnh vào mùa đông, quản lý tốt mật độ ương và hạn chế dư thừa hữu cơ",
      "Tắm sát trùng nhẹ cho cá giống mới mua trước khi thả và kiểm tra ký sinh trùng định kỳ trong giai đoạn chuyển mùa",
    ],
    productIds: [],
  },
  {
    id: "benh-ngu-ca-chep-cev",
    name: "Bệnh ngủ (virus phù nề mang CEV) ở cá chép",
    agent: "Virus phù nề mang cá chép (Carp Edema Virus — CEV, họ Poxviridae)",
    group: "Virus",
    species: ["ca-chep"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh virus nguy hiểm trên cá chép nuôi thương phẩm và cá chép cảnh (Koi), còn gọi là bệnh ngủ cá chép (KSD); đặc trưng bởi hiện tượng cá nằm bất động như ngủ ở đáy hoặc mặt nước, phù nề mang nặng và có thể gây chết hàng loạt vào mùa mát.",
    symptoms: [
      "Cá nằm bất động như đang ngủ dưới đáy ao hoặc nổi nghiêng lờ đờ sát bờ, chỉ bơi vài nhịp yếu ớt khi chạm tay vào rồi lại nằm im",
      "Tơ mang sưng phù nề rất rõ, chuyển màu trắng nhợt hoặc có các mảng hoại tử xen kẽ, tiết nhiều dịch nhầy",
      "Mắt cá trũng sâu vào hốc mắt (khá giống KHV), da tiết nhiều nhớt đục hoặc xuất hiện vết trợt nhẹ ở đầu và gốc vây",
      "Cá bỏ ăn hoàn toàn và chết hàng loạt sau vài ngày, thường bùng phát vào mùa xuân hoặc mùa thu khi nhiệt độ nước dao động",
    ],
    causes: [
      "Nhập cá chép giống hoặc cá mới thả mang virus CEV tiềm ẩn mà không qua cách ly kiểm dịch",
      "Nhiệt độ nước thay đổi đột ngột vào thời điểm giao mùa hoặc stress nặng do vận chuyển, san ao",
      "Lây lan nhanh qua nguồn nước chung và dụng cụ nuôi không được sát trùng giữa các ao/bể",
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus CEV; lập tức cách ly ao/bể bệnh, ngưng cho ăn và không xả nước hay di chuyển cá sang ao khác.",
      "Lấy mẫu mang cá bệnh gửi phòng xét nghiệm làm PCR để xác định chính xác CEV và phân biệt với bệnh virus herpes cá chép (KHV).",
      "Tăng cường sục khí mạnh để hỗ trợ hô hấp cho cá đang bị phù mang, đồng thời áp dụng bổ sung muối ăn vào nước theo hướng dẫn kỹ thuật nuôi cá chép để giảm stress thẩm thấu và giúp giảm tỷ lệ hao hụt.",
      "Kiểm soát bội nhiễm vi khuẩn, ký sinh trùng thứ cấp theo hướng dẫn của cán bộ thú y và khử trùng triệt để ao, dụng cụ sau khi xử lý ổ dịch.",
    ],
    prevention: [
      "Cách ly và theo dõi cá giống/cá mới nhập ít nhất vài tuần trong ao riêng trước khi thả ghép vào đàn chính",
      "Hạn chế đánh bắt, vận chuyển hoặc gây sốc nhiệt cho đàn cá chép vào thời điểm giao mùa lạnh – ấm",
      "Duy trì chất lượng nước sạch, sát trùng dụng cụ riêng biệt và bổ sung định kỳ Vitamin C tăng sức đề kháng",
    ],
    productIds: [],
  },
  {
    id: "benh-nocardia-u-hat-noi-tang-ca-ngot",
    name: "Bệnh u hạt đốm trắng nội tạng do Nocardia ở cá lóc, trắm đen, rô phi",
    agent: "Vi khuẩn sợi Gram dương Nocardia seriolae",
    group: "Vi khuẩn",
    species: ["ca-loc", "tram-den", "ca-ro-phi", "ca-dieu-hong"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh nhiễm khuẩn mạn tính rất khó điều trị, gây hình thành vô số u hạt trắng xám cứng trên nội tạng và đôi khi nổi nốt sần loét ngoài da; thường gây chết kéo dài dai dẳng ở cá lóc, cá trắm đen, cá rô phi và điêu hồng nuôi thâm canh.",
    symptoms: [
      "Cá gầy yếu rõ rệt, da chuyển màu tối sẫm, bơi lờ đờ tách đàn sát mặt nước hoặc dạt góc ao, ăn yếu dần",
      "Trên da thân, vùng đầu, nắp mang hoặc gốc vây có thể xuất hiện các nốt sần cứng nhô lên rồi vỡ thành vết loét có chất bã trắng vàng",
      "Mổ khám thấy lá lách, thận, gan và cả màng tim chi chít các nốt u hạt tròn màu trắng xám đến trắng ngà kích thước không đều, bóp thấy chắc (dạng bã đậu)",
      "Mang nhợt màu do thiếu máu, xoang bụng có thể tích dịch và cá chết rải rác kéo dài nhiều tuần với tổng hao hụt cao",
    ],
    causes: [
      "Mầm bệnh xâm nhập qua vết xây xát ngoài da, mang hoặc đường tiêu hoá khi cho ăn cá tạp tươi sống nhiễm khuẩn",
      "Ao nuôi tích tụ nhiều bùn đáy hữu cơ, mật độ thả dày và chất lượng nước suy giảm kéo dài",
      "Bệnh tiến triển âm thầm giai đoạn đầu nên người nuôi khó phát hiện sớm cho đến khi u hạt lan khắp nội tạng",
    ],
    protocol: [
      "Vớt bỏ ngay cá yếu nặng, cá có nốt loét và cá chết đem tiêu huỷ xa vùng nuôi để cắt nguồn phát tán vi khuẩn trong ao.",
      "Gửi mẫu cá bệnh xét nghiệm phân lập/PCR để phân biệt chính xác Nocardia seriolae với Francisella và Aeromonas schubertii (đều gây đốm trắng nội tạng nhưng khác hoàn toàn đáp ứng thuốc).",
      "Cải thiện mạnh chất lượng nước ao/lồng: giảm mật độ nếu có thể, tăng sục khí, thay một phần nước sạch, sát trùng nước bằng hoá chất được phép rồi cấy lại vi sinh đáy.",
      "Vì Nocardia tạo u hạt rất khó trị khi bệnh đã nặng: tham vấn cán bộ thú y quyết định hướng xử lý (thu hoạch sớm nếu cá đã đạt cỡ thương phẩm, hoặc điều trị sớm giai đoạn chớm bằng kháng sinh được phép theo kháng sinh đồ kết hợp bổ gan, Vitamin C).",
    ],
    prevention: [
      "Không sử dụng cá tạp tươi sống không rõ nguồn gốc hoặc chưa qua xử lý nhiệt làm thức ăn cho cá lóc, cá trắm đen",
      "Giữ nền đáy ao sạch bằng cải tạo kỹ trước vụ và dùng vi sinh định kỳ, tránh làm xây xát cá trong quá trình nuôi",
      "Định kỳ mổ khám kiểm tra nội tạng cá khoẻ định kỳ để phát hiện sớm nốt u hạt ngay từ giai đoạn mới xuất hiện",
    ],
    productIds: [],
  },
  {
    id: "benh-xuat-huyet-viem-ruot-tram-den",
    name: "Bệnh xuất huyết, viêm ruột ở cá trắm đen",
    agent: "Vi khuẩn Aeromonas hydrophila và Aeromonas punctata",
    group: "Vi khuẩn",
    species: ["tram-den"],
    severity: "Nguy hiểm",
    summary: "Bệnh vi khuẩn gây thiệt hại phổ biến nhất trong mô hình nuôi cá trắm đen ao đất và lồng bè tại miền Bắc và Bắc Trung Bộ; thường bùng phát vào mùa giao mùa xuân – hè và thu – đông hoặc khi cho ăn ốc, thức ăn ôi thiu.",
    symptoms: [
      "Cá bỏ ăn đột ngột, thân chuyển màu đen sậm bất thường, bơi tách đàn lờ đờ sát bờ hoặc góc lồng",
      "Gốc các vây, vùng bụng, nắp mang và quanh miệng xuất hiện các đốm đỏ xuất huyết; một số vảy bị bong tróc lộ nền da đỏ",
      "Bụng cá phình to mềm, hậu môn sưng đỏ tấy lồi ra ngoài, ấn nhẹ vào bụng thấy dịch vàng lẫn máu mùi hôi chảy ra",
      "Mổ khám thấy thành ruột viêm đỏ tím, lòng ruột rỗng không có thức ăn mà chứa đầy dịch nhầy lẫn bọt khí, gan xuất huyết hoặc nhợt màu",
    ],
    causes: [
      "Nguồn thức ăn tự nhiên (ốc bươu vàng, hến, nghêu) bị chết ươn thối hoặc thức ăn viên bảo quản ẩm mốc làm rối loạn tiêu hoá",
      "Nền đáy ao tích tụ nhiều vỏ ốc và chất thải hữu cơ sinh khí độc, tạo điều kiện cho vi khuẩn Aeromonas bùng phát",
      "Thời tiết giao mùa thay đổi nhiệt độ đột ngột kết hợp nuôi mật độ dày làm giảm sức đề kháng của cá trắm đen",
    ],
    protocol: [
      "Ngưng ngay nguồn thức ăn tươi sống (ốc, hến) nghi kém chất lượng, vớt bỏ xác cá chết tiêu huỷ đúng cách và tạm giảm khẩu phần ăn vài ngày.",
      "Cải thiện môi trường nước: thay một phần nước sạch, tăng cường sục khí, sát trùng nước ao/vùng lồng bằng hoá chất được phép lưu hành, sau đó cấy men vi sinh xử lý đáy.",
      "Lấy mẫu cá bệnh làm kháng sinh đồ để chọn đúng hoạt chất nhạy cảm.",
      "Khi cá còn ăn được, trộn kháng sinh được phép theo hướng dẫn của cán bộ thú y kết hợp men tiêu hoá, sản phẩm bổ gan và Vitamin C; tuân thủ nghiêm thời gian ngưng thuốc trước khi thu hoạch.",
    ],
    prevention: [
      "Chỉ cho ăn ốc, hến còn tươi sống đã rửa sạch hoặc sử dụng thức ăn công nghiệp chuyên dụng chất lượng cao cho cá trắm đen",
      "Định kỳ thu gom vỏ ốc, vệ sinh sàn cho ăn và đánh vi sinh phân huỷ hữu cơ đáy ao",
      "Chủ động bổ sung Vitamin C, men tiêu hoá và tỏi/thảo dược tăng sức đề kháng trước các đợt giao mùa",
    ],
    productIds: [],
  },
  {
    id: "benh-nam-trung-ca-trai-giong",
    name: "Bệnh nấm trứng cá (thối ung trứng) trong trại ấp giống cá nước ngọt",
    agent: "Nấm thuỷ mi bậc thấp (Saprolegnia spp., Achlya spp.)",
    group: "Nấm",
    species: ["ca-tra", "ca-chep", "tram-co", "tram-den", "ca-me", "ca-tre", "ca-ro-dong"],
    severity: "Nguy hiểm",
    summary: "Vấn đề lớn trong sản xuất giống nhân tạo cá nước ngọt tại Việt Nam; bào tử nấm tấn công trước tiên vào các trứng không thụ tinh hoặc trứng chết, sau đó hệ sợi nấm mọc chùm nhanh chóng bọc kín và làm ung chết toàn bộ khối trứng khoẻ xung quanh.",
    symptoms: [
      "Các hạt trứng bị nhiễm chuyển màu trắng đục (trứng ung) và mọc tua tủa sợi nấm mảnh màu trắng xám như bông gòn bao quanh",
      "Sợi nấm lan rất nhanh kết dính nhiều hạt trứng lại thành từng cục hoặc mảng bông trắng trên giá thể ấp hay trong bình ấp",
      "Phôi bên trong những trứng khoẻ bị sợi nấm bao phủ ngừng phát triển, ngạt thở rồi chuyển trắng đục và thối rữa",
      "Tỷ lệ nở của mẻ ấp giảm mạnh, nước bể ấp có mùi tanh hôi nhẹ nếu không vớt lọc kịp thời",
    ],
    causes: [
      "Tỷ lệ thụ tinh thấp tạo ra nhiều trứng chết làm giá thể dinh dưỡng ban đầu cho bào tử nấm thuỷ mi phát triển",
      "Nguồn nước cấp vào hệ thống ấp chưa qua lọc tinh và tiệt trùng kỹ, chứa nhiều bào tử nấm và cặn hữu cơ",
      "Nhiệt độ nước ấp thấp, dòng chảy đảo trứng yếu làm trứng lắng cục bộ và thiếu oxy cục bộ",
    ],
    protocol: [
      "Nhanh chóng loại bỏ cơ học các chùm trứng ung, trứng đã mọc sợi nấm ra khỏi bể ấp hoặc giá thể để ngăn sợi nấm lan sang trứng khoẻ.",
      "Tăng cường tốc độ dòng chảy nước sạch và sục khí êm dịu phù hợp loài cá để trứng đảo đều, giàu oxy và hạn chế dính bết.",
      "Áp dụng xử lý phòng trị nấm trứng bằng các hoạt chất an toàn được phép lưu hành trong sản xuất giống (như muối ăn hoặc chế phẩm sát trùng trứng được phép theo hướng dẫn kỹ thuật; tuyệt đối không sử dụng các hoá chất cấm theo Thông tư 10/2016/TT-BNNPTNT).",
      "Sau khi kết thúc mẻ ấp, vệ sinh và khử trùng triệt để toàn bộ bình ấp, lưới lọc, giá thể và đường ống nước bằng hoá chất sát trùng được phép rồi phơi khô.",
    ],
    prevention: [
      "Tuyển chọn cá bố mẹ thành thục tốt, thao tác thụ tinh và khử dính trứng đúng kỹ thuật để đạt tỷ lệ thụ tinh cao nhất",
      "Lọc tinh và tiệt trùng nguồn nước cấp cho khu vực ấp trứng (lọc cát, lọc túi, đèn UV hoặc xử lý sát trùng an toàn trước khi đưa vào bình ấp)",
      "Duy trì nhiệt độ ấp và lưu lượng nước ổn định, tránh mật độ ấp trứng quá dày",
    ],
    productIds: [],
  },
  {
    id: "benh-dia-ca-piscicola-ca-ngot",
    name: "Bệnh đỉa cá hút máu ở cá nước ngọt",
    agent: "Đỉa cá ngoại ký sinh hút máu (Piscicola geometra, Zeylanicobdella spp.)",
    group: "Ký sinh trùng",
    species: ["ca-chep", "tram-co", "tram-den", "ca-me", "ca-loc", "ca-ro-phi"],
    severity: "Trung bình",
    summary: "Ký sinh trùng giun đốt có hai giác bám ở đầu và đuôi, bám trực tiếp lên da, vây, quanh miệng và khoang mang cá để hút máu; gây mất máu, loét da, suy kiệt và đặc biệt là vật trung gian truyền ký sinh trùng máu (Trypanosoma) và virus.",
    symptoms: [
      "Nhìn thấy rõ bằng mắt thường các con đỉa mảnh hình trụ hơi dẹt màu nâu xám, xanh nhạt hoặc có khoang sọc bám chắc trên da, gốc vây, môi hoặc trong mang cá",
      "Tại vị trí đỉa bám hút máu xuất hiện nốt tròn sưng đỏ, rỉ máu hoặc vết loét nhỏ rất dễ bị nấm thuỷ mi và vi khuẩn xâm nhập",
      "Cá khó chịu, hay quẫy mạnh, nhảy lên khỏi mặt nước hoặc cọ mình vào bờ ao, giá thể",
      "Cá nhiễm nhiều con có mang nhợt màu do thiếu máu, gầy yếu, giảm ăn và chậm lớn rõ rệt",
    ],
    causes: [
      "Ao nuôi có nhiều cây thuỷ sinh, cỏ rậm ven bờ, cành cây ngâm nước là nơi đỉa cá đẻ kén trứng bám",
      "Cấp nước trực tiếp từ sông, kênh rạch tự nhiên không qua lưới lọc mịn mang theo đỉa và kén trứng",
      "Ao nuôi lâu năm không được tát cạn, bón vôi và phơi đáy để tiêu diệt kén đỉa tồn lưu",
    ],
    protocol: [
      "Kiểm tra đàn cá để đánh giá mức độ nhiễm đỉa và kiểm tra các vết loét kế phát trên da, mang.",
      "Với cá bố mẹ hoặc cá cỡ lớn nuôi bể/lồng: có thể áp dụng tắm nước muối theo hướng dẫn kỹ thuật để đỉa nhả giác bám rồi lọc bỏ cơ học (tránh dùng tay giật mạnh gây rách sâu da cá).",
      "Dọn sạch cỏ bờ, bèo và vật thể ngập nước nơi đỉa đẻ trứng; xử lý môi trường ao bằng chế phẩm diệt ngoại ký sinh trùng được phép lưu hành đúng hướng dẫn chuyên môn (tuyệt đối không dùng thuốc trừ sâu hay hoá chất cấm).",
      "Sau xử lý ký sinh trùng, sát trùng nhẹ nước ao và trộn Vitamin C, khoáng chất vào thức ăn để hỗ trợ vết cắn mau lành và ngăn bội nhiễm vi khuẩn, nấm.",
    ],
    prevention: [
      "Tát cạn, vét bùn, bón vôi kỹ và phơi đáy ao khô hoàn toàn trước vụ nuôi mới nhằm diệt sạch kén trứng đỉa",
      "Phát quang cỏ bờ ao, hạn chế thả bèo hoặc vật thể tạp không cần thiết trong ao nuôi",
      "Lọc nước cấp qua lưới mịn và kiểm tra, tắm sát trùng cá giống, cá bố mẹ trước khi đưa vào ao",
    ],
    productIds: [],
  },
  {
    id: "benh-viem-bong-hoi-sphaerospora-ca-chep",
    name: "Bệnh viêm bóng hơi do bào tử trùng (Sphaerospora) ở cá chép, cá trắm",
    agent: "Bào tử trùng Myxozoa (Sphaerospora dykovae / Sphaerospora renicola) thường kế phát vi khuẩn Aeromonas",
    group: "Ký sinh trùng",
    species: ["ca-chep", "tram-co"],
    severity: "Nguy hiểm",
    summary: "Hội chứng viêm bóng hơi (SBI) đặc trưng trên cá chép giống và cá trắm nuôi ao đất mùa hè; ký sinh trùng xâm nhập làm dày và xuất huyết thành bóng hơi khiến cá mất hoàn toàn khả năng điều chỉnh độ nổi, bơi lộn ngược rồi chết rải rác đến hàng loạt.",
    symptoms: [
      "Cá mất thăng bằng nghiêm trọng: bơi nghiêng ngả, quay vòng, chúi đầu xuống đáy hoặc nổi ngửa bụng lên mặt nước không lặn được",
      "Vùng bụng cá hơi phình căng không đều, một số con có biểu hiện mắt lồi nhẹ và da sẫm màu hơn bình thường",
      "Khi mổ khám thấy thành bóng hơi dày đục bất thường, có nhiều chấm xuất huyết đỏ sậm hoặc mảng nâu vàng, khoang bóng hơi biến dạng chứa dịch đục",
      "Cá giống giảm ăn, tách đàn dạt vào mép bờ và hao hụt tăng mạnh vào các tháng mùa hè nắng nóng",
    ],
    causes: [
      "Đáy ao đất nhiều bùn chứa giun ít tơ (vật chủ trung gian phát tán giai đoạn lây nhiễm của bào tử trùng Sphaerospora)",
      "Ao ương cá giống mật độ dày, nước ao giàu hữu cơ và ít thay nước tạo điều kiện cho ký sinh trùng và vi khuẩn kế phát phát triển",
      "Không cải tạo, phơi đáy ao triệt để giữa các vụ nuôi cá chép, cá trắm",
    ],
    protocol: [
      "Vớt bỏ cá mất thăng bằng nặng và cá chết khỏi ao ương, gửi mẫu kiểm tra ký sinh trùng và vi khuẩn kế phát tại phòng thí nghiệm thuỷ sản.",
      "Cải thiện nhanh chất lượng nước ao: thay một phần nước sạch, tăng cường sục khí, giảm tạm thời lượng thức ăn để giảm tải hữu cơ.",
      "Vì bào tử trùng ký sinh sâu trong thành bóng hơi và thận không có thuốc diệt trực tiếp hoàn toàn: tập trung sát trùng môi trường nước bằng hoá chất được phép và kiểm soát bội nhiễm vi khuẩn theo hướng dẫn của cán bộ thú y.",
      "Bổ sung Vitamin C, men tiêu hoá và chất tăng đề kháng giúp cá giống còn khoẻ vượt qua đợt bệnh; sau vụ nuôi phải xử lý đáy ao diệt vật chủ trung gian.",
    ],
    prevention: [
      "Tát cạn ao, sên vét sạch lớp bùn đáy, bón vôi và phơi ao khô nứt trước mỗi vụ ương giống",
      "Lọc nước cấp kỹ qua ao lắng và lưới mịn để hạn chế bào tử xâm nhập từ nguồn nước tự nhiên",
      "Không thả nuôi mật độ quá dày và quản lý thức ăn tránh dư thừa làm tăng quần thể giun đáy trong ao",
    ],
    productIds: [],
  },
  {
    id: "benh-den-than-ca-ro-dong",
    name: "Bệnh đen thân do virus và ký sinh trùng máu ở cá rô đồng",
    agent: "Virus thuộc chi Megalocytivirus (họ Iridoviridae), đôi khi đồng nhiễm ký sinh trùng máu (Trypanosoma spp.)",
    group: "Virus",
    species: ["ca-ro-dong"],
    severity: "Rất nguy hiểm",
    summary: "Hội chứng gây hao hụt rất lớn trong nghề nuôi cá rô đồng (cá rô đầu vuông, cá rô đồng thâm canh) tại ĐBSCL; cá chuyển màu đen sậm toàn thân, bỏ ăn, suy kiệt nhanh và chết rải rác tăng mạnh thành hàng loạt.",
    symptoms: [
      "Toàn bộ thân cá chuyển từ màu xám xanh sáng sang màu đen sậm hoặc đen bóng bất thường, bơi tách đàn lờ đờ gần mặt nước hoặc tấp góc bờ",
      "Cá gầy rạc nhanh, đầu có vẻ to hơn thân, mắt có thể hơi lõm hoặc đục nhẹ, hầu như ít vết lở loét lớn ngoài da",
      "Mang cá chuyển màu hồng nhợt đến trắng bệch do thiếu máu nặng",
      "Mổ khám thấy lá lách và thận sưng to, gan tái nhợt hoặc vàng nhạt, ruột trống rỗng không có thức ăn",
    ],
    causes: [
      "Con giống mang mầm bệnh virus từ trại giống hoặc cá bố mẹ nhiễm bệnh tiềm ẩn",
      "Mật độ nuôi thâm canh rất dày tại ĐBSCL làm suy giảm chất lượng nước và tạo điều kiện lây truyền nhanh (kể cả qua đỉa cá mang Trypanosoma)",
      "Biến động thời tiết giao mùa, nắng nóng kéo dài làm giảm sức đề kháng của đàn cá",
    ],
    protocol: [
      "Chưa có thuốc đặc trị virus; lập tức vớt bỏ toàn bộ cá yếu tách đàn và cá chết đem tiêu huỷ hợp vệ sinh, không xả nước ao bệnh trực tiếp ra kênh chung.",
      "Lấy mẫu cá sống có dấu hiệu đen thân gửi phòng xét nghiệm thú y để làm PCR (Megalocytivirus) và soi máu tươi kiểm tra Trypanosoma nhằm xác định đúng tác nhân.",
      "Giảm khẩu phần ăn tạm thời, thay dần một phần nước sạch từ ao lắng, sát trùng nước ao bằng hoá chất được phép lưu hành để giảm áp lực mầm bệnh và ngăn vi khuẩn bội nhiễm.",
      "Bổ sung Vitamin C, Beta-glucan, men tiêu hoá và sản phẩm hỗ trợ gan vào thức ăn cho đàn cá còn bắt mồi; diệt đỉa cá và ngoại ký sinh trùng nếu phát hiện trong ao.",
    ],
    prevention: [
      "Chọn nguồn cá rô đồng giống khoẻ mạnh, đồng đều từ cơ sở uy tín có kiểm soát chất lượng cá bố mẹ",
      "Cải tạo ao kỹ trước vụ, giữ mật độ nuôi hợp lý và định kỳ thay nước kết hợp đánh vi sinh xử lý đáy ao",
      "Bổ sung định kỳ Vitamin C, chất tăng cường miễn dịch và kiểm soát ngoại ký sinh trùng truyền mầm bệnh máu",
    ],
    productIds: [],
  },
  {
    id: "benh-xuat-huyet-loi-mat-ca-ro-dong",
    name: "Bệnh xuất huyết, lồi mắt do vi khuẩn ở cá rô đồng",
    agent: "Vi khuẩn Aeromonas hydrophila và liên cầu khuẩn Streptococcus agalactiae",
    group: "Vi khuẩn",
    species: ["ca-ro-dong"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh nhiễm khuẩn huyết phổ biến nhất ở các ao nuôi cá rô đồng thâm canh mật độ cao vùng ĐBSCL; thường bùng phát mạnh vào mùa nắng nóng hoặc đầu mùa mưa, gây tỷ lệ chết rất cao nếu không can thiệp sớm.",
    symptoms: [
      "Xuất huyết từng chấm hoặc mảng đỏ rõ rệt quanh miệng, nắp mang, mặt bụng, gốc vây và quanh hậu môn",
      "Một hoặc cả hai mắt sưng lồi ra ngoài, giác mạc đục trắng hoặc xuất huyết đỏ quanh viền mắt",
      "Cá bơi lờ đờ mất định hướng, đôi khi bơi xoắn tròn sát mặt nước rồi dạt vào bờ cỏ, bỏ ăn nhanh",
      "Bụng cá chướng to mềm do tích dịch; mổ khám thấy gan, thận, lá lách sưng sung huyết và xoang bụng chứa dịch vàng lẫn máu",
    ],
    causes: [
      "Mật độ thả cá rô đồng quá dày, lượng thức ăn lớn làm đáy ao tích tụ dày bùn bã hữu cơ và khí độc",
      "Nắng nóng gay gắt hoặc mưa dầm kéo dài làm sốc nhiệt, tụt pH và suy giảm miễn dịch cá",
      "Cá bị xây xát khi kéo lưới đánh tỉa hoặc nhiễm ngoại ký sinh trùng mở đường cho vi khuẩn xâm nhập",
    ],
    protocol: [
      "Thu gom ngay cá chết đem tiêu huỷ xa ao nuôi, tạm ngưng hoặc giảm mạnh lượng thức ăn trong vài ngày đầu.",
      "Thay một phần nước sạch từ nguồn đã xử lý, tăng cường cấp nước tươi mới và sát trùng môi trường nước bằng hoá chất được phép lưu hành, sau đó cấy lại men vi sinh đáy.",
      "Gửi mẫu cá sống có dấu hiệu bệnh làm xét nghiệm vi khuẩn và kháng sinh đồ để chọn đúng hoạt chất nhạy cảm (phân biệt nhiễm Aeromonas hay Streptococcus).",
      "Khi cá còn ăn được, sử dụng kháng sinh được phép theo kháng sinh đồ và chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch), kết hợp Vitamin C, bổ gan và men tiêu hoá.",
    ],
    prevention: [
      "Điều chỉnh mật độ nuôi vừa phải, định kỳ thay nước sạch và dùng men vi sinh phân huỷ hữu cơ đáy ao",
      "Quản lý chặt lượng thức ăn tránh dư thừa, nhất là trong những ngày thời tiết chuyển biến xấu",
      "Bổ sung định kỳ Vitamin C, Beta-glucan và sát trùng nước nhẹ sau mỗi đợt mưa lớn hoặc kéo lưới san cá",
    ],
    productIds: [],
  },
  {
    id: "benh-lo-loet-thoi-vay-ca-ro-dong",
    name: "Bệnh lở loét, thối vây, rụng vảy ở cá rô đồng",
    agent: "Vi khuẩn Flavobacterium columnare kết hợp Aeromonas spp. và nấm cơ hội",
    group: "Vi khuẩn",
    species: ["ca-ro-dong"],
    severity: "Nguy hiểm",
    summary: "Thường bùng phát sau khi vận chuyển, thả giống, phân cỡ hoặc vào giai đoạn giao mùa lạnh ẩm ở cá rô đồng; các vết thương ngoài da nhanh chóng lan rộng thành mảng mất vảy, loét đỏ và rách xơ vây đuôi.",
    symptoms: [
      "Trên lưng, hai bên thân hoặc cuống đuôi xuất hiện các mảng trắng xám mất nhớt, vảy dựng lên rồi bong rụng từng mảng",
      "Vùng mất vảy phát triển thành vết loét đỏ hồng đến xám nâu ăn sâu vào cơ thịt, đôi khi có sợi nấm trắng bám xung quanh mép vết loét",
      "Các tia vây lưng, vây ngực và vây đuôi bị trắng đục ở đầu vây, rách xơ và ăn mòn cụt dần",
      "Cá bơi lờ đờ sát mép bờ, giảm ăn, phản ứng chậm và chết rải rác tăng dần qua nhiều ngày",
    ],
    causes: [
      "Cá rô đồng có gai vây cứng sắc nhọn nên rất dễ cào rách da, tróc vảy lẫn nhau khi kéo lưới đánh bắt hoặc vận chuyển mật độ dày",
      "Nước ao ô nhiễm chất hữu cơ, nhiều bùn cặn và mật độ vi khuẩn bám ngoài cao",
      "Sốc nhiệt độ khi thời tiết trở lạnh hoặc mưa lớn làm tổn thương lớp nhớt bảo vệ tự nhiên trên da cá",
    ],
    protocol: [
      "Vớt bỏ cá chết và cá loét quá nặng, giảm khẩu phần thức ăn tạm thời và thay một phần nước sạch cho ao nuôi.",
      "Sát trùng môi trường nước ao bằng hoá chất được phép lưu hành để giảm áp lực vi khuẩn ngoài da và ngăn nấm thuỷ mi bội nhiễm, sau đó phục hồi vi sinh đáy.",
      "Nếu đàn cá còn bắt mồi tốt và có dấu hiệu nhiễm khuẩn lan rộng: lấy mẫu làm kháng sinh đồ và sử dụng kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuân thủ thời gian ngưng thuốc).",
      "Trộn bổ sung Vitamin C, khoáng chất và sản phẩm hỗ trợ gan vào thức ăn giúp vết loét nhanh se mặt và tái tạo lớp nhớt da.",
    ],
    prevention: [
      "Thao tác thật nhẹ nhàng khi đánh bắt, vận chuyển cá rô đồng; tắm muối hoặc dung dịch sát trùng nhẹ được phép trước khi thả giống",
      "Giữ nguồn nước ao sạch, ổn định pH và độ kiềm, bổ sung men vi sinh đáy định kỳ",
      "Kiểm soát sớm ngoại ký sinh trùng để tránh cá ngứa ngáy cọ thân gây trầy xước vảy",
    ],
    productIds: [],
  },
  {
    id: "benh-dom-trang-lo-loet-ca-bong-tuong",
    name: "Bệnh đốm trắng da, lở loét ăn sâu ở cá bống tượng",
    agent: "Vi khuẩn dạng sợi Flavobacterium columnare kết hợp Aeromonas hydrophila và Pseudomonas spp.",
    group: "Vi khuẩn",
    species: ["ca-bong-tuong"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh gây thiệt hại lớn nhất cho nghề nuôi cá bống tượng (loài thuỷ đặc sản giá trị cao vùng ĐBSCL) trong ao đất và vèo/bè; vết trợt trắng ban đầu tiến triển rất nhanh thành ổ loét sâu làm cá chết hàng loạt và mất hoàn toàn giá trị thương phẩm.",
    symptoms: [
      "Trên vùng đầu, lưng, gốc vây hoặc cuống đuôi xuất hiện các đốm hay mảng trắng xám nhạt, lớp nhớt da bị mất và vảy bắt đầu bong tróc",
      "Các mảng trắng nhanh chóng chuyển thành vết loét tròn hoặc bầu dục màu đỏ sậm ăn sâu vào lớp cơ thịt, viền vết loét trắng đục hoặc thâm đen",
      "Vây đuôi và vây ngực bị rách xơ, mòn cụt; tơ mang có thể nhợt màu hoặc hoại tử cục bộ ở rìa mang",
      "Cá bống tượng bỏ ăn, rời giá thể trú ẩn (ống tre/chà) nổi lờ đờ sát mặt nước hoặc dạt góc vèo và chết rải rác tăng rất nhanh",
    ],
    causes: [
      "Cá bống tượng rất nhạy cảm với xây xát cơ học khi đánh bắt, vận chuyển giống tự nhiên hoặc san lồng/vèo",
      "Chất lượng nước suy giảm, bùn đáy dơ, nhiều thức ăn cá tạp dư thừa phân huỷ gây ô nhiễm hữu cơ nặng",
      "Biến động nhiệt độ nước mạnh khi giao mùa nắng nóng sang mưa lạnh làm bùng phát vi khuẩn cơ hội",
    ],
    protocol: [
      "Nhẹ nhàng tách lọc riêng những cá thể bị lở loét sang bể/vèo cách ly (tránh gây trầy xước thêm), vớt bỏ cá chết tiêu huỷ đúng cách.",
      "Thay một phần nước sạch có nhiệt độ và pH tương đồng, vệ sinh sạch thức ăn thừa và giá thể trong vèo/ao, đồng thời sát trùng nước bằng hoá chất được phép lưu hành.",
      "Lấy mẫu cá bệnh làm kháng sinh đồ để lựa chọn đúng kháng sinh nhạy cảm; với cá còn ăn được, trộn kháng sinh được phép theo chỉ định của cán bộ thú y kết hợp Vitamin C, men tiêu hoá và bổ gan (tuân thủ thời gian ngưng thuốc).",
      "Sau đợt sát trùng nước, bổ sung chế phẩm vi sinh xử lý đáy ao để duy trì môi trường ổn định trong suốt quá trình cá phục hồi vết loét.",
    ],
    prevention: [
      "Chọn cá bống tượng giống khoẻ, không bị trầy xước khi mua; dưỡng thuần và sát trùng nhẹ bằng nước muối hoặc dung dịch được phép trước khi thả",
      "Bố trí giá thể trú ẩn sạch nhẵn (tránh vật sắc cạnh gây xước da), không nuôi mật độ quá dày",
      "Cho ăn cá tạp thật tươi sạch hoặc thức ăn công nghiệp chất lượng cao, thu gom thức ăn thừa và giữ nước ao/lồng luôn sạch",
    ],
    productIds: [],
  },
  {
    id: "benh-xuat-huyet-chuong-bung-ca-bong-tuong",
    name: "Bệnh xuất huyết, chướng bụng ở cá bống tượng",
    agent: "Vi khuẩn Aeromonas hydrophila và Edwardsiella spp.",
    group: "Vi khuẩn",
    species: ["ca-bong-tuong"],
    severity: "Nguy hiểm",
    summary: "Thường xảy ra trên cá bống tượng nuôi ao và nuôi vèo khi nguồn thức ăn cá tạp không đảm bảo tươi sạch hoặc môi trường đáy ao ô nhiễm nặng; gây xuất huyết toàn thân, phù bụng và tỷ lệ hao hụt đáng kể.",
    symptoms: [
      "Mặt bụng, vùng hầu, nắp mang và gốc các vây xuất hiện nhiều chấm hoặc vệt xuất huyết đỏ sậm",
      "Bụng cá phình to căng tròn, sờ vào mềm nhão do tích dịch trong xoang bụng; hậu môn sưng đỏ và lồi ra ngoài",
      "Vảy trên thân hơi dựng đứng nhẹ và dễ rụng khi chạm tay vào; cá bỏ ăn, nằm bất động trên mặt nước hoặc dạt vào lưới vèo",
      "Mổ khám thấy xoang bụng chứa dịch màu vàng đục hoặc hồng lẫn máu, ruột viêm đỏ không có thức ăn, gan sưng nhạt màu hoặc có chấm xuất huyết",
    ],
    causes: [
      "Cho ăn cá tạp, tép tạp bị ươn thối hoặc bảo quản kém gây viêm nhiễm đường tiêu hoá và nhiễm độc gan",
      "Ao nuôi ít thay nước, đáy ao tích tụ nhiều bùn đen và khí độc làm cá suy giảm sức đề kháng",
      "Thay đổi thời tiết đột ngột hoặc mật độ nuôi dày làm vi khuẩn cơ hội tấn công vào đường máu",
    ],
    protocol: [
      "Ngưng ngay lô thức ăn tươi sống nghi ươn hỏng, vớt bỏ cá chết đem tiêu huỷ và tạm ngưng cho ăn một đến hai ngày.",
      "Thay một phần nước sạch đã qua xử lý, tăng cường sục khí và sát trùng nước ao/vùng vèo bằng hoá chất được phép lưu hành, tiếp đó cấy men vi sinh đáy.",
      "Gửi mẫu cá bệnh phân lập vi khuẩn và làm kháng sinh đồ để chọn đúng hoạt chất đặc hiệu.",
      "Khi cho ăn lại bằng nguồn thức ăn tươi sạch hoặc thức ăn viên đạt chuẩn, trộn kháng sinh được phép theo hướng dẫn của cán bộ thú y kèm men tiêu hoá, sản phẩm bổ gan và Vitamin C, tuân thủ nghiêm thời gian ngưng thuốc.",
    ],
    prevention: [
      "Chỉ sử dụng thức ăn tươi sạch (rửa kỹ trước khi cho ăn) hoặc tập cho cá bống tượng ăn thức ăn công nghiệp để dễ kiểm soát dinh dưỡng và vệ sinh",
      "Định kỳ vệ sinh vèo lưới, thay nước và dùng vi sinh xử lý đáy ao để ngăn tích tụ khí độc",
      "Bổ sung định kỳ men tiêu hoá, Vitamin C và sản phẩm hỗ trợ chức năng gan vào khẩu phần ăn",
    ],
    productIds: [],
  },
  {
    id: "benh-do-vay-xuat-huyet-ca-chinh",
    name: "Bệnh đỏ vây, xuất huyết bụng (Red Fin) ở cá chình",
    agent: "Vi khuẩn Aeromonas hydrophila, Vibrio anguillarum và Pseudomonas anguilliseptica",
    group: "Vi khuẩn",
    species: ["ca-chinh"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh nhiễm khuẩn huyết kinh điển và nguy hiểm nhất trong nghề nuôi cá chình bông, cá chình hoa (nuôi bể xi măng, bể tuần hoàn và ao đất) tại miền Trung và ĐBSCL; gây xuất huyết đỏ rực các vây, mặt bụng và làm cá chết hàng loạt.",
    symptoms: [
      "Vây ngực, vây hậu môn và đặc biệt là phần gốc vây xuất huyết đỏ tươi đến đỏ sậm rất rõ rệt (dấu hiệu đỏ vây điển hình)",
      "Dọc vùng bụng, dưới hàm và quanh lỗ hậu môn xuất hiện nhiều chấm hoặc mảng xuất huyết màu đỏ bầm",
      "Da cá tiết nhiều nhớt đục rồi tuột nhớt từng mảng, lỗ hậu môn sưng đỏ tấy, cá bỏ ăn và hay nổi đầu hoặc nằm ép góc bể",
      "Mổ khám thấy ruột viêm đỏ chứa dịch nhầy, gan sưng sung huyết hoặc loang lổ xuất huyết, thận và lá lách sưng to",
    ],
    causes: [
      "Mật độ nuôi bể quá cao, chất lượng nước kém và tích tụ nhiều chất thải hữu cơ từ thức ăn bột trộn hoặc cá tạp xay",
      "Nhiệt độ nước thay đổi đột ngột vào mùa lạnh hoặc giao mùa làm cá chình bị stress mạnh",
      "Xây xát lớp da trơn khi phân cỡ, chuyển bể tạo cửa ngõ cho vi khuẩn Aeromonas, Pseudomonas xâm nhập",
    ],
    protocol: [
      "Lập tức tách lọc cá bệnh nặng và vớt bỏ cá chết ra khỏi bể/ao nuôi, tạm ngừng cho ăn và vệ sinh sạch thức ăn thừa, cặn đáy bể.",
      "Thay một phần nước sạch có nhiệt độ ổn định, tăng cường sục khí mạnh và sát trùng nước bể bằng hoá chất được phép lưu hành theo hướng dẫn kỹ thuật.",
      "Gửi mẫu cá chình sống có dấu hiệu bệnh làm xét nghiệm phân lập vi khuẩn và kháng sinh đồ (vì các chủng Aeromonas trên cá chình nuôi bể thường kháng nhiều loại kháng sinh thông thường).",
      "Khi cá bắt đầu ăn lại, trộn kháng sinh được phép theo đúng kết quả kháng sinh đồ và chỉ định của cán bộ thú y, kết hợp Vitamin C, men tiêu hoá và bổ gan; tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch.",
    ],
    prevention: [
      "Quản lý chất lượng nước bể/ao nghiêm ngặt, xi-phông cặn đáy hằng ngày và duy trì hệ thống lọc sinh học ổn định",
      "Thao tác cực kỳ nhẹ nhàng khi phân cỡ cá chình, sát trùng nhẹ nước bể sau mỗi lần sang bể để bảo vệ lớp nhớt da",
      "Bảo quản sạch thức ăn chế biến và bổ sung định kỳ Vitamin C, Beta-glucan vào khẩu phần nhất là lúc chuyển mùa",
    ],
    productIds: [],
  },
  {
    id: "benh-dom-do-ap-xe-edwardsiella-ca-chinh",
    name: "Bệnh đốm đỏ, áp-xe cơ và gan thận mủ do Edwardsiella tarda ở cá chình",
    agent: "Vi khuẩn Gram âm Edwardsiella tarda",
    group: "Vi khuẩn",
    species: ["ca-chinh"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh vi khuẩn rất nguy hiểm trên cá chình nuôi mật độ cao vào mùa nước ấm (nhiệt độ nước cao); vi khuẩn gây ổ áp-xe hoại tử trong gan, thận và khối cơ lưng – bụng bốc mùi hôi thối đặc trưng, khó kiểm soát khi đã lan rộng.",
    symptoms: [
      "Trên hai bên thân, vùng bụng hoặc gần lỗ hậu môn xuất hiện các đốm đỏ sưng phồng mềm dưới da, sau vỡ thành ổ loét sâu rỉ mủ trắng đục mùi hôi thối",
      "Hậu môn sưng đỏ tấy, vùng bụng phình nhẹ và có mảng xuất huyết đỏ thẫm; vây ngực và viền miệng sung huyết",
      "Cá chình bỏ ăn, bơi lờ đờ tách khỏi giá thể, phản xạ rất chậm và hay nằm duỗi thẳng trên mặt nước hoặc đáy bể",
      "Mổ khám thấy gan và thận sưng to, xuất hiện nhiều nốt trắng mủ hoặc ổ áp-xe hoại tử có mùi hôi thối đặc trưng",
    ],
    causes: [
      "Nhiệt độ nước cao vào mùa hè kết hợp mật độ nuôi dày và nước bể/ao tích tụ nhiều chất thải hữu cơ",
      "Nguồn thức ăn tươi sống hoặc thức ăn tự trộn bị nhiễm khuẩn và bảo quản không đạt vệ sinh",
      "Lây lan nhanh qua nguồn nước chung và phân cá bệnh khi không cách ly kịp thời",
    ],
    protocol: [
      "Cách ly ngay bể hoặc khu nuôi có cá nhiễm bệnh, vớt bỏ cá chết và cá loét nặng đem tiêu huỷ đúng cách để cắt nguồn phát tán vi khuẩn.",
      "Vệ sinh sạch bể nuôi, thay một phần nước sạch mát hơn (nếu nhiệt độ nước quá cao), tăng cường sục khí và sát trùng nước bằng hoá chất được phép lưu hành.",
      "Gửi mẫu nội tạng cá sống có ổ mủ xét nghiệm phân lập Edwardsiella tarda và làm kháng sinh đồ để chọn hoạt chất điều trị hiệu quả.",
      "Sử dụng kháng sinh được phép lưu hành theo kết quả kháng sinh đồ và chỉ định của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc), kết hợp sản phẩm bổ gan, men tiêu hoá và Vitamin C.",
    ],
    prevention: [
      "Kiểm soát nhiệt độ nước ổn định (che mát bể vào mùa nắng nóng) và duy trì lưu lượng nước sạch thay thế đều đặn",
      "Vệ sinh khay cho ăn sau mỗi cữ ăn, không để thức ăn thừa phân huỷ dưới đáy bể và chỉ dùng nguyên liệu thức ăn sạch",
      "Sát trùng định kỳ dụng cụ nuôi và tăng cường miễn dịch cho đàn cá chình bằng Vitamin C, men vi sinh đường ruột",
    ],
    productIds: [],
  },
  {
    id: "benh-giun-tron-bong-hoi-ca-chinh",
    name: "Bệnh giun tròn ký sinh bóng hơi (Anguillicola) ở cá chình",
    agent: "Giun tròn hút máu ký sinh bóng hơi Anguillicoloides crassus (tên cũ Anguillicola crassus)",
    group: "Ký sinh trùng",
    species: ["ca-chinh"],
    severity: "Nguy hiểm",
    summary: "Loài nội ký sinh trùng cực kỳ đặc trưng trên cá chình nuôi ao đất và cá chình khai thác giống tự nhiên; giun trưởng thành hút máu trực tiếp trong khoang bóng hơi gây viêm dày thành bóng hơi, suy kiệt, mất khả năng bơi lặn và dễ bội nhiễm vi khuẩn.",
    symptoms: [
      "Cá chình gầy yếu, chậm lớn rõ rệt dù vẫn bắt mồi, bụng có thể hơi phình cứng bất thường ở vùng giữa thân",
      "Cá bơi lội kém linh hoạt, hay nổi lờ đờ sát mặt nước hoặc mất thăng bằng khi hàm lượng oxy giảm",
      "Lỗ hậu môn có thể hơi sưng đỏ nhẹ; một số con bỏ ăn và chết rải rác khi gặp stress nhiệt độ hoặc vận chuyển",
      "Mổ khám tách bóng hơi thấy nhiều giun tròn to mập màu nâu sậm đến đỏ đen (do chứa đầy máu hút) cuộn kín bên trong, thành bóng hơi dày đục, viêm đỏ và xơ cứng",
    ],
    causes: [
      "Cá chình ăn phải giáp xác chân chèo (Copepoda) hoặc cá tạp nhỏ mang ấu trùng giun tròn trong ao đất hoặc nguồn nước cấp không lọc kỹ",
      "Con giống cá chình khai thác từ tự nhiên đã mang sẵn ấu trùng hoặc giun non trong bóng hơi trước khi đưa vào nuôi",
      "Ao đất không được cải tạo, phơi đáy kỹ giúp giáp xác trung gian duy trì vòng đời ký sinh trùng qua nhiều vụ",
    ],
    protocol: [
      "Mổ khám kiểm tra mẫu bóng hơi cá chình có biểu hiện gầy yếu, chậm lớn để xác định chính xác mức độ nhiễm giun tròn hút máu.",
      "Cắt nguồn tái nhiễm bằng cách lọc thật kỹ nước cấp qua lưới mịn để loại bỏ giáp xác chân chèo và ngưng cho ăn cá tạp tươi sống chưa xử lý nhiệt.",
      "Tham vấn cán bộ thú y thuỷ sản về hướng tẩy giun nội ký sinh bằng hoạt chất được phép lưu hành (tuân thủ nghiêm hướng dẫn và thời gian ngưng thuốc), đồng thời kiểm soát vi khuẩn bội nhiễm trong thành bóng hơi tổn thương.",
      "Tăng cường dinh dưỡng dễ tiêu, bổ sung Vitamin C, khoáng chất và sắt/chất bổ máu hỗ trợ đàn cá phục hồi sau nhiễm ký sinh hút máu.",
    ],
    prevention: [
      "Kiểm tra mẫu ngẫu nhiên bóng hơi đàn cá chình giống mới nhập trước khi thả nuôi đại trà",
      "Lọc tinh nguồn nước cấp và nuôi cá chình bằng thức ăn công nghiệp chuyên dụng thay cho cá tạp tươi sống",
      "Cải tạo ao đất kỹ, bón vôi và phơi đáy khô giữa các vụ nuôi để tiêu diệt trứng giun và vật chủ trung gian",
    ],
    productIds: [],
  },
  {
    id: "benh-den-than-ca-sac-ran",
    name: "Bệnh đen thân, nhiễm khuẩn huyết ở cá sặc rằn",
    agent: "Vi khuẩn Streptococcus agalactiae và Aeromonas hydrophila",
    group: "Vi khuẩn",
    species: ["ca-sac-ran"],
    severity: "Rất nguy hiểm",
    summary: "Căn bệnh gây thiệt hại lớn và phổ biến nhất trong nghề nuôi cá sặc rằn (cá sặc bổi) chuyên canh tại Cà Mau, Bạc Liêu, Hậu Giang và vùng U Minh ĐBSCL; cá chuyển màu đen sậm mất vân rằn sáng, bơi quay tròn và chết rộ kéo dài.",
    symptoms: [
      "Toàn thân cá chuyển màu đen sậm tối xỉn, các sọc rằn đặc trưng trên thân mờ hẳn đi, da tiết nhiều nhớt",
      "Cá bơi lờ đờ tách đàn sát mặt nước, một số con bơi quay tròn mất phương hướng hoặc dạt vào bờ cỏ",
      "Mắt cá có thể lồi nhẹ hoặc mờ đục, gốc vây ngực và vùng hậu môn xuất hiện chấm xuất huyết đỏ nhẹ",
      "Mổ khám thấy gan tái nhợt hoặc sung huyết, lá lách sưng to màu đỏ sậm, ruột trống rỗng chứa dịch nhầy",
    ],
    causes: [
      "Ao nuôi cá sặc rằn mật độ cao, ít thay nước làm tích tụ dày bùn đáy hữu cơ và khí độc NH₃, NO₂⁻",
      "Thời tiết giao mùa nắng nóng gay gắt hoặc mưa dầm kéo dài, cộng thêm biến động độ mặn/phèn vùng ven biển ĐBSCL gây stress nặng",
      "Cá bị xây xát sau các đợt kéo lưới đánh tỉa hoặc bội nhiễm sau khi nhiễm ngoại ký sinh trùng",
    ],
    protocol: [
      "Vớt bỏ ngay cá chết và cá đen thân nặng đem tiêu huỷ xa ao nuôi, tạm giảm lượng thức ăn để giảm tải ô nhiễm nước.",
      "Thay một phần nước sạch từ ao lắng đã xử lý (tránh cấp nước nhiễm phèn hay độ mặn quá cao), sát trùng nước ao bằng hoá chất được phép lưu hành rồi cấy lại chế phẩm vi sinh phân huỷ đáy.",
      "Thu mẫu cá sống có dấu hiệu đen thân gửi phòng xét nghiệm phân lập vi khuẩn và làm kháng sinh đồ để lựa chọn thuốc phù hợp.",
      "Trộn thức ăn với kháng sinh được phép theo hướng dẫn của cán bộ thú y và kết quả kháng sinh đồ (tuân thủ nghiêm thời gian ngưng thuốc), kết hợp Vitamin C, Beta-glucan và bổ gan.",
    ],
    prevention: [
      "Cải tạo ao kỹ trước vụ, giữ mật độ nuôi hợp lý và định kỳ sử dụng chế phẩm vi sinh xử lý đáy ao, kiểm soát khí độc",
      "Quản lý tốt nguồn nước vào mùa mưa và mùa xâm nhập mặn, tránh để pH và độ mặn dao động đột ngột",
      "Bổ sung định kỳ Vitamin C, men tiêu hoá và chế phẩm tăng miễn dịch trước giai đoạn giao mùa",
    ],
    productIds: [],
  },
  {
    id: "benh-xuat-huyet-dom-do-ca-sac-ran",
    name: "Bệnh xuất huyết đốm đỏ giao mùa ở cá sặc rằn",
    agent: "Vi khuẩn Aeromonas hydrophila và Pseudomonas spp.",
    group: "Vi khuẩn",
    species: ["ca-sac-ran"],
    severity: "Nguy hiểm",
    summary: "Thường bùng phát vào các tháng giao mùa cuối năm và đầu mùa mưa tại ĐBSCL trên đàn cá sặc rằn nuôi ao đất; xuất hiện các đốm đỏ xuất huyết rải rác trên da, tróc vảy và loét nông làm cá bỏ ăn và hao hụt mạnh.",
    symptoms: [
      "Trên hai bên thân, vùng bụng, nắp mang và gốc vây xuất hiện nhiều chấm đỏ li ti đến mảng xuất huyết đỏ tươi",
      "Vảy cá ở vùng xuất huyết dễ bong tróc tạo thành các vết loét nông màu đỏ hồng hoặc xám nhạt",
      "Hậu môn hơi sưng đỏ, tia vây đuôi và vây lưng bị rách xơ, cá bỏ ăn và bơi nổi lờ đờ trên mặt nước vào sáng sớm",
      "Khi mổ khám thấy nội tạng (gan, thận) sung huyết, xoang bụng có thể chứa ít dịch màu hồng nhạt",
    ],
    causes: [
      "Biên độ nhiệt độ ngày đêm chênh lệch lớn vào thời điểm giao mùa làm suy giảm hàng rào miễn dịch tự nhiên của cá",
      "Nước ao nhiễm hữu cơ, tảo tàn hoặc pH tụt sau mưa lớn tạo điều kiện cho vi khuẩn Aeromonas, Pseudomonas phát triển",
      "Ngoại ký sinh trùng bám da, mang gây ngứa và xây xát vảy mở đường cho vi khuẩn tấn công",
    ],
    protocol: [
      "Kiểm tra đồng thời mẫu nhớt da và mang để loại trừ ký sinh trùng bám ngoài đi kèm, vớt bỏ cá chết tiêu huỷ hợp vệ sinh.",
      "Giảm tạm thời khẩu phần ăn, thay một phần nước sạch đã ổn định pH và sát trùng nước ao bằng hoá chất được phép lưu hành, sau đó đánh men vi sinh xử lý đáy.",
      "Lấy mẫu cá bệnh làm kháng sinh đồ; nếu bệnh lan rộng cần trộn kháng sinh được phép theo hướng dẫn của cán bộ thú y (tuân thủ nghiêm thời gian ngưng thuốc trước thu hoạch).",
      "Bổ sung liên tục Vitamin C, sản phẩm hỗ trợ gan và men tiêu hoá vào thức ăn trong suốt giai đoạn phục hồi.",
    ],
    prevention: [
      "Ổn định môi trường nước ao (duy trì mực nước sâu, bón vôi định kỳ ổn định pH) nhất là khi bước vào tháng giao mùa",
      "Định kỳ sử dụng vi sinh xử lý nước và đáy ao, không để thức ăn thừa tích tụ đáy",
      "Chủ động trộn Vitamin C và thảo dược tăng sức đề kháng định kỳ cho đàn cá sặc rằn",
    ],
    productIds: [],
  },
  {
    id: "benh-ky-sinh-trung-mang-da-ca-keo",
    name: "Bệnh ký sinh trùng mang và tuột nhớt da ở cá kèo",
    agent: "Ngoại ký sinh trùng đơn bào (Trichodina spp.) và sán lá đơn chủ (Dactylogyrus spp., Gyrodactylus spp.)",
    group: "Ký sinh trùng",
    species: ["ca-keo"],
    severity: "Nguy hiểm",
    summary: "Bệnh ký sinh trùng rất phổ biến trên cá kèo nuôi mật độ cao tại các tỉnh ven biển ĐBSCL (Bạc Liêu, Sóc Trăng, Cà Mau, Trà Vinh); ký sinh trùng phá huỷ lớp nhớt mỏng và tơ mang gây ngạt thở và mở đường cho bệnh lở loét, xuất huyết liên cầu khuẩn kế phát.",
    symptoms: [
      "Lớp nhớt trơn đặc trưng trên da cá kèo chuyển trắng đục bất thường rồi bong tuột từng mảng, sờ thân thấy nhám tay",
      "Tơ mang sưng phồng, nhợt màu và phủ lớp dịch nhầy đặc lẫn cặn bùn; nắp mang hoạt động gấp gáp",
      "Cá kèo liên tục ngoi lên mặt nước đớp khí, bơi giật cục hoặc chui dạt kín mép bờ thay vì vùi đáy bình thường",
      "Cá giảm ăn mạnh, gầy nhanh và rất dễ xuất hiện đốm đỏ hoặc loét đuôi kế phát sau vài ngày nếu không xử lý sớm",
    ],
    causes: [
      "Mật độ thả cá kèo giống tự nhiên quá dày, nhiều cá mang sẵn ngoại ký sinh trùng từ môi trường tự nhiên chưa được tắm xử lý trước khi thả",
      "Ao nuôi đất bùn giàu chất hữu cơ, ít thay nước và độ mặn dao động mạnh sau mưa tạo điều kiện cho trùng bánh xe và sán lá sinh sôi",
      "Thức ăn bột công nghiệp dư thừa làm nước ao đục bẩn, tăng mạnh mật độ sinh vật ký sinh bám mang",
    ],
    protocol: [
      "Soi mẫu nhớt da và tơ mang cá kèo còn sống dưới kính hiển vi để phân biệt chính xác trùng bánh xe hay sán lá đơn chủ và đánh giá cường độ nhiễm.",
      "Tăng cường chạy quạt khí, thay dần một phần nước sạch có độ mặn tương đồng để cải thiện oxy và giảm bớt mật độ ký sinh trùng tự do trong nước.",
      "Xử lý nước ao bằng chế phẩm diệt ngoại ký sinh trùng và sát trùng nước được phép lưu hành theo đúng hướng dẫn của cán bộ kỹ thuật thuỷ sản (tuyệt đối không dùng hoá chất cấm).",
      "Sau khi cắt ký sinh trùng, cấy lại men vi sinh đáy và trộn Vitamin C, Beta-glucan, men tiêu hoá vào thức ăn để phục hồi lớp nhớt da và ngăn vi khuẩn bội nhiễm.",
    ],
    prevention: [
      "Cải tạo ao, bón vôi và phơi đáy kỹ trước khi cấp nước qua lưới lọc mịn",
      "Tắm sát trùng nhẹ cho cá kèo giống (bằng nước muối hoặc dung dịch được phép theo hướng dẫn) trước khi thả nuôi",
      "Quản lý mật độ nuôi phù hợp, kiểm soát khẩu phần tránh dư thừa thức ăn bột và định kỳ soi kiểm tra mang cá",
    ],
    productIds: [],
  },
  {
    id: "benh-giun-dau-gai-duong-ruot-ca-ngot",
    name: "Bệnh giun đầu gai (Pallisentis) đường ruột ở cá lóc, rô đồng, bống tượng",
    agent: "Nội ký sinh trùng ngành Giun đầu gai (Acanthocephala — phổ biến nhất là giống Pallisentis spp.)",
    group: "Ký sinh trùng",
    species: ["ca-loc", "ca-ro-dong", "ca-bong-tuong", "ca-tre"],
    severity: "Trung bình",
    summary: "Bệnh nội ký sinh trùng đường ruột rất phổ biến ở các loài cá ăn thịt và ăn tạp nuôi ao vùng ĐBSCL; giun dùng vòi đầy móc gai cắm sâu vào niêm mạc ruột gây viêm loét, tắc ruột, còi cọc và tạo cửa ngõ cho nhiễm khuẩn đường tiêu hoá.",
    symptoms: [
      "Cá gầy ốm, chậm lớn và phân cỡ rất mạnh trong đàn dù vẫn bắt mồi bình thường (dáng thân gầy tóp, đầu to)",
      "Phân cá lỏng, màu trắng đục hoặc lẫn chất nhầy kéo dài ở lỗ hậu môn; hậu môn có thể hơi sưng đỏ",
      "Khi mổ khám tách ống ruột thấy nhiều giun hình ống mảnh màu trắng ngà hoặc vàng nhạt dài vài mm đến vài cm cắm chặt phần đầu có gai vào thành ruột",
      "Niêm mạc ruột tại vị trí giun bám bị sưng viêm đỏ, xuất huyết điểm, thậm chí thành ruột mỏng hoặc tắc nghẽn nếu nhiễm mật độ dày",
    ],
    causes: [
      "Cho ăn cá tạp tươi sống, giáp xác nhỏ hoặc động vật đáy (vật chủ trung gian mang ấu trùng giun đầu gai) chưa qua xử lý",
      "Ao nuôi lấy nước trực tiếp từ sông rạch tự nhiên không lọc kỹ mang theo giáp xác chân chèo nhiễm ấu trùng",
      "Không cải tạo đáy ao kỹ giữa các vụ nuôi làm trứng giun và vật chủ trung gian tích tụ lâu dài",
    ],
    protocol: [
      "Mổ khám kiểm tra ống tiêu hoá cá còi cọc, chậm lớn để xác nhận sự hiện diện của giun đầu gai bám chặt vào thành ruột.",
      "Ngưng ngay nguồn cá tạp tươi sống không an toàn, chuyển sang thức ăn công nghiệp chất lượng tốt hoặc thức ăn đã xử lý nhiệt sạch mầm bệnh.",
      "Tham vấn cán bộ thú y thuỷ sản về việc sử dụng chế phẩm tẩy nội ký sinh trùng đường ruột được phép lưu hành (tuân thủ nghiêm hướng dẫn và thời gian ngưng thuốc), tuyệt đối không dùng chất cấm.",
      "Kết hợp trộn men tiêu hoá, Vitamin C và sản phẩm bổ gan nhiều ngày sau khi tẩy giun để phục hồi niêm mạc ruột bị tổn thương và cải thiện hệ số chuyển đổi thức ăn.",
    ],
    prevention: [
      "Ưu tiên sử dụng thức ăn công nghiệp chuyên dụng thay cho cá tạp tươi sống trong nuôi cá lóc, cá rô đồng, cá bống tượng",
      "Cải tạo ao, bón vôi và phơi đáy kỹ trước vụ nuôi nhằm cắt đứt quần thể giáp xác trung gian truyền bệnh",
      "Lọc kỹ nguồn nước cấp và định kỳ mổ khám theo dõi sức khoẻ đường ruột của đàn cá",
    ],
    productIds: [],
  },
  {
    id: "ngo-doc-thuoc-bvtv-lua-tom-ca",
    name: "Ngộ độc thuốc bảo vệ thực vật ở thủy sản",
    agent: "Dư lượng thuốc trừ sâu (nhóm Cúc tổng hợp/Pyrethroid, Lân hữu cơ, Carbamate), thuốc diệt cỏ và thuốc diệt ốc từ ruộng lúa tràn vào ao nuôi",
    group: "Môi trường-dinh dưỡng",
    species: ["tom-su", "tom-the", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-loc", "ca-tre", "ca-ro-dong", "ca-sac-ran", "ca-dieu-hong", "ca-chep", "tram-co", "ca-me", "ca-keo", "luon", "ech", "oc-buou"],
    severity: "Rất nguy hiểm",
    summary: "Sự cố môi trường đặc thù và gây thiệt hại nặng nề trong mô hình luân canh lúa – tôm, lúa – cá hoặc các ao nuôi nằm xen kẽ vùng trồng lúa ĐBSCL; chỉ một lượng rất nhỏ dư lượng thuốc trừ sâu chảy tràn theo mưa hoặc nước xả ruộng cũng đủ gây sốc thần kinh và chết hàng loạt tôm, cá.",
    symptoms: [
      "Tôm đồng loạt búng nhảy loạn xạ lên mặt nước, mất khả năng định hướng, co giật phụ bộ rồi chìm xuống đáy chết hàng loạt chỉ sau vài giờ (tôm chết nhưng thân và gan tuỵ ban đầu chưa biến đổi màu rõ)",
      "Cá bị kích động mạnh, bơi phóng nhanh vòng tròn, giật cục, lật nghiêng thân, mang tiết nhiều nhớt trắng và há miệng co cứng",
      "Các sinh vật tự nhiên nhạy cảm khác trong ao (tép bạc, còng, ấu trùng côn trùng nước) đồng loạt nổi dạt bờ chết cùng thời điểm",
      "Thường xảy ra đột ngột ngay sau khi lấy nước từ kênh nội đồng vào thời điểm ruộng lúa lân cận vừa phun thuốc hoặc sau trận mưa rào lớn đầu tiên cuốn nước ruộng tràn bờ",
    ],
    causes: [
      "Lấy nước trực tiếp từ kênh mương thuỷ lợi trong mùa phun thuốc trừ sâu, diệt cỏ, diệt ốc bươu vàng trên ruộng lúa mà không qua ao lắng kiểm tra sinh học",
      "Mưa lớn làm nước mặt từ các ruộng lúa lân cận tràn qua bờ bao thấp vào ao nuôi tôm, cá",
      "Cày vùi gốc rạ còn tồn dư thuốc bảo vệ thực vật từ vụ lúa trước mà không rửa ruộng và phân huỷ kỹ trước khi lấy nước thả tôm",
    ],
    protocol: [
      "Lập tức đóng kín toàn bộ cống cấp nước và ngăn dòng nước tràn từ ruộng lúa bên ngoài vào ao; tăng cường chạy quạt khí và sục khí tối đa để hỗ trợ hô hấp và thúc đẩy phân giải độc chất.",
      "Thay khẩn cấp một phần nước sạch hoàn toàn từ ao lắng dự trữ đã kiểm tra an toàn (nếu có); tuyệt đối không lấy thêm nước từ kênh đang nghi nhiễm thuốc.",
      "Sử dụng các chất hấp phụ và giải độc nước an toàn (như than hoạt tính, Zeolite, chất khử độc hữu cơ) kết hợp bổ sung vôi nông nghiệp thích hợp và cấy men vi sinh phân huỷ hữu cơ để giảm độc tính trong cột nước.",
      "Tạm ngừng cho ăn đến khi đàn tôm, cá ổn định trở lại; sau đó trộn sản phẩm giải độc gan, Vitamin C và chất tăng sức đề kháng để hỗ trợ phục hồi chức năng gan và hệ thần kinh.",
    ],
    prevention: [
      "Theo dõi sát lịch phun thuốc bảo vệ thực vật của khu vực trồng lúa lân cận; tuyệt đối không lấy nước vào ao trong thời điểm kênh rạch vừa xả nước ruộng",
      "Luôn dự trữ nước qua ao lắng và thả thử nghiệm một ít tôm/cá khoẻ (thử sinh học) trước khi cấp nước vào ao nuôi chính",
      "Đắp bờ bao đủ cao chống nước ruộng tràn khi mưa lớn; trong mô hình lúa – tôm áp dụng quản lý dịch hại tổng hợp (IPM) và rửa kỹ nền ruộng trước vụ tôm",
    ],
    productIds: ["zeolite-hat", "oxy-vien", "vitamin-c-25"],
    sources: [
      "Các nghiên cứu độc tính thuốc BVTV trên cá, tôm — Tạp chí Khoa học ĐH Cần Thơ (ctujsvn.ctu.edu.vn/.../download/5042/4452)",
    ],
  },
  {
    id: "ngo-doc-phen-sat-nhom-ca-ngot",
    name: "Ngộ độc phèn sắt – nhôm và nước chua pH thấp ở cá nước ngọt ĐBSCL",
    agent: "Nước nhiễm phèn sắt (Fe²⁺/Fe³⁺), nhôm hoà tan (Al³⁺) và acid sunfuric (pH tụt thấp sâu) đặc thù vùng đất phèn Đồng bằng sông Cửu Long",
    group: "Môi trường-dinh dưỡng",
    species: ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-loc", "ca-tre", "ca-ro-dong", "ca-sac-ran", "ca-bong-tuong", "ca-keo"],
    severity: "Rất nguy hiểm",
    summary: "Vấn đề môi trường nghiêm trọng tại các vùng đất phèn Đồng Tháp Mười, Tứ giác Long Xuyên và Bán đảo Cà Mau, đặc biệt vào đầu mùa mưa khi nước mưa rửa trôi phèn từ bờ bao và ruộng lân cận đổ xuống ao làm cá ngạt mang, tụt nhớt và chết nhanh.",
    symptoms: [
      "Tơ mang cá phủ lớp kết tủa màu vàng cam hoặc nâu rỉ sắt, tiết rất nhiều dịch nhầy đặc làm cá ngạt thở và nổi đầu kéo dài",
      "Da cá mất độ trơn bóng, sẫm màu hoặc tiết mảng nhớt đục lợn cợn; mắt có thể hơi mờ đục do nước quá chua",
      "Nước ao chuyển màu trong vắt bất thường hoặc có lớp váng ánh dầu màu vàng cam/nâu đỏ dạt ở góc ao, đo pH tụt sâu dưới ngưỡng thích hợp",
      "Cá đột ngột bỏ ăn, bơi cuống cuồng sát mặt nước rồi yếu dần chết rải rác đến hàng loạt ngay sau các cơn mưa đầu mùa hoặc khi cấp nước kênh nhiễm phèn",
    ],
    causes: [
      "Mưa đầu mùa rửa trôi acid và ion sắt, nhôm từ bờ ao đào trên nền đất phèn tiềm tàng/hoạt động xuống mặt nước ao",
      "Cấp nước trực tiếp từ kênh rạch nội đồng trong đợt rửa phèn đầu mùa mưa vào ao cá",
      "Ao nuôi có độ kiềm quá thấp (nước mềm) nên không có khả năng đệm chống lại sự sụt giảm pH đột ngột",
    ],
    protocol: [
      "Ngưng ngay việc cấp nước từ kênh rạch đang bị nhiễm phèn; tăng cường chạy quạt khí, bơm đảo nước để hỗ trợ hô hấp cho cá đang bị bám phèn trên mang.",
      "Bón vôi (như vôi nông nghiệp hoặc Dolomite) dọc mặt bờ bao và tạt dần nhiều đợt xuống ao để nâng pH và độ kiềm từ từ về mức trung tính an toàn (tránh nâng pH quá đột ngột gây sốc bổ sung).",
      "Sử dụng chất lắng tụ phèn và kim loại nặng an toàn (như Zeolite, EDTA hoặc chế phẩm sinh học khử phèn) kết hợp thay dần một phần nước sạch từ ao lắng đã xử lý.",
      "Tạm ngưng cho ăn một đến hai ngày, khi cá ăn trở lại cần trộn Vitamin C, sản phẩm hỗ trợ gan và men tiêu hoá để giúp cá phục hồi biểu mô mang và tăng đề kháng chống vi khuẩn cơ hội.",
    ],
    prevention: [
      "Cải tạo ao vùng đất phèn không đào sâu chạm tầng phèn hoạt động; rửa phèn nhiều lần, bón vôi đầy đủ đáy ao và rải vôi dọc bờ bao trước mỗi cơn mưa lớn đầu mùa",
      "Duy trì độ kiềm ổn định trong ao để tăng hệ đệm tự nhiên cho nước",
      "Luôn đo kiểm tra pH và hàm lượng sắt nguồn nước kênh trước khi cấp vào ao, ưu tiên xử lý lắng và khử phèn qua ao chứa trung gian",
    ],
    productIds: [],
  },
  {
    id: "benh-cong-veo-cot-song-thieu-dinh-duong-ca",
    name: "Bệnh cong vẹo cột sống, dị hình xương do thiếu dinh dưỡng ở cá",
    agent: "Thiếu hụt Vitamin C, Photpho, Canxi hoặc acid amin thiết yếu (Tryptophan) trong khẩu phần ăn kéo dài",
    group: "Môi trường-dinh dưỡng",
    species: ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-loc", "ca-tre", "ca-ro-dong"],
    severity: "Trung bình",
    summary: "Rối loạn dinh dưỡng mạn tính thường xuất hiện ở giai đoạn cá giống tăng trưởng nhanh hoặc ao nuôi dùng thức ăn tự chế, thức ăn kém chất lượng bảo quản lâu ngày; làm biến dạng khung xương vĩnh viễn, giảm tăng trưởng và giảm mạnh giá bán.",
    symptoms: [
      "Thân cá bị cong vẹo rõ rệt theo chiều ngang (hình chữ S) hoặc gù lưng, võng lưng lên xuống (cong vẹo cột sống)",
      "Một số cá thể bị biến dạng nắp mang (nắp mang ngắn hở lộ tơ mang), hàm lệch hoặc vây phát triển không cân đối",
      "Cá dị hình bơi lội khó khăn, lắc thân nặng nề, tranh mồi kém nên còi cọc nhỏ hơn hẳn phần còn lại của đàn",
      "Khi mổ kiểm tra khung xương (hoặc bẻ nhẹ xương sườn) thấy xương mềm giòn hơn bình thường, đôi khi xuất huyết nhẹ quanh đốt sống",
    ],
    causes: [
      "Thức ăn công nghiệp hết hạn, bảo quản nơi nóng ẩm làm phân huỷ hoàn toàn Vitamin C cần thiết cho quá trình tổng hợp collagen xương",
      "Khẩu phần tự chế hoặc thức ăn chất lượng thấp thiếu Photpho dễ tiêu, Canxi, Vitamin D hoặc acid amin Tryptophan",
      "Giai đoạn cá giống tăng trưởng nhanh kết hợp mật độ dày làm nhu cầu vi chất tăng cao nhưng không được bổ sung tương xứng (cần phân biệt thêm với dị hình do cận huyết hoặc nhiễm độc kim loại nặng)",
    ],
    protocol: [
      "Kiểm tra ngay chất lượng, hạn sử dụng và điều kiện bảo quản lô thức ăn đang dùng; thay thế bằng thức ăn đạt chuẩn dinh dưỡng phù hợp từng cỡ cá.",
      "Bổ sung ngay Vitamin C dạng ổn định, khoáng chất đa – vi lượng (Canxi, Photpho dễ hấp thu) và premix vitamin tổng hợp vào khẩu phần ăn hằng ngày.",
      "Loại bỏ hoặc tách riêng những cá thể đã cong vẹo nặng (tổn thương xương đã cố định không thể thẳng lại) để giảm cạnh tranh thức ăn và tránh ảnh hưởng chất lượng đàn khi thu hoạch.",
      "Kiểm tra thêm các yếu tố môi trường (kim loại nặng, dư lượng thuốc) và nguồn gốc cá giống để loại trừ nguyên nhân cận huyết cho vụ nuôi sau.",
    ],
    prevention: [
      "Sử dụng thức ăn công nghiệp uy tín, đúng độ đạm và khoáng theo giai đoạn phát triển, bảo quản khô thoáng và không lưu kho quá lâu",
      "Định kỳ bổ sung Vitamin C bền nhiệt và khoáng vi lượng trong giai đoạn cá giống tăng trưởng mạnh",
      "Chọn mua cá giống từ trại sản xuất uy tín, có quản lý đàn bố mẹ tránh suy thoái di truyền cận huyết",
    ],
    productIds: [],
  },
  {
    id: "benh-duc-thuy-tinh-the-dinh-duong-ca",
    name: "Bệnh đục thuỷ tinh thể mắt do thiếu dinh dưỡng ở cá",
    agent: "Thiếu hụt vi chất thiết yếu (Kẽm Zn, Vitamin B2/Riboflavin, Methionine, Histidine) hoặc sử dụng thức ăn chứa chất béo bị oxy hoá ôi khét",
    group: "Môi trường-dinh dưỡng",
    species: ["ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-loc"],
    severity: "Trung bình",
    summary: "Bệnh dinh dưỡng gây đục trắng đối xứng cả hai bên thuỷ tinh thể mắt cá (khác với đục mắt một bên do va chạm hay lồi mắt xuất huyết do vi khuẩn); làm cá giảm thị lực, khó bắt mồi, chậm lớn và tăng hệ số thức ăn.",
    symptoms: [
      "Cả hai mắt cá đều xuất hiện vùng trắng đục tròn nằm sâu bên trong thuỷ tinh thể (đục nhân mắt đối xứng hai bên)",
      "Nhãn cầu không bị sưng lồi to và quanh hốc mắt không có xuất huyết đỏ hay mủ (điểm phân biệt quan trọng với liên cầu khuẩn và Edwardsiella)",
      "Cá giảm khả năng định hướng khi đớp mồi trên mặt nước, hay bơi lạc đàn và phản ứng kém với bóng động bên trên ao",
      "Đàn cá tăng trưởng chậm, gầy dần và hệ số chuyển đổi thức ăn tăng cao kéo dài",
    ],
    causes: [
      "Thức ăn sử dụng tỷ lệ bột cá thấp hoặc bột thực vật/xương nhiều Canxi và Phytate làm cản trở hấp thu Kẽm (Zn) ở ruột cá",
      "Khẩu phần thiếu Vitamin B2 (Riboflavin), acid amin chứa lưu huỳnh (Methionine) hoặc Histidine trong thời gian dài",
      "Thức ăn bảo quản kém khiến dầu cá và lipid bị oxy hoá ôi khét, sinh gốc tự do phá huỷ mô mắt và gan",
    ],
    protocol: [
      "Kiểm tra mẫu mắt cá dưới kính lúp để loại trừ ấu trùng sán lá Diplostomum và kiểm tra vi khuẩn nhằm phân biệt chính xác với bệnh mù mắt do ký sinh trùng hoặc liên cầu khuẩn.",
      "Đánh giá ngay chất lượng lô thức ăn hiện tại (mùi dầu ôi khét, hạn sử dụng, nguồn gốc nguyên liệu) và chuyển sang loại thức ăn chất lượng cao, cân đối vi chất.",
      "Trộn bổ sung premix khoáng vi lượng giàu Kẽm hữu cơ, Vitamin nhóm B (đặc biệt Vitamin B2), Vitamin E, Vitamin C và sản phẩm hỗ trợ chức năng gan vào khẩu phần hằng ngày để ngăn bệnh tiến triển sang những cá thể chưa bị nặng.",
      "Cải thiện quản lý cho ăn: rải thức ăn đều khắp mặt ao để các cá thể suy giảm thị lực vẫn dễ tìm thấy mồi.",
    ],
    prevention: [
      "Lựa chọn thức ăn đạt chuẩn dinh dưỡng, giàu vi khoáng hữu cơ và không bị ôi khét chất béo trong quá trình bảo quản",
      "Không tự ý phối trộn thức ăn tự chế thiếu cân đối khoáng (quá thừa bột xương/Canxi gây đối kháng hấp thu Kẽm)",
      "Định kỳ bổ sung premix vitamin tổng hợp và khoáng vi lượng trong các vụ nuôi thâm canh cường độ cao",
    ],
    productIds: [],
  },
  {
    id: "trung-nhung-amyloodinium-ca-bien",
    name: "Bệnh trùng nhung (đốm nhung, Amyloodinium) ở cá biển",
    agent: "Trùng roi ký sinh Amyloodinium ocellatum",
    group: "Ký sinh trùng",
    species: ["ca-mu", "ca-chem", "ca-bop", "ca-chim-vay-vang"],
    severity: "Rất nguy hiểm",
    summary: "Trùng roi bám dày trên mang và da làm cá ngạt thở; lây rất nhanh trong lồng/bể mật độ cao, có thể chết gần hết đàn trong vài ngày.",
    symptoms: [
      "Da và mang có lớp bụi mịn màu vàng nâu như nhung, nhìn rõ khi soi nghiêng dưới nắng",
      "Cá giảm ăn, bơi sát thành lồng hoặc cọ mình vào lưới",
      "Mang nhợt nhạt, nắp mang mở nhanh, cá nổi đầu thở gấp",
      "Màu thân không đều, chết tăng nhanh sau 2–3 ngày",
    ],
    causes: [
      "Nhiệt độ và độ mặn cao, nước ít lưu thông",
      "Mật độ nuôi dày, cá giống nhiễm sẵn từ trại",
      "Vệ sinh lưới lồng kém, bào nang tích tụ đáy bể",
    ],
    protocol: [
      "Giảm cho ăn, tăng sục khí/oxy.",
      "Tắm nước ngọt cho cá 5–15 phút tuỳ sức cá (cách được ghi nhận hiệu quả ở cá chim vây vàng), lặp lại theo chu kỳ của trùng.",
      "Thay lưới lồng sạch hoặc chuyển lồng; vệ sinh, sát trùng bể.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Kiểm tra, tắm nước ngọt cá giống trước khi thả",
      "Thay, giặt lưới lồng định kỳ, nuôi mật độ vừa phải",
      "Theo dõi mang cá hằng tuần vào mùa nóng",
    ],
    productIds: ["oxy-vien", "vitamin-c-25", "beta-glucan"],
    sources: [
      "Đỗ Thị Hoà và cs. — nghiên cứu ký sinh trùng trên cá chim vây vàng nuôi lồng tại Cát Bà (vjol.info.vn/vinhuni/article/download/100202/84520)",
      "Skretting — Main diseases in farmed marine species",
    ],
  },
  {
    id: "nocardia-ca-bien",
    name: "Bệnh u hạt, nốt trắng nội tạng do Nocardia ở cá biển",
    agent: "Vi khuẩn Nocardia seriolae",
    group: "Vi khuẩn",
    species: ["ca-chem", "ca-mu", "ca-chim-vay-vang"],
    severity: "Nguy hiểm",
    summary: "Bệnh mạn tính, vi khuẩn phát triển chậm tạo nốt u hạt trắng ở gan, thận, lách và mang; khi thấy dấu hiệu thì bệnh đã nặng, chết rải rác kéo dài.",
    symptoms: [
      "Cá gầy, bơi lờ đờ, bỏ ăn kéo dài",
      "Da có nốt sần, vết loét nhỏ hoặc áp xe ở thân",
      "Mổ thấy nhiều nốt trắng vàng li ti trên gan, thận, lách",
      "Chết rải rác kéo dài nhiều tuần",
    ],
    causes: [
      "Nhiệt độ thay đổi đột ngột, nước ấm",
      "Mật độ dày, cá stress, thức ăn cá tạp kém chất lượng",
      "Cá bệnh không được loại bỏ, lây qua nước",
    ],
    protocol: [
      "Vớt bỏ cá bệnh nặng, giảm mật độ, giảm thức ăn.",
      "Gửi mẫu xét nghiệm để xác định đúng vi khuẩn và kháng sinh đồ trước khi điều trị (việc dùng kháng sinh với bệnh này hiệu quả hạn chế).",
      "Bổ sung vitamin C, beta-glucan nâng sức đề kháng.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Chọn giống sạch bệnh, kiểm dịch",
      "Không cho ăn cá tạp ôi, hạn chế xây xước khi san lồng",
      "Duy trì nơi đặt lồng thông thoáng",
    ],
    productIds: ["vitamin-c-25", "beta-glucan", "bo-gan-plus"],
    sources: [
      "Nghiên cứu phát hiện Nocardia seriolae trên cá khế nuôi miền Trung (PMC11068540)",
      "The Fish Site — Nocardia seriolae a chronic problem",
    ],
  },
  {
    id: "tenacibaculum-thoi-vay-ca-bien",
    name: "Bệnh lở miệng, thối vây, loét da do Tenacibaculum ở cá biển",
    agent: "Vi khuẩn Tenacibaculum maritimum (trước gọi Flexibacter)",
    group: "Vi khuẩn",
    species: ["ca-chem", "ca-mu", "ca-bop", "ca-chim-vay-vang"],
    severity: "Nguy hiểm",
    summary: "Vi khuẩn dạng sợi ăn mòn da, vây và miệng, thường bùng phát sau khi cá bị xây xước, san lồng hoặc độ mặn tăng.",
    symptoms: [
      "Miệng lở loét, môi trắng bợt hoặc mòn",
      "Vây, đuôi rách tưa, mép vây trắng hoặc vàng",
      "Vết loét nông màu vàng xám trên thân, mất vảy",
      "Cá bơi yếu, chết rải rác tăng dần",
    ],
    causes: [
      "Xây xước khi đánh bắt, san lồng, vận chuyển",
      "Độ mặn cao, nhiệt độ cao, nước bẩn",
      "Mật độ dày, cá cắn nhau",
    ],
    protocol: [
      "Hạn chế thao tác gây xây xước; tách cá bệnh.",
      "Tắm nước ngọt ngắn cho cá còn khoẻ; sát trùng dụng cụ, lưới.",
      "Bổ sung vitamin C; dùng kháng sinh chỉ khi có kết quả xét nghiệm.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Thao tác nhẹ nhàng, san lồng lúc mát trời",
      "Phân cỡ cá đều để giảm cắn nhau",
      "Vệ sinh lưới, giữ lồng thông thoáng",
    ],
    productIds: ["vitamin-c-25", "iodine-90", "beta-glucan"],
    sources: [
      "Tổng quan bệnh vi khuẩn ở cá chẽm châu Á (Frontiers in Aquaculture 2025)",
      "Skretting — Main diseases in farmed marine species",
    ],
  },
  {
    id: "phat-sang-au-trung-cua",
    name: "Bệnh phát sáng ở ấu trùng và cua giống",
    agent: "Vi khuẩn Vibrio harveyi",
    group: "Vi khuẩn",
    species: ["cua-bien"],
    severity: "Rất nguy hiểm",
    summary: "Bệnh nghiêm trọng trong trại sản xuất giống cua, ấu trùng nhiễm khuẩn phát sáng trong tối và chết hàng loạt.",
    symptoms: [
      "Tắt đèn thấy ấu trùng, bể nuôi phát sáng xanh lục",
      "Ấu trùng bơi yếu, ăn kém, tụ đáy",
      "Thân ấu trùng đục, chậm lột xác chuyển giai đoạn",
      "Chết hàng loạt trong 1–3 ngày",
    ],
    causes: [
      "Nước, thức ăn tươi sống (luân trùng, artemia) nhiễm Vibrio",
      "Bể, dụng cụ vệ sinh kém",
      "Nhiệt độ cao, mật độ ấu trùng dày",
    ],
    protocol: [
      "Kiểm tra mật độ Vibrio trong nước và thức ăn tươi sống.",
      "Thay nước đã xử lý, giảm mật độ; bể nhiễm nặng nên huỷ và sát trùng.",
      "Xử lý theo hướng dẫn trại giống, dùng chế phẩm vi sinh cạnh tranh.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Xử lý nước cấp, sát trùng bể và dụng cụ giữa các đợt",
      "Làm sạch, khử trùng artemia và luân trùng trước khi cho ăn",
      "Dùng men vi sinh định kỳ",
    ],
    productIds: ["chlorine-70", "men-vi-sinh-nuoc", "iodine-90"],
    sources: [
      "Nghiên cứu tác nhân bệnh phát sáng ở ấu trùng cua xanh Scylla serrata (vjs.ac.vn/index.php/jmst/article/download/8456/7180/31804)",
    ],
  },
  {
    id: "nam-lagenidium-au-trung-cua",
    name: "Bệnh nấm ấu trùng (Lagenidium) ở cua giống",
    agent: "Nấm Lagenidium spp.",
    group: "Nấm",
    species: ["cua-bien"],
    severity: "Rất nguy hiểm",
    summary: "Nấm phát triển bên trong trứng và ấu trùng cua trong trại giống, có thể làm chết tới 100%.",
    symptoms: [
      "Ấu trùng có sợi nấm như lông tơ trắng mờ",
      "Ấu trùng ngừng bơi, thân ngày càng đục trắng",
      "Trứng trên cua mẹ đổi màu, không nở",
      "Chết đồng loạt trong bể",
    ],
    causes: [
      "Nguồn nước, cua mẹ mang nấm",
      "Bể và dụng cụ không được khử trùng",
      "Nhiệt độ cao, chất lượng nước kém",
    ],
    protocol: [
      "Huỷ ấu trùng bệnh và nước nuôi đúng cách.",
      "Khử trùng toàn bộ bể, dụng cụ trước khi nuôi lại.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Tắm sát trùng cua mẹ trước khi cho đẻ",
      "Xử lý nước cấp, lọc kỹ",
      "Vệ sinh khử trùng định kỳ trại giống",
    ],
    productIds: ["chlorine-70", "iodine-90"],
    sources: [
      "Fisheries and Oceans Canada — Lagenidium spp. (Fungus Disease) of Crabs",
      "First report of Lagenidium thermophilum from mud crab eggs and larvae (UMS)",
    ],
  },
  {
    id: "hau-chet-hang-loat-perkinsus",
    name: "Hàu chết hàng loạt (ký sinh Perkinsus, Vibrio, sốc môi trường)",
    agent: "Ký sinh trùng Perkinsus olseni, vi khuẩn Vibrio spp., kết hợp độ mặn cao và mật độ dày",
    group: "Ký sinh trùng",
    species: ["hau"],
    severity: "Rất nguy hiểm",
    summary: "Hàu nuôi chết rải rác rồi hàng loạt trên diện rộng, từng gây thiệt hại hàng chục tỷ đồng ở Quảng Ninh, Cà Mau.",
    symptoms: [
      "Vỏ hàu hé mở, khép chậm khi chạm vào",
      "Thịt hàu teo, nhợt nhạt, chảy nước",
      "Nhiều hàu chết hở vỏ trên giàn",
      "Hàu chậm lớn, gầy",
    ],
    causes: [
      "Độ mặn cao kéo dài, nắng nóng",
      "Mật độ treo dày, giống không rõ nguồn gốc",
      "Ký sinh trùng Perkinsus và vi khuẩn Vibrio",
    ],
    protocol: [
      "Báo ngay cơ quan thú y/thuỷ sản địa phương để lấy mẫu.",
      "Giãn mật độ, di chuyển giàn tới vùng nước thông thoáng nếu được.",
      "Vớt bỏ hàu chết, không vứt xuống vùng nuôi.",
    ],
    prevention: [
      "Chọn giống rõ nguồn gốc, có kiểm dịch",
      "Không treo quá dày, theo dõi độ mặn mùa nắng",
      "Theo dõi cảnh báo của ngành chuyên môn",
    ],
    productIds: [],
    sources: [
      "Hà Tĩnh — Ngành chuyên môn cảnh báo nguy cơ hàu, ngao chết hàng loạt (hatinh.gov.vn)",
      "Tuổi Trẻ — Xác định nguyên nhân hàng ngàn tấn hàu chết tại Quảng Ninh",
    ],
  },
  {
    id: "giun-duc-vo-hau",
    name: "Bệnh giun đục vỏ, phồng rộp vỏ ở hàu",
    agent: "Giun nhiều tơ Polydora spp.",
    group: "Ký sinh trùng",
    species: ["hau"],
    severity: "Trung bình",
    summary: "Giun đục lỗ trong vỏ tạo các bọng bùn đen, hàu yếu, gầy và giảm giá trị.",
    symptoms: [
      "Mặt trong vỏ có bọng phồng chứa bùn đen",
      "Vỏ có nhiều lỗ nhỏ, giòn dễ vỡ",
      "Thịt hàu gầy, kém béo",
      "Hàu chết rải rác khi nhiễm nặng",
    ],
    causes: [
      "Nuôi sát đáy bùn, nước đục",
      "Mật độ dày, thời gian nuôi dài",
      "Thiếu vệ sinh giàn, vỏ",
    ],
    protocol: [
      "Nâng giàn cách xa đáy bùn.",
      "Vệ sinh vỏ, loại bỏ con nhiễm nặng.",
      "Có thể ngâm nước ngọt ngắn theo hướng dẫn kỹ thuật địa phương.",
    ],
    prevention: [
      "Treo hàu cách đáy, nơi nước lưu thông",
      "Vệ sinh giàn, vỏ định kỳ",
      "Thu hoạch đúng vụ, không nuôi quá lâu",
    ],
    productIds: [],
    sources: [
      "Tài liệu kỹ thuật nuôi nhuyễn thể — Viện Nghiên cứu Nuôi trồng Thuỷ sản I",
    ],
  },
  {
    id: "sung-voi-tu-hai",
    name: "Bệnh sưng vòi ở tu hài",
    agent: "Ký sinh trùng Perkinsus spp. và vi khuẩn Vibrio spp.",
    group: "Ký sinh trùng",
    species: ["tu-hai"],
    severity: "Rất nguy hiểm",
    summary: "Dịch sưng vòi năm 2012 ở Vân Đồn ảnh hưởng hơn 800 hộ, thiệt hại gần 1.000 tỷ đồng; tu hài chết hàng loạt.",
    symptoms: [
      "Vòi tu hài sưng to, mọng nước, không co rút được",
      "Vòi có vết loét, đổi màu",
      "Tu hài ngoi lên mặt đáy, không vùi được",
      "Chết hàng loạt",
    ],
    causes: [
      "Giống không rõ nguồn gốc, nhập tiểu ngạch",
      "Độ mặn thay đổi lớn",
      "Mật độ dày, đáy ô nhiễm",
    ],
    protocol: [
      "Báo ngay cơ quan thú y để lấy mẫu xét nghiệm.",
      "Thu hoạch sớm con còn khoẻ nếu dịch lan.",
      "Vớt bỏ con chết, không xả ra vùng nuôi.",
    ],
    prevention: [
      "Chỉ dùng giống có kiểm dịch",
      "Theo dõi độ mặn, tránh mùa mưa lũ",
      "Nuôi mật độ vừa phải, vệ sinh đáy",
    ],
    productIds: [],
    sources: [
      "VnExpress — Tu hài chết hàng loạt (Trung tâm Chẩn đoán thú y Trung ương xác định Perkinsus, Vibrio)",
      "Nghiên cứu vai trò độ mặn với bệnh sưng vòi tu hài (nsti.vista.gov.vn)",
    ],
  },
  {
    id: "nam-thuy-mi-luon",
    name: "Bệnh nấm thuỷ mi ở lươn",
    agent: "Nấm Saprolegnia, Achlya",
    group: "Nấm",
    species: ["luon"],
    severity: "Trung bình",
    summary: "Nấm mọc thành búi bông trắng tại vết thương, hay gặp khi nước lạnh và lươn bị xây xước.",
    symptoms: [
      "Búi sợi trắng như bông gòn trên thân, đầu hoặc đuôi",
      "Vùng nấm bám có vết loét bên dưới",
      "Lươn bơi yếu, bỏ ăn",
      "Chết rải rác",
    ],
    causes: [
      "Nhiệt độ thấp, mưa lạnh kéo dài",
      "Lươn bị xây xước",
      "Nước bẩn, nhiều chất hữu cơ",
    ],
    protocol: [
      "Vớt lươn bệnh, thay nước sạch.",
      "Tắm sát trùng theo hướng dẫn kỹ thuật (không dùng xanh malachite).",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Hạn chế xây xước",
      "Giữ nước sạch, che chắn khi trời lạnh",
      "Bổ sung vitamin C mùa lạnh",
    ],
    productIds: ["iodine-90", "vitamin-c-25"],
    sources: [
      "Tổng hợp bệnh lươn giống — tài liệu Trường ĐH An Giang (apps.agu.edu.vn)",
    ],
  },
  {
    id: "phu-dau-luon",
    name: "Bệnh phù đầu ở lươn",
    agent: "Vi khuẩn (Aeromonas spp.) kết hợp môi trường xấu",
    group: "Vi khuẩn",
    species: ["luon"],
    severity: "Nguy hiểm",
    summary: "Một trong các bệnh hay gặp nhất ở lươn giống: đầu sưng phù, lươn chết nhanh.",
    symptoms: [
      "Vùng đầu, hàm sưng to, căng bóng",
      "Miệng có thể xuất huyết đỏ",
      "Lươn ngóc đầu lên mặt nước, bơi yếu",
      "Chết rải rác rồi tăng nhanh",
    ],
    causes: [
      "Nước bẩn, thức ăn tươi sống ôi",
      "Mật độ dày",
      "Vi khuẩn Aeromonas",
    ],
    protocol: [
      "Thay nước, giảm thức ăn, vớt lươn chết.",
      "Gửi mẫu xét nghiệm trước khi dùng kháng sinh được phép.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Thức ăn tươi sạch, không dư",
      "Mật độ phù hợp, vệ sinh bể",
      "Bổ sung vitamin C, men tiêu hoá",
    ],
    productIds: ["vitamin-c-25", "men-tieu-hoa"],
    sources: [
      "Tổng hợp bệnh lươn giống — tài liệu Trường ĐH An Giang (apps.agu.edu.vn)",
    ],
  },
  {
    id: "trung-bam-da-nong-noc-ech",
    name: "Bệnh ký sinh trùng ngoài da ở nòng nọc, ếch giống (trùng bánh xe, trùng lông)",
    agent: "Ký sinh trùng Trichodina và các loài trùng lông",
    group: "Ký sinh trùng",
    species: ["ech"],
    severity: "Trung bình",
    summary: "Trùng bám da, mang nòng nọc làm nòng nọc nổi đầu, chậm biến thái và hao hụt cao.",
    symptoms: [
      "Nòng nọc nổi đầu, tụ thành đám ở mặt nước",
      "Da có lớp nhớt trắng đục",
      "Nòng nọc gầy, chậm mọc chân",
      "Hao hụt dần mỗi ngày",
    ],
    causes: [
      "Mật độ nòng nọc dày",
      "Nước bể bẩn, ít thay",
      "Thức ăn thừa",
    ],
    protocol: [
      "Thay nước sạch, giảm mật độ.",
      "Tắm hoặc xử lý nước theo hướng dẫn kỹ thuật, dùng thuốc diệt ký sinh được phép.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Thay nước thường xuyên",
      "Ương mật độ phù hợp",
      "Vệ sinh bể trước mỗi đợt",
    ],
    productIds: ["diet-ky-sinh", "men-vi-sinh-nuoc"],
    sources: [
      "Nghiên cứu ký sinh trùng và vi khuẩn trên ếch trương bụng tại Đồng Tháp (ctujsvn.ctu.edu.vn/article/view/4528)",
    ],
  },
  {
    id: "coi-xuong-ech",
    name: "Bệnh còi xương, cong xương sống ở ếch",
    agent: "Thiếu canxi, vitamin D, khoáng trong thức ăn",
    group: "Môi trường-dinh dưỡng",
    species: ["ech"],
    severity: "Trung bình",
    summary: "Ếch nuôi bằng thức ăn thiếu khoáng chậm lớn, xương mềm, chân yếu, cong cột sống.",
    symptoms: [
      "Chân sau yếu, nhảy kém, đi lết",
      "Cột sống cong, thân dị dạng",
      "Ếch gầy, đầu to so với thân",
      "Chậm lớn, không đều cỡ",
    ],
    causes: [
      "Thức ăn thiếu canxi, phốt pho, vitamin D",
      "Nuôi trong bóng râm hoàn toàn",
      "Mật độ quá dày",
    ],
    protocol: [
      "Bổ sung khoáng, vitamin vào thức ăn.",
      "Loại bỏ ếch dị dạng nặng.",
      "Kiểm tra lại công thức thức ăn với nhà cung cấp.",
    ],
    prevention: [
      "Dùng thức ăn công nghiệp đạt chất lượng",
      "Bổ sung khoáng định kỳ",
      "Có ánh sáng tự nhiên cho khu nuôi",
    ],
    productIds: ["khoang-an", "vitamin-c-25"],
    sources: [
      "Tài liệu kỹ thuật nuôi ếch thương phẩm — khuyến nông các tỉnh ĐBSCL",
    ],
  },
  {
    id: "ba-dau-lo-loet-ba-ba",
    name: "Bệnh bã đậu, lở loét ở ba ba",
    agent: "Vi khuẩn, nấm kết hợp môi trường bẩn",
    group: "Vi khuẩn",
    species: ["ba-ba"],
    severity: "Nguy hiểm",
    summary: "Bệnh hay gặp ở ba ba da trơn nuôi: vết loét xuất huyết hoặc kén trắng như bã đậu trên da và mai.",
    symptoms: [
      "Vết loét xuất huyết hoặc cục trắng như bã đậu ở đầu, cổ, chân, mép mai",
      "Mai mềm, lõm hoặc thối ở rìa",
      "Mắt đỏ xuất huyết, móng chân cụt",
      "Ba ba kém ăn, gầy yếu, chết",
    ],
    causes: [
      "Nước bể bẩn, đáy bùn ô nhiễm",
      "Ba ba cắn nhau, xây xước",
      "Mật độ dày, thức ăn ôi",
    ],
    protocol: [
      "Tách con bệnh, nuôi trong nước sạch.",
      "Rửa vết thương bằng dung dịch sát trùng loãng theo hướng dẫn thú y.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Giữ nước sạch, thay nước định kỳ",
      "Phân cỡ để tránh cắn nhau",
      "Có chỗ phơi nắng, nền sạch",
    ],
    productIds: ["iodine-90", "vitamin-c-25"],
    sources: [
      "Nghiên cứu bệnh bã đậu ở ba ba da trơn tại Nam Định (vjs.ac.vn/index.php/vjbt/article/download/15681/385083/411806)",
    ],
  },
  {
    id: "do-co-sung-co-ba-ba",
    name: "Bệnh đỏ cổ, sưng cổ ở ba ba",
    agent: "Vi khuẩn Aeromonas spp. (nghi ngờ), môi trường bẩn",
    group: "Vi khuẩn",
    species: ["ba-ba"],
    severity: "Rất nguy hiểm",
    summary: "Cổ ba ba sưng đỏ, xuất huyết, ba ba bỏ ăn và chết nhanh, hay gặp khi giao mùa.",
    symptoms: [
      "Cổ sưng to, da cổ đỏ, xuất huyết",
      "Mặt bụng có đốm đỏ",
      "Ba ba lờ đờ, bò lên bờ, không chịu xuống nước",
      "Chết nhanh trong vài ngày",
    ],
    causes: [
      "Thời tiết giao mùa, nhiệt độ thay đổi",
      "Nước bẩn, mật độ dày",
      "Thức ăn ôi thiu",
    ],
    protocol: [
      "Tách con bệnh, thay nước sạch.",
      "Gửi mẫu xét nghiệm trước khi dùng kháng sinh.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Vệ sinh ao, thay nước định kỳ",
      "Thức ăn tươi sạch",
      "Bổ sung vitamin C khi giao mùa",
    ],
    productIds: ["vitamin-c-25", "iodine-90"],
    sources: [
      "Hong Kong AFCD — Good Aquaculture Practices: Disease (GAP4)",
    ],
  },
  {
    id: "giun-dau-gai-ruot-ca-bop",
    name: "Bệnh giun đầu gai đường ruột ở cá bớp",
    agent: "Giun đầu gai Leptorhynchoides sp.",
    group: "Ký sinh trùng",
    species: ["ca-bop"],
    severity: "Trung bình",
    summary: "Giun đầu gai bám thành ruột cá bớp nuôi lồng với tỷ lệ nhiễm rất cao (tới 95%), làm cá chậm lớn, gầy.",
    symptoms: [
      "Cá gầy, chậm lớn dù ăn bình thường",
      "Bụng hơi chướng, phân bất thường",
      "Mổ thấy nhiều giun nhỏ bám chặt thành ruột",
      "Ruột viêm đỏ ở chỗ giun bám",
    ],
    causes: [
      "Cho ăn cá tạp sống mang ấu trùng",
      "Nuôi lâu ở cùng vùng nước",
      "Không tẩy giun định kỳ",
    ],
    protocol: [
      "Kiểm tra ruột cá chết/cá mẫu để xác định.",
      "Tẩy ký sinh đường ruột theo hướng dẫn thú y.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Hạn chế cá tạp tươi sống, ưu tiên thức ăn công nghiệp",
      "Kiểm tra ký sinh định kỳ",
      "Luân phiên vị trí lồng",
    ],
    productIds: ["diet-ky-sinh"],
    sources: [
      "Nghiên cứu ký sinh trùng trên cá bớp nuôi lồng tại Kiên Giang — Tạp chí Khoa học ĐH Cần Thơ 2017 (doaj.org/article/0e201f4e761d4ecbb4171af64d4d2d72)",
    ],
  },
  {
    id: "ngo-doc-hoa-chat-xu-ly-ao",
    name: "Ngộ độc, sốc do hoá chất xử lý ao quá liều",
    agent: "Quá liều chlorine, formalin, vôi, thuốc tím, BKC",
    group: "Môi trường",
    species: ["tom-the", "tom-su", "tom-cang-xanh", "ca-tra", "ca-ro-phi", "ca-dieu-hong", "ca-chep", "tram-co", "ca-loc", "cua-bien", "oc-buou", "ech", "luon"],
    severity: "Nguy hiểm",
    summary: "Dùng hoá chất sát trùng sai liều hoặc khi trời nắng gắt làm tôm cá sốc, ngạt, chết trong vài giờ sau khi xử lý.",
    symptoms: [
      "Tôm cá nổi đầu, bơi hỗn loạn ngay sau khi tạt hoá chất",
      "Mang tôm cá nhợt hoặc tổn thương",
      "Tảo chết đột ngột, nước đổi màu, oxy tụt",
      "Chết nhanh trong 2–12 giờ",
    ],
    causes: [
      "Tính sai thể tích ao, tạt quá liều",
      "Xử lý lúc nắng nóng hoặc khi oxy thấp",
      "Trộn nhiều hoá chất cùng lúc",
    ],
    protocol: [
      "Thay nước ngay nếu được, tăng sục khí tối đa.",
      "Ngưng cho ăn, ngưng mọi hoá chất khác.",
      "Sau khi ổn định, cấy lại men vi sinh.",
    ],
    prevention: [
      "Đo diện tích, độ sâu để tính đúng thể tích",
      "Xử lý vào sáng sớm hoặc chiều mát, chạy quạt khí",
      "Đọc kỹ nhãn, không trộn hoá chất tuỳ tiện",
    ],
    productIds: ["oxy-vien", "men-vi-sinh-nuoc", "vitamin-c-25"],
    sources: [
      "Hướng dẫn sử dụng hoá chất trong nuôi trồng thuỷ sản — Khuyến nông Quốc gia",
    ],
  },
  {
    id: "ky-sinh-duong-ruot-ba-ba",
    name: "Bệnh giun sán, ký sinh đường ruột ở ba ba",
    agent: "Giun tròn, nguyên sinh động vật đường ruột",
    group: "Ký sinh trùng",
    species: ["ba-ba"],
    severity: "Trung bình",
    summary: "Ký sinh đường ruột rất phổ biến ở ba ba, rùa nuôi; nhiễm nặng gây tiêu chảy, sụt cân.",
    symptoms: [
      "Ba ba gầy, mai lép dù vẫn ăn",
      "Phân lỏng, có nhớt",
      "Chậm lớn, không đều cỡ",
      "Có thể thấy giun trong phân",
    ],
    causes: [
      "Thức ăn tươi sống mang ấu trùng",
      "Ao nuôi lâu năm không cải tạo",
      "Mật độ dày",
    ],
    protocol: [
      "Tẩy giun theo hướng dẫn thú y.",
      "Vệ sinh ao, thay nước.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Cải tạo ao giữa các vụ",
      "Thức ăn sạch, nấu chín cá tạp nếu có thể",
      "Tẩy giun định kỳ",
    ],
    productIds: ["diet-ky-sinh"],
    sources: [
      "VCA Animal Hospitals — Common Diseases of Aquatic Turtles",
    ],
  },
  {
    id: "sung-mat-ho-hap-ba-ba",
    name: "Bệnh sưng mắt, viêm đường hô hấp ở ba ba",
    agent: "Thiếu vitamin A, nhiễm khuẩn khi nhiệt độ thấp",
    group: "Môi trường-dinh dưỡng",
    species: ["ba-ba"],
    severity: "Trung bình",
    summary: "Ba ba thiếu vitamin A hoặc bị lạnh dễ sưng mí mắt và viêm đường hô hấp, bỏ ăn, nổi nghiêng trên mặt nước.",
    symptoms: [
      "Mí mắt sưng húp, mắt nhắm không mở",
      "Chảy nước mũi, thở há miệng",
      "Bơi nghiêng hoặc nổi lệch một bên",
      "Bỏ ăn, lờ đờ",
    ],
    causes: [
      "Thức ăn thiếu vitamin A",
      "Nhiệt độ thấp, giao mùa",
      "Nước bẩn",
    ],
    protocol: [
      "Bổ sung vitamin vào thức ăn; giữ ấm khu nuôi.",
      "Tách con bệnh nặng, nhờ thú y khám.",
      "Cần cán bộ thú y thuỷ sản xác nhận trước khi dùng thuốc; chỉ dùng thuốc, hoá chất được phép lưu hành.",
    ],
    prevention: [
      "Thức ăn đa dạng, đủ vitamin",
      "Che chắn khi trời lạnh",
      "Giữ nước sạch",
    ],
    productIds: ["vitamin-c-25"],
    sources: [
      "VCA Animal Hospitals — Common Diseases of Aquatic Turtles",
      "MSD Veterinary Manual — Turtles",
    ],
  },
  {
    id: "chet-mua-man-thap-cua-bien",
    name: "Cua chết do độ mặn thấp và nắng nóng (sốc môi trường ở cua)",
    agent: "Độ mặn giảm đột ngột mùa mưa, nhiệt độ cao mùa nắng",
    group: "Môi trường",
    species: ["cua-bien"],
    severity: "Nguy hiểm",
    summary: "Cua nuôi ao chết nhiều vào mùa nắng nóng hoặc mùa mưa khi độ mặn xuống thấp; cua đang lột dễ rụng càng chân và chết.",
    symptoms: [
      "Cua bò lên bờ, bám cống, không xuống nước",
      "Cua lột xác dở dang, rụng càng, chân",
      "Cua yếu, phản xạ chậm sau mưa lớn",
      "Chết rải rác tăng sau đợt mưa hoặc nắng gắt",
    ],
    causes: [
      "Mưa lớn làm độ mặn giảm đột ngột",
      "Ao nông, nước nóng mùa khô",
      "Thiếu nơi trú ẩn khi lột xác",
    ],
    protocol: [
      "Tháo bớt nước mặt sau mưa, bổ sung nước mặn nếu được.",
      "Bón vôi, khoáng ổn định pH, kiềm.",
      "Tăng độ sâu nước, che mát một phần ao.",
    ],
    prevention: [
      "Giữ mực nước sâu, có mương bao",
      "Có nơi trú ẩn (ống, chà) cho cua lột",
      "Theo dõi độ mặn sau mưa",
    ],
    productIds: ["voi-dolomite", "khoang-tat"],
    sources: [
      "Nguyên lý và kỹ thuật nuôi cua biển — Trường ĐH Cần Thơ (sdmd2045.ctu.edu.vn)",
    ],
  },
];

export const products = [
  { id: "iodine-90", name: "Iodine 90", category: "Sát trùng nước", unit: "Chai 1 lít", price: 185000, dose: "1 lít / 1.500–2.000 m³ nước, tạt buổi tối", description: "Iodine phức hợp, diệt khuẩn, virus, nấm trong nước ao nuôi. Ít ảnh hưởng tảo và pH." },
  { id: "bkc-80", name: "BKC 80", category: "Sát trùng nước", unit: "Can 1 lít", price: 165000, dose: "1 lít / 2.000–3.000 m³ nước", description: "Benzalkonium chloride 80%, diệt khuẩn và nấm, làm sạch nước." },
  { id: "chlorine-70", name: "Chlorine 70%", category: "Sát trùng nước", unit: "Thùng 45 kg", price: 2150000, dose: "25–30 ppm xử lý ao trước khi thả hoặc khi tiêu huỷ", description: "Calcium hypochlorite dùng cải tạo ao, xử lý nước cấp và ao bệnh trước khi xả thải." },
  { id: "men-vi-sinh-nuoc", name: "BioClear — Vi sinh xử lý nước", category: "Vi sinh", unit: "Gói 1 kg", price: 320000, dose: "1 kg / 3.000–5.000 m³, định kỳ 5–7 ngày/lần", description: "Tổ hợp Bacillus phân huỷ hữu cơ, cạnh tranh với Vibrio, ổn định màu nước." },
  { id: "men-vi-sinh-day", name: "BioBottom — Vi sinh xử lý đáy", category: "Vi sinh", unit: "Gói 1 kg", price: 345000, dose: "1 kg / 2.500–3.500 m³, tạt vào khu vực đáy bẩn", description: "Phân giải bùn đáy, giảm khí độc NH₃, H₂S, NO₂." },
  { id: "men-tieu-hoa", name: "DigestPro — Men tiêu hoá", category: "Dinh dưỡng", unit: "Hộp 500 g", price: 210000, dose: "5–10 g / kg thức ăn", description: "Lactobacillus, Bacillus và enzyme tiêu hoá giúp đường ruột khoẻ, giảm phân trắng." },
  { id: "bo-gan-plus", name: "HepaCare — Bổ gan", category: "Dinh dưỡng", unit: "Chai 1 lít", price: 240000, dose: "3–5 ml / kg thức ăn", description: "Sorbitol, Methionine, Betaine hỗ trợ chức năng gan tuỵ, giải độc." },
  { id: "vitamin-c-25", name: "Vitamin C 25%", category: "Dinh dưỡng", unit: "Gói 1 kg", price: 175000, dose: "3–5 g / kg thức ăn", description: "Vitamin C bền nhiệt, tăng đề kháng, giảm sốc môi trường." },
  { id: "beta-glucan", name: "ImmunoGlucan", category: "Dinh dưỡng", unit: "Hộp 500 g", price: 390000, dose: "2–3 g / kg thức ăn", description: "Beta-glucan 1,3/1,6 từ nấm men, kích thích miễn dịch không đặc hiệu." },
  { id: "khoang-tat", name: "MineralMax — Khoáng tạt", category: "Khoáng chất", unit: "Bao 10 kg", price: 260000, dose: "1–2 kg / 1.000 m³, tạt ban đêm", description: "Ca, Mg, K cân đối, hỗ trợ lột xác, cứng vỏ, ổn định kiềm." },
  { id: "khoang-an", name: "MineralFeed — Khoáng ăn", category: "Khoáng chất", unit: "Chai 1 lít", price: 155000, dose: "3–5 ml / kg thức ăn", description: "Khoáng hữu cơ dạng nước, hấp thu nhanh, giúp vỏ cứng sau lột." },
  { id: "voi-dolomite", name: "Vôi Dolomite", category: "Khoáng chất", unit: "Bao 25 kg", price: 95000, dose: "10–20 kg / 1.000 m³ để nâng kiềm", description: "CaMg(CO₃)₂ nâng và ổn định kiềm, pH." },
  { id: "zeolite-hat", name: "Zeolite hạt", category: "Xử lý đáy", unit: "Bao 25 kg", price: 185000, dose: "10–20 kg / 1.000 m²", description: "Hấp thụ khí độc, lắng tụ chất lơ lửng, làm sạch đáy ao." },
  { id: "oxy-vien", name: "OxyTab — Oxy viên", category: "Xử lý đáy", unit: "Hộp 1 kg", price: 120000, dose: "1 kg / 2.000 m³ khi thiếu oxy cấp", description: "Sodium percarbonate giải phóng oxy nhanh, cứu tôm cá nổi đầu." },
  { id: "florfenicol-10", name: "Florfenicol 10%", category: "Thuốc thú y", unit: "Gói 1 kg", price: 480000, dose: "Theo kê đơn của cán bộ thú y", description: "Kháng sinh được phép dùng trong nuôi cá. Chỉ sử dụng theo chỉ định, tuân thủ thời gian ngưng thuốc." },
  { id: "diet-ky-sinh", name: "ParaClean — Diệt ký sinh", category: "Thuốc thú y", unit: "Chai 1 lít", price: 230000, dose: "1 lít / 2.000 m³ hoặc theo hướng dẫn", description: "Diệt trùng bánh xe, trùng quả dưa, sán lá ngoài da và mang." },
];

export const productById = Object.fromEntries(products.map((p) => [p.id, p]));
export const diseaseById = Object.fromEntries(diseases.map((d) => [d.id, d]));
