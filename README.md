# SPIKE 機器人實驗室｜Tool-box

LEGO Education SPIKE Prime 教學與競賽輔助工具入口（支援 GitHub Pages 與 PWA 離線存取）。

## 檔案結構
```text
├── index.html          # 首頁 Tool-box（導覽列含地圖重建、程式範例、複習簡報）
├── motor-simu.html     # 馬達動作模擬（真實軌跡 / 定點旋轉 / B輪-1換算 / 雙輪與前顏感軌跡 / 瞬心 ICC）
├── map-builder.html    # 地圖重建（偏航角還原 2D 路線 / 感測器補償 / 曲率上色 / × 標記點 / 教學動畫）
├── examples.html       # 程式範例（四張高解析積木圖、放大檢視、複製筆記）
├── slides.html         # 複習簡報（18 頁投影片瀏覽、總覽縮圖、全螢幕與翻頁）
├── manifest.json       # PWA 離線安裝設定
├── sw.js               # Service Worker 離線快取控制（目前版本：spike-toolbox-v12）
├── icons/              # 網站與主畫面圖示（icon.svg、icon-192.png、icon-512.png）
├── images/             # 四張範例積木圖 PNG
└── slides/             # 複習簡報圖片（01.jpg ～ 18.jpg）
```

## 新增與重點功能說明
- **複習簡報（`slides.html` + `slides/`）**：新增 18 頁投影片檢視頁面，支援 **全部頁面總覽**、下拉選頁、**全螢幕模式**、鍵盤方向鍵／`PageUp`／`PageDown`／空白鍵／`Home`／`End`／`Esc` 與手機左右滑動翻頁，全數頁面已納入離線快取。
- **地圖重建（`map-builder.html`）**：
  - **使用教學視窗**：進頁可查看探路程式積木圖（支援點擊放大燈箱）與 `table` 表單「**⋯ → 复制**」互動小動畫，可勾選「不再顯示此提示」，隨時能從右上角重新開啟。
  - **數據解析與繪圖強化**：自動忽略左側序號欄、依真實彎道半徑（R）自動分三色上色（直線／緩彎／急彎）、支援**感測器到輪子距離補償**、線上圈數刻度顯示與純黑 1.25 cm 線條預覽。
  - **`×` 標記點功能**：提供「**🔍 看圈數**」與「**✕ 新增 × 標記**」雙模式；點擊路線即可放置橘色 `×1`、`×2`… 標記點並標示圈數，支援按住拖曳微調、下方標籤單獨刪除或一鍵「清除所有 ×」。
  - **自動暫存與換路線提醒**：自動將路線數據、硬體尺寸與 `×` 標記點暫存在裝置瀏覽器（`localStorage`），貼上新路線時會詢問是否清除舊 `×`。
- **馬達動作模擬（`motor-simu.html`）**：擴充**雙輪輪跡**、**前顏感軌跡**、**瞬心 ICC 與半徑**顯示開關，並可自訂兩輪中心距（軸距）、顏感前伸距、輪胎一圈周長與 100% 滿速（cm/s）。
- **全域導覽列與離線快取（`sw.js`）**：各頁面右上角統一加入「**複習簡報**」按鈕；`PRECACHE_ASSETS` 已涵蓋 `slides.html` 與 `slides/01.jpg`～`18.jpg`，共快取 **32 筆**靜態資源。

## 上傳至 GitHub Pages 步驟
1. 將本資料夾內**所有檔案與資料夾**（`icons/`、`images/`、`slides/` 要保留資料夾結構）拖曳上傳至 GitHub 公開儲存庫根目錄，按 **Commit changes**。
2. 前往儲存庫 **Settings → Pages** → **Build and deployment** → Branch 選 `main`、資料夾選 `/ (root)` → **Save**。
3. 等待約 1～2 分鐘，在 **Actions** 看到綠色勾勾後，即可開啟公開網址使用。

## 以後怎麼修改？
- **改文字或連結**：在 GitHub 點進 `.html` → 右上角鉛筆圖示修改（`index.html`、`examples.html` 上方都有 `【設定區】` 中文註解）→ **Commit changes**。
- **增減簡報頁數**：上傳新圖片到 `slides/`，並同步修改 `slides.html` 的 `SLIDES` 清單。
- **換圖或大改版**：上傳同名新檔覆蓋舊檔（若未異動圖片，不用重傳 `icons/`、`images/`、`slides/`）。
- **必做**：改完後打開 **`sw.js`**，把目前 `CACHE_NAME = 'spike-toolbox-v12'` 改成 `v13`（每次更新加 1）；若有新增檔案或圖片，記得一併加進 `PRECACHE_ASSETS` 清單，學生裝置下次連網就會自動抓到新版！
