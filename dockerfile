FROM node:22-bookworm-slim
WORKDIR /var/www/app
COPY ./build ./build/
COPY package.json package-lock.json ./
RUN npm ci --omit dev
CMD ["node","build"]