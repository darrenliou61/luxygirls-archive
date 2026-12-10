# LuxyGirls Archive｜整理修正版

本專案為個人製作的非官方人物百科與粉絲資料庫，整理 LuxyGirls 現役成員及相關公開資料。

## 名單口徑
- 個人現役成員：22 位，沿用已確認的 Instagram handle 作為穩定 ID。
- 官方團體帳號：`@luxygirlcrew`，獨立列示，不計入個人現役成員人數。
- 共確認 23 個 Instagram 帳號（22 個人帳號＋1 個官方團體帳號）。
- 不收錄未確認的真實姓名、生日、身高、加入日期或經歷；資料不足時保留空白。
- 家伃 Jasmine 兼任團隊經紀工作，成員名單依現役名冊收錄。
- 小蛙的 Dragon Beauties（小龍女）身分列為其他團體關係，不因此增加 LuxyGirls 個人名單。

## 網站頁面
首頁、現役成員、個人頁、團體、職務、經歷、作品、媒體、媒體詳細頁、Podcast、Podcast 詳細頁、活動、活動詳細頁、資料來源及關於本站。

## 資料檔
`members.json`、`roles.json`、`experiences.json`、`groups.json`、`works.json`、`media.json`、`sources.json`、`podcasts.json`、`podcast-groups.json`、`events.json`、`data-manifest.json`。

## 預覽與部署
將本資料夾全部內容放在同一個網站根目錄，以本機伺服器或 GitHub Pages 部署。不要只單獨上傳 HTML；頁面會讀取同層 JSON 與 `assets/` 資源。

本機預覽可在此資料夾執行：

```bash
python -m http.server 8000
```

再以瀏覽器開啟 `http://localhost:8000`。

## 活動資料提醒
本版 `events.json` 目前為空陣列，活動頁會顯示尚無資料；若 GitHub 上已有更新的活動資料，部署時請保留較新的版本，不要以空檔覆蓋。

## 圖片提醒
圖片來源與授權仍需逐項確認；未確認的測試圖片不作為正式人物或媒體封面。
