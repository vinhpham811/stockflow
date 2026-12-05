#!/bin/sh
# Chạy MỖI LẦN container khởi động (nginx tự chạy các script trong /docker-entrypoint.d/)
# Sinh config.json từ biến môi trường → cùng 1 image dùng cho local và Azure
set -e

cat > /usr/share/nginx/html/config.json << EOF
{
	"apiBaseUrl": "${API_BASE_URL}"
}
EOF

echo "Generated config.json with apiBaseUrl=${API_BASE_URL}"
