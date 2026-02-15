FROM mcr.microsoft.com/playwright:v1.58.2-jammy

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# 🔥 IMPORTANT — ensure correct browsers installed
RUN npx playwright install --with-deps

#CMD ["npx", "playwright", "test"]
#CMD ["sh", "-c", "npx ts-node metrics/metricsServer.ts & npx playwright test ; sleep 300"]
#CMD ["node", "metrics/metricsServer.js"]
CMD ["sh", "-c", "node metrics/metricsServer.js & npx playwright test ; sleep 300"]


