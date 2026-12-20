FROM node:22-bookworm-slim
WORKDIR /app
RUN npm install postgres drizzle-kit dotenv drizzle-orm
COPY drizzle ./drizzle
COPY drizzle-dev.config.ts ./
CMD ["npx", "drizzle-kit", "migrate", "--config=drizzle-dev.config.ts"]
# Have to specify the platform as linux/ on command line on deployment as vps is linux/amd64 and the docker image is linux/arm64
# need to pass an env variable to specify the database URL