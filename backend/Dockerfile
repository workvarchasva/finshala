FROM node:22-alpine
ENV NODE_ENV=development
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
RUN mkdir -p /app/uploads && chown node:node /app/uploads
USER node
EXPOSE 5001
CMD ["sh", "-c", "node src/database/migrate.js && node src/database/seed-admin.js && node src/server.js"]
