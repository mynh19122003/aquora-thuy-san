// Chạy nhiều tiến trình máy chủ (mặc định 2, đặt bằng WEB_INSTANCES) để dùng hết số nhân CPU của VPS.
// Tiến trình con chết thì tự bật lại. Dùng module cluster có sẵn của Node.js, không cần PM2.
import cluster from "node:cluster";

const instances = Math.max(1, Number(process.env.WEB_INSTANCES || 2));

if (cluster.isPrimary) {
  console.log(`Aquora: chạy ${instances} tiến trình máy chủ`);
  for (let i = 0; i < instances; i++) cluster.fork();
  let stopping = false;
  cluster.on("exit", (worker, code, signal) => {
    if (stopping) return;
    console.error(`Tiến trình ${worker.process.pid} dừng (${signal || code}), bật lại sau 1 giây`);
    setTimeout(() => cluster.fork(), 1000);
  });
  process.once("SIGTERM", () => {
    stopping = true;
    for (const w of Object.values(cluster.workers)) w.process.kill("SIGTERM");
    setTimeout(() => process.exit(0), 12_000).unref();
    cluster.on("exit", () => Object.keys(cluster.workers).length || process.exit(0));
  });
} else {
  const { start } = await import("./server.js");
  start({ quiet: cluster.worker.id !== 1 });
}
