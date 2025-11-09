#!/data/data/com.termux/files/usr/bin/sh
set -e
pkg update -y || true
pkg install -y nodejs unzip wget git || true
npm config set fund false
npm config set audit false
npm install --no-audit --no-fund react@18.2.0 react-dom@18.2.0 react-router-dom@6.14.1 framer-motion@10.12.4 vite@latest @vitejs/plugin-react@^4.0.0 tailwindcss@^3.4.4 postcss@^8.4.24 autoprefixer@^10.4.14 @tailwindcss/postcss@^1.0.0
cat > postcss.config.cjs <<'EOF'
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
EOF
if [ ! -f tailwind.config.cjs ]; then
  npx tailwindcss init -p
fi
npx vite
