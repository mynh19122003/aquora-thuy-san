// Trạm trung chuyển Gemini API trên Cloudflare Workers (gói miễn phí: 100.000 lượt/ngày).
//
// Vì sao cần: Google từ chối Gemini API khi gọi từ IP mà họ xếp vào vùng không hỗ trợ
// ("User location is not supported for the API use"), ví dụ máy chủ Render khu Singapore.
// Máy chủ Tôm Cá Khoẻ gọi Worker này, Worker chuyển tiếp nguyên văn tới generativelanguage.googleapis.com.
//
// Cài: xem docs/HUONG-DAN-GEMINI-CLOUDFLARE.md. Worker cần biến bí mật PROXY_KEY (trùng GEMINI_PROXY_KEY trên Render);
// thiếu hoặc sai thì trả 403, để người lạ biết địa chỉ Worker cũng không dùng ké được.
// Worker không lưu gì: khoá Gemini đi kèm từng yêu cầu (header x-goog-api-key) và chỉ được chuyển tiếp.

const GOOGLE = "https://generativelanguage.googleapis.com";

export default {
  async fetch(request, env) {
    const secret = env.PROXY_KEY || "";
    if (!secret || request.headers.get("x-proxy-key") !== secret) {
      return new Response("Forbidden", { status: 403 });
    }

    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/health") {
      return new Response("ok", { headers: { "content-type": "text/plain" } });
    }

    const headers = new Headers(request.headers);
    for (const name of [...headers.keys()]) {
      // Bỏ mật khẩu Worker và các header lộ IP/vị trí của máy gọi.
      if (name === "x-proxy-key" || name === "host" || name.startsWith("cf-") || name === "x-forwarded-for" || name === "x-real-ip") {
        headers.delete(name);
      }
    }

    return fetch(GOOGLE + url.pathname + url.search, {
      method: request.method,
      headers,
      // Đọc trọn nội dung (vài MB ảnh) thay vì chuyển luồng: chạy giống nhau trên Workers và Node (để test).
      body: request.method === "GET" || request.method === "HEAD" ? undefined : await request.arrayBuffer(),
    });
  },
};
