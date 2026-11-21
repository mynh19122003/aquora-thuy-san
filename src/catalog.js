// Danh mục bệnh và sản phẩm. Phác đồ điều trị được biên soạn sẵn (không do AI tự sinh)
// để đảm bảo khuyến nghị thuốc nhất quán và có kiểm soát. Nội dung cần được kỹ sư
// thuỷ sản / bác sĩ thú y của doanh nghiệp rà soát trước khi đưa vào vận hành.

export const SPECIES = {
  "tom-the": "Tôm thẻ chân trắng",
  "tom-su": "Tôm sú",
  "ca-tra": "Cá tra",
  "ca-ro-phi": "Cá rô phi",
  "ca-chep": "Cá chép",
  "tram-co": "Cá trắm cỏ",
  "ca-mu": "Cá mú",
  "ca-chem": "Cá chẽm (vược)",
  "ca-bop": "Cá bớp",
  "oc-buou": "Ốc bươu, ốc nhồi",
  "oc-huong": "Ốc hương",
  "ech": "Ếch",
};

// Nhóm lớn hiển thị trên web và app. Nhóm chưa có loài nào sẽ được bổ sung khi có nội dung chuyên môn.
export const GROUPS = [
  {
    id: "ca",
    name: "Cá",
    subgroups: [
      { id: "ca-nuoc-ngot", name: "Cá nước ngọt", species: ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co"] },
      { id: "ca-nuoc-man", name: "Cá biển, cá nước lợ", species: ["ca-mu", "ca-chem", "ca-bop"] },
    ],
  },
  { id: "tom", name: "Tôm", subgroups: [{ id: "tom", name: "Tôm", species: ["tom-the", "tom-su"] }] },
  { id: "oc", name: "Ốc", subgroups: [{ id: "oc", name: "Ốc", species: ["oc-buou", "oc-huong"] }] },
  { id: "ech", name: "Ếch", subgroups: [{ id: "ech", name: "Ếch", species: ["ech"] }] },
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
    agent: "Vi khuẩn Aeromonas hydrophila",
    group: "Vi khuẩn",
    species: ["ca-tra", "ca-ro-phi", "ca-chep", "tram-co"],
    severity: "Nguy hiểm",
    summary: "Xuất hiện các đốm đỏ, mảng xuất huyết trên thân, vây, quanh miệng và hậu môn.",
    symptoms: [
      "Đốm đỏ, mảng xuất huyết trên da, gốc vây, quanh miệng",
      "Hậu môn sưng đỏ, bụng chướng có dịch",
      "Mắt lồi, đục; vây rách",
    ],
    causes: ["Nước ô nhiễm hữu cơ", "Cá bị xây xát, sốc môi trường"],
    protocol: [
      "Sát trùng nước bằng BKC hoặc Iodine, 2 lần cách nhau 2 ngày.",
      "Dùng kháng sinh được phép theo kháng sinh đồ và hướng dẫn của thú y, 5–7 ngày.",
      "Bổ sung Vitamin C và Beta-glucan để phục hồi.",
    ],
    prevention: ["Hạn chế xây xát khi đánh bắt, vận chuyển", "Quản lý chất lượng nước ổn định"],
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
