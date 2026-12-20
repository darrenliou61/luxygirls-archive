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
- `ASSET_VERSION.md`：本機 CSS／JavaScript 快取版本同步規範；目前版本為 `20261220-26`。修改共用資源時，需同步更新所有引用頁面與 `common.js` 動態載入的索引 CSS。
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

## 2026-12-16｜舒子晨 Nikita 完整人物職涯整理
- 擴充 `members.json` 人物介紹與職務定位，明確區分早期 Luxy Girls 淵源及 2023 年隊長身分回歸。
- 擴充 `experiences.json`：補入舞蹈起步、2013《超級模王大道2》、2015–2016 個人演藝、2017 寫真出版、2017–2021 主持發展、影視演出、2019《RED ANGEL》及 2026《長照症》；既有《大學生了沒》、犯規小姐及團體經歷更新文字，避免重複。
- 擴充 `works.json`：新增 4 筆戲劇／電影、1 筆個人寫真出版、9 筆節目紀錄；保留既有 3 筆個人音樂作品，未將 Luxy Girls 團體單曲併入個人作品。
- 新增 `source-039` 至 `source-046`，採用中央社、八大電視、Style Master、GQ、城邦讀書花園、NOWnews、鏡週刊等公開資料。
- 尚待補證：早期 Luxy Girls 加入／離開年份、各節目完整集數及任職期間、部分影視角色正式演職員資料、2026《長照症》正式發行日及官方來源。對於未確認細節保留待核對，不以推測補值。

## 2026-12-16｜舒子晨 Nikita 職涯資料補充核對
- 補入 `source-047`（TVBS 2023/04 回鍋與隊長職務）及 `source-048`（NOWnews 2024 隊長應援紀錄），修正先前暫用但未建立的來源 ID。
- 作品資料的 `sources` 統一存放可開啟的來源網址；經歷資料則以 `sourceIds` 關聯 `sources.json`。
- 舒子晨本次新增 9 筆經歷、14 筆作品紀錄（其中 3 筆原有個人音樂作品保留並補正來源／日期），新增來源 10 筆（source-039–048）。

## 2026-12-16｜補入舒子晨團體音樂與賽事經歷
- 新增 `source-049` CheerOnAir 舒子晨人物資料頁，補強 2026 年〈Luxy Light〉團體歌曲參與資訊。
- 將舒子晨加入既有團體作品 `work-group-luxy-light` 的成員關聯，並在團體經歷中註明主唱及共同製作；不另建個人單曲紀錄。
- 新增兩筆團體經歷：〈Luxy Light〉團體音樂合作，以及 2023 起 SBL 彰化柏力力應援與體育賽事活動；逐場細節仍待核對。

## 2026-12-16｜舒子晨人物頁內容完整度覆核
- 補充「犯規小姐」代表舞蹈內容（〈New Thang〉、EXID〈Up & Down〉、〈Body On Me〉、〈哈味舞〉），維持團體經歷，不另製作缺乏直接影片來源的作品卡片。
- 補充 Luxy Girls 參與威廉瓊斯盃、明星公益棒球賽、高雄愛河端午龍舟嘉年華及味全龍球迷感謝祭等團體活動概況；個別日期及成員出席仍待逐場核對。
- 最終資料檢查：舒子晨關聯 18 筆經歷、22 筆作品（含 3 筆個人音樂、1 筆團體單曲、4 筆影視、13 筆節目、1 筆寫真）；所有經歷來源 ID 均可解析，作品來源欄位均為網址。

### 2026-12-16｜小蛙 Wa 成員介紹更新
- 完整整理小蛙 Wa（洪薏婷）的個人介紹，補入《菱格世代 DD52》、2022 年加入 Dragon Beauties、正式成員背號 #55、Luxy Girls 雙團體經歷，以及 2024 年起擔任小龍女舞蹈總監的職涯脈絡。
- 本次僅更新 `members.json` 的人物介紹，不新增經歷卡片、舞蹈作品卡片或其他作品資料。
- 未確認的編舞署名與舞台負責範圍不當作個人作品；身高差異保留不定值，2027 年 AMAZE 職務不提前列為已完成經歷。

### 2026-12-16｜小蛙 Wa 經歷資料整理
- 將人物簡介維持精簡，並將職涯細節整理至 `experiences.json`，目前小蛙共 9 筆經歷。
- 補入學生時期舞蹈背景、2020 年《菱格世代 DD52》、2022/08 Dragon Beauties 練習生、2023 年正式成員／背號 #55、2024 年舞蹈總監，以及 Luxy Girls 團體演出脈絡。
- 更新既有經歷描述，區分個人發展、Dragon Beauties 職務與 Luxy Girls 團體活動；未確認的加入年份、轉正日期及節目分工保留待核對。
- 本次未新增任何 `works.json` 作品紀錄或作品卡片。


## 2026-12-17｜FURUKE 寫真 metadata 擷取測試程式
- 沿用既有 `scripts/audit-furuke-photoshoots.mjs` 與 `.github/workflows/furuke-photoshoot-audit.yml`，修正為只測試雪莉四筆 FURUKE 寫真紀錄（work-shirley-photoshoot-01 至 -04）。
- 標題直接讀取 `og:title`，只移除開頭的 `Furuke |` 網站前綴；保留文章原始標點、空格及 emoji。
- 封面直接讀取 `og:image`，不再以頁面中任意第一張 `<img>` 取代。
- 日期依序讀取發布時間 metadata、JSON-LD、`time[datetime]` 及頁面可見日期；無法辨識時保留空值並標示缺漏。
- 擷取結果只寫入 `furuke-photoshoot-audit.json` 供人工核對，不會自動覆蓋 `works.json`。此階段只驗證四筆樣本，不代表已通過全面導入。


## 2026-12-17｜FURUKE metadata 全作品來源自動掃描
- `scripts/audit-furuke-photoshoots.mjs` 改為每次讀取完整 `works.json`，逐筆掃描所有 `sources` 網址；主網域 `furuke.com`、`www.furuke.com` 及其子網域均自動納入，不再使用固定作品 ID。
- 每一個符合條件的 FURUKE 來源網址各自擷取 `og:title`、`og:image` 及發布日期；圖片路徑與檔名完全動態讀取，不限制 CDN 資料夾或雜湊格式。
- 稽核報告 `furuke-photoshoot-audit.json` 記錄掃描作品數、FURUKE 來源數、唯一網址數、擷取結果及缺漏／失敗狀態。
- 維持 review-only：只產生稽核報告，不自動覆寫 `works.json`；圖片仍使用 FURUKE 外部 CDN，不下載至網站。


## 2026-12-17｜FURUKE metadata 核對通過後自動同步作品資料
- 只有標題、日期、`og:image` 三項皆成功擷取，且同一作品的多個 FURUKE 來源結果一致時，才自動同步至 `works.json` 的 `title`、`date`、`image`。
- 欄位缺漏、擷取失敗、來源結果衝突或找不到對應作品時，跳過該筆，不以空值覆蓋既有資料。
- 同步後更新 `updatedAt`；外部 CDN 圖片網址原樣保存，不下載圖片。
- GitHub Actions 同次提交 `works.json` 與稽核報告，並排除 Actions bot 自身 push 事件以避免工作流程循環。

## 2026-12-17｜幻晞六筆 Dcard 寫真封面補齊
- 依各篇 Dcard 文章網址與使用者逐筆整理的文章／封面對應，補齊 `work-xixi-photoshoot-01` 至 `-06` 六筆作品的 `image`。
- 統一採用各篇原始 HTML `imageSrcSet` 的高解析度 `1280.webp`，保留 `sources`、作品標題、日期及其他欄位；不依圖片清單順序猜測配對。
- Dcard 伺服器端自動擷取仍受 HTTP 403 限制；本次六筆封面是依已確認的文章對應資料寫入，不能將此結果誤認為 GitHub Actions 已能自動讀取 Dcard。

## 2026-12-17｜Dcard 多來源封面辨識規則
- `scripts/audit-dcard-covers.mjs` 改為依序掃描文章 HTML 的 preload `imageSrcSet`、Open Graph／Twitter metadata、`img/source` 的 `src`／`srcset`／data attributes，以及 HTML 內嵌的 Dcard CDN 圖片網址。
- 僅接受 `megapx-assets.dcard.tw/images/<UUID>/(1280|640).(webp|jpg|jpeg)`；優先挑選 1280.webp，並以圖片 HEAD／Range GET 驗證可讀取後才同步。
- 文章 HTML 讀取與圖片 CDN 驗證分開記錄；若 Dcard 文章端回應 403，保留原封面、不以未驗證資料覆蓋。文章存取限制仍待獨立處理。

## 2026-12-17｜Dcard 文章讀取器獨立化
- Dcard 封面稽核加入獨立文章讀取流程：先使用一般 HTTP；遇到 403／429／503 時改用 Playwright Chromium 載入公開文章並讀取渲染後 HTML。
- GitHub Actions 安裝 Playwright 與 Chromium。若遇到互動式人機驗證頁，不嘗試自動解題或繞過，記錄失敗並保留原封面。
- 圖片多來源辨識、CDN 可用性驗證及資料同步邏輯維持獨立，文章讀取方法會記錄於稽核報告。

## 2026-12-17｜Dcard 自動化降級為輕量檢查
- 依維護成本考量，停止 Dcard Playwright／Chromium 文章讀取器，不再安裝瀏覽器套件，也不串接 Cloudflare 或其他外部服務。
- Dcard 稽核只使用一般公開 HTTP 讀取文章 HTML；若回應 403／429／503 或其他非成功狀態，記錄讀取失敗並保留原有封面，不嘗試重試、繞過或自動解題。
- 保留多來源圖片辨識、Dcard CDN 圖片網址格式檢查、HEAD／Range GET 可用性驗證，以及「所有來源完整且結果一致才同步」的保護規則。
- 未完成文章讀取的項目不進行圖片驗證或資料覆蓋；此自動化僅作輕量檢查，封面缺漏改由人工補充。
- FURUKE 自動化不受本次調整影響。


## 2026-12-17｜成員個人頁照片輪播與手機版間距規範
- 成員個人頁照片區採直式 **3:4** 比例；手機版維持此比例，圖片以 `object-fit: cover` 顯示。
- 照片區最多收錄 4 組，每組資料使用 `members.json` 的 `images` 陣列，欄位為 `image`（圖片直連網址）及 `link`（該張照片點擊後開啟的外部貼文網址）。圖片與連結必須逐組配對，不可共用錯誤連結。
- `images` 最多讀取前 4 組；若成員尚未設定 `images`，前端沿用舊欄位 `image`、`imageLink` 作為相容備援，不可因此讓既有成員照片消失。
- 照片輪播採直接拖曳：照片跟隨手指／指標連續移動，放開後依拖曳距離滑動或回彈；首尾以複製投影片銜接，形成無縫循環。保留左右控制、頁數指示及每張照片各自的外部連結；拖曳手勢不得誤觸連結。
- 手機版頁首底線至「返回成員列表」文字上方間距為 **10px**；返回文字下方至照片框上方間距為 **10px**。這兩段間距不可混為照片與姓名的距離。
- 照片底部至姓名區塊上方內距為 **12px**；姓名區塊下方內距維持 **30px**。此規則需在 `page-system.css` 的共用 `.intro` 規則中維護，避免被頁面內或其他手機斷點規則覆蓋。
- 修改共用 CSS 後，必須同步更新 `member.html` 的 CSS 查詢版本，避免手機瀏覽器繼續載入舊快取；檢查時分別核對頁首／返回文字、返回文字／照片、照片／姓名三段距離。
- 本規範目前以夏芝 `acat0324` 作為四組照片輪播測試頁；其他成員套用相同版型時，只有在 `images` 資料有提供時才顯示多張照片。
