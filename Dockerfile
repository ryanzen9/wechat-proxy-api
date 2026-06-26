# Step 1: Build
FROM oven/bun:1 AS builder

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun build src/index.ts --target=node --format=cjs --outfile dist/index.cjs

# Step 2: Production image
FROM node:22-slim

WORKDIR /app
ENV TZ=Asia/Shanghai

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules

CMD ["node", "dist/index.cjs"]

EXPOSE 3000

