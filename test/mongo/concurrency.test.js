// Yêu cầu chạy song song trên MongoDB thật: không mất dữ liệu, không vượt giới hạn số lần thử.
import test, { after } from "node:test";
import assert from "node:assert/strict";

process.env.MONGODB_URI = process.env.AQUORA_TEST_MONGO_URI;
process.env.MONGODB_DB = "aquora-test-concurrency";
process.env.OTP_PROVIDER = "log";
if (!process.env.MONGODB_URI) throw new Error("Chạy bằng npm test để có MongoDB thử.");
const { store } = await import("../../src/store.js");
const { sendOtp, verifyOtp, lastTestCode, MAX_TRIES } = await import("../../src/otp.js");
const { register, login } = await import("../../src/accounts.js");
after(() => store.client.close());

test("20 lần sửa song song cùng một bản ghi: không lần nào bị mất", async () => {
  await store.add("user-data", { id: "u-song-song", createdAt: new Date().toISOString(), items: [] });
  await Promise.all(Array.from({ length: 20 }, (_, i) => store.update("user-data", "u-song-song", (x) => x.items.push(i))));
  const doc = await store.get("user-data", "u-song-song");
  assert.equal(doc.items.length, 20);
  assert.equal(doc._v, undefined, "trường phiên bản không lộ ra ngoài");
});

test("gửi song song 30 mã OTP sai: chỉ tối đa 5 lượt được so, mã đúng sau đó cũng bị chặn", async () => {
  const phone = "0911555000";
  await sendOtp(phone, "register");
  const code = lastTestCode("register", phone);
  const wrong = String((Number(code) + 1) % 1e6).padStart(6, "0");
  const rs = await Promise.all(Array.from({ length: 30 }, () => verifyOtp(phone, "register", wrong)));
  const checked = rs.filter((r) => /Mã không đúng|sai quá nhiều/.test(r.error) && !/^Nhập sai/.test(r.error) || /Còn \d/.test(r.error || "")).length;
  assert.ok(rs.filter((r) => /Còn \d+ lần thử/.test(r.error || "")).length <= MAX_TRIES - 1, JSON.stringify(rs.slice(0, 6)));
  assert.ok(checked <= MAX_TRIES);
  assert.match((await verifyOtp(phone, "register", code)).error, /sai quá nhiều/);
});

test("mã đúng gửi song song hai lần: chỉ một lần dùng được", async () => {
  const phone = "0911555001";
  await sendOtp(phone, "register");
  const code = lastTestCode("register", phone);
  const rs = await Promise.all([verifyOtp(phone, "register", code), verifyOtp(phone, "register", code)]);
  assert.equal(rs.filter((r) => r.ok).length, 1);
});

test("đăng nhập sai song song 20 lần: bị khoá, không thử quá 5 mật khẩu", async () => {
  await register({ phone: "0911555002", password: "dung123456" });
  const rs = await Promise.all(Array.from({ length: 20 }, (_, i) => login({ phone: "0911555002", password: `sai${i}xxxx` })));
  assert.ok(rs.filter((r) => r.locked).length >= 15, `khoá ${rs.filter((r) => r.locked).length}/20`);
  assert.equal((await login({ phone: "0911555002", password: "dung123456" })).locked, true, "đúng mật khẩu cũng phải chờ hết khoá");
});
