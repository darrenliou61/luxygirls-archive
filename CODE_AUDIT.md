# LuxyGirls Archive｜程式與資料總檢查

檢查日期：2026-12-15  
檢查基準：GitHub 預設分支目前版本  
檢查範圍：59 個專案檔案（HTML、CSS、JavaScript、JSON、SQL、文件及靜態資產）

## 已修正

1. **Supabase SQL**
   - 修正 `can_manage_admins()` 與 `is_owner()` 的 dollar-quote 語法。
   - `groups` 增加 `member_ids`。
   - `media` 增加 `event_ids`。
   - 加入 `ADD COLUMN IF NOT EXISTS`，支援既有資料表補欄位。

2. **作品資料單一來源**
   - 從 22 筆 `members.json` 記錄移除舊的 `works` 陣列。
   - `member.html` 不再合併舊作品陣列。
   - 成員作品統一由 `works.json` 的 `memberIds` 關聯。

3. **後台欄位對應**
   - `sources.date` 對應資料庫 `published_at`。
   - `media.type` 對應 `media_type`。
   - `media.eventIds` 對應 `event_ids`。
   - `groups.memberIds` 對應 `member_ids`。
   - 補齊來源、媒體與團體欄位的反向資料映射。

4. **文件及統計**
   - 更新 `data-manifest.json` 實際筆數及檔案清單。
   - 更新 `README.md` 的架構、統計及活動資料說明。
   - 將舊版 `README.txt` 標示為停止維護。
   - 在 `ADMIN_SETUP.md` 說明 Podcast 尚未納入 Supabase CRUD。

## 靜態驗證結果

| 驗證項目 | 結果 |
|---|---|
| JSON 格式 | 全部通過 |
| 成員數 | 22 |
| 經歷數 | 105 |
| 作品數 | 98 |
| 新聞及媒體數 | 30 |
| Podcast 紀錄數 | 82 |
| Podcast 系列數 | 2 |
| 活動數 | 0 |
| 來源數 | 27 |
| 職務數 | 21 |
| 團體數 | 2 |
| 重複作品 ID | 未發現 |
| 重複成員作品欄位 | 已移除 |
| 成員、作品、經歷、媒體、Podcast、職務、團體及來源關聯 | 未發現懸空 ID |
| Manifest 統計 | 與實際 JSON 一致 |
| SQL dollar quote | 3 組成對 |
| 後台已知欄位映射 | 已核對 |

## 尚未完成的範圍與驗收限制

- Podcast 與 Podcast 系列目前仍由 JSON 提供前台資料，尚未建立 Supabase 後台 CRUD。
- 本次沒有 Supabase 專案連線，因此 SQL 尚未在使用者的實際資料庫執行。
- 本次是程式碼與資料靜態檢查，沒有實際 iOS Safari／桌面瀏覽器的完整互動及視覺驗收。
- CSS 中仍保留部分頁面專屬的歷史樣式；共用定位與寬度已集中至 `page-system.css`，剩餘頁面專屬規則仍需配合瀏覽器畫面逐項驗收。
- 外部新聞、YouTube、圖片及音訊網址未逐一進行即時可用性測試。

## 全站共用架構清理（2026-12-15）

1. 將桌面／手機側欄、內頁主內容寬度、頁尾位置集中到 `assets/css/page-system.css`。
2. 統一桌面側欄 303px、內容最大寬度 930px、桌面留白 40px、手機留白 17px；共用斷點為 760px。
3. 將舊版 `content-width-fix.css` 與 `archive-layout.css` 的重複規則退役，主要頁面不再引用。
4. 從 `site-shell.css` 移除過期 topbar 樣式、258px／790px 舊版幾何、重複桌面側欄、重複通用手機定位及失效標題面板規則；保留色彩主題、卡片狀態與團體時間軸等頁面專屬樣式。
5. 將全站標題面板的尺寸、間距、字體及手機斷點規則集中至 `page-system.css`，不再依賴舊 topbar 選擇器。
6. 20 個主要 HTML 頁面統一載入 `page-system.css`；共用 JS、site-shell 與預覽字體資產統一使用 `20261215-1` 快取版本。
7. `common.js` 動態載入的 `index-tabs.css` 同步更新為 `20261215-1`。

### 架構職責

| 檔案 | 唯一職責 |
|---|---|
| `page-system.css` | 共用側欄、主內容寬度、響應式與頁尾定位 |
| `site-shell.css` | 色彩主題、卡片狀態、頁面專屬視覺及團體時間軸 |
| `design-system.css` | 頁尾與網站導覽等共用結構 |
| `index-tabs.css` | 索引與分類按鈕 |
| `preview-typography.css` | 預覽清單字體 |
| `common.js` | 共用導覽、頁尾與成員作品索引互動 |

### 本階段靜態檢查

- 20 個主要 HTML 頁面均已載入 `page-system.css`。
- 20 個主要 HTML 頁面均已移除退役 CSS 的引用。
- 20 個主要 HTML 頁面的共用 JS、主題 CSS 與預覽字體版本一致。
- `page-system.css`（469 行）與 `site-shell.css`（747 行）大括號配對檢查通過。
- `site-shell.css` 不再包含舊 `.lga-topbar`、258px 側欄或 790px 內容寬度規則。
- 舊 `content-width-fix.css`、`archive-layout.css` 已從儲存庫刪除。
- 尚未完成 iOS Safari、桌面瀏覽器的實際視覺與互動驗收。

## 資料保護原則

- 不自行補造人物經歷、作品、活動或來源。
- 不以空資料覆蓋既有已確認內容。
- 不將作品紀錄複製到經歷資料。
- 不將尚未整合的後台功能描述為已完成。
