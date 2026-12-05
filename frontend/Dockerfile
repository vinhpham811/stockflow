# ========== Giai đoạn 1: Build Angular ==========
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build -- --configuration production

# ========== Giai đoạn 2: Phục vụ file tĩnh bằng nginx ==========
FROM nginx:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/stockflow-web/browser /usr/share/nginx/html

# Script sinh config.json lúc khởi động.
# sed: bỏ ký tự xuống dòng kiểu Windows (CRLF) để script chạy được trên Linux
COPY docker/40-generate-config.sh /docker-entrypoint.d/40-generate-config.sh
RUN sed -i 's/\r$//' /docker-entrypoint.d/40-generate-config.sh \
    && chmod +x /docker-entrypoint.d/40-generate-config.sh
	
ENV API_BASE_URL=http://localhost:5000
EXPOSE 80
