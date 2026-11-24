#!/bin/sh
set -e

echo "Injecting VITE_* environment variables (vite-envs)..."
cd /usr/share/nginx/html
./vite-envs.sh

echo "Generating runtime-config.js from template..."
envsubst < /usr/share/nginx/html/runtime-config.template.js > /usr/share/nginx/html/runtime-config.js
echo "Runtime configuration generated successfully"

exec nginx -g 'daemon off;'