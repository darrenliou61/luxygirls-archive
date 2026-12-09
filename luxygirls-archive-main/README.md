# LuxyGirls Archive｜完整整合版

## 本次整合內容

- 現役名單：22 位 LuxyGirls 成員，沿用既有 `handle` 作為穩定 ID。
- 人物資料：角色、公開簡介、可追溯經歷、社群連結、團體關係與來源索引。
- 作品：整理目前已提供的音樂作品名稱；未確認的發行日期與個別演唱分工留白。
- 媒體：4 筆已確認影音／新聞資料，以及 2 筆尚待核對標題與日期的 JKF 寫真連結。
- Podcast：保留 EP0 與 EP1–EP18 的 20 筆既有單集資料；EP8 上下集仍分開，EP1 維持單一網站紀錄。
- Podcast 系列：分開管理 LuxyGirls 自製節目、團體子企劃預留區及成員參與的外部節目。
- 頁面：首頁、成員總覽、人物頁、團體、職務、經歷、作品、媒體、媒體詳細頁、Podcast、Podcast 詳細頁、活動、活動詳細頁、來源及關於本站。

## GitHub 替換順序

1. 先備份目前 GitHub Pages 專案。
2. 先替換資料檔：`members.json`、`roles.json`、`experiences.json`、`groups.json`、`works.json`、`media.json`、`sources.json`、`podcasts.json`、`podcast-groups.json`。
3. 保留現有 `events.json`，不要用本整合包的空檔覆蓋；本次無法從目前可存取的專案檔中讀取它的完整內容。
4. 再替換 HTML：`index.html`、`members.html`、`member.html`、`groups.html`、`group.html`、`roles.html`、`experiences.html`、`works.html`、`media.html`、`media-detail.html`、`podcasts.html`、`podcast-detail.html`、`events.html`、`event.html`、`sources.html`、`about.html`。
5. 最後新增／替換 `assets/css/style.css` 與 `assets/js/common.js`。
6. 確認 GitHub Pages 部署完成後，再逐頁測試首頁、人物頁、媒體詳情及 Podcast 詳情。

## 資料規則

- 不收錄真實姓名或學校資料。
- 未確認的加入月份、生日或身高保留空白。
- 妮摳 Nicole 生日 12 月 11 日、婷婷 Becca 生日 8 月 11 日，依使用者確認更新。
- 以已確認的職務分類整理；家伃 Jasmine 僅列幕後經紀人，不列為舞台表演者。
- 小蛙的 Dragon Beauties（小龍女）身分作為第二團體關係，不擴充 LuxyGirls 主名單。
- 巴斯等非現役成員來賓不放入現役成員 ID 關聯。
- 圖片仍以外部來源為主，尚未執行媒體圖片備份；測試圖片不作為正式封面。
- `events.json` 必須沿用 GitHub 現有版本，避免覆蓋原有活動資料。

## 檔案清單

### JSON 資料
- `members.json`
- `roles.json`
- `experiences.json`
- `groups.json`
- `works.json`
- `media.json`
- `sources.json`
- `podcasts.json`
- `podcast-groups.json`
- `data-manifest.json`

### 網站頁面與資源
- `index.html`、`members.html`、`member.html`
- `groups.html`、`group.html`、`roles.html`、`experiences.html`、`works.html`
- `media.html`、`media-detail.html`
- `podcasts.html`、`podcast-detail.html`
- `events.html`、`event.html`、`sources.html`、`about.html`
- `assets/css/style.css`
- `assets/js/common.js`
