FROM --platform=linux/amd64 node:20-alpine AS base

# Install dependencies only when needed
FROM --platform=linux/amd64 base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f package-lock.json ]; then npm ci; \
  else echo "Warning: Lockfile not found. It is recommended to commit lockfiles to version control." && npm install; \
  fi

# Set timezone to JST -> https://qiita.com/y_i1029/items/07f179c758857b78edd4 の記事になっている症状と同じだったため↓を追記
RUN apk --no-cache add tzdata && \
  cp /usr/share/zoneinfo/Asia/Tokyo /etc/localtime && \
  apk del tzdata

# Rebuild the source code only when needed
FROM --platform=linux/amd64 base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# buildするタイミングでCloudRunの環境変数で定義しているDATABASE_URLとNEXTAUTH_URLの値を渡す
ARG DATABASE_URL
ENV DATABASE_URL ${DATABASE_URL}

# Prismaの生成とビルド
RUN npx prisma generate
RUN npm run build

# Production image, copy all the files and run next
FROM --platform=linux/amd64 base AS runner
WORKDIR /app

# Uncomment the following line in case you want to disable telemetry during runtime.
# ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

CMD ["node", "server.js"]