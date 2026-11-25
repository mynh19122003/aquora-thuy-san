# Máy chủ Aquora (Node.js). Dựng trên VPS bằng deploy/docker-compose.yml.
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# Chỉ thư viện chạy thật (bỏ thư viện test như mongodb-memory-server).
RUN npm ci --omit=dev && npm cache clean --force

FROM node:22-bookworm-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json server.js cluster.js ./
COPY scripts/migrate-to-mongo.js ./scripts/
COPY src ./src
COPY public ./public
# Ảnh lưu ở /data/uploads (gắn ổ đĩa ngoài container). Chạy bằng người dùng "node", không dùng root.
RUN mkdir -p /data/uploads && chown -R node:node /data
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "cluster.js"]
