# SPIKE 機器人實驗室｜Tool-box

LEGO Education SPIKE Prime 教學與競賽輔助工具入口（支援 GitHub Pages 與 PWA 離線存取）。

## 檔案結構
```text
├── index.html          # 首頁 Tool-box
├── motor-simu.html     # 馬達動作模擬（定點旋轉 / 真實軌跡 / B輪-1換算）
├── map-builder.html    # 地圖重建（陀螺儀偏航清單還原 2D 路線與 1:1 SVG）
├── examples.html       # 程式範例（四張高解析積木圖、放大檢視、複製筆記）
├── manifest.json       # PWA 離線安裝設定
├── sw.js               # Service Worker 離線快取控制
├── icons/              # 網站與主畫面圖示
└── images/             # 四張範例積木圖 PNG
```

## 上傳至 GitHub Pages 步驟
1. 將本資料夾內**所有檔案與資料夾**（`icons/`、`images/` 要保留資料夾結構）拖曳上傳至 GitHub 公開儲存庫根目錄，按 **Commit changes**。
2. 前往儲存庫 **Settings → Pages** → **Build and deployment** → Branch 選 `main`、資料夾選 `/ (root)` → **Save**。
3. 等待約 1～2 分鐘，在 **Actions** 看到綠色勾勾後，即可開啟公開網址使用。

## 以後怎麼修改？
* **改文字或連結**：在 GitHub 點進 `.html` → 右上角鉛筆圖示修改（檔案上方都有 `【設定區】` 中文註解）→ **Commit changes**。
* **換圖或大改版**：上傳同名新檔覆蓋舊檔。
* **必做**：改完後打開 **`sw.js`**，把 `CACHE_NAME = 'spike-toolbox-v1'` 改成 `v2`（每次更新加 1），學生裝置下次連網就會自動抓到新版！
