#!/usr/bin/env bash
# 把最小工程骨架复制到目标目录：bash bootstrap.sh /path/to/project
set -euo pipefail

src="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dst="${1:-$(pwd)}"

mkdir -p "$dst"
# 已存在的文件保留（BSD cp -n 在全部跳过时返回 1，故用 rsync 或忽略退出码）
if command -v rsync >/dev/null 2>&1; then
  rsync -a --ignore-existing "$src"/ "$dst"/
else
  cp -Rn "$src"/. "$dst"/ || true
fi
rm -f "$dst/bootstrap.sh"

if [ ! -f "$dst/.env" ] && [ -f "$dst/.env.example" ]; then
  cp "$dst/.env.example" "$dst/.env"
  echo "已生成 .env（默认指向内置 mock http://127.0.0.1:3100，接真实环境时改 API_BASE_URL）。"
fi

echo "骨架已复制到 $dst"
echo "离线跑示例：npm install && npm run test:demo"
echo "接真实环境：改 .env 的 API_BASE_URL 后 npm run test:smoke"
