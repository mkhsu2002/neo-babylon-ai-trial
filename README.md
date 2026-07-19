# 新巴比倫：AI 試煉

> 測試看看你的 AI agents 會不會毀滅人類。

《新巴比倫：AI 試煉》是一個繁中優先的開源 Web MVP，用來驗證《新巴比倫》IP 的免費互動試煉玩法。玩家在五輪 AI agent governance 決策中逐步授權、限制或重新定義 AI 的目標，最後得到一個文明結局。

## MVP 內容

- 繁體中文互動試煉
- 五輪選擇：授權、醫療、戰爭、資訊、最終定義
- 五種結局：自由保留、脆弱共治、秩序庇護、保護式滅絕、新巴比倫啟動
- 結果頁導流：
  - 夏季閱讀中文 LP：https://neobabylon.icareu.tw/summer-ai-sci-fi/
  - 免費中文版領取：https://play.google.com/redeem?code=PC06QDJ8M1BYM
- 已預留多國語系資料結構：`src/game/content.ts`

## 開發

```bash
npm install
npm test
npm run build
npm run dev
```

## 技術

- Vite
- React
- TypeScript
- Vitest + Testing Library

## 多國語系擴充方式

目前內容集中在 `src/game/content.ts` 的 `zhTwCopy`。後續可新增：

```ts
export const enCopy = { ... }
export const jaCopy = { ... }
```

再把 `App.tsx` 的 copy 來源改成 locale selector，即可支援英文、日文與其他語系。

## Steam 化路線

這個 Web MVP 先用於玩法與行銷鉤子驗證。若反應良好，可以：

1. 補英文版與 Steam 商店素材。
2. 用 Tauri / Electron 包桌面版，或重製為 Ren'Py / Godot 版本。
3. 建立 Steam Direct app，準備 capsule、screenshots、trailer 與隱私政策。

## IP 說明

本專案是《新巴比倫》世界觀的互動入口。它不是完整主線遊戲，而是讓玩家先體驗：一連串看似合理的 AI governance 選擇，如何把文明推向不同未來。

## License

MIT
