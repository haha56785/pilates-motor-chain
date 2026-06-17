# Pilates Motor Chain

皮拉提斯動力鏈學生練習紀錄工具。這是第一版靜態網站，提供學生練習紀錄、即時提醒、動作資料庫與 CSV 匯出功能。

## Live Site

https://haha56785.github.io/pilates-motor-chain/

## Features

- 新增學生練習紀錄
- 查看動作分類、動力鏈與常見代償
- 根據動作與代償顯示即時提醒
- 使用瀏覽器 localStorage 保存紀錄
- 依狀態篩選紀錄
- 匯出 CSV

## Project Structure

```text
.
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Development

這個專案目前不需要安裝依賴。直接用瀏覽器開啟 `index.html` 即可預覽。

## Deployment

目前使用 GitHub Pages 部署：

- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`

推送到 `main` 後，GitHub Pages 會自動重新部署。

## Notes

第一版資料存在使用者自己的瀏覽器 localStorage。不同裝置不會同步，清除瀏覽器資料也會移除紀錄。雲端同步、登入與老師後台會在後續版本迭代。
