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
- CSS 中仍有歷次版型調整留下的多段覆蓋規則；未經實際畫面比對，不任意合併或刪除，以免破壞已確認的手機與桌面版型。
- 外部新聞、YouTube、圖片及音訊網址未逐一進行即時可用性測試。

## 資料保護原則

- 不自行補造人物經歷、作品、活動或來源。
- 不以空資料覆蓋既有已確認內容。
- 不將作品紀錄複製到經歷資料。
- 不將尚未整合的後台功能描述為已完成。
