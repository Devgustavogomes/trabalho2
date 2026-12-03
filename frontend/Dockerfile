FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY frontend/server.ts ./server.ts
COPY frontend/public ./public

EXPOSE 3000

CMD ["node", "server.ts"]
