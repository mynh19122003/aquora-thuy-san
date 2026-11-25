// Dinh dưỡng: bảng khẩu phần cho ăn theo loài và cỡ, cẩm nang dinh dưỡng.
//
// Bản gốc nằm trong file này. Chuyên gia sửa trong trang quản trị: bản sửa lưu ở kho dữ liệu (kind "feeding" cho
// bảng khẩu phần, "nutrition-guides" cho cẩm nang) và được ghép đè lên bản gốc, có hiệu lực ngay, không cần cập nhật app.
// Số liệu là mức tham khảo phổ biến; luôn ưu tiên hướng dẫn trên bao thức ăn và điều chỉnh theo sức ăn thực tế.
import { SPECIES } from "./catalog.js";
import { store } from "./store.js";

/**
 * Bảng khẩu phần. Mỗi mức: upTo = cỡ con tới (gam/con), rate = % khối lượng thân mỗi ngày, meals = số cữ/ngày,
 * feed = cỡ thức ăn, protein = độ đạm. temp = khoảng nhiệt độ ăn mạnh (°C). check = cách kiểm tra sức ăn.
 */
export const BASE_FEEDING = {
  "tom-the": {
    temp: [28, 32],
    molt: true,
    check: "Đặt sàng ăn (nhá) với 1–2% lượng thức ăn của cữ. Kiểm tra sau 2–2,5 giờ (tôm dưới 5 g), 1,5–2 giờ (5–15 g), 1 giờ (trên 15 g).",
    note: "Tháng đầu (tôm dưới 1 g) thường cho ăn theo bảng của nhà sản xuất tính theo số con thả; từ khi tôm đạt khoảng 1 g thì cân mẫu và tính theo khối lượng.",
    stages: [
      { upTo: 1, rate: 10, meals: 4, feed: "Số 0–1 (dạng bột, mảnh)", protein: "40–42%" },
      { upTo: 3, rate: 7, meals: 4, feed: "Số 1–2", protein: "40%" },
      { upTo: 5, rate: 5, meals: 4, feed: "Số 2", protein: "38–40%" },
      { upTo: 10, rate: 4, meals: 4, feed: "Số 3", protein: "38%" },
      { upTo: 15, rate: 3.2, meals: 4, feed: "Số 3–4", protein: "35–38%" },
      { upTo: 20, rate: 2.7, meals: 4, feed: "Số 4", protein: "35%" },
      { upTo: 9999, rate: 2.2, meals: 4, feed: "Số 4–5", protein: "35%" },
    ],
  },
  "tom-su": {
    temp: [28, 32],
    molt: true,
    check: "Đặt sàng ăn (nhá) với 1–2% lượng thức ăn của cữ. Kiểm tra sau 2–2,5 giờ (tôm nhỏ) đến 1–1,5 giờ (tôm lớn).",
    note: "Tôm sú ăn chậm và ăn ở đáy: rải đều quanh ao, tránh vùng đáy bẩn.",
    stages: [
      { upTo: 1, rate: 10, meals: 4, feed: "Số 0–1 (dạng bột, mảnh)", protein: "42%" },
      { upTo: 5, rate: 6, meals: 4, feed: "Số 1–2", protein: "40–42%" },
      { upTo: 10, rate: 4.5, meals: 4, feed: "Số 2–3", protein: "40%" },
      { upTo: 20, rate: 3.5, meals: 4, feed: "Số 3", protein: "38–40%" },
      { upTo: 30, rate: 2.8, meals: 4, feed: "Số 4", protein: "38%" },
      { upTo: 9999, rate: 2.2, meals: 4, feed: "Số 4–5", protein: "35–38%" },
    ],
  },
  "ca-tra": {
    temp: [26, 32],
    check: "Cá ăn hết thức ăn trong khoảng 15–20 phút là vừa. Còn thừa thì cữ sau giảm 10%.",
    note: "",
    stages: [
      { upTo: 20, rate: 7, meals: 3, feed: "Viên 1–2 mm", protein: "35–40%" },
      { upTo: 100, rate: 4.5, meals: 2, feed: "Viên 2–3 mm", protein: "30%" },
      { upTo: 300, rate: 3, meals: 2, feed: "Viên 3–5 mm", protein: "26–28%" },
      { upTo: 700, rate: 2.2, meals: 2, feed: "Viên 6–8 mm", protein: "22–26%" },
      { upTo: 99999, rate: 1.6, meals: 2, feed: "Viên 8–10 mm", protein: "22%" },
    ],
  },
  "ca-ro-phi": {
    temp: [26, 32],
    check: "Cá ăn hết thức ăn trong khoảng 15–20 phút là vừa. Còn thừa thì cữ sau giảm 10%.",
    note: "",
    stages: [
      { upTo: 10, rate: 9, meals: 4, feed: "Mảnh hoặc viên 1 mm", protein: "40%" },
      { upTo: 50, rate: 5.5, meals: 3, feed: "Viên 2 mm", protein: "32–35%" },
      { upTo: 150, rate: 3.5, meals: 3, feed: "Viên 3 mm", protein: "28–30%" },
      { upTo: 300, rate: 2.5, meals: 2, feed: "Viên 4 mm", protein: "25–28%" },
      { upTo: 99999, rate: 1.8, meals: 2, feed: "Viên 4–6 mm", protein: "25%" },
    ],
  },
  "ca-chep": {
    temp: [22, 30],
    check: "Cá ăn hết thức ăn trong khoảng 20–30 phút là vừa. Còn thừa thì cữ sau giảm 10%.",
    note: "",
    stages: [
      { upTo: 20, rate: 6, meals: 3, feed: "Viên 1–2 mm", protein: "35%" },
      { upTo: 100, rate: 4, meals: 3, feed: "Viên 2–3 mm", protein: "30%" },
      { upTo: 300, rate: 3, meals: 2, feed: "Viên 3–4 mm", protein: "28%" },
      { upTo: 99999, rate: 2, meals: 2, feed: "Viên 4–6 mm", protein: "25%" },
    ],
  },
  "tram-co": {
    temp: [22, 30],
    check: "Cá ăn hết thức ăn viên trong khoảng 20–30 phút, cỏ hết trong ngày là vừa. Vớt cỏ thừa, úa.",
    note: "Ngoài thức ăn viên, cho ăn thêm cỏ, lá tươi, non, sạch khoảng 20–30% khối lượng cá mỗi ngày (bảng dưới chỉ tính thức ăn viên).",
    stages: [
      { upTo: 50, rate: 5, meals: 3, feed: "Viên 2 mm", protein: "30%" },
      { upTo: 300, rate: 3, meals: 2, feed: "Viên 3–4 mm", protein: "25–28%" },
      { upTo: 99999, rate: 2, meals: 2, feed: "Viên 4–6 mm", protein: "22–25%" },
    ],
  },
  "ca-chem": {
    temp: [26, 32],
    check: "Rải chậm, ngừng khi cá không còn lên đớp mồi. Cá chẽm ăn mồi đang rơi, ít ăn mồi chìm dưới đáy.",
    note: "Nếu dùng cá tạp: lượng gấp khoảng 3–4 lần thức ăn viên, cá tạp phải tươi, rửa sạch, cắt vừa miệng cá.",
    stages: [
      { upTo: 10, rate: 8, meals: 4, feed: "Viên 1–1,5 mm", protein: "45–50%" },
      { upTo: 50, rate: 5, meals: 3, feed: "Viên 2–3 mm", protein: "45%" },
      { upTo: 200, rate: 3, meals: 2, feed: "Viên 4–6 mm", protein: "42–45%" },
      { upTo: 500, rate: 2, meals: 2, feed: "Viên 6–8 mm", protein: "40–42%" },
      { upTo: 99999, rate: 1.5, meals: 1, feed: "Viên 8–10 mm", protein: "40%" },
    ],
  },
  "ca-mu": {
    temp: [26, 30],
    check: "Rải chậm, ngừng khi cá không còn lên đớp mồi.",
    note: "Nếu dùng cá tạp: lượng gấp khoảng 3–4 lần thức ăn viên, cá tạp phải tươi.",
    stages: [
      { upTo: 20, rate: 6, meals: 3, feed: "Viên 2 mm", protein: "48–50%" },
      { upTo: 100, rate: 4, meals: 2, feed: "Viên 3–4 mm", protein: "45%" },
      { upTo: 400, rate: 2.5, meals: 2, feed: "Viên 6 mm", protein: "42–45%" },
      { upTo: 99999, rate: 1.5, meals: 1, feed: "Viên 8–10 mm", protein: "40–42%" },
    ],
  },
  "ca-bop": {
    temp: [27, 31],
    check: "Rải chậm, ngừng khi cá không còn lên đớp mồi.",
    note: "Nếu dùng cá tạp: lượng gấp khoảng 3–4 lần thức ăn viên, cá tạp phải tươi.",
    stages: [
      { upTo: 50, rate: 7, meals: 3, feed: "Viên 3 mm", protein: "45–50%" },
      { upTo: 500, rate: 4, meals: 2, feed: "Viên 5–6 mm", protein: "45%" },
      { upTo: 2000, rate: 2.5, meals: 2, feed: "Viên 8–10 mm", protein: "42%" },
      { upTo: 99999, rate: 1.5, meals: 1, feed: "Viên 10–12 mm", protein: "40%" },
    ],
  },
  ech: {
    temp: [25, 30],
    check: "Ếch ăn hết trong khoảng 30 phút là vừa. Dọn thức ăn thừa trên sàn ăn.",
    note: "Ếch chỉ ăn mồi nổi hoặc mồi động: dùng thức ăn viên nổi, rải vào sàn ăn.",
    stages: [
      { upTo: 20, rate: 8, meals: 3, feed: "Viên nổi 1–2 mm", protein: "40%" },
      { upTo: 100, rate: 5, meals: 2, feed: "Viên nổi 3 mm", protein: "35%" },
      { upTo: 99999, rate: 3, meals: 2, feed: "Viên nổi 4–6 mm", protein: "30–32%" },
    ],
  },
};

export const BASE_GUIDES = [
  {
    id: "nguyen-tac-cho-an",
    title: "Nguyên tắc 4 đúng khi cho ăn",
    species: [],
    summary: "Cho ăn đúng chất lượng, đúng số lượng, đúng giờ, đúng chỗ giúp vật nuôi lớn nhanh, ít bệnh và giảm chi phí.",
    points: [
      "Đúng chất lượng: thức ăn còn hạn, không ẩm mốc, đúng cỡ viên và độ đạm theo cỡ con.",
      "Đúng số lượng: tính theo % khối lượng đàn, cân mẫu 7–10 ngày một lần để cập nhật cỡ con.",
      "Đúng giờ: chia đều các cữ trong ngày, giữ giờ cố định. Cữ sáng cho ăn sau khi trời sáng hẳn, oxy đã tăng.",
      "Đúng chỗ: rải đều nơi sạch, thông thoáng; với tôm tránh vùng đáy bẩn ở giữa ao.",
      "Luôn theo dõi sức ăn thực tế (sàng ăn, thời gian ăn hết) để tăng giảm, không áp dụng máy móc theo bảng.",
    ],
    images: [],
  },
  {
    id: "kiem-tra-sang-an",
    title: "Kiểm tra sàng ăn (nhá) cho tôm",
    species: ["tom-the", "tom-su"],
    summary: "Sàng ăn cho biết tôm ăn hết hay còn dư, để chỉnh lượng cho cữ sau.",
    points: [
      "Mỗi ao 1.000–2.000 m² đặt 2–4 sàng ăn, cách bờ 2–3 m, ở chỗ đáy sạch.",
      "Cho vào sàng 1–2% lượng thức ăn của cữ.",
      "Kiểm tra sau 2–2,5 giờ khi tôm nhỏ, 1–1,5 giờ khi tôm lớn.",
      "Sàng sạch thức ăn: cữ sau tăng khoảng 5%.",
      "Còn dưới 10% thức ăn: giữ nguyên.",
      "Còn trên 10%: cữ sau giảm 10–20%, kiểm tra tôm có lột xác, bệnh hay môi trường xấu không.",
      "Quan sát thêm ruột tôm: ruột đầy, liền là tôm ăn tốt.",
    ],
    images: [],
  },
  {
    id: "giam-an-khi-moi-truong-xau",
    title: "Giảm ăn khi thời tiết, môi trường thay đổi",
    species: [],
    summary: "Khi nước lạnh, quá nóng, thiếu oxy hay trời mưa, vật nuôi ăn kém; cho ăn như bình thường sẽ dư thừa, làm bẩn đáy và sinh khí độc.",
    points: [
      "Mưa lớn, trời âm u kéo dài: giảm 20–30% lượng ăn, tăng sục khí.",
      "Nhiệt độ thấp hơn khoảng ăn mạnh: giảm 30%; thấp hơn 4°C trở lên: giảm 50%.",
      "Nhiệt độ cao hơn khoảng ăn mạnh: giảm 20%; cao hơn 2°C trở lên: giảm 40%, cho ăn vào lúc mát.",
      "Oxy hoà tan dưới 4 mg/L: giảm 30%. Dưới 3 mg/L: ngưng cho ăn, sục khí ngay.",
      "Tôm lột xác đồng loạt: giảm 20% trong 1–2 ngày, bổ sung khoáng.",
      "Môi trường ổn định trở lại thì tăng dần 10% mỗi cữ, không tăng đột ngột.",
    ],
    images: [],
  },
  {
    id: "bo-sung-vitamin-khoang-men",
    title: "Bổ sung vitamin C, khoáng và men tiêu hoá",
    species: [],
    summary: "Chất bổ sung giúp tăng sức đề kháng và tiêu hoá tốt hơn, nhất là lúc giao mùa, sau khi xử lý thuốc hoặc khi vật nuôi bị stress.",
    points: [
      "Trộn vào thức ăn, áo thêm một lớp chất kết dính (dầu mực hoặc chất kết dính chuyên dùng), để khô 15–30 phút rồi mới cho ăn.",
      "Vitamin C: dùng định kỳ, tăng liều lúc thời tiết thay đổi, sau khi thay nước, sau khi dùng thuốc.",
      "Men tiêu hoá: giúp hấp thu thức ăn, giảm phân trắng, nên dùng thường xuyên.",
      "Khoáng: tôm cần khoáng để lột xác và cứng vỏ, nhất là ao độ mặn thấp.",
      "Bổ gan: dùng khi cho ăn lượng lớn kéo dài hoặc sau đợt dùng thuốc.",
      "Dùng đúng liều trên nhãn sản phẩm, không trộn nhiều loại khi chưa hỏi kỹ thuật viên.",
    ],
    images: [],
  },
  {
    id: "cho-an-khi-benh",
    title: "Cho ăn khi tôm, cá bị bệnh",
    species: [],
    summary: "Vật nuôi bệnh ăn kém; cho ăn dư làm bệnh nặng thêm vì đáy bẩn và thiếu oxy.",
    points: [
      "Giảm 30–50% lượng ăn theo phác đồ của bệnh, có bệnh cần ngưng ăn 1–2 ngày (xem thư viện bệnh).",
      "Ưu tiên thức ăn mới, chất lượng tốt; trộn men tiêu hoá, vitamin C, bổ gan.",
      "Thuốc trộn vào thức ăn chỉ dùng theo hướng dẫn của kỹ thuật viên, đủ liều, đủ ngày.",
      "Theo dõi sức ăn mỗi cữ; ăn lại bình thường thì tăng dần 10% mỗi ngày.",
    ],
    images: [],
  },
  {
    id: "bao-quan-thuc-an",
    title: "Bảo quản thức ăn",
    species: [],
    summary: "Thức ăn hỏng, mốc mất chất dinh dưỡng và có thể gây bệnh gan, tụy.",
    points: [
      "Để nơi khô, thoáng, có kệ kê cách nền và tường 20–30 cm, tránh nắng chiếu trực tiếp.",
      "Dùng hết trong khoảng 1–3 tháng kể từ ngày sản xuất; nhập trước dùng trước.",
      "Bao đã mở thì buộc kín, dùng hết trong vài ngày.",
      "Bỏ thức ăn bị mốc, vón cục, có mùi lạ; không cho ăn để \"tận dụng\".",
      "Đậy kín, phòng chuột, gián.",
    ],
    images: [],
  },
  {
    id: "he-so-thuc-an-fcr",
    title: "Hệ số thức ăn (FCR) và cách giảm",
    species: [],
    summary: "FCR = tổng lượng thức ăn đã dùng ÷ khối lượng vật nuôi tăng thêm. FCR càng thấp càng tiết kiệm.",
    points: [
      "Ví dụ: cho ăn 1.300 kg thức ăn, thu 1.000 kg tôm thì FCR khoảng 1,3.",
      "Ghi lượng thức ăn mỗi ngày (mục Ao của tôi trong app) để biết FCR thực tế.",
      "Cân mẫu định kỳ, tính lại lượng ăn theo cỡ con và tỉ lệ sống, tránh cho ăn theo thói quen.",
      "Giữ môi trường ổn định, đủ oxy: vật nuôi tiêu hoá tốt hơn.",
      "Dùng sàng ăn hoặc quan sát thời gian ăn hết để không cho ăn dư.",
      "Mức FCR tham khảo: tôm thẻ khoảng 1,1–1,4; cá tra khoảng 1,4–1,7; cá rô phi khoảng 1,3–1,6.",
    ],
    images: [],
  },
];

const TEXT = { title: 120, summary: 1000 };
const MAX_STAGES = 12;

// Bộ nhớ đệm ngắn như thư viện bệnh (nhiều phiên bản máy chủ chạy song song trên Vercel).
let cache = null;
const TTL_MS = 15_000;
const invalidate = () => (cache = null);

const slug = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);

const cleanList = (v) =>
  (Array.isArray(v) ? v : String(v || "").split("\n"))
    .map((x) => String(x).replace(/\s+/g, " ").trim().slice(0, 400))
    .filter(Boolean)
    .slice(0, 20);

const cleanImages = (v) =>
  (Array.isArray(v) ? v : [])
    .filter((x) => x && /^m-[a-f0-9]{16}\.(jpg|png|webp)$/.test(x.file))
    .map((x) => ({ file: x.file, caption: String(x.caption || "").trim().slice(0, 120) }))
    .slice(0, 8);

/** Dinh dưỡng hiện hành: bảng khẩu phần và cẩm nang đã ghép bản sửa của chuyên gia. */
export async function getNutrition({ includeHidden = false } = {}) {
  if (!cache || cache.at < Date.now() - TTL_MS) {
    let feedEdits = [], guideEdits = [];
    try {
      [feedEdits, guideEdits] = await Promise.all([store.list("feeding"), store.list("nutrition-guides")]);
    } catch (err) {
      console.error("Không đọc được bản sửa dinh dưỡng:", err.message);
    }
    const feeding = Object.fromEntries(Object.entries(BASE_FEEDING).map(([k, v]) => [k, { ...v }]));
    for (const e of feedEdits) if (SPECIES[e.id]) feeding[e.id] = { ...(feeding[e.id] || {}), ...e };
    const byId = new Map(guideEdits.map((g) => [g.id, g]));
    const guides = BASE_GUIDES.map((g) => ({ ...g, ...(byId.get(g.id) || {}), builtIn: true }));
    for (const g of guideEdits) if (!BASE_GUIDES.some((b) => b.id === g.id)) guides.push({ ...g, builtIn: false });
    cache = { at: Date.now(), feeding, guides };
  }
  return {
    feeding: cache.feeding,
    guides: includeHidden ? cache.guides : cache.guides.filter((g) => !g.hidden),
  };
}

const stripInternal = ({ updatedBy, updatedAt, createdAt, builtIn, hidden, id, ...rest }) => rest;

/** Phần gửi cho app: bỏ trường nội bộ. */
export async function publicNutrition() {
  const n = await getNutrition();
  return {
    feeding: Object.fromEntries(Object.entries(n.feeding).map(([k, v]) => [k, stripInternal(v)])),
    guides: n.guides.map(({ updatedBy, updatedAt, createdAt, builtIn, hidden, ...g }) => g),
  };
}

/**
 * Bảng khẩu phần từ form quản trị. Mỗi dòng: "cỡ tới (g) | % thân trọng/ngày | số cữ | cỡ thức ăn | độ đạm".
 * Nhận cả mảng đối tượng (từ API) lẫn chuỗi nhiều dòng (từ ô nhập).
 */
export function parseStages(input) {
  const rows = Array.isArray(input)
    ? input
    : String(input || "")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => {
          const [upTo, rate, meals, feed = "", protein = ""] = l.split("|").map((x) => x.trim());
          return { upTo, rate, meals, feed, protein };
        });
  const num = (x) => Number(String(x ?? "").replace(",", "."));
  const stages = [];
  for (const [i, r] of rows.entries()) {
    const s = {
      upTo: num(r.upTo),
      rate: num(r.rate),
      meals: Math.round(num(r.meals)),
      feed: String(r.feed || "").trim().slice(0, 60),
      protein: String(r.protein || "").trim().slice(0, 30),
    };
    if (!(s.upTo > 0) || !(s.rate > 0 && s.rate <= 30) || !(s.meals >= 1 && s.meals <= 8))
      return { error: `Dòng ${i + 1}: cần cỡ con > 0, % thân trọng từ 0 đến 30, số cữ từ 1 đến 8.` };
    if (stages.length && s.upTo <= stages.at(-1).upTo) return { error: `Dòng ${i + 1}: cỡ con phải tăng dần.` };
    stages.push(s);
  }
  if (!stages.length) return { error: "Nhập ít nhất một dòng." };
  if (stages.length > MAX_STAGES) return { error: `Tối đa ${MAX_STAGES} dòng.` };
  return { stages };
}

export async function saveFeeding(speciesId, input, actor) {
  if (!SPECIES[speciesId]) return { error: "Loài không hợp lệ." };
  const { error, stages } = parseStages(input?.stages);
  if (error) return { error };
  const t0 = Number(input?.temp?.[0]), t1 = Number(input?.temp?.[1]);
  if (!(t0 >= 5 && t1 <= 40 && t0 < t1)) return { error: "Khoảng nhiệt độ ăn mạnh không hợp lệ." };
  const record = {
    id: speciesId,
    temp: [t0, t1],
    molt: Boolean(input?.molt),
    check: String(input?.check || "").trim().slice(0, 500),
    note: String(input?.note || "").trim().slice(0, 500),
    stages,
    updatedAt: new Date().toISOString(),
    updatedBy: String(actor || "").slice(0, 80),
  };
  const found = await store.update("feeding", speciesId, (x) => Object.assign(x, record));
  if (!found) await store.add("feeding", { ...record, createdAt: record.updatedAt });
  invalidate();
  return { ok: true };
}

export async function saveGuide(id, input, actor) {
  const n = await getNutrition({ includeHidden: true });
  const existing = n.guides.find((g) => g.id === id);
  const v = {
    title: String(input?.title || "").trim().slice(0, TEXT.title),
    summary: String(input?.summary || "").trim().slice(0, TEXT.summary),
    points: cleanList(input?.points),
    species: (Array.isArray(input?.species) ? input.species : []).filter((s) => SPECIES[s]),
    images: cleanImages(input?.images),
    hidden: Boolean(input?.hidden),
  };
  if (v.title.length < 3) return { error: "Tiêu đề quá ngắn." };
  if (!v.points.length) return { error: "Nhập ít nhất một ý (mỗi dòng một ý)." };
  const now = new Date().toISOString();
  const record = { ...v, updatedAt: now, updatedBy: String(actor || "").slice(0, 80) };
  if (!existing) {
    record.id = slug(v.title);
    if (!record.id) return { error: "Tiêu đề không hợp lệ." };
    if (n.guides.some((g) => g.id === record.id)) return { error: "Đã có bài trùng tiêu đề. Đổi tiêu đề khác." };
    await store.add("nutrition-guides", { ...record, createdAt: now });
  } else {
    record.id = id;
    const found = await store.update("nutrition-guides", id, (x) => Object.assign(x, record));
    if (!found) await store.add("nutrition-guides", { ...record, createdAt: now });
  }
  invalidate();
  return { id: record.id };
}

/** Nội dung dinh dưỡng đưa vào lời nhắc AI khi người nuôi hỏi (chỉ phần liên quan tới loài, có giới hạn độ dài). */
export function nutritionContext({ feeding, guides }, speciesId) {
  const f = feeding[speciesId];
  const table = f
    ? `Bảng khẩu phần tham khảo cho ${SPECIES[speciesId]} (cỡ tới g/con: % khối lượng thân/ngày, số cữ, cỡ thức ăn, độ đạm):\n` +
      f.stages.map((s) => `- tới ${s.upTo} g: ${s.rate}%/ngày, ${s.meals} cữ, ${s.feed}, đạm ${s.protein}`).join("\n") +
      `\nNhiệt độ ăn mạnh: ${f.temp[0]}–${f.temp[1]}°C. Kiểm tra sức ăn: ${f.check}${f.note ? `\nLưu ý: ${f.note}` : ""}`
    : "Chưa có bảng khẩu phần cho loài này.";
  const rel = guides.filter((g) => !g.species.length || g.species.includes(speciesId));
  const text = rel.map((g) => `## ${g.title}\n${g.summary}\n${g.points.map((p) => `- ${p}`).join("\n")}`).join("\n\n");
  return `${table}\n\n# Cẩm nang dinh dưỡng\n${text}`.slice(0, 12_000);
}
