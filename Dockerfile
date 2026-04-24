FROM node:18

WORKDIR /app
COPY . .

RUN npm init -y && npm install express node-fetch

CMD ["node", "server.js"]