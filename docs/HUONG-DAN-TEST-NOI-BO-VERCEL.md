# Hướng dẫn dựng bản TEST NỘI BỘ trên Vercel (MongoDB Atlas miễn phí)

> **KHÔNG DÙNG NỮA (30/11/2026):** khách đã mua VPS. Làm theo `docs/HUONG-DAN-CODEX-VPS.md`. Giữ file này để tham khảo.

> **Dành cho trợ lý AI (ChatGPT, Claude…) làm cùng chủ dự án.** Đọc `docs/BAN-GIAO.md` trước (quy tắc làm việc, kiến
> trúc), rồi làm theo file này **từng bước, theo thứ tự**. Trả lời chủ dự án bằng **tiếng Việt**, ngắn gọn, mỗi lệnh một
> khối code. Viết ngày 30/11/2026.

## 0. Mục đích và giới hạn

- **Mục đích:** cho vài người trong nhóm (chủ dự án, kỹ thuật viên, người nuôi quen) cài app **Tôm Cá Khoẻ** trên điện thoại
  và dùng thử với máy chủ thật trên Internet, **trước khi** thuê VPS (`docs/DEPLOY-VPS.md`) và phát hành Google Play.
- **Hạ tầng:** máy chủ Node/Express chạy trên **Vercel** (gói Hobby miễn phí), dữ liệu trên **MongoDB Atlas M0** (miễn phí,
  512 MB) tạo qua Vercel Marketplace. Đây là hướng "dữ liệu trên Vercel" như lúc đầu dự án, nhưng dùng MongoDB thay
  Redis vì mã hiện tại đã chuyển sang MongoDB (Redis chỉ còn dùng cho script chuyển dữ liệu cũ).
- **Không dùng cho người dùng thật lâu dài.** Giới hạn cần nói rõ với chủ dự án:
  - 512 MB dữ liệu (ảnh lưu trong cơ sở dữ liệu, mỗi ảnh khoảng 200–400 KB → khoảng 1.000–2.000 ảnh).
  - Mỗi yêu cầu gửi lên tối đa **4,5 MB** (giới hạn của Vercel). App đã nén ảnh nên 4 ảnh/ca thường vẫn dưới mức này.
  - Giới hạn số lần gọi (rate limit) đếm trong bộ nhớ từng phiên chạy của Vercel nên lỏng hơn trên VPS. Chấp nhận được khi test.
  - OTP chưa gửi tin thật (chưa có nhà cung cấp SMS/Zalo) → xem bước 5 để người test vẫn đăng ký được.
- **Không sửa mã theo hướng phá vỡ VPS.** Mọi thay đổi ở bước 1 chỉ bật khi có biến môi trường, chạy trên máy và VPS
  không đổi gì.

---

## 1. Sửa mã (3 việc nhỏ, làm trên nhánh mới)

```bash
git switch main && git pull && git switch -c test-noi-bo-vercel
```

### 1.1 Lưu ảnh trong MongoDB khi chạy trên Vercel

Vì sao: hiện ảnh tải lên được ghi ra ổ đĩa (`diskImages` trong `src/store.js`). Vercel **không giữ file** giữa các lần
chạy, nên ảnh sẽ mất. Thêm lựa chọn lưu ảnh vào collection `images` của MongoDB, bật bằng `IMAGE_STORE=mongo`.

Trong `src/store.js`, ngay **sau** hàm `diskImages(dir) { ... }`, thêm:

```js
/**
 * Ảnh lưu trong MongoDB (collection "images"), bật bằng IMAGE_STORE=mongo. Dùng khi chạy trên Vercel (không có ổ đĩa
 * lâu dài). Mỗi ảnh đã được prepareImage() thu về ≤ 1600 px JPEG (~200–400 KB), dưới giới hạn 16 MB/bản ghi.
 */
function mongoImages(col) {
  return {
    async saveImage(name, buffer, mime) {
      const file = path.basename(name);
      await (await col("images")).replaceOne(
        { _id: file },
        { _id: file, mime: mime || MIME[file.split(".").pop()] || "application/octet-stream", data: buffer, createdAt: new Date() },
        { upsert: true }
      );
    },
    async removeImage(name) {
      const file = path.basename(name);
      if (!file || file.startsWith(".")) return;
      await (await col("images")).deleteOne({ _id: file });
    },
    async getImage(name) {
      const file = path.basename(name);
      if (!file || file.startsWith(".")) return null;
      const doc = await (await col("images")).findOne({ _id: file });
      if (!doc) return null;
      // Trường data là kiểu Binary của MongoDB: lấy lại Buffer từ phần dữ liệu thô.
      return { mime: doc.mime, buffer: Buffer.from(doc.data.buffer ?? doc.data) };
    },
  };
}
```

Trong `mongoStore(...)`, tìm dòng:

```js
    ...diskImages(uploadDir || process.env.AQUORA_UPLOAD_DIR || path.join(ROOT, "data", "uploads")),
```

đổi thành:

```js
    ...(process.env.IMAGE_STORE === "mongo"
      ? mongoImages(col)
      : diskImages(uploadDir || process.env.AQUORA_UPLOAD_DIR || path.join(ROOT, "data", "uploads"))),
```

(`col` là hàm `const col = async (kind) => (await db()).collection(kind);` đã có sẵn trong `mongoStore`. Nếu tên khác,
dùng đúng tên hàm lấy collection trong file.)

Cập nhật chú thích đầu file `src/store.js` (dòng `MONGODB_URI → ...`) thêm: `IMAGE_STORE=mongo: ảnh lưu trong MongoDB
(Vercel)`.

**Test bắt buộc** — thêm vào `test/mongo/routes.test.js` hoặc tạo `test/mongo/images-mongo.test.js` một test: đặt
`process.env.IMAGE_STORE = "mongo"` **trước khi** import `src/store.js`, gọi `saveImage("ab12.jpg", buf, "image/jpeg")`,
`getImage` trả đúng byte và mime, `removeImage` xong thì `getImage` trả `null`. Xem cách các test trong `test/mongo/`
dựng MongoDB trong bộ nhớ (`test/global-setup.mjs`) và làm theo y hệt. Chạy:

```bash
npm test
```

Phải đạt toàn bộ (135 test cũ + test mới).

### 1.2 Không cho Vercel build app Flutter, chỉ chạy máy chủ

Tạo file `.vercelignore` ở thư mục gốc:

```text
app/
data/
deploy/
docs/
test/
scripts/
.claude/
*.md
```

Vercel tự nhận Express nếu file gốc `server.js` có `export default app` (đã có sẵn; `start()` chỉ chạy khi gọi
`node server.js` nên không xung đột). Thư mục `public/` được Vercel phục vụ như file tĩnh (trang quản trị, chính sách,
xoá tài khoản) — đúng với cấu trúc hiện tại.

### 1.3 Cấu hình hàm của Vercel

Tạo `vercel.json` ở thư mục gốc:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["sin1"],
  "functions": {
    "server.js": { "maxDuration": 120 }
  }
}
```

- `sin1` (Singapore): gần Việt Nam nhất.
- `maxDuration` 120 giây: đủ cho gọi AI (máy chủ đã tự cắt AI sau ~40 giây, `AI_TIMEOUT_MS`).
- Nếu Vercel báo lỗi khoá `functions` không khớp file (cách Vercel nhận Express có thể đổi), **bỏ khối `functions`**
  rồi triển khai lại; mặc định hiện tại đã đủ dài (xem tài liệu Vercel ở cuối file).

Commit (lời commit tiếng Việt, nói rõ vì sao), push nhánh:

```bash
git add src/store.js test .vercelignore vercel.json && git commit -m "Chạy thử nội bộ trên Vercel: ảnh lưu trong MongoDB khi IMAGE_STORE=mongo" && git push -u origin test-noi-bo-vercel
```

---

## 2. Tạo dự án Vercel và cơ sở dữ liệu (chủ dự án bấm, AI hướng dẫn)

Những bước này **chủ dự án tự làm** trên trình duyệt (cần đăng nhập tài khoản của họ). AI chỉ hướng dẫn, không xin mật khẩu.

1. Vào https://vercel.com, đăng nhập bằng GitHub.
2. **Add New → Project** → chọn repo `aquora-thuy-san` → mục **Branch** để `test-noi-bo-vercel` (hoặc gộp nhánh vào
   `main` trước). Framework: Vercel tự nhận **Express**; Root Directory để trống (thư mục gốc). Chưa bấm Deploy vội nếu
   chưa có biến môi trường (bấm cũng không sao, sẽ triển khai lại).
3. Trong dự án vừa tạo: **Storage → Create Database → MongoDB Atlas** (Marketplace) → gói **Free (M0)**, vùng
   **Singapore** nếu có → Connect với dự án. Vercel tự thêm biến **`MONGODB_URI`** vào dự án.
4. **Settings → Environment Variables**, thêm (môi trường Production và Preview):

| Biến | Giá trị | Ghi chú |
|---|---|---|
| `MONGODB_DB` | `aquora-test` | Tên cơ sở dữ liệu riêng cho bản test |
| `MONGODB_POOL` | `5` | Atlas M0 giới hạn số kết nối; Vercel chạy nhiều bản song song |
| `IMAGE_STORE` | `mongo` | Bật lưu ảnh trong MongoDB (bước 1.1) |
| `ADMIN_PASSWORD` | chuỗi ngẫu nhiên ≥ 16 ký tự | Chủ dự án tự tạo và giữ; dùng một lần để thiết lập quản trị chính |
| `GEMINI_API_KEY` | khoá Gemini của chủ dự án | Không có thì AI chạy chế độ demo (kết quả giả) — vẫn test được luồng |
| `AI_PROVIDER` | `gemini` | |
| `TRUST_PROXY` | `1` | Lấy đúng IP người dùng sau proxy của Vercel (giới hạn số lần gọi) |
| `FEATURE_SHOP` | `false` | Cửa hàng tắt |
| `CONTACT_HOTLINE` | số của nhóm | Hiện trong app ở nút "Gọi chuyên gia" |
| `CONTACT_ZALO` | số Zalo của nhóm | |
| `LAB_ADDRESS` | địa chỉ nhận mẫu | Có thể để tạm |
| `OTP_PROVIDER` | `log` | Chưa có dịch vụ gửi tin: mã in ra nhật ký (xem bước 5) |

   Không đặt `NODE_ENV` (Vercel tự đặt `production`). **Không** đặt `OTP_FIXED_CODE` (máy chủ bỏ qua khi production).
5. **Deployments → Redeploy** (để nhận biến môi trường). Ghi lại địa chỉ dạng `https://<tên-dự-án>.vercel.app`.

---

## 3. Kiểm tra máy chủ

Thay `<URL>` bằng địa chỉ ở trên:

```bash
curl -s https://<URL>/api/health
```

Phải trả `"ok": true`, `"storage": "mongodb"`, `"ai": true` nếu có khoá Gemini, `"otp": "log"`.

```bash
curl -s https://<URL>/api/catalog | head -c 300
```

Phải có danh sách loài và bệnh. Lần gọi đầu có thể chậm vài giây (Vercel khởi động + tạo chỉ mục MongoDB).

Mở `https://<URL>/admin.html` → **Thiết lập quản trị chính** bằng `ADMIN_PASSWORD` + số điện thoại + mật khẩu riêng
của chủ dự án. Sau bước này mật khẩu chung không mở được trang quản trị nữa (đúng thiết kế). Cấp quyền cho kỹ thuật viên
trong tab **Quản trị viên** (họ phải đăng ký tài khoản trong app trước).

Kiểm tra ảnh lưu được (bước 1.1): trong app gửi một ca chẩn đoán có ảnh (bước 4), rồi trên trang quản trị mở ca đó xem
ảnh hiện; **triển khai lại** (Redeploy) rồi xem lại — ảnh vẫn còn thì đúng.

---

## 4. Build app cho người test

Máy build: Mac của chủ dự án (xem giới hạn máy trong `docs/BAN-GIAO.md` mục 3 — tắt máy ảo trước khi build).

### Android (cách nhanh nhất: gửi file APK)

```bash
cd app && flutter build apk --release --dart-define=API_BASE=https://<URL>
```

- Chưa có khoá ký phát hành (`app/android/key.properties`) thì Gradle tự ký bằng khoá debug — **được** cho test nội bộ.
  Nếu đã chạy `app/tool/tao-khoa-ky.sh` thì APK ký bằng khoá thật (cũng được).
- File: `app/build/app/outputs/flutter-apk/app-release.apk` (~25–45 MB). Gửi qua Zalo/Google Drive. Người test mở file,
  cho phép "Cài ứng dụng không rõ nguồn gốc" khi điện thoại hỏi.
- Mỗi lần sửa app: tăng `version:` trong `app/pubspec.yaml` (vd `1.0.1+2`) rồi build lại, người test cài đè.
- **Không** dùng `app/tool/build-android-release.sh` cho bản này: script đó dành cho bản phát hành Google Play (bắt buộc
  khoá ký thật, ra file `.aab`).

Cách khác khi đã có tài khoản Google Play Console: tải `.aab` lên **Kiểm thử nội bộ (Internal testing)**, thêm email
người test — họ cài từ Google Play, tự cập nhật. Xem `docs/CHPLAY.md`.

### iPhone

- Không có tài khoản Apple Developer trả phí (99 USD/năm) thì **không phát được qua TestFlight**. Chỉ cài được lên iPhone
  cắm cáp vào Mac bằng Xcode với Apple ID miễn phí (hết hạn sau 7 ngày):

```bash
cd app && flutter run --release -d <id-iphone> --dart-define=API_BASE=https://<URL>
```

- Ưu tiên test nội bộ trên Android.

---

## 5. Đăng ký tài khoản khi chưa có dịch vụ gửi OTP

Đăng ký và "Quên mật khẩu" cần mã OTP. Với `OTP_PROVIDER=log`, máy chủ **không gửi tin**, chỉ in mã ra nhật ký:

1. Người test bấm **Đăng ký** trong app → app chuyển sang màn nhập 6 ô mã.
2. Chủ dự án mở Vercel → dự án → **Logs**, tìm dòng `[OTP thử] +84xxxxxxxxx · đăng ký tài khoản · mã 123456`.
3. Gửi mã đó cho người test (Zalo/điện thoại). Mã dùng được 5 phút, gửi lại sau 60 giây, tối đa 5 mã/ngày/số.

Người dùng quên mật khẩu: kỹ thuật viên đặt mật khẩu tạm trên trang quản trị (người nuôi → đặt lại mật khẩu), người dùng
đăng nhập rồi app bắt đổi mật khẩu.

Khi có nhà cung cấp OTP thật: làm phần gửi trong `deliver()` của `src/otp.js` (xem `docs/BAN-GIAO.md` mục 6), đặt
`OTP_PROVIDER=zalo` hoặc `sms` trên Vercel.

---

## 6. Danh sách cho người test thử

Gửi kèm APK. Nhờ ghi lại lỗi (chụp màn hình + giờ xảy ra) gửi về nhóm:

1. Mở app lần đầu: màn chào mừng → Bắt đầu.
2. Đăng ký tài khoản (số điện thoại + mã OTP nhận từ chủ dự án).
3. Chẩn đoán: chụp 1–4 ảnh tôm/cá (hoặc mô tả bằng chữ / bấm "Nói triệu chứng"), chọn loài → xem kết quả.
4. Nước ao: nhập pH, oxy… → xem đánh giá; thử chụp ảnh nước.
5. Dinh dưỡng: tạo ao, tính lượng ăn, ghi cho ăn, xem biểu đồ.
6. Nhắc việc: đặt giờ cho ăn, chờ thông báo hiện.
7. "Ảnh của tôi": sau khi kỹ thuật viên trả lời / nhập kết quả xét nghiệm trên trang quản trị, tin mới hiện trong app.
8. Đăng nhập trên máy thứ hai: ao và nhật ký tự đồng bộ.
9. Tắt mạng rồi gửi chẩn đoán: app báo chờ gửi, bật mạng thì tự gửi.
10. Xoá tài khoản (cuối đợt test).

Kỹ thuật viên test trang quản trị: xem ca, gọi lại, trả lời, nhập kết quả xét nghiệm, kho dữ liệu AI, nhật ký đăng nhập.

---

## 7. Xử lý sự cố

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| App báo "Chưa kết nối được máy chủ" | Build sai `API_BASE`, hoặc thiếu `https://` | Build lại với đúng URL; thử `curl https://<URL>/api/health` |
| `/api/health` lỗi 500, Logs có `MongoServerSelectionError` | Chưa nối Atlas với dự án, hoặc Atlas chặn IP | Storage → kiểm tra kết nối; trong Atlas: Network Access cho phép `0.0.0.0/0` (tích hợp Vercel thường tự làm) |
| Logs báo thiếu `sharp` / `Could not load the "sharp" module` | Gói sharp cho Linux chưa được cài | Xoá `node_modules` + `package-lock.json` trên máy, `npm install` lại để lockfile có gói cho mọi nền tảng, commit lockfile, triển khai lại |
| Gửi chẩn đoán lỗi 413 | Ảnh quá 4,5 MB tổng | App đã nén ảnh; nếu vẫn lỗi thì giảm số ảnh mỗi ca |
| Gửi chẩn đoán lỗi 504 | AI chậm quá `maxDuration` | Tăng `maxDuration` trong `vercel.json` (Hobby tối đa theo tài liệu Vercel) |
| Ảnh mất sau khi triển khai lại | Chưa đặt `IMAGE_STORE=mongo` hoặc chưa làm bước 1.1 | Đặt biến, kiểm tra lại bước 1.1 |
| Đăng ký không nhận được mã | Đúng thiết kế (`OTP_PROVIDER=log`) | Làm theo bước 5 |
| Atlas báo đầy 512 MB | Ảnh tích luỹ | Xoá ca test cũ trên trang quản trị, hoặc chuyển sang VPS (`docs/DEPLOY-VPS.md`) |

## 8. Khi chuyển sang VPS thật

- Bản test trên Vercel **không** tự chuyển dữ liệu. Thường bỏ dữ liệu test, bắt đầu sạch trên VPS.
- Nếu cần giữ: dùng `mongodump` với `MONGODB_URI` của Atlas rồi `mongorestore` vào MongoDB trên VPS; ảnh nằm trong
  collection `images` → cần một script nhỏ ghi ra thư mục `uploads` (hoặc giữ `IMAGE_STORE=mongo` trên VPS).
- Build lại app với `API_BASE=https://<tên miền thật>` (`app/tool/build-android-release.sh`).

## 9. Tài liệu tham khảo

- Express trên Vercel (không cần cấu hình): https://vercel.com/docs/frameworks/backend/express
- Giới hạn hàm Vercel (4,5 MB/yêu cầu, thời gian chạy): https://vercel.com/docs/functions/limitations
- Cấu hình thời gian chạy: https://vercel.com/docs/functions/configuring-functions/duration
- MongoDB Atlas trên Vercel Marketplace: https://vercel.com/marketplace/mongodbatlas
- Atlas + Vercel (biến `MONGODB_URI`): https://www.mongodb.com/docs/atlas/reference/partner-integrations/vercel/
- Kết nối Atlas từ Vercel (thực hành tốt): https://www.mongodb.com/docs/atlas/best-practices-connecting-from-vercel/
