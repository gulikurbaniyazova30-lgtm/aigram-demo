# Фронт — статика, поэтому в финальном образе только Caddy: он же раздаёт файлы,
# он же проксирует /api и /webhooks в контейнер API и он же держит HTTPS.

FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
COPY shared/package.json shared/
COPY backend/package.json backend/
COPY frontend/package.json frontend/
RUN npm ci --workspace shared --workspace frontend --include-workspace-root

COPY shared/ shared/
COPY frontend/ frontend/

# Пустой VITE_API_URL — API живёт на том же домене, адреса получаются относительными.
ENV VITE_API_URL=""
RUN npm --workspace shared run build && npm --workspace frontend run build

FROM caddy:2-alpine AS runtime
COPY --from=build /app/frontend/dist /srv
COPY deploy/Caddyfile /etc/caddy/Caddyfile
