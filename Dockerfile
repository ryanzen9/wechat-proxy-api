ARG NODE_VERSION=22

# Step 1: Build
FROM node:${NODE_VERSION}-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY package-lock.json ./

RUN npm install

COPY src ./src
COPY tsconfig.json ./

RUN npm run build


# Step 2: Production image
FROM node:${NODE_VERSION}-alpine

WORKDIR /app
ENV TZ=Asia/Shanghai

COPY package*.json ./
COPY package-lock.json ./
RUN npm install --only=production
COPY --from=builder /app/dist ./dist

CMD ["node", "dist/index.js"]
EXPOSE 3000

