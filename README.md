# Nuxt.js Frontend

Nuxt.jsを使用したフロントエンドアプリケーションです。

## 📋 開発ルール

- [ブランチルール](./docs/BRANCH_RULES.md)
- [コミットメッセージルール](./docs/COMMIT_RULES.md)

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

## 環境変数

- `NUXT_PUBLIC_API_ECHO_URL`: Echo APIのURL（デフォルト: http://localhost/api/echo）
- `NUXT_PUBLIC_API_LARAVEL_URL`: Laravel APIのURL（デフォルト: http://localhost/api/laravel）

## Docker

```bash
# ビルド
docker build -t nuxtjs .

# 実行
docker run -p 3003:3003 nuxtjs
```

