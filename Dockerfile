# Nuxt.js SSG用 Dockerfile
FROM node:24-alpine

WORKDIR /app

# 依存関係をインストール
COPY package.json package-lock.json* ./
# package-lock.jsonが存在する場合はnpm ci、存在しない場合はnpm install
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# アプリケーションコードをコピー
COPY . .

# SSGモードでビルド（nuxt.config.tsでbaseURLを設定済み）
RUN npm run build

# 静的ファイルサーバーをインストール
RUN npm install -g serve

# wgetをインストール（ヘルスチェック用）
RUN apk add --no-cache wget

EXPOSE 3007

# 静的ファイルを配信（baseURLが設定されている場合は、そのサブディレクトリを配信）
# Nuxt.jsのSSGモードでbaseURLを設定すると、.output/public/nuxt-ssg/にファイルが生成される
CMD ["sh", "-c", "if [ -d \".output/public/nuxt-ssg\" ]; then serve -s .output/public/nuxt-ssg -l 3007; else serve -s .output/public -l 3007; fi"]
