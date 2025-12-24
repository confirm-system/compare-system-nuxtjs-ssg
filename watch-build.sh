#!/bin/sh
# SSGモード用のwatchビルドスクリプト
# ファイル変更を監視して自動的にビルドを実行

echo "Starting watch build for SSG mode..."
echo "Watching for changes in components/, pages/, composables/, assets/, nuxt.config.ts, tailwind.config.js..."
echo "Press Ctrl+C to stop"

# 初回ビルド
echo "Running initial build..."
npm run build

# ファイル変更を監視（Alpine Linux用の簡易版）
# 注意: これは簡易版で、inotify-toolsが必要です
# より高度な監視が必要な場合は、chokidar-cliなどをインストールしてください

if command -v inotifywait > /dev/null 2>&1; then
  echo "Using inotifywait for file watching..."
  while true; do
    inotifywait -r -e modify,create,delete \
      components/ pages/ composables/ assets/ \
      nuxt.config.ts tailwind.config.js \
      2>/dev/null || sleep 5
    
    echo "File changed, rebuilding..."
    npm run build
    echo "Build complete. Waiting for next change..."
  done
else
  echo "inotifywait not found. Using polling mode..."
  echo "Checking for changes every 3 seconds..."
  LAST_BUILD=$(find components pages composables assets nuxt.config.ts tailwind.config.js -type f -exec stat -c %Y {} \; 2>/dev/null | sort -n | tail -1)
  
  while true; do
    sleep 3
    CURRENT=$(find components pages composables assets nuxt.config.ts tailwind.config.js -type f -exec stat -c %Y {} \; 2>/dev/null | sort -n | tail -1)
    
    if [ "$CURRENT" != "$LAST_BUILD" ]; then
      echo "Files changed, rebuilding..."
      npm run build
      LAST_BUILD=$CURRENT
      echo "Build complete. Waiting for next change..."
    fi
  done
fi
