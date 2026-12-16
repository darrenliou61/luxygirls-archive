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

## 目前資料筆數（2026-12-16 GitHub JSON 實際核對）

以下數字直接依目前預設分支的 JSON 陣列筆數統計；後續更新以 JSON 實際內容為準，並同步更新本節與 `data-manifest.json`。

- 現役個人成員：22 位（官方團體帳號 `@luxygirlcrew` 另列，不計入個人名單）。
- 經歷：145 筆；其中 80 筆具有至少一個 `sourceIds`，65 筆目前沒有來源 ID。
- 作品：176 筆；共 254 個 `memberIds` 成員關聯。作品分類筆數：舞蹈作品 60、節目 43、合作MV 13、音樂作品 14、MV 3、寫真拍攝 12、DJ Mixset 4、Podcast 4、商業廣告 6、微電影 1、戲劇 1、group-music 2、photo-feature 2；分類依 JSON 原始值統計，不自行合併類別。
- 新聞及媒體：23 筆。
- Podcast 單集／節目紀錄：86 筆；Podcast 系列索引：2 筆。
- 活動：0 筆（尚無完成核對並匯入的活動紀錄）。
- 資料來源：34 筆；職務：21 類；團體關係：2 筆。
- YouTube audit：以 GitHub Actions 最新執行結果為準；本統計不以舊快照數字代替最新稽核結果。

## 前端程式結構
- `assets/css/style.css`：舊版基礎樣式入口；共用頁面幾何以 `page-system.css` 為準。
- `assets/css/design-system.css`：頁尾與網站導覽頁等共用結構。
- `assets/css/site-shell.css`：全站深色主題、字體、共用導覽列與頁尾外觀。
- `assets/js/common.js`：內頁共用導覽列、頁尾及索引狀態記憶；載入共用索引 CSS。
- `ASSET_VERSION.md`：本機 CSS／JavaScript 快取版本同步規範；目前版本為 `20261216-24`。修改共用資源時，需同步更新所有引用頁面與 `common.js` 動態載入的索引 CSS。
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
- `groups.html` 的 `.pill-links` 為團體頁快速導覽索引：保留原有六個文字與連結目的地，桌面版六欄等寬並納入共用固定機制；團體頁桌面版另有專屬捲動邊界遮罩，當團體歷史頂線抵達固定索引底線時啟動，遮罩範圍限於 `#history` 內容寬度。手機版不啟用此專屬遮罩，其他頁面不受影響。


## 2026-12-15｜夏芝音樂作品與次分類
- `works.json` 保留 5 筆夏芝 Vian 的 YouTube 音樂作品，全部歸入音樂作品；依使用者提供的標記分為個人創作 3 筆、FEAT. 2 筆。原有 6 筆夏芝舊音樂作品紀錄已刪除，避免舊資料與重新核對後的作品混用。
- 已透過 GitHub Actions 的 YouTube Data API audit 核對 14 個夏芝音樂影片 ID 的標題、發布日期與說明欄；其中同一首《想你的一到九遍》的另一支演唱影片併入既有作品來源，不重複建檔。
- 夏芝個人頁的音樂作品分類下設有三個次分類：個人創作、FEAT.、COVER；目前依使用者標記整理個人創作 3 筆、FEAT. 2 筆、COVER 8 筆。
- 作品卡片標題與日期以 YouTube Data API 回傳資料為依據；本次新增 6 筆舞蹈作品及 1 筆合作 MV，均已核對影片標題與發布日期。
- 作品總數目前為 139 筆；其中 category 為「音樂作品」的紀錄 13 筆。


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


## 2026-12-15｜夏芝節目與其他作品清單
- 夏芝〈公主病〉由音樂作品／個人創作調整至「其他作品」，保留同一作品 ID 與影片網址。
- 依使用者提供的 11 支節目影片更新既有節目紀錄或新增紀錄；所有標題、上架日期及參與資訊均由 YouTube Data API 公開資料核對。
- 既有節目若已在其他成員作品資料中，沿用原紀錄並補入夏芝關聯，不建立重複影片紀錄。


## 2026-12-15｜夏芝舞蹈作品分類顯示修正
- 夏芝 6 筆 VNU Girls／舞蹈影片原始資料已在 `works.json`，`category` 均為「舞蹈作品」、`type` 均為 `dance-video`，成員關聯均包含 `acat0324`。
- 根因為 `member.html` 的 `workCategory()` 將 `dance-video` 映射為「舞蹈／影片」，與成員頁主分類「舞蹈作品」不一致，導致作品無法出現在正確分類。
- 已統一將 `dance-video`、`舞蹈影片`、`舞蹈／影片` 對應至「舞蹈作品」，不重複新增或刪除 6 筆作品。


## 2026-12-15｜幻晞寫真封面測試
- 在幻晞 `xixi.0118` 個人頁先測試 Dcard 寫真封面：`work-xixi-photoshoot-02`、`-03`、`-05`。
- 封面使用各篇 Dcard 原始貼文第一張橫式照片的原圖 CDN URL，寫入作品 `image` 欄位；成員頁既有卡片渲染會優先讀取 `image`，不需改版面程式。
- 另外 4 筆來源頁面目前未能可靠取得圖片／尺寸資料，暫不套用猜測圖片；待能讀取原始貼文後再補。


## 2026-12-16｜第一階段資料統計同步
- 依 GitHub 預設分支 JSON 實際陣列重新統計：成員 22、經歷 145、作品 176、媒體 23、Podcast 86、Podcast 系列 2、活動 0、來源 34、職務 21、團體 2。
- 作品目前有 254 個 `memberIds` 關聯；經歷 80 筆有來源 ID、65 筆尚無來源 ID。未補造來源或活動資料。
- `data-manifest.json` 升版至 2.7，更新日期與資料筆數同步。
- YouTube audit 需以本次 GitHub Actions 重新執行後的快照為準；不手動偽造 YouTube API 回傳內容。


## 2026-12-16｜Podcast 外部連結與自動封面資料修正
- Podcast 主分類保留團體節目、成員節目及新增的「成員受訪」次分類；成員受訪分頁現在可直接選取，不再因缺少按鈕而無法進入。
- 成員受訪單集卡片改為直接開啟該筆紀錄的原始外部平台連結（優先影片連結，其次音訊連結，再依來源及其他版本連結備援），不再導向網站內部 Podcast 單集介紹頁。
- 團體／成員節目系列頁保留作為系列與集數索引；其中每一集卡片改為直接開啟原始 YouTube／Podcast 外部連結，不再先進入內部單集介紹頁。
- 舊的 `podcast-detail.html?id=...` 網址改為相容轉址頁：依單集 ID 讀取 `podcasts.json` 並直接轉往原始平台，避免舊書籤仍進入多餘介紹頁。
- 新增 `assets/js/podcast-metadata.js`：對缺少封面或日期的 Apple Podcasts 紀錄，嘗試透過 Apple Lookup 取得單集標題、發布日期及單集／頻道封面；不覆蓋 JSON 已有的標題、日期及圖片。封面優先使用影片縮圖或單集封面，缺少時使用頻道／系列封面。
- 靜態資料盤點：Podcast 共 86 筆，團體 23、成員 43、成員受訪 20；86 筆均有可用外部連結、均有標題；20 筆原始資料未填單集圖片，另有 1 筆系列型紀錄未填日期。以上缺漏不以猜測資料寫回 JSON，前端透過外部 metadata 與系列封面備援。
- 已將 21 個根目錄 HTML 頁面與 `common.js` 動態載入的索引 CSS 快取版本同步至 `20261216-24`；`ASSET_VERSION.md` 同步更新。
- 驗證範圍：GitHub 原始碼與 JSON 靜態檢查。Apple Lookup 實際跨域回應、封面 CDN 可用性及桌面／手機瀏覽器點擊行為仍需在網站部署後實測。


## 2026-12-16｜林倢 Ollie 人物資料更新
林倢人物頁已補入 AKB48 Team TP 與 LuxyGirls 兩段職涯時間軸、Unit 歷程、劇場及大型舞台紀錄、音樂作品分類與選拔註記。〈機會的順序〉獨立記錄為猜拳大會相關 B 面曲，不列入三次實體主打選拔；〈Luxy Light〉已關聯至林倢個人作品清單。部分歷史活動來源仍標示待核對，未確認的 LuxyGirls 加入月份維持待確認。


## 2026-12-16｜林倢 Ollie 人物頁內容分區
林倢人物頁新增獨立的「劇場公演」、「單曲選拔紀錄」及「重要活動」區塊；個人經歷與團體經歷仍分開呈現。AKB48 三次實體單曲主打選拔、猜拳大會 B 面曲、劇場公演、演唱會活動與 LuxyGirls 音樂作品各自歸類，並同步更新共用人物頁程式的全站快取版本至 20261216-25。


## 2026-12-16｜新增三筆成員外部 Podcast 參與紀錄
- 冰淇淋老師 Katrina＋Ivanka：https://www.youtube.com/watch?v=SfR0WItZq5E
- 冰淇淋老師 Katrina：https://www.youtube.com/watch?v=NffyFoj5pw4
- Zoey：https://www.youtube.com/watch?v=fJZblpLVmhM
- 三筆均收錄於 `podcasts.json`，分類為外部來賓節目（guest），並分別關聯 Katrina（aaaicek1205）、Ivanka（ivankahua）及 Zoey（zoeycho_）。
- 人物頁的 Podcast 參與區會依 `memberIds` 顯示這三筆紀錄；影片封面使用 YouTube hqdefault 圖片。
- 使用者提供的名稱暫作紀錄標題；影片正式標題、發布日期、節目系列名稱及實際訪談內容尚待 YouTube metadata 核對，未自行補寫。
- Podcast 總筆數更新為 89；本次新增 3 筆。

## 2026-12-16｜林倢九筆作品補入 YouTube 連結並移至其他作品
- 依使用者提供的九支 YouTube 影片，補入林倢既有九筆作品紀錄的 `videoUrl` 與 `sources`，不新增重複作品紀錄。
- 對應作品：〈綠草地上的奇蹟〉、〈看見夕陽了嗎？〉、〈嗚吼嗚吼吼〉、〈奔跑吧！企鵝〉、〈無根無據 Rumor〉、〈11月的腳鍊〉、〈夢之路〉、〈Go Now〉、〈機會的順序〉。
- 九筆紀錄的 `category` 統一設為「其他作品」，讓它們顯示在林倢人物頁「其他作品」分類；保留原本 `type: music` 作為作品性質資料。
- 未修改原始作品標題、成員關聯及其他人物資料；作品總筆數不變。

## 2026-12-16｜新增三位成員台北車展活動經歷
- 依台北新車暨新能源車大展官方活動頁（source-038）新增 MITA（mita.___u）、小蛙 Cute Wa（cutewa555）、舒子晨 Nikita（nikita.hsu）三筆個人活動經歷。
- 活動為 2026/01/03「Luxy Girls 美式應援熱舞秀」，官方頁列出演出成員及 13:00–14:00 時段，地點台北世貿。
- 三筆經歷均分類為 `activity`，共用官方來源；未新增作品或影音紀錄。
