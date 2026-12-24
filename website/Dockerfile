# Build from the repo root, because the notes live outside website/:
#   docker build -f website/Dockerfile .
FROM node:20-alpine AS deps
WORKDIR /repo/website
ENV HUSKY=0
COPY website/package.json website/package-lock.json website/.npmrc ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /repo
COPY . .
COPY --from=deps /repo/website/node_modules ./website/node_modules
WORKDIR /repo/website
ARG NEXT_PUBLIC_APP_URL=http://localhost:3000
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL \
    BUILD_STANDALONE=true \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder --chown=app:app /repo/website/.next/standalone ./
COPY --from=builder --chown=app:app /repo/website/.next/static ./.next/static
COPY --from=builder --chown=app:app /repo/website/public ./public
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
  CMD wget -qO /dev/null http://127.0.0.1:3000/ || exit 1
CMD ["node", "server.js"]
