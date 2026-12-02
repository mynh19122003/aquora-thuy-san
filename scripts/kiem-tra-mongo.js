// Kiểm tra chuỗi kết nối MongoDB (MONGODB_URI) TRƯỚC khi dán vào Render / VPS.
//   node scripts/kiem-tra-mongo.js
// Dán chuỗi khi được hỏi (không hiện ra màn hình, không lưu ở đâu). Công cụ đăng nhập, ghi thử rồi xoá một bản ghi,
// và báo ĐÚNG hoặc SAI kèm lý do. Không in mật khẩu.
import readline from "node:readline";
import { MongoClient } from "mongodb";

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl.stdoutMuted = false;
    rl._writeToOutput = (s) => {
      if (!rl.stdoutMuted) rl.output.write(s);
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer.trim());
    });
    rl.stdoutMuted = true;
  });
}

const uri = process.env.MONGODB_URI || (await askHidden("Dán MONGODB_URI rồi Enter (không hiện ra màn hình): "));
const dbName = process.env.MONGODB_DB || "aquora-test";

if (!/^mongodb(\+srv)?:\/\//.test(uri)) {
  console.log("SAI: chuỗi phải bắt đầu bằng mongodb+srv:// (có thể bạn dán thiếu hoặc dán nhầm).");
  process.exit(1);
}
if (/<|>|\s/.test(uri)) {
  console.log("SAI: chuỗi còn dấu < > hoặc dấu cách / xuống dòng. Xoá <db_password> (cả hai dấu < >) và thay bằng mật khẩu.");
  process.exit(1);
}

let user = "?", host = "?";
try {
  const u = new URL(uri.replace(/^mongodb\+srv:/, "http:").replace(/^mongodb:/, "http:"));
  user = decodeURIComponent(u.username);
  host = u.hostname;
  if (!u.password) {
    console.log(`SAI: chuỗi không có mật khẩu (dạng đúng: mongodb+srv://${user}:MATKHAU@${host}/...).`);
    process.exit(1);
  }
} catch {
  console.log("SAI: chuỗi không đúng dạng. Mật khẩu có ký tự đặc biệt (@ : / ? # %) thì đổi sang mật khẩu chỉ gồm chữ và số.");
  process.exit(1);
}

console.log(`Đang thử: người dùng "${user}", cụm "${host}", cơ sở dữ liệu "${dbName}"…`);
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15000 });
try {
  await client.connect();
  const col = client.db(dbName).collection("_kiem_tra");
  const id = `kiem-tra-${Date.now()}`;
  await col.insertOne({ _id: id, at: new Date() });
  await col.deleteOne({ _id: id });
  console.log(`ĐÚNG: đăng nhập được và ghi được vào "${dbName}". Dán đúng chuỗi này vào MONGODB_URI trên Render.`);
  process.exitCode = 0;
} catch (e) {
  const m = String(e?.message || e);
  if (/auth|Authentication/i.test(m))
    console.log(`SAI MẬT KHẨU hoặc TÊN NGƯỜI DÙNG: Atlas không nhận người dùng "${user}" với mật khẩu này.\n` +
      `→ Atlas > Database Users: tên phải đúng "${user}"; EDIT người dùng đó > Autogenerate Secure Password > Copy > Update User,\n` +
      `  chờ 1 phút rồi ghép lại chuỗi với mật khẩu mới.`);
  else if (/ENOTFOUND|querySrv|EBADNAME/i.test(m))
    console.log(`SAI TÊN CỤM: không tìm thấy "${host}". Copy lại phần sau dấu @ từ Atlas > Clusters > Connect > Drivers.`);
  else if (/not authorized|Unauthorized/i.test(m))
    console.log(`THIẾU QUYỀN: người dùng "${user}" không được ghi. Atlas > Database Users > EDIT > quyền "Read and write to any database".`);
  else if (/Server selection timed out|ETIMEDOUT|ECONNREFUSED/i.test(m))
    console.log("KHÔNG KẾT NỐI ĐƯỢC: kiểm tra Atlas > IP Access List có 0.0.0.0/0 (Active) và mạng của máy này.");
  else console.log("LỖI KHÁC: " + m.replace(/mongodb(\+srv)?:\/\/[^@\s]*@/g, "mongodb://***@"));
  process.exitCode = 1;
} finally {
  await client.close().catch(() => {});
}
