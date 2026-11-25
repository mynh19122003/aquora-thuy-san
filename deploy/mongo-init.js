// Chạy MỘT lần khi MongoDB khởi tạo lần đầu: tạo tài khoản riêng cho app, chỉ được đọc/ghi cơ sở dữ liệu của app.
// Tài khoản quản trị gốc (MONGO_ROOT_*) chỉ dùng để sao lưu và bảo trì.
const dbName = process.env.MONGO_INITDB_DATABASE || "aquora";
db.getSiblingDB(dbName).createUser({
  user: process.env.MONGO_APP_USER,
  pwd: process.env.MONGO_APP_PASSWORD,
  roles: [{ role: "readWrite", db: dbName }],
});
