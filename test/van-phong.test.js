import assert from "node:assert/strict";
import test from "node:test";
import { claudeWork, summarizeClaude } from "../scripts/van-phong.js";

const now = 1_800_000_000_000;
const root = "/Users/mac/development/aquora";
const summarize = (data = {}) => summarizeClaude({ now, root, ...data });
const check = (command, cwd = root) => ({
  pid: 21, elapsed: "01:07", cwd, ...claudeWork(command),
});

test("Phiên Claude cập nhật trong ba phút thì Claude bận", () => {
  assert.equal(summarize({ sessionMtime: now - 179_999 }).busy, true);
  assert.equal(summarize({ sessionMtime: now - 180_000 }).busy, false);
});

test("flutter drive trong repo báo đang test máy ảo Android", () => {
  const android = check("/sdk/flutter/bin/cache/dart-sdk/bin/dart --packages=/sdk/.dart_tool/package_config.json /sdk/flutter/bin/cache/flutter_tools.snapshot drive -d emulator-5554", root + "/app");
  const state = summarize({ checks: [android, check("npm test")] });
  assert.equal(state.busy, true);
  assert.equal(state.say, "Đang chạy test máy ảo Android");
  assert.equal(state.platform, "Android");
  assert.equal(state.startedAt, now - 67_000);
  assert.equal(claudeWork("flutter drive").platform, "Android");
});

test("Phân biệt kiểm thử iOS, build APK, phân tích và test Node", () => {
  assert.deepEqual(claudeWork("flutter test --no-pub integration_test -d 700DD517-AEB6-477B-B941-481E0E045BC4"), {
    say: "Đang chạy test máy ảo iOS", platform: "iOS",
  });
  assert.equal(claudeWork("flutter build apk --profile").say, "Đang build APK");
  assert.equal(claudeWork("flutter analyze").say, "Đang phân tích mã Flutter");
  assert.equal(claudeWork("node --test test/van-phong.test.js").say, "Đang chạy test");
  assert.equal(claudeWork("zsh -c flutter build apk"), null);
});

test("Không có dấu hiệu hoạt động thì Claude rảnh", () => {
  const state = summarize();
  assert.equal(state.busy, false);
  assert.equal(state.say, "Đang chờ việc mới từ chủ dự án.");
  assert.equal(summarize({ checks: [check("npm test", root + "-other")] }).busy, false);
});

test("Ưu tiên lời Claude tự ghi khi mới hơn dấu hiệu tự động", () => {
  const manual = { at: now - 1_000, busy: true, say: "Đang rà báo cáo" };
  const checks = [check("flutter drive")];
  assert.equal(summarize({ checks, manual }).say, manual.say);
  assert.equal(summarize({ checks, manual }).platform, "Android");
  assert.equal(summarize({ checks, manual: { ...manual, at: now - 70_000 } }).say, "Đang chạy test máy ảo Android");
  assert.equal(summarize({ manual: { ...manual, at: now - 901_000 } }).busy, false);
});
