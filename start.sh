#!/usr/bin/env bash

# GeoSpatialX MMI — Quick Start Script
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
if [ -d "$ROOT_DIR/Tugas-MMI-Kelompok-1" ]; then
    cd "$ROOT_DIR/Tugas-MMI-Kelompok-1"
else
    cd "$ROOT_DIR"
fi

echo "=========================================================="
echo "🌍 GeoSpatialX MMI — Memulai Aplikasi Multimedia Interaktif"
echo "=========================================================="

# 1. Cek Node.js (coba nvm, homebrew, default PATH)
if ! command -v node >/dev/null 2>&1; then
    export NVM_DIR="$HOME/.nvm"
    [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
    
    if [ -f "/opt/homebrew/bin/node" ]; then
        export PATH="/opt/homebrew/bin:$PATH"
    elif [ -f "/usr/local/bin/node" ]; then
        export PATH="/usr/local/bin:$PATH"
    fi
fi

if ! command -v node >/dev/null 2>&1; then
    echo "❌ Error: Node.js belum terdeteksi di macOS Anda!"
    echo "👉 Silakan instal Node.js terlebih dahulu:"
    echo "   1. Unduh installer dari: https://nodejs.org/ (versi LTS)"
    echo "   2. Atau jika menggunakan Homebrew: brew install node"
    exit 1
fi

echo "✅ Node.js terdeteksi: $(node -v)"
echo "✅ npm terdeteksi: $(npm -v)"

# 2. Cek file .env
if [ ! -f .env ]; then
    echo "📝 Membuat file .env..."
    cp .env.example .env
fi

# 3. Cek dependensi node_modules
if [ ! -d "node_modules" ]; then
    echo "📦 Menginstal dependensi (npm install)... Harap tunggu sebentar..."
    npm install
fi

# 4. Generate Prisma Client
echo "⚙️ Mempersiapkan Prisma Client..."
npx prisma generate 2>/dev/null || true
# 5. Jalankan Next.js Dev Server
echo ""
echo "🚀 Membuka http://localhost:3000 di browser..."
echo "💡 Tekan Ctrl + C di terminal ini untuk berhenti."
echo "=========================================================="

(sleep 2 && open "http://localhost:3000") &

npm run dev
