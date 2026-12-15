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
目前 `events.json` 為空陣列（0 筆）。活動頁會明確顯示尚無完成核對的活動紀錄；不得將經歷文字直接複製成活動，也不得補造日期或活動內容。

## 圖片提醒
圖片來源與授權仍需逐項確認；未確認的測試圖片不作為正式人物或媒體封面。


## 管理後台
請參閱 `ADMIN_SETUP.md`。管理員登入頁位於 `admin/index.html`，Supabase 資料庫結構位於 `supabase/schema.sql`。 程式與資料檢查紀錄見 `CODE_AUDIT.md`。

## 2026-12-11 成員頁面版型更新
- 成員總覽改為深色編輯式人物網格，支援搜尋及排序。
- `member.html` 改為 WH-1041 風格的左右雙欄人物主視覺，並以同一模板讀取 22 位成員資料。
- 個人經歷、團體經歷、個人作品分成獨立區塊；資料仍讀取 `members.json`、`experiences.json`、`works.json`。
- 未提供照片的成員以姓名字首作為版面佔位，不自行生成或冒用人物照片。

## 目前資料筆數（2026-12-15 核對）
- 現役個人成員：22 位（官方團體帳號另列）。
- 經歷：105 筆；其中 24 筆尚未建立可追溯的 `sourceIds`。
- 作品：131 筆；共 191 個成員作品關聯。
- 作品分類：舞蹈作品 54 筆、節目 17 筆、寫真拍攝 7 筆；其餘分類依 works.json 實際欄位記錄。iDance Studio 舞蹈作品共 49 筆，另新增 5 筆使用者提供的舞蹈影片待核對標題、日期及成員名單。
- 新聞及媒體：23 筆；幻晞個人寫真已統一歸入 works.json「寫真拍攝」，不重複列入媒體索引。
- Podcast 單集／節目紀錄： 84 筆；節目系列索引：2 筆。
- 活動：0 筆（尚未完成來源核對與匯入）。
- 資料來源：34 筆（新增幻晞 Dcard／SmugMug 寫真來源；原始頁面仍待核對）；職務：21 類；團體關係：2 筆。
- 作品日期：已依 YouTube API 發布日期補齊 66 筆原本空白的日期；另有 10 筆沒有可用 YouTube 發布日期，維持空白。
- iDance 影片說明欄：已逐支檢視 49 支影片的公開說明欄；依明確 Dancer 名單補入 1 筆作品缺少的 6 位成員關聯。

## 前端程式結構
- `assets/css/style.css`：通用元件與頁面結構。
- `assets/css/design-system.css`：頁尾與網站導覽頁等共用結構。
- `assets/css/archive-layout.css`：內容欄寬、卡片網格及斷點配置。
- `assets/css/site-shell.css`：全站深色主題、字體、共用導覽列與頁尾外觀。
- `assets/js/common.js`：內頁共用導覽列、頁尾及索引狀態記憶；載入共用索引 CSS。
- `assets/js/data.js`：統一 JSON 載入、HTTP 狀態與資料格式檢查；必要資料失敗時回報錯誤，選用資料可設定備援值。
- `members.json` 僅保存人物資料；`works.json` 是所有成員作品的唯一資料來源，避免成員資料內重複保存不完整的作品 ID。
- 各頁保留自己的呈現邏輯；人物、經歷、作品及節目資料仍以 JSON 為準。


## 全站主分類／次分類索引固定規則
- 主分類索引先依原本共用規則固定；次分類索引的頂線不得超過主分類索引的底線。
- 次分類索引尚未碰到主分類索引底線前，必須留在正常文件流中，不可提前浮動或固定。
- 次分類索引頂線碰到主分類索引底線時，才固定於主分類正下方；兩者不得重疊，也不得留出額外空隙。
- 主分類解除固定、次分類隱藏或離開有效區域時，次分類同步解除固定並回到原始文件流位置。
- 全站互動統一由 `assets/js/common.js` 管理；次分類樣式由 `assets/css/index-tabs.css` 管理。既有 `.podcast-tabs` 相容；新次分類使用 `.lga-page-subindex` 或 `data-lga-index-level="secondary"`。
- 新增或修改任何頁面索引時，必須區分主分類與次分類層級，並檢查桌面、手機、捲動回頂及頁尾附近的定位行為；不得另寫互相衝突的頁面專屬固定程式。


## 2026-12-15｜夏芝音樂作品與次分類
- `works.json` 保留 5 筆夏芝 Vian 的 YouTube 音樂作品，全部歸入音樂作品；依使用者提供的標記分為個人創作 3 筆、FEAT. 2 筆。原有 6 筆夏芝舊音樂作品紀錄已刪除，避免舊資料與重新核對後的作品混用。
- 已透過 GitHub Actions 的 YouTube Data API audit 核對 14 個夏芝音樂影片 ID 的標題、發布日期與說明欄；其中同一首《想你的一到九遍》的另一支演唱影片併入既有作品來源，不重複建檔。
- 夏芝個人頁的音樂作品分類下設有三個次分類：個人創作、FEAT.、COVER；目前依使用者標記整理個人創作 3 筆、FEAT. 2 筆、COVER 8 筆。
- 作品卡片標題與日期以 YouTube Data API 回傳資料為依據；本次新增 6 筆舞蹈作品及 1 筆合作 MV，均已核對影片標題與發布日期。
- 作品總數目前為 131 筆；其中 category 為「音樂作品」的紀錄 14 筆。


## 2026-12-15｜成員個人頁 Podcast 顯示修正
- `member.html` 的 Podcast 作品整合條件同時讀取 `podcasts.json` 的 `hostIds` 與 `memberIds`；主持、共同主持及受邀來賓紀錄均可顯示於相關成員個人頁。
- 不更動 Podcast 原始資料、不將來賓改列主持；`podcastRole` 只作為前端衍生角色資訊。


## 2026-12-15｜夏芝 Podcast 個人頁清單調整
- 夏芝個人頁不再自動顯示 `podcasts.json` 中原有 10 筆主持／來賓關聯紀錄；原始 Podcast 資料保留，不刪除。
- 夏芝個人頁改以 `works.json` 中使用者指定的 4 支 Podcast YouTube 影片為準；標題與發布日期由 YouTube Data API 核對。
- 其他成員個人頁的 Podcast 顯示邏輯不變。


## 2026-12-15｜夏芝〈公主病〉個人創作
- 新增 YouTube 影片 `FNtm2xKHj9U` 至夏芝個人創作分類。
- YouTube Data API 說明欄標示正式發行日期為 2026-04-02；歌手為夏芝 Vian，製作／作曲／作詞為丘暘 Yang Chiu。
