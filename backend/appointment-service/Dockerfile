FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY backend/appointment-service/src ./src
COPY backend/appointment-service/data ./data

EXPOSE 3001

CMD ["node", "src/server.ts"]
