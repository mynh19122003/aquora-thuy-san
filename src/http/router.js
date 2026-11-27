// Express 4 không tự bắt lỗi trong hàm async: một lỗi (MongoDB mất kết nối, ổ đĩa đầy…) thành lỗi không xử lý và làm
// SẬP cả tiến trình, kéo theo mọi yêu cầu đang chạy. Router này bọc mọi hàm xử lý để lỗi đi tới bộ xử lý lỗi chung
// (trả 500 cho đúng yêu cầu đó), tiến trình vẫn chạy.
import express from "express";

const wrap = (fn) =>
  typeof fn !== "function" || fn.length === 4
    ? fn // middleware xử lý lỗi (4 tham số) giữ nguyên
    : function (req, res, next) {
        try {
          const r = fn.call(this, req, res, next);
          if (r && typeof r.catch === "function") r.catch(next);
        } catch (e) {
          next(e);
        }
      };

export function createRouter() {
  const router = express.Router();
  for (const m of ["get", "post", "put", "patch", "delete", "use", "all"]) {
    const orig = router[m].bind(router);
    router[m] = (...args) => orig(...args.map((a) => (Array.isArray(a) ? a.map(wrap) : wrap(a))));
  }
  return router;
}
