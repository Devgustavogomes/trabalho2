FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY backend/audit-service/src ./src
COPY backend/audit-service/data ./data

EXPOSE 3002

CMD ["node", "src/server.ts"]
