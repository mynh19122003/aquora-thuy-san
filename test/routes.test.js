// Gọi qua HTTP từng nhóm route (AI ở chế độ demo, dữ liệu ở thư mục tạm), để chắc tách route không làm đổi hành vi.
import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aquora-routes-"));
process.env.AQUORA_DATA_DIR = dir;
process.env.ADMIN_PASSWORD = "mat-khau-chung-routes";
// Đặt rỗng (không xoá): dotenv không ghi đè biến đã có, nên test không dùng khoá AI thật trong .env.
// MONGODB_URI: giữ nếu test/mongo/* đã đặt (chạy với MongoDB thử), không thì để trống để KHÔNG ghi vào
// cơ sở dữ liệu chạy trên máy ghi trong .env.
process.env.MONGODB_URI ??= "";
for (const k of ["GEMINI_API_KEY", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "ANTHROPIC_PROFILE", "AI_PROVIDER"])
  process.env[k] = "";
const { default: app } = await import("../server.js");
const { store } = await import("../src/store.js");
const { lastTestCode } = await import("../src/otp.js");

let server, base, admin, user;
before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => {
  server.close();
  fs.rmSync(dir, { recursive: true, force: true });
});

/** Đăng ký qua HTTP: xin mã OTP (chế độ thử, đọc mã trong bộ nhớ) rồi đăng ký. */
const registerUser = async (body) => {
  await call("POST", "/api/auth/otp", { body: { phone: body.phone, purpose: "register" } });
  return call("POST", "/api/auth/register", { body: { ...body, otp: lastTestCode("register", body.phone) } });
};
const call = async (method, url, { body, token, form } = {}) => {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body) headers["Content-Type"] = "application/json";
  const r = await fetch(base + url, { method, headers, body: form || (body ? JSON.stringify(body) : undefined) });
  const type = r.headers.get("content-type") || "";
  return { status: r.status, type, d: type.includes("json") ? await r.json() : await r.arrayBuffer() };
};
// Ảnh PNG 1×1 hợp lệ.
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");
const imageForm = (fields) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.append(k, v);
  f.append("image", new Blob([png], { type: "image/png" }), "a.png");
  return f;
};

test("công khai: health, catalog, trang tĩnh", async () => {
  const h = await call("GET", "/api/health");
  assert.equal(h.status, 200);
  assert.equal(h.d.ok, true);
  const c = await call("GET", "/api/catalog");
  assert.ok(c.d.diseases.length > 5 && c.d.species["tom-the"] && c.d.nutrition.guides.length);
  assert.equal(c.d.species["tom-hum-bong"], "Tôm hùm bông");
  assert.equal(c.d.species["ba-ba"], "Ba ba");
  assert.equal(c.d.species["ghe-xanh"], "Ghẹ xanh");
  assert.equal(c.d.species["bao-ngu"], "Bào ngư");
  const shellfish = c.d.groups.find((g) => g.id === "nhuyen-the");
  assert.deepEqual(shellfish.subgroups.flatMap((s) => s.species), ["ngheu-so", "hau", "tu-hai", "so-diep", "vem-xanh", "bao-ngu"]);
  const lobsterDisease = c.d.diseases.find((d) => d.id === "benh-sua-tom-hum-bong");
  assert.deepEqual(lobsterDisease.species, ["tom-hum-bong"]);
  assert.ok(lobsterDisease.sources.length > 0);
  assert.equal(c.d.features.shop, false);
  assert.equal((await fetch(`${base}/admin.html`)).status, 200);
  assert.equal((await call("GET", "/api/media/khong-co.jpg")).status, 404);
});

test("health cho biết khi OTP đang chạy chế độ giả lập", async () => {
  const prior = process.env.OTP_PROVIDER;
  process.env.OTP_PROVIDER = "demo";
  try {
    const h = await call("GET", "/api/health");
    assert.equal(h.status, 200);
    assert.equal(h.d.otp, "demo");
  } finally {
    if (prior === undefined) delete process.env.OTP_PROVIDER;
    else process.env.OTP_PROVIDER = prior;
  }
});

test("đăng ký, chẩn đoán có ảnh khi đăng nhập, xem ca và ảnh của mình", async () => {
  const reg = await registerUser({ phone: "0977000111", password: "nguoinuoi1", name: "Anh Ba" });
  assert.equal(reg.status, 200);
  user = reg.d.token;
  assert.equal((await call("POST", "/api/diagnose", { form: imageForm({ phone: "123" }) })).status, 400, "số điện thoại sai");
  const dg = await call("POST", "/api/diagnose", {
    token: user,
    form: imageForm({ phone: "0977000111", species: "tom-the", description: "Tôm bỏ ăn, gan tuỵ nhạt màu", region: "Cà Mau", trainConsent: "1" }),
  });
  assert.equal(dg.status, 200, JSON.stringify(dg.d));
  assert.ok(dg.d.id && dg.d.result.disease_id);
  const water = await call("POST", "/api/water/diagnose", { token: user, form: imageForm({ phone: "0977000111", species: "tom-the" }) });
  assert.equal(water.status, 200);
  const cases = await call("GET", "/api/me/cases", { token: user });
  assert.equal(cases.d.length, 2);
  const img = cases.d.find((x) => x.image).image;
  const mine = await call("GET", img, { token: user });
  assert.equal(mine.status, 200);
  assert.match(mine.type, /image\/jpeg/, "ảnh được chuẩn hoá về JPEG");
  assert.equal((await call("GET", img)).status, 401, "chưa đăng nhập");
});

test("Ảnh của tôi: AI không xác định được bệnh thì hiện câu tiếng Việt, không hiện mã unknown", async () => {
  const reg = await registerUser({ phone: "0977000999", password: "nguoinuoi9" });
  const me = await store.findOne("users", { phone: "0977000999" });
  for (const id of ["unknown", "healthy"])
    await store.add("leads", { id: `t-${id}`, type: "benh", userId: me.id, phone: "0977000999", diagnosis: { disease_id: id, confidence: 0 } });
  const names = (await call("GET", "/api/me/cases", { token: reg.d.token })).d.map((c) => c.ai?.name);
  assert.deepEqual(names.sort(), ["Chưa thấy dấu hiệu bệnh", "Chưa xác định được bệnh"]);
  for (const id of ["t-unknown", "t-healthy"]) await store.remove("leads", id);
});

test("yêu cầu chuyên gia và đặt hàng (giá tính lại ở máy chủ)", async () => {
  assert.equal((await call("POST", "/api/contact", { body: { phone: "0977000222", message: "Gọi giúp", caseId: "abc" } })).status, 200);
  const cat = await call("GET", "/api/catalog");
  const p = cat.d.products[0];
  const order = { name: "Chị Tư", phone: "0977000333", address: "Bến Tre", items: [{ id: p.id, qty: 2, price: 1 }] };
  assert.equal((await call("POST", "/api/orders", { body: order })).status, 403, "cửa hàng tắt thì không nhận đơn");
  process.env.FEATURE_SHOP = "true";
  const o = await call("POST", "/api/orders", {
    body: { name: "Chị Tư", phone: "0977000333", address: "Bến Tre", items: [{ id: p.id, qty: 2, price: 1 }] },
  });
  assert.equal(o.status, 200);
  assert.equal(o.d.order.subtotal, p.price * 2);
  assert.equal((await call("POST", "/api/orders", { body: { name: "A", phone: "0977000333", address: "B", items: [] } })).status, 400);
  assert.equal((await call("POST", "/api/orders", { body: { ...order, items: [null, 5] } })).status, 400, "dữ liệu lạ không làm lỗi máy chủ");
  delete process.env.FEATURE_SHOP;
});

test("quản trị: danh sách ca, đổi trạng thái, xét nghiệm, kho dữ liệu, CSV, ảnh khách", async () => {
  const setup = await call("POST", "/api/admin/setup", {
    body: { key: "mat-khau-chung-routes", phone: "0909000999", password: "quantri-123", name: "Kỹ sư Hà" },
  });
  assert.equal(setup.status, 200);
  admin = setup.d.token;
  assert.equal((await call("GET", "/api/admin/leads")).status, 401);
  const leads = await call("GET", "/api/admin/leads", { token: admin });
  assert.equal(leads.d.length, 3);
  const dg = leads.d.find((l) => l.type === "chan-doan");
  assert.equal((await call("PATCH", `/api/admin/leads/${dg.id}`, { token: admin, body: { status: "da-lien-he", note: "Đã gọi" } })).status, 200);
  assert.equal((await call("PATCH", `/api/admin/khac/${dg.id}`, { token: admin, body: { status: "x" } })).status, 404);
  const lab = await call("POST", `/api/admin/leads/${dg.id}/lab`, {
    token: admin,
    body: { label: "khac", labelText: "Thiếu khoáng", method: "Soi tươi", addToDataset: true },
  });
  assert.equal(lab.status, 200, JSON.stringify(lab.d));
  const ds = await call("GET", "/api/admin/dataset", { token: admin });
  assert.equal(ds.d.length, 1);
  assert.equal(ds.d[0].confirmedBy, "Kỹ sư Hà (0909000999)");
  assert.equal(ds.d[0].file, `images/khac/${dg.id}-1.jpg`, "ảnh xếp theo thư mục nhãn");
  const csv = await fetch(`${base}/api/admin/dataset.csv`, { headers: { Authorization: `Bearer ${admin}` } });
  const csvText = await csv.text();
  assert.match(csvText, /Thiếu khoáng/);
  assert.ok(!csvText.includes("0977000111"), "kho dữ liệu không có số điện thoại");
  // Tải cả bộ (zip): ảnh + labels.csv, mở được bằng công cụ giải nén thường.
  const zipRes = await fetch(`${base}/api/admin/dataset.zip`, { headers: { Authorization: `Bearer ${admin}` } });
  assert.equal(zipRes.status, 200);
  assert.equal(zipRes.headers.get("content-type"), "application/zip");
  const zipBuf = Buffer.from(await zipRes.arrayBuffer());
  const zipFile = path.join(dir, "ds.zip");
  fs.writeFileSync(zipFile, zipBuf);
  const { execFileSync } = await import("node:child_process");
  const listing = execFileSync("unzip", ["-l", zipFile]).toString();
  assert.match(listing, new RegExp(`images/khac/${dg.id}-1\\.jpg`));
  assert.match(listing, /labels\.csv/);
  assert.match(execFileSync("unzip", ["-t", zipFile]).toString(), /No errors detected/);
  assert.equal((await fetch(`${base}/api/admin/dataset.zip`)).status, 401);
  const acc = await call("GET", "/api/admin/ai-accuracy", { token: admin });
  assert.equal(acc.d.total.n, 0, "test chạy AI chế độ thử: kết quả demo không tính vào độ chính xác");
  const up = await call("GET", `/api/admin/uploads/${dg.image}`, { token: admin });
  assert.equal(up.status, 200);
  const lead = (await store.list("leads")).find((l) => l.id === dg.id);
  assert.deepEqual(
    lead.log.map((e) => e.action),
    ["ket-qua-ai", "trang-thai", "ghi-chu", "ket-qua-xet-nghiem", "vao-kho-du-lieu"]
  );
  // Người nuôi không đánh dấu đồng ý: lưu kết quả xét nghiệm nhưng ảnh không vào kho, có cảnh báo.
  const nc = await call("POST", "/api/diagnose", {
    form: imageForm({ phone: "0977000555", species: "tom-the", description: "Tôm đỏ thân, bơi lờ đờ" }),
  });
  const noConsent = await call("POST", `/api/admin/leads/${nc.d.id}/lab`, {
    token: admin,
    body: { label: "khac", labelText: "Môi trường", addToDataset: true },
  });
  assert.equal(noConsent.status, 200);
  assert.match(noConsent.d.warning, /chưa đồng ý/);
  assert.equal((await call("GET", "/api/admin/dataset", { token: admin })).d.length, 1, "ca không đồng ý không vào kho");
  assert.equal((await call("GET", "/api/admin/orders", { token: admin })).d.length, 1);
  const myCases = await call("GET", "/api/me/cases", { token: user });
  assert.equal(myCases.d.find((c) => c.id === dg.id).lab.labelName, "Khác: Thiếu khoáng", "người nuôi thấy kết quả xét nghiệm");
});

test("quản trị nội dung: thư viện, ảnh minh hoạ, bộ ảnh, kiến thức", async () => {
  const lib = await call("GET", "/api/admin/library", { token: admin });
  assert.ok(lib.d.diseases.length && lib.d.severities.length);
  const media = await call("POST", "/api/admin/media", { token: admin, form: imageForm({}) });
  assert.equal(media.status, 200, JSON.stringify(media.d));
  assert.equal((await call("GET", `/api/media/${media.d.file}`)).status, 200, "ảnh minh hoạ công khai");
  const g = await call("PUT", "/api/admin/galleries/home", { token: admin, body: { items: [{ file: media.d.file, caption: "Ao tôm" }] } });
  assert.equal(g.status, 200);
  assert.equal((await call("GET", "/api/catalog")).d.galleries.home[0].caption, "Ao tôm");
  const d = lib.d.diseases[0];
  const put = await call("PUT", `/api/admin/library/${d.id}`, { token: admin, body: { ...d, images: [{ file: media.d.file, caption: "" }] } });
  assert.equal(put.status, 200, JSON.stringify(put.d));
  const note = await call("POST", "/api/admin/knowledge", {
    token: admin,
    body: { diseaseId: d.id, title: "Kinh nghiệm thử", content: "Nội dung kinh nghiệm đủ dài để lưu." },
  });
  assert.equal(note.status, 200, JSON.stringify(note.d));
  assert.equal(note.d.note.author, "Kỹ sư Hà (0909000999)");
  const pub = await call("PATCH", `/api/admin/knowledge/${note.d.note.id}`, { token: admin, body: { status: "published" } });
  assert.equal(pub.status, 200, "PATCH kiến thức không bị route PATCH chung bắt nhầm");
  const cat = await call("GET", "/api/catalog");
  assert.equal(cat.d.diseases.find((x) => x.id === d.id).advisorNotes[0].title, "Kinh nghiệm thử");
});

test("hỏi dinh dưỡng: câu đã có trong bộ đệm trả lời ngay kể cả khi AI tắt; câu mới thì báo AI chưa bật", async () => {
  const { cacheKey } = await import("../src/routes/nutrition.js");
  const { getNutrition, nutritionContext } = await import("../src/nutrition.js");
  const context = nutritionContext(await getNutrition(), "tom-the");
  const key = cacheKey("tom-the", "Tôm 30 ngày cho ăn mấy cữ?", context);
  await store.add("ai-cache", {
    id: key,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 864e5).toISOString(),
    answer: "Chia 4 cữ mỗi ngày.",
    tips: ["Kiểm tra sàng ăn"],
    askExpert: false,
    ai: { provider: "gemini", model: "thu" },
  });
  // Khác hoa thường, dấu câu, khoảng trắng vẫn trúng bộ đệm.
  const hit = await call("POST", "/api/nutrition/ask", { body: { question: "  tôm 30 ngày cho ăn MẤY cữ ", species: "tom-the" } });
  assert.equal(hit.status, 200, JSON.stringify(hit.d));
  assert.equal(hit.d.answer, "Chia 4 cữ mỗi ngày.");
  const q = (await store.find("nutrition-questions", {}))[0];
  assert.equal(q.ai.cached, true, "nhật ký ghi là dùng bộ đệm");
  assert.equal((await call("POST", "/api/nutrition/ask", { body: { question: "Tôm 30 ngày cho ăn mấy cữ?", species: "tom-su" } })).status, 503, "khác loài là câu mới");
  // Việc đếm lượt chạy nền (không làm chậm câu trả lời): chờ tới khi đã ghi.
  let usage;
  for (let i = 0; i < 20; i++) {
    usage = await call("GET", "/api/admin/ai-usage", { token: admin });
    if (usage.d.days?.length) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  assert.equal(usage.status, 200);
  assert.equal(usage.d.provider, "demo");
  assert.ok(Object.values(usage.d.days[0].counts).length, "có đếm lượt dùng bộ đệm");
});

test("đồng bộ: hai máy cùng tài khoản gộp ao, nhật ký cho ăn, lịch sử; cần đăng nhập", async () => {
  assert.equal((await call("GET", "/api/me/sync")).status, 401);
  const empty = await call("GET", "/api/me/sync", { token: user });
  assert.deepEqual(empty.d.ponds, []);
  const pond = (feeds, updatedAt) => ({ id: "ao1", name: "Ao số 1", species: "tom-the", stocked: 50000, updatedAt, feeds, removedFeedIds: [] });
  const may1 = await call("POST", "/api/me/sync", {
    token: user,
    body: { ponds: [pond([{ id: "f1", date: "2026-11-20T07:00:00Z", kg: 5 }], "2026-11-20T07:00:00Z")], history: [{ id: "h1", createdAt: "2026-11-20T08:00:00Z", kind: "disease", raw: { id: "x" } }] },
  });
  assert.equal(may1.status, 200);
  const may2 = await call("POST", "/api/me/sync", {
    token: user,
    body: { ponds: [pond([{ id: "f2", date: "2026-11-21T07:00:00Z", kg: 6 }], "2026-11-21T07:00:00Z")], history: [] },
  });
  assert.deepEqual(may2.d.ponds[0].feeds.map((f) => f.id), ["f2", "f1"], "máy 2 nhận cả lần ghi của máy 1");
  assert.equal(may2.d.history.length, 1);
  assert.ok(may2.d.syncedAt);
  const big = { ponds: [], history: Array.from({ length: 80 }, (_, i) => ({ id: `b${i}`, createdAt: "2026-11-22T00:00:00Z", kind: "disease", raw: { s: "x".repeat(20_000) } })) };
  assert.equal((await call("POST", "/api/me/sync", { token: user, body: big })).status, 200, "dữ liệu đồng bộ lớn (khoảng 1,6 MB) vẫn nhận");
});

test("yêu cầu chuyên gia hiện trong app kèm trạng thái và lời nhắn; ghi chú nội bộ không lộ", async () => {
  assert.equal((await call("POST", "/api/contact", { token: user, body: { phone: "0977000111", message: "Gọi giúp tôi" } })).status, 200);
  const mine = (await call("GET", "/api/me/cases", { token: user })).d;
  const req = mine.find((c) => c.type === "tu-van");
  assert.ok(req, "yêu cầu chuyên gia có trong danh sách");
  assert.equal(req.status, "moi");
  const r = await call("PATCH", `/api/admin/leads/${req.id}`, {
    token: admin,
    body: { status: "da-lien-he", note: "Khách khó tính", reply: "Chiều nay 3 giờ kỹ sư Hà gọi lại anh nhé." },
  });
  assert.equal(r.status, 200);
  const after = (await call("GET", "/api/me/cases", { token: user })).d.find((c) => c.id === req.id);
  assert.equal(after.status, "da-lien-he");
  assert.equal(after.reply.text, "Chiều nay 3 giờ kỹ sư Hà gọi lại anh nhé.");
  assert.ok(!JSON.stringify(after).includes("Khách khó tính"), "ghi chú nội bộ không trả cho người nuôi");
  const lead = (await store.list("leads")).find((l) => l.id === req.id);
  assert.ok(lead.log.some((e) => e.action === "tra-loi" && e.by === "Kỹ sư Hà (0909000999)"));
});

test("chẩn đoán nhiều ảnh: lưu đủ ảnh, người nuôi xem được cả, quá 4 ảnh thì báo rõ", async () => {
  const f = new FormData();
  for (const [k, v] of Object.entries({ phone: "0977000111", species: "tom-the", description: "Tôm bỏ ăn, gan tuỵ nhạt" })) f.append(k, v);
  for (let i = 0; i < 3; i++) f.append("images", new Blob([png], { type: "image/png" }), `a${i}.png`);
  const r = await call("POST", "/api/diagnose", { token: user, form: f });
  assert.equal(r.status, 200, JSON.stringify(r.d));
  const lead = await store.get("leads", r.d.id);
  assert.equal(lead.images.length, 3);
  assert.equal(lead.image, lead.images[0], "ảnh đầu vẫn ở trường image cho app bản cũ, kho dữ liệu");
  assert.match(lead.log[0].detail, /3 ảnh/);
  const mine = (await call("GET", "/api/me/cases", { token: user })).d.find((c) => c.id === r.d.id);
  assert.equal(mine.images.length, 3);
  for (const url of mine.images) assert.equal((await call("GET", url, { token: user })).status, 200, url);

  const five = new FormData();
  five.append("phone", "0977000111");
  for (let i = 0; i < 5; i++) five.append("images", new Blob([png], { type: "image/png" }), `b${i}.png`);
  const over = await call("POST", "/api/diagnose", { form: five });
  assert.equal(over.status, 400);
  assert.match(over.d.error, /tối đa 4 ảnh/);
});

test("gửi lặp cùng mã yêu cầu (hàng chờ khi mất mạng): trả lại ca cũ, không tạo ca trùng", async () => {
  const send = () => {
    const f = new FormData();
    for (const [k, v] of Object.entries({ phone: "0977000444", species: "tom-the", description: "Tôm bỏ ăn, gan tuỵ nhạt màu", clientRef: "hangcho-0123456789" })) f.append(k, v);
    return call("POST", "/api/diagnose", { form: f });
  };
  const before = await store.count("leads", {});
  const a = await send();
  const b = await send();
  assert.equal(a.status, 200);
  assert.equal(b.d.id, a.d.id);
  assert.equal(b.d.result.disease_id, a.d.result.disease_id);
  assert.equal(await store.count("leads", {}), before + 1);
  // Mã yêu cầu chỉ khớp với đúng số điện thoại đã gửi.
  const other = new FormData();
  for (const [k, v] of Object.entries({ phone: "0977000555", description: "Cá nổi đầu buổi sáng sớm", clientRef: "hangcho-0123456789" })) other.append(k, v);
  assert.notEqual((await call("POST", "/api/diagnose", { form: other })).d.id, a.d.id);
});

test("người nuôi tự đổi mật khẩu: cần đúng mật khẩu hiện tại, phiên cũ hết hiệu lực", async () => {
  assert.equal((await call("POST", "/api/me/password", { token: user, body: { current: "sai-roi", password: "moi-123456" } })).status, 400);
  assert.equal((await call("POST", "/api/me/password", { token: user, body: { current: "nguoinuoi1", password: "123" } })).status, 400, "mật khẩu mới quá ngắn");
  const r = await call("POST", "/api/me/password", { token: user, body: { current: "nguoinuoi1", password: "nguoinuoi2" } });
  assert.equal(r.status, 200, JSON.stringify(r.d));
  assert.equal((await call("GET", "/api/me", { token: user })).status, 401, "phiên cũ hết hiệu lực");
  user = r.d.token;
  assert.equal((await call("GET", "/api/me", { token: user })).status, 200);
});

test("quên mật khẩu: chuyên gia đặt mật khẩu tạm, người nuôi phải đổi trước khi dùng tiếp", async () => {
  assert.equal((await call("POST", "/api/admin/users/reset", { body: { phone: "0977000111", password: "tam123" } })).status, 401, "cần đăng nhập quản trị");
  assert.equal((await call("POST", "/api/admin/users/reset", { token: admin, body: { phone: "0909000999", password: "tam123456" } })).status, 400, "không đặt lại tài khoản quản trị ở đây");
  assert.equal((await call("POST", "/api/admin/users/reset", { token: admin, body: { phone: "0977999999", password: "tam123" } })).status, 400, "số chưa có tài khoản");
  const r = await call("POST", "/api/admin/users/reset", { token: admin, body: { phone: "0977000111", password: "tam123" } });
  assert.equal(r.status, 200, JSON.stringify(r.d));
  assert.equal((await call("GET", "/api/me", { token: user })).status, 401, "phiên đang mở bị đăng xuất");
  const login = await call("POST", "/api/auth/login", { body: { phone: "0977000111", password: "tam123" } });
  assert.equal(login.d.user.mustChangePassword, true);
  const t = login.d.token;
  const blocked = await call("GET", "/api/me/cases", { token: t });
  assert.equal(blocked.status, 403);
  assert.equal(blocked.d.mustChangePassword, true);
  const ch = await call("POST", "/api/me/password", { token: t, body: { current: "tam123", password: "cuatoi123" } });
  assert.equal(ch.status, 200);
  user = ch.d.token;
  assert.equal((await call("GET", "/api/me/cases", { token: user })).status, 200);
  assert.equal((await store.findOne("users", { phone: "0977000111" })).passResetBy, "Kỹ sư Hà (0909000999)");
});

test("trò chuyện: AI cần bật, nhắn chuyên gia cần đăng nhập, chuyên gia trả lời ở trang quản trị", async () => {
  assert.equal((await call("POST", "/api/chat/ai", { body: { message: "x" } })).status, 400, "tin quá ngắn");
  const off = await call("POST", "/api/chat/ai", { body: { message: "Tôm nổi đầu buổi sáng là sao?", history: [{ role: "user", text: "chào" }] } });
  assert.equal(off.status, 503, "chưa có khoá AI thì báo, không trả lời giả");
  assert.match(off.d.error, /chuyên gia/);

  assert.equal((await call("GET", "/api/me/chat")).status, 401);
  assert.equal((await call("POST", "/api/me/chat", { body: { text: "Chào" } })).status, 401);
  const reg = await registerUser({ phone: "0977000222", password: "nguoinuoi3", name: "Chị Tư" });
  const me = reg.d.token;
  assert.deepEqual((await call("GET", "/api/me/chat", { token: me })).d.messages, []);
  assert.equal((await call("POST", "/api/me/chat", { token: me, body: { text: "   " } })).status, 400);
  const sent = await call("POST", "/api/me/chat", { token: me, body: { text: "Ao tôm 40 ngày bị phân trắng, xử lý sao?" } });
  assert.equal(sent.status, 201, JSON.stringify(sent.d));
  assert.equal(sent.d.messages.length, 1);

  assert.equal((await call("GET", "/api/admin/chats")).status, 401, "chỉ quản trị xem được");
  const list = await call("GET", "/api/admin/chats", { token: admin });
  const t = list.d.threads.find((x) => x.phone === "0977000222");
  assert.ok(t && t.unreadStaff && list.d.unread >= 1, JSON.stringify(list.d));
  assert.equal(t.messages, undefined, "danh sách không gửi kèm toàn bộ tin");
  const open = await call("GET", `/api/admin/chats/${t.id}`, { token: admin });
  assert.equal(open.d.messages[0].text, "Ao tôm 40 ngày bị phân trắng, xử lý sao?");
  assert.equal((await call("GET", "/api/admin/chats", { token: admin })).d.threads.find((x) => x.id === t.id).unreadStaff, false, "mở ra là đã đọc");
  const reply = await call("POST", `/api/admin/chats/${t.id}`, { token: admin, body: { text: "Chị giảm 30% thức ăn và gửi ảnh phân giúp em." } });
  assert.equal(reply.status, 201);

  const mine = await call("GET", "/api/me/chat", { token: me });
  assert.equal(mine.d.unread, 1);
  assert.equal(mine.d.messages[1].from, "staff");
  assert.equal(mine.d.messages[1].by, "Kỹ sư Hà");
  assert.equal(mine.d.messages[1].actor, undefined, "không lộ số điện thoại nhân sự");
  assert.equal((await call("GET", "/api/me/chat", { token: me })).d.unread, 0, "đọc rồi thì hết báo");

  // Bảng tổng quan và danh sách người dùng có số liệu của tính năng app.
  const ov = await call("GET", "/api/admin/overview", { token: admin });
  assert.equal(ov.status, 200);
  assert.ok(ov.d.app.users.total >= 2 && ov.d.app.expert.threads >= 1, JSON.stringify(ov.d.app));
  assert.ok(Array.isArray(ov.d.days), "giữ số liệu ca cũ");
  assert.equal((await call("GET", "/api/admin/users", { token: me })).status, 403, "người nuôi không xem được");
  const us = await call("GET", "/api/admin/users?q=0977000222", { token: admin });
  assert.equal(us.d.length, 1);
  assert.equal(us.d[0].name, "Chị Tư");
  assert.equal(us.d[0].chat.count, 2);
  assert.equal(us.d[0].passHash, undefined, "không lộ mật khẩu băm");
  assert.equal((await call("GET", "/api/admin/ai-chats", { token: admin })).status, 200);

  // Xoá tài khoản thì xoá luôn tin nhắn với chuyên gia.
  assert.equal((await call("POST", "/api/me/delete", { token: me, body: { password: "nguoinuoi3" } })).status, 200);
  assert.equal(await store.get("expert-chats", t.id), null);
});

test("báo cáo AI: nhận cả khách, kiểm tra mã và lý do, chỉ quản trị được xem và đánh dấu", async () => {
  const cases = [
    ["diagnosis", "001122334455", "leads", { type: "chan-doan", phone: "0980000000", ai: { result: { summary: "Chẩn đoán thử" } } }],
    ["water", "001122334456", "leads", { type: "nuoc", ai: { result: { summary: "Nước thử" } } }],
    ["nutrition", "0011223344", "nutrition-questions", { answer: "Câu trả lời thử", question: "Câu hỏi riêng", tips: [] }],
    ["chat", "00aa11bb22cc", "ai-chats", { answer: "Trả lời trò chuyện", message: "Tin riêng", tips: [] }],
  ];
  for (const [kind, resultId, collection, payload] of cases) {
    await store.add(collection, { ...payload, id: resultId, createdAt: new Date().toISOString() });
    assert.equal((await call("POST", "/api/ai-reports", { body: { kind, resultId, reason: "offensive" } })).status, 201);
  }
  assert.equal((await call("POST", "/api/ai-reports", { body: { kind: "water", resultId: cases[0][1], reason: "unsafe" } })).status, 404);
  assert.equal((await call("POST", "/api/ai-reports", { body: { kind: "water", resultId: cases[1][1], reason: "tự nhập" } })).status, 400);
  assert.equal((await call("GET", "/api/admin/ai-reports", { token: user })).status, 403);
  const rows = (await call("GET", "/api/admin/ai-reports", { token: admin })).d;
  assert.equal(rows.length, 4);
  assert.deepEqual(rows.find((row) => row.kind === "chat").content, { answer: "Trả lời trò chuyện", tips: [] });
  assert.deepEqual(rows.find((row) => row.kind === "diagnosis").content, { summary: "Chẩn đoán thử" });
  assert.deepEqual(rows.find((row) => row.kind === "nutrition").content, { answer: "Câu trả lời thử", tips: [] });
  assert.equal((await call("PATCH", `/api/admin/ai-reports/${rows[0].id}/review`, { token: user })).status, 403);
  assert.equal((await call("PATCH", `/api/admin/ai-reports/${rows[0].id}/review`, { token: admin })).status, 200);
  assert.ok((await store.get("ai-reports", rows[0].id)).reviewedAt);
});

test("xoá tài khoản: cần đúng mật khẩu; xoá tài khoản, ca và ảnh; quản trị chính không tự xoá được", async () => {
  const myId = (await call("GET", "/api/me", { token: user })).d.user.id;
  assert.ok(await store.get("user-data", myId), "có dữ liệu đồng bộ trước khi xoá");
  const cases = (await call("GET", "/api/me/cases", { token: user })).d;
  const imgs = cases.filter((c) => c.image).map((c) => c.image.split("/").pop());
  assert.ok(imgs.length > 0);
  assert.equal((await call("POST", "/api/me/delete", { token: user, body: { password: "sai" } })).status, 400);
  const del = await call("POST", "/api/me/delete", { token: user, body: { password: "cuatoi123" } });
  assert.equal(del.status, 200, JSON.stringify(del.d));
  assert.equal(del.d.deletedCases, cases.length);
  assert.equal((await call("GET", "/api/me", { token: user })).status, 401);
  assert.equal((await call("POST", "/api/auth/login", { body: { phone: "0977000111", password: "cuatoi123" } })).status, 401);
  assert.equal(await store.findOne("users", { phone: "0977000111" }), null);
  assert.equal(await store.get("user-data", myId), null, "dữ liệu đồng bộ (ao, nhật ký, lịch sử) bị xoá cùng tài khoản");
  for (const f of imgs) assert.equal((await call("GET", `/api/admin/uploads/${f}`, { token: admin })).status, 404, "ảnh đã bị xoá");
  assert.equal((await store.find("leads", {})).filter((l) => cases.some((c) => c.id === l.id)).length, 0);
  const own = await call("POST", "/api/me/delete", { token: admin, body: { password: "quantri-123" } });
  assert.equal(own.status, 400);
  assert.match(own.d.error, /quản trị chính/);
});
