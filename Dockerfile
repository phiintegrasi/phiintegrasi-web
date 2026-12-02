# =============================================================================
# Stage 1: Build bundel statis Svelte 5 + Vite + Tailwind CSS v4
# =============================================================================
FROM node:22-alpine AS builder

WORKDIR /app

# Salin manifest lebih dulu agar layer npm ci ter-cache jika dependensi tidak berubah
COPY package.json package-lock.json ./
RUN npm ci

# Salin kode sumber aplikasi dan bangun bundel produksi
COPY index.html svelte.config.js vite.config.js ./
COPY public ./public
COPY src ./src
RUN npm run build

# =============================================================================
# Stage 2: Sajikan aset statis menggunakan Nginx ringan
# =============================================================================
FROM nginx:1.27-alpine AS runner

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
