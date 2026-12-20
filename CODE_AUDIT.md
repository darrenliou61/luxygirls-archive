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


## 2026-12-15｜全站導覽、介紹面板、成員作品與 Podcast 單集修正
- 全站側欄／手機頁首導覽連結明確取消底線；當前頁面只以橘色文字標示。
- 所有內頁介紹面板最大寬度改為共用 930px，統一標題、眉標與介紹文字左對齊、字級及行高；手機維持共用 17px 外側安全留白。
- 團體頁 `CURRENT MEMBERS` 統計標籤固定單行顯示。
- 影視頁移除「全部影視」索引，預設顯示「官方影音／節目」；其餘分類仍依資料數量啟用／停用。
- 成員作品載入改為 `works.json` 必要資料，不再因載入失敗而靜默以空陣列呈現；Podcast 作品只讀取 `hostIds`，避免把受訪／出席者當成主持作品。
- 作品分類映射補齊；三筆 Y2K 舞蹈影片明確歸入「舞蹈／影片」，原始標題、成員關聯與來源連結不變。
- Podcast 單集卡片加入固定可見的背景備援層與明確卡片高度／疊層規則，封面載入失敗時仍顯示單集標題與日期。
- 目前資料靜態盤點：`works.json` 共 98 筆、110 個成員關聯，全部 98 筆均有有效的 `memberIds`；分類為音樂作品 18、舞蹈／影片 54、寫真拍攝 9、節目 17。22 位成員中，15 位目前有已關聯作品、7 位尚無作品關聯；不將團體或他人成員作品擅自分派給這 7 位。
- `podcasts.json` 共 82 筆：團體 21、成員 43、受訪 18；其中 25 筆單集具有明確主持人欄位，共 26 個主持人關聯，個人頁只納入這些明確主持紀錄。
- 20 個主要 HTML 頁面均更新 `page-system.css?v=20261215-2`；靜態檢查確認全數引用新版本。尚未以實際 iOS Safari／桌面瀏覽器完成視覺驗收。


## 2026-12-15｜團體、成員列表、成員個人頁寬度根因修正
- 根因：`page-system.css` 舊有 `body.archive-group-page main`、`body.archive-members-page main`、`body.archive-member-page main` 將三頁的 `main` 強制設為 `width:min(930px,100%)` 並以 viewport 為基準置中；這與全站桌面版「303px 側欄之後的內容區」定位互相衝突。手機版另有三頁專用 main padding，形成第二套 gutter 來源。
- 修正：移除三頁獨立 main 寬度／置中／padding 規則，改由全站 canonical main geometry 統一管理；三頁第一層內容區塊明確使用同一個 930px 內容框，手機全寬並沿用共用 17px 外側安全留白。
- `members.html` 移除舊的 `width:min(930px,calc(100% - 48px)) !important` 規則，避免在共用 main 內再次縮窄。
- 三頁舊的 `--max` 設計變數統一調整至 930px，避免殘留 1180px／1280px 的頁面寬度標準。
- 20 個主要 HTML 頁面更新載入 `page-system.css?v=20261215-3`。
- 這次只調整版型幾何與 CSS 引用，不更動任何人物、作品、經歷、Podcast 或團體資料。
- 已完成程式碼靜態檢查；尚未有真實 iOS Safari／桌面瀏覽器畫面可驗證最終像素結果。


## 2026-12-15｜全站頁面索引固定規則
- 將原本僅限 `member.html` 的手機作品分類固定程式，移入 `assets/js/common.js` 作為全站共用行為。
- 統一識別標記為 `.lga-page-index`；舊有 `.archive-tabs`、`.podcast-tabs`、`.work-category-filters` 同時保留相容。
- 已將成員作品、Podcast、影視、新聞索引標記為 `lga-page-index`。
- 桌面索引固定於主內容頂端；手機索引固定於行動版頁首下緣。保留原始寬度與水平位置，使用 spacer 防止捲動時內容位移。
- 回捲至原始位置前解除固定；接近頁尾時解除固定，避免遮擋頁尾。
- 固定狀態視覺統一由 `assets/css/index-tabs.css` 管理。
- 已更新全站共用 JS 快取版本至 `20261215-3`，索引 CSS 至 `20261215-2`。
- 本次未更動人物、作品、經歷或節目資料；尚待真實瀏覽器進行桌面／手機滾動驗收。


## 2026-12-15｜團體／成員頁面版型統一
- 確認舊版 `groups.html`、`members.html`、`member.html` 各自保留獨立內嵌版型，且 `site-shell.css` 曾重複定義這三頁的主容器寬度、置中及手機左右留白，與 `page-system.css` 的共用規則互相覆蓋。
- 移除 `site-shell.css` 中重複的團體／成員頁面主容器與手機寬度覆寫，保留團體時間軸等必要元件樣式。
- 在 `page-system.css` 集中管理三頁的桌面主內容位置、930px 內容上限、40px 桌面留白、17px 手機留白，以及第一層區塊寬度。
- 統一團體介紹、成員列表介紹與成員個人簡介文字為相同字體及行高規格；標題層級同步。
- 保留照片、人物資料、成員名單、團體時間軸、個人經歷與作品資料，不修改內容資料。
- 已更新三頁的 CSS 快取版本；本次為靜態結構整理，尚未完成真實瀏覽器視覺驗收。

- 第二輪清理再移除 `site-shell.css` 中完整的舊「Unified group and member page system」區塊（約 7,856 字元），以及 `page-system.css` 中重複的舊內容框區塊（約 2,181 字元）；團體時間軸必要的專屬排版仍保留。
- 清理後 `site-shell.css`、`page-system.css` 的 CSS 大括號配對均通過；三個頁面已使用最新 `site-shell.css?v=20261215-2` 與 `page-system.css?v=20261215-5`。


## 2026-12-15｜團體／成員寬度與個人作品顯示障礙排除
- page-system.css：在既有 canonical main frame 下，移除 groups.html 的 .content、members.html 的 .toolbar／.section 第二層水平 padding；這些內層區塊統一沿用主容器提供的 40px 桌面／17px 手機 gutter。
- groups.html、members.html、member.html 更新共用 page-system.css?v=20261215-6。
- member.html：作品分類索引新增「全部作品」並設為每次進入個人頁的預設分類；移除舊的 localStorage 分類還原，避免先前選取的單一分類讓其他作品被隱藏。
- 修正作品類型映射：dance-video 明確歸入「舞蹈／影片」；移除重複 video key，category 優先、type 備援的資料判斷保留。
- 作品分類索引桌面版改為 9 等寬欄位；平板／手機仍採 4 欄響應式配置。
- works.json、members.json 靜態核對：98 筆作品、110 個成員關聯，沒有無效 member handle；分類數為音樂作品 18、舞蹈／影片 54、寫真拍攝 9、節目 17。
- 22 位成員中 15 位目前有作品關聯、7 位在現有 works.json 中沒有作品關聯：雪莉 Shirley、艾雲 Ivanka、沙沙 Sasha Sasaya、佩潔 PJ Chen、家伃 Jasmine、吉吉 Ginny、冰淇淋 Katrina。此七位不以經歷資料或他人作品補造作品。
- 人物、作品、經歷、Podcast JSON 原始內容均未更動。
- 驗證範圍：靜態 CSS／HTML／JavaScript 與 JSON 關聯檢查；尚未完成真實 iOS Safari／桌面瀏覽器視覺驗收。


## 2026-12-15｜iOS 成員作品空白與團體／成員手機寬度根因修正
- 根因（寬度）：site-shell.css 的 @media(max-width:760px) 通用 main 選擇器 body:not(.home-page) main，其優先權高於 page-system.css 團體／成員頁 main 規則，仍套用 width:calc(100% - 32px)；同時 page-system.css 又加上左右 17px padding，造成內容框不對稱縮窄。
- 修正：site-shell.css 通用手機 main 寬度規則排除 archive-group-page、archive-members-page、archive-member-page；這三頁由 page-system.css 唯一控制 width:100%、左右 17px gutter。對照頁為 news.html／podcasts.html 的 main.archive-page。
- 根因（作品呈現）：成員作品卡片以絕對定位的圖片／標題作為內容，卡片高度只依賴 aspect-ratio；iOS Safari 手機端可能未可靠產生 grid item 高度。改為手機明確 height clamp、min-height、width:100%，不再只依賴 aspect-ratio。
- 回復成員作品分類原始用途，移除先前誤加的「全部作品」按鈕；初始選取第一個有作品的分類。
- 截圖成員為幻晞 Kim Xi（xixi.0118），現有 26 筆作品關聯：節目 17、寫真拍攝 9。這兩類在截圖中啟用，其餘分類無此成員作品關聯而停用；JSON 資料未修改。
- 三頁更新 CSS 快取版本：site-shell 20261215-3、page-system 20261215-7。
- 已靜態檢查 HTML、CSS 與 JSON 關聯；尚未完成 iOS Safari 真機視覺回歸，不能宣稱視覺驗收完成。


## 2026-12-15｜手機版通用規則確認
- 使用者已確認最新手機版顯示正常。
- 將本次修正的根因與解法升級為全站通用規則：手機 main 寬度由 `page-system.css` 統一管理為 100%，左右 17px 安全留白只套用一次；不得由 `site-shell.css` 或頁面內嵌 CSS 再以 `calc(100% - Npx)` 縮窄主內容。
- 通用選擇器不得以較高優先權覆蓋共用主內容框；如需頁面例外，必須明確排除並記錄原因。
- 對內部使用絕對定位內容的手機卡片，必須設定明確 `height`／`min-height` 與 `width:100%`，不可只依賴 `aspect-ratio`，避免 iOS Safari 卡片高度塌陷、只剩索引而內容空白。
- 適用所有既有與未來手機版頁面，包括團體、成員、作品、新聞、Podcast、影視及活動列表。
- 本次手機版結果已由使用者實際檢視並確認正常；後續新增／修改頁面必須依此規則回歸檢查。


## 2026-12-15｜桌面版團體／成員頁寬度衝突修正
- 使用者提供團體頁與成員列表頁桌面截圖，顯示上方介紹主視覺明顯寬於下方列表；對照首頁 930px `.main-inner` 後進行 CSS cascade 檢查。
- 根因位於 `page-system.css` 早期規則：`body.archive-group-page main > .hero`、`body.archive-members-page main > .hero` 及相關選擇器以較高優先權設定 `width:100%; max-width:100%`，覆蓋後續共用 930px 內容框。
- 修正：移除舊主視覺的寬度／最大寬度指定，保留背景、邊框與間距；團體頁 hero-inner 保持填滿受限面板，其餘主視覺與列表寬度完全交由共用內容框控制。
- 團體、成員列表、成員個人頁的 `page-system.css` 快取版本統一更新為 `20261215-8`，確保瀏覽器載入修正後的 CSS。
- 靜態驗證：檢查舊高優先權滿版規則已移除，三頁均引用新版本；共用規格補入桌面版 930px 對齊原則。
- 尚未取得修正後的即時桌面瀏覽器截圖；此項視覺驗收仍待使用者刷新頁面確認。


### 桌面版寬度修正後續清理
- 進一步移除舊手機版區塊中重複指定團體／成員主視覺、搜尋列與列表寬度的規則，這些尺寸現在只由 canonical main frame 管理。
- 保留手機版必要的元件內部排版（例如團體 hero 內距、成員搜尋列直向排列、卡片欄數），不更動已由使用者確認正常的手機版呈現。
- `groups.html`、`members.html`、`member.html` 的共用 CSS 快取版本更新為 `20261215-9`。
- 再次靜態驗證：CSS 大括號平衡；舊桌面版主視覺滿版覆寫數量為 0；重複手機版直接子層寬度覆寫不存在；三頁均引用 `20261215-9`。


## 2026-12-15｜桌面定位與 YouTube 日期流程統一
- 團體／成員介紹面板原先被 `margin:0 0 36px!important` 強制靠左；修正為水平置中，並同步將成員搜尋列改為置中，避免標題面板與列表起點錯位。
- 建立 `assets/js/youtube-metadata.js` 作為全站唯一 YouTube 標題／日期擷取工具。
- 修正成員作品頁日期處理：`works.json.date` 優先；外部 API 只補空白日期，不得覆蓋既有日期。
- Podcast 單集頁載入相同工具，僅對缺少日期且有單集影片連結的紀錄補查；原始 JSON 日期仍是權威來源。
- oEmbed 僅用於標題／作者，不再當成日期來源；相對日期不轉成正式日期。
- 靜態盤點：`works.json` 98 筆，66 筆有 YouTube 連結但日期空白；`podcasts.json` 82 筆，1 筆日期空白且沒有單集 YouTube 連結。未批次填入無法核實的日期。


## 2026-12-15｜全站節目名稱／集數／日期單列規則
- 依使用者提供的 Podcast 卡片截圖，建立全站共用單列資訊結構：節目名稱可縮短並顯示省略號；集數與日期完整保留、不可換行或縮小。
- 共用 CSS 寫入 `assets/css/archive-list-system.css`，新增 `.lga-card-meta-line`、`.lga-card-meta-name`、`.lga-card-meta-episode`、`.lga-card-meta-date`。
- `podcasts.html` 的卡片產生器已改為分欄輸出節目名稱、集數及日期，三者同列；日期只輸出一次。Podcast 頁 CSS 版本更新至 `archive-list-system.css?v=20261215-2`。
- 此共用規則供 Podcast、影視、MV、節目、音樂作品及其他具有名稱／集數／日期欄位的卡片沿用；未有資料的欄位不輸出，不補造資料。
- 靜態檢查確認舊版 galleryCard 已替換，日期只在單一 time 元素輸出；尚未取得修正後瀏覽器截圖，視覺驗收待使用者刷新確認。

## 2026-12-15｜資料統計與 YouTube 作品核對更新（最新）
本節為本日最新資料盤點，取代本文件較早段落中作品關聯數 110、15 位有作品／7 位無作品的舊快照。

### 最新資料統計
| 驗證項目 | 最新結果 |
|---|---:|
| 現役個人成員 | 22 |
| 經歷 | 105 |
| 作品 | 96 |
| 成員作品關聯 | 185 |
| 有作品關聯的成員 | 17 |
| 尚無作品關聯的成員 | 5 |
| 新聞及媒體 | 29 |
| Podcast 紀錄 | 82 |
| Podcast 系列 | 2 |
| 活動 | 0 |
| 資料來源 | 27 |
| 職務 | 21 |
| 團體關係 | 2 |

### 作品分類與日期
- 舞蹈作品／影片共 52 筆、音樂作品 18 筆、節目 17 筆、寫真拍攝 9 筆，合計 96 筆；iDance Studio 舞蹈作品保留 49 筆。「iDance Studio X LuxyGirls」合作影片已獨立移至 `media.json`，不再列入成員舞蹈作品。
- 76 筆原本沒有 `date`；其中 66 筆可由既有 YouTube audit 的 `publishedAt` 欄位取得發布日期，已只補入空白 `date`，未覆蓋原有日期。
- 其餘 10 筆沒有可用的 YouTube 發布日期，維持空白，不推測日期。
- 日期使用 YouTube API `publishedAt` 的 UTC 日曆日期（YYYY-MM-DD）；它代表影片上架日期，不宣稱是作品實際拍攝或首演日期。

### iDance 影片說明欄核對
- 逐支檢視 49 支 iDance Studio 影片的 YouTube 標題、說明欄及可辨識的 Dancer／Choreography credits。
- 在 `work-idance-zoeycho--t6T1py7eUpk`（TWICE “MOONLIGHT SUNRISE”）說明欄的 Dancer 名單中，明確列出 Katrina、家伃、吉吉、Lenna、Clara、Vian 的現用帳號；已補入對應 6 個 `memberIds`：`aaaicek1205`、`jchiayu`、`aa0947618960`、`lenna4726`、`clara62555`、`acat0324`。
- 其餘既有關聯依逐支核對結果保留或修正。舊影片使用的帳號別名須以說明欄及使用者確認為準，不以標題單獨推定參演。
- 不把 Imaging Team、Makeup Artist、Stylist、Production 或 Film Space 人員算作舞者；未明確列出且無法核實的成員不新增。
- `scripts/sync-youtube-audit.mjs` 只擷取 YouTube metadata，不會自動修改作品日期或成員 credits。更新 `works.json` 後，應由 GitHub Actions 重新產生 audit，確認 27 筆關聯快照同步。

### 來源及媒體待整理項目
- `experiences.json` 有 24 筆缺少 `sourceIds`；這些項目需要逐筆追溯，不得任意指派現有來源 ID。
- `sources.json` 共 27 筆：12 筆缺少標題、22 筆仍待核對內容、另有 2 筆狀態空白。URL 均應保留原值，補標題前須檢視原始頁面。
- `media-xixi-jkf-01`、`media-xixi-jkf-02` 已依相同 URL 的來源索引補入標題；原始討論串目前無法直接讀取，日期與內容仍待核對，不補造資料。

### 本次變更範圍
- 已更新 `works.json`：補入 66 個空白日期，並補正上述 1 筆作品的 6 個成員關聯。
- README 與本檢查文件同步更新最新統計。
- YouTube audit 已由 GitHub Actions run #5 成功重新產生，`generatedAt` 為 `2026-12-15T02:51:33.724Z`；134 筆關聯紀錄、132 支不同影片、0 筆缺失影片，67 筆 works audit 記錄與最新 `works.json` 的 `memberIds` 快照差異為 0。
- 舊分支尚未刪除；待資料及 audit 驗收完成後再依差異逐一決定。

### 舊分支盤點（2026-12-15）
- 除 `main` 外共 21 個舊分支；逐一與最新 `main` 比較後，21 個分支目前均為 diverged，仍各自有 1 至 64 個未進入 main 的獨有提交。不得批次合併或刪除。
- 經檢查單一提交分支內容，以下 3 個可列為安全清理候選（本次未刪除）：
  - `rename-uploaded-djt-logo`：唯一提交為圖片檔重新命名；其圖片 blob SHA 與目前 main 的 `assets/images/luxygirls-djt-league-logo.png` 完全相同，main 已保有相同資產。
  - `fix-logo-image-host`：唯一提交將側欄 Logo 改為 raw GitHub URL；目前 main 已採用相同 URL，且 main 已使用較新的同名圖片資產。
  - `fix-sidebar-logo-path`：唯一提交使用的舊版 `/luxygirls-archive/...?...v=2` 路徑已被 main 的 raw GitHub URL 方案取代。
- 其餘 18 個分支暫時保留。包含 `feature/group-history-layout`、`mobile-header-match-homepage`、`homepage-sidebar-typography-sync`、`replace-sidebar-logo` 等分支，仍有未進入 main 的不同版面或資產內容，尚未完成逐項採納／淘汰判斷。
- 本次只完成刪除安全性評估，沒有刪除任何分支；候選分支仍保留，避免在使用者確認前移除歷史參照。


## 2026-12-15｜iDance Studio 成員分配規則與補充確認

### 正式判定規則
- 以 YouTube 說明欄的 `Dancer` 名單作為參演成員分配依據。
- 若 `Dancer` 名單列有舞者，但名單中沒有 LuxyGirls 成員，該筆只記錄成員的舞蹈老師／編舞身分，不新增其他成員參演關聯。
- `Choreography` 只代表編舞職務，不等同實際參演；不得因影片標題出現編舞者姓名，就推定其他成員參演。
- 製作人員（Imaging Team、Makeup Artist、Stylist、Production、Film Space）不列為舞者。
- 若使用者逐支提供確認名單，以使用者確認的成員歸屬更新 `memberIds`。

### 本次資料修正
- 依使用者確認更新 13 筆 iDance Studio 作品的成員歸屬，包含 Zoey、CuteWa、Kim Xi、Vian、Clara、Bubble 等明確指定成員。
- 2020-05-30「iDance Studio X LuxyGirls」由 `works.json` 移至 `media.json`，分類為官方影音；媒體成員關聯依說明欄 Dancer 名單記錄泡泡、Becca、克拉拉，Zoey 僅保留編舞身分，不列入該片 Dancer 名單。
- 2022-07-16「Kye Russoul ft Nitra Nicole - Rock My Body / Shannon Choreography」依使用者指示自 `works.json` 刪除。
- 其餘指定作品依使用者名單更新；2023-09-17 Nicole Choreography 保留 Nicole 的編舞作品歸屬，依新規則不額外推定其他舞者成員。
- 修正後資料：`works.json` 96 筆、`media.json` 29 筆；作品成員關聯 185 筆，17 位成員有作品關聯、5 位尚無作品關聯。
- YouTube audit 需在本次資料更新後重新產生，以同步成員關聯快照；在 audit 完成前，不宣稱 audit 已同步。


## 2026-12-15｜移除 TOBII〈BANANA〉舞蹈翻跳

- 依指示自 `works.json` 刪除 `work-qiyana-banana`（TOBII〈BANANA〉舞蹈翻跳，原日期 2026-05-18，原成員關聯 Qiyana）。
- 最新作品數由 96 筆調整為 95 筆；成員作品關聯由 185 筆調整為 184 筆；舞蹈作品／影片由 52 筆調整為 51 筆。
- 同步更新 `README.md` 與 `data-manifest.json` 的現行統計。


## 2026-12-15｜《Luxy黑白宮》播放清單與封面更新

- `podcast-groups.json` 的《Luxy黑白宮｜The White House》系列封面改用使用者提供圖片，新增至 `assets/images/white-house-podcast-cover.jpg`。
- `podcasts.json` 中此系列原本缺少封面的 EP0、EP1 上集、EP1 下集補上系列封面；已有 YouTube 封面的集數維持原封面。
- 新增 EP1 完整版紀錄，連結官方 YouTube 影片 `0Gbf3zRHq0Y`；原 EP1 上集保留 Apple Podcasts 音訊資料，不再誤用完整版影片連結。
- 新增 EP19「麻由公開！台灣男孩被日本女孩喜歡的原因？」；日期 2026-12-12，加入 YouTube 影像版與 Apple Podcasts 音訊版連結。因公開說明未確認 LuxyGirls 主持／參與名單，`hostIds`、`memberIds` 保持空白。
- Podcast 資料總數由 82 筆更新為 84 筆；同步更新 README 與 data manifest。


## 2026-12-15｜《Luxy黑白宮》EP0、EP1 下集封面路徑修正

- 依網站實際顯示結果，修正 `podcasts.json` 中 EP0 與 EP1 下集的封面網址，改用 GitHub Pages 專案網站的完整絕對網址，避免相對路徑在 `podcast-series.html` 下解析錯誤。
- `podcast-groups.json` 的《Luxy黑白宮》系列封面同步改用相同絕對網址。
- 僅將《Luxy黑白宮》專屬封面指定給本系列 EP0、EP1 下集及系列本身，不將該封面套用到其他頻道的 Podcast 紀錄。


## 2026-12-15｜影視頁面 8 筆紀錄清理與 iDance 舞蹈作品歸檔

- 依使用者截圖，刪除影視頁面 8 筆指定卡片資料：`media.json` 的 5 筆（Y2K 舞池派對、幕後花絮、Luxy黑白宮 EP1、EP3、EP4），以及 `works.json` 的 3 筆（假台偶跳舞會噴裝+撲街、Y2K 舞蹈企劃、Y2K 舞池派對）。其他新聞與專訪資料保留。
- 將 `media-20200530-idance-luxygirls` 從 `media.json` 移入 `works.json`，歸類為 `舞蹈作品`，標題為「iDance Studio X LuxyGirls / Zoey Choreography」。
- 依影片說明欄區分 credits：Dancer 為泡泡、Becca、克拉拉，列入 `memberIds`；Zoey 為 Choreography，獨立列入 `choreographyMemberIds`，不誤列為 Dancer。
- 更新後 `works.json` 93 筆、`media.json` 23 筆；作品成員關聯 184 筆、18 位成員有作品關聯、4 位尚無作品關聯。舞蹈作品 49 筆，其中 iDance Studio 49 筆。
- 同步更新 README 與 data manifest。YouTube audit 將由 `works.json` 更新觸發重新產生，需再核對關聯快照。


## 2026-12-15｜Luxy Light 團體作品顯示方式調整

- 依使用者指示，`work-group-luxy-light` 不再逐一列出參與成員；清空此團體單曲紀錄的 `memberIds`，卡片以 LUXYGIRLS 團體名義呈現。
- 保留團體單曲名稱、日期及 YouTube 原始連結；不刪除作品本身。
- 更新後作品仍為 93 筆；成員作品關聯由 184 降為 172，15 位成員有作品關聯、7 位目前沒有作品關聯。
- 同步更新 README；YouTube audit 將由 `works.json` 變更觸發重新產生。


## 2026-12-15｜新增〈不要去Club〉音樂影像

- 依使用者提供的 YouTube 影片與播放清單連結，新增 `work-mv-buyaoquclub` 至 `works.json`，分類沿用音樂影像／MV 使用的 `group-music` 類型。
- 標題：〈不要去Club〉；依可查得的影片索引資料標示演唱者為黃明志 ft. 羅百吉；影片 ID `jmMzUkzx4d0`。
- 未有來源確認 LuxyGirls 成員參與，因此 `memberIds` 留空，不推定成員關聯；未確認日期亦不填寫。
- 作品總數由 93 更新為 94；成員作品關聯數維持 172。同步更新 README 與 data manifest。


## 2026-12-15｜新增「藝人MV合作」播放清單

- 依使用者提供的 YouTube 播放清單 `PLipMasKagMPsInKLvftmnUJzpejtFw6cJ`，新增 `work-mv-playlist-artist-collabs` 至 `works.json`。
- YouTube 播放清單標題為「藝人Mv合作」；歸入影視頁「音樂影像／MV」，以播放清單形式連結，不拆分未知影片或推定成員名單。
- 作品總數由 94 更新為 95；成員作品關聯維持 172。同步更新 README 與 data manifest。


## 2026-12-15｜撤回僅新增播放清單連結的錯誤紀錄

- 使用者澄清需求為：將 YouTube 播放清單內每一支影片逐筆新增至「音樂影像／MV」，不是把播放清單本身當成一筆作品。
- 已從 `works.json` 移除先前錯誤新增的 `work-mv-playlist-artist-collabs` 播放清單佔位紀錄；作品數回復 94 筆。
- 目前網頁讀取此播放清單時只回傳 YouTube 外框，無法取得影片項目清單；尚未新增任何清單內影片。待取得逐支影片標題與網址後，再依影片資料逐筆匯入。


## 2026-12-15｜新增 5 筆舞蹈影片

- 依使用者提供的五支 YouTube 影片連結，新增 5 筆獨立作品至 `works.json`，皆設為 `type: dance-video`、`category: 舞蹈作品`，各自保留單支影片網址。
- 影片 ID：`FTWZNHLU24w`、`s6ar12AcnhU`、`_Xv6VxnlIJ0`、`k3AIYXbAq7E`、`5IDt-xHimy8`。
- 第三支影片可由 YouTube 公開標題辨識為「上菜囉 LuxyGirls ft. 舒子晨最新一鏡到底舞蹈影片」；其餘四支暫以待核對標題標示。五筆日期與成員參與名單均未推定，`memberIds` 留空。
- 作品總數由 94 增為 99；舞蹈作品由 49 增為 54；成員作品關聯仍為 172。iDance Studio 原有 49 筆數量不變。
- 同步更新 README 與 data manifest。YouTube metadata audit 由 `works.json` 更新觸發，後續需檢查可取得的標題與日期。


## 2026-12-15｜全站次分類索引固定規則統一
- 將原先僅針對 Podcast 的次分類固定邏輯，擴充為全站通用次分類索引管理。
- 支援 `.lga-page-subindex`、`.archive-subtabs`、`.secondary-category-index`、`[data-lga-index-level="secondary"]`，並保留既有 `.podcast-tabs` 相容。
- 次分類頂線未碰到主分類索引底線前保持正常文件流；碰到時固定於主分類正下方，頂線不得超過主分類底線，不提前固定、不重疊。
- 主分類解除固定、次分類隱藏或離開有效區域時，次分類同步解除固定並恢復原始位置；使用 spacer 維持文件流高度，避免捲動跳動。
- `assets/js/common.js` 負責全站固定行為；`assets/css/index-tabs.css` 擴充通用次分類固定狀態外觀。
- README 已補入全站主分類／次分類索引規則。新增頁面必須使用共用次分類標記，不可另寫互相衝突的固定程式。
- 驗證：完成 JavaScript 區塊替換與靜態字串檢查；仍需於桌面與手機瀏覽器實際捲動驗收。


## 2026-12-15｜夏芝音樂作品資料與次分類
- 刪除原有 6 筆夏芝舊音樂作品後，重新整理 YouTube 作品。以 YouTube Data API 核對 14 個影片 ID，依使用者分類整理個人創作 3 筆、FEAT. 2 筆、COVER 8 筆。
- 對既有作品中已能由紀錄確認的個人作品及 feat. 作品補入 `subCategory`；`work-vian-03` 合作資訊未確認，保留未分類。
- 夏芝個人頁音樂作品次分類為個人創作、FEAT.、COVER；目前三類均有作品。
- 前端卡片增加 `data-work-subcategory`，依主分類及次分類雙層篩選；次分類列使用全站共用 `.lga-page-subindex` 固定規則。
- 作品數：119；`category` 為「音樂作品」的紀錄 13 筆。
- YouTube Data API audit 由 GitHub Actions 成功執行，取得 14 支影片的標題、頻道、發布日期及說明欄；《想你的一到九遍》的演唱影片併入同一作品的 `sources`，未重複建檔。


## 2026-12-15｜夏芝音樂作品 YouTube API 核對
- GitHub Actions「YouTube metadata audit」由 works.json 更新觸發成功，使用既有 YOUTUBE_API_KEY 呼叫 YouTube Data API。
- 本輪核對 14 個夏芝音樂影片 ID；全部取得標題、頻道及發布日期。
- 依使用者分類整理：個人創作 3 筆、FEAT. 2 筆、COVER 8 筆。
- 《想你的一到九遍》的 WHO's Back 演唱影片與既有單曲為同一作品，僅增加來源連結，不另建重複作品。
- works.json 共 119 筆作品；data-manifest.json workCount 已同步為 119。
- API 發布日期以 YouTube UTC publishedAt 的日期部分記錄；不以 oEmbed 或未驗證頁面推定日期。


## 2026-12-15｜夏芝舞蹈作品與 MV YouTube API 核對
- 新增 6 筆舞蹈作品及 1 筆合作 MV；全部透過 GitHub Actions 的 YouTube Data API audit 取得正式標題、頻道、發布日期與公開說明欄。
- 舞蹈作品歸入「舞蹈作品」，MV 歸入「合作MV」。
- 使用者將七支影片列於夏芝 Vian 個人資料；其中 Talk that Talk 影片說明欄明確列出易芝 Vian 飾演 TWICE Tzuyu。未從其他影片說明欄推定其他成員參與。
- works.json 共 126 筆作品、186 個成員作品關聯；data-manifest.json workCount 已同步更新。


## 2026-12-15｜成員個人頁 Podcast 顯示修正
- 根因：`member.html` 原本只篩選 `podcasts.json` 的 `hostIds`，造成只以 `memberIds` 登記的受訪來賓／參與紀錄不會顯示。
- 修正：改為 `hostIds` 或 `memberIds` 任一包含該成員 handle 即納入個人頁 Podcast 作品；保留原始角色欄位，不把來賓誤標成主持。
- 夏芝目前有 10 筆 Podcast 關聯紀錄，其中主持 1 筆、以參與／來賓身分登記 9 筆；白大象的盒子第 74 集包含在內。


## 2026-12-15｜夏芝 Podcast 個人頁清單調整
- 夏芝個人頁排除 `podcasts.json` 中原有 10 筆關聯紀錄的自動顯示；`podcasts.json` 原始 10 筆資料完整保留，沒有刪除。
- 依使用者指定的 4 支影片建立 `works.json` Podcast 紀錄，並由 YouTube Data API 核對標題、頻道、發布日期及公開說明欄。
- 四筆影片發布日期：2023-05-30、2026-03-03、2026-11-10、2026-12-06。
- `member.html` 僅對夏芝略過 `podcasts.json` 自動關聯，其他成員的 Podcast 顯示維持原邏輯。
- works.json 共 130 筆作品、190 個成員作品關聯；data-manifest.json workCount 已同步更新。


## 2026-12-15｜夏芝 MV 分類調整
- 將〈Summer Day〉（work-vian-video-07）從「合作MV」調整至夏芝個人頁的「MV」分類；只變更作品分類，不刪除或重建作品紀錄。


## 2026-12-15｜夏芝〈公主病〉個人創作
- 新增作品 ID `work-vian-youtube-15`，影片 ID `FNtm2xKHj9U`，分類為音樂作品／個人創作。
- YouTube Data API description：歌手夏芝 Vian；Released on 2026-04-02；Producer、Composer、Lyricist 均列丘暘 Yang Chiu。
- 日期採官方說明欄標示的發行日期，不採 API UTC publishedAt 換算出的前一日。
- works.json 共 131 筆、191 個成員作品關聯；data-manifest.json workCount 同步更新。


## 2026-12-15｜夏芝節目與其他作品清單
- `FNtm2xKHj9U`〈公主病〉調整為「其他作品」，不再放在音樂作品／個人創作。
- 11 支節目影片中，4 支已存在於其他成員作品資料：沿用既有 ID 並補入 `acat0324`，避免重複建檔；其餘 7 支新增作品紀錄。
- 影片標題、頻道、上架日期與說明欄均由 YouTube Data API 核對；依影片標題／說明欄確認夏芝參與。
- 新增／更新節目涵蓋型男大主廚、百變智多星、JOE是要對決、又嘉的藝想世界、東的衣褲優、東東隆咚鏘、綜藝大集合、FIF星訪談、威廉沈歡樂送。
- works.json 共 139 筆作品、202 個成員作品關聯；data-manifest.json workCount 已同步更新。


## 2026-12-15｜夏芝舞蹈作品分類顯示修正
- 確認 6 支影片 `VVpA_sqmmNI`、`wC8kJDtQESQ`、`sATog-EQNHA`、`yJhIGD8qDx4`、`IDUUjnU5NBA`、`R8NaFLhR90M` 已存在 `works.json`，均關聯 `acat0324`，分類為「舞蹈作品」。
- 顯示異常根因：`member.html` 的 `workCategory()` 將 `dance-video` 映射成「舞蹈／影片」，而非成員頁分類「舞蹈作品」。
- 已修正映射：`dance-video`、`舞蹈影片`、`舞蹈／影片` 統一顯示為「舞蹈作品」。未建立重複資料、未刪除作品。


## 2026-12-15｜幻晞寫真封面測試
- 在幻晞 `xixi.0118` 個人頁先測試 Dcard 寫真封面：`work-xixi-photoshoot-02`、`-03`、`-05`。
- 封面使用各篇 Dcard 原始貼文第一張橫式照片的原圖 CDN URL，寫入作品 `image` 欄位；成員頁既有卡片渲染會優先讀取 `image`，不需改版面程式。
- 另外 4 筆來源頁面目前未能可靠取得圖片／尺寸資料，暫不套用猜測圖片；待能讀取原始貼文後再補。


## 2026-12-16｜第一階段全站資料與文件同步

### 目前 JSON 實際筆數

| 資料 | 實際筆數 |
|---|---:|
| 成員 | 22 |
| 職務 | 21 |
| 經歷 | 145 |
| 團體 | 2 |
| 作品 | 176 |
| 新聞及媒體 | 23 |
| Podcast | 86 |
| Podcast 系列 | 2 |
| 活動 | 0 |
| 資料來源 | 34 |

- 作品共有 254 個 `memberIds` 成員關聯；經歷 145 筆中，80 筆具有來源 ID、65 筆沒有來源 ID。
- 已重新檢查成員 handle、經歷／作品／Podcast ID、作品 YouTube URL、成員關聯、經歷與媒體來源關聯、成員職務／團體／來源關聯；未發現重複 ID、重複作品影片 URL 或懸空關聯。
- `data-manifest.json` 更新至 2.7，統計與目前 JSON 實際筆數一致。
- README 的目前資料統計已更新；舊 CODE_AUDIT 歷史段落保留作為過往檢查紀錄，不再視為目前資料快照。
- YouTube metadata audit 必須由既有 GitHub Actions 使用已設定的 `YOUTUBE_API_KEY` 重新產生；不得以舊資料或手工猜測取代 YouTube API 結果。

### 本階段限制

本階段只更新統計文件與 Manifest，並安排重新執行 YouTube audit；沒有更動人物、經歷、作品、Podcast、媒體或來源原始資料。GitHub Actions 完成前，YouTube audit 快照仍視為待更新。

## 2026-12-16｜全站索引機制逐頁程式碼複驗
- 共用來源確認：`assets/css/index-tabs.css` 管理主／次索引視覺；`assets/js/common.js` 管理主／次索引固定、佔位與間距。
- 已清除 `news.html` 對 `.archive-tabs button` 的頁面專屬字級覆寫；字級回歸共用索引樣式。
- 已清除 `film-tv.html` 對隱藏 `.podcast-tabs` 的重複顯示規則；隱藏狀態回歸共用索引樣式，搜尋工具本身的隱藏規則保留。
- `groups.html` 的 `.pill-links` 為快速導覽膠囊，不是內容分類索引；保留橘色膠囊外觀及其章節／跨頁連結，不納入索引共用元件。
- 程式碼檢查涵蓋首頁、團體歷史、成員列表／個人頁、精彩影音、Podcast 系列／單集、媒體、新聞、活動及商店等頁面；沒有將頁面專屬視覺補丁視為驗收通過。
- 驗收限制：本輪為 GitHub 原始碼與標記檢查，尚未在實際桌面瀏覽器及 iOS／Android 裝置逐頁點擊驗收；因此不宣稱跨裝置視覺驗收完成。


## 2026-12-16｜團體頁桌面版索引捲動邊界驗收完成
- 使用者已於桌面瀏覽器實際測試 `groups.html`：索引固定、歷史內容在索引底線處形成分界的功能正常；手機版原有行為亦確認正常。
- 桌面版邊界遮罩僅在 `body.archive-group-page` 且 `.pill-links` 主索引固定時啟用；當 `#history.timeline-section` 頂線抵達索引底線後啟動，遮住分界線以上的主內容，索引維持在遮罩上層。
- 遮罩水平範圍已收斂至 `#history.timeline-section` 的實際左右邊界，不再橫跨整個 `main`；使用者確認測試完成。
- 手機版不啟用此遮罩；其他頁面不受影響。團體頁六項索引連結文字、順序及 href 均保留。
- 本次驗收完成後，已同步更新 README 與本稽核紀錄；未更動團體歷史資料或其他頁面視覺規則。


## 2026-12-16｜文件／快取版本同步與圖片、重複規則第二輪檢查

### 文件與資源快取
- 將 `ASSET_VERSION.md` 的全站資源版本統一為 `20261216-23`。
- 21 個 HTML 頁面已逐一檢查；其中 20 個含本機 CSS／JavaScript 引用的頁面，引用均統一更新為 `?v=20261216-23`。`podcasts.html` 為純轉址頁，沒有本機 CSS／JavaScript 引用；舊網址相容頁也納入檢查，未改動其轉址用途。
- `assets/js/common.js` 動態載入的 `assets/css/index-tabs.css` 同步更新為 `?v=20261216-23`。
- 不更新圖片、JSON、YouTube 或其他外部網址的版本參數；不變更檔名、載入順序及頁面資源選擇。

### 圖片引用檢查
- 發現《Luxy黑白宮》節目封面實際檔案為 `assets/images/white-house-podcast-cover.jpeg`，但 `podcasts.json` 與 `podcast-groups.json` 仍引用 `white-house-podcast-cover.jpg`。
- 已將兩份 JSON 的封面路徑修正為實際存在的 `.jpeg` 檔名；未替換圖片、未刪除任何圖片資產。
- 首頁團體圖片與側欄 Logo 有明確頁面引用；Podcast 封面透過資料檔引用。YouTube 縮圖及新聞封面另有程式動態取得／備援機制。
- 本輪是儲存庫內路徑與引用核對，未進行外部 CDN／圖片 URL 即時載入測試。

### 重複規則第二輪檢查
- 在 `site-shell.css`、`page-system.css`、`design-system.css`、`style.css`、`index-tabs.css`、`archive-list-system.css` 發現若干選擇器重複出現。
- 重複選擇器分布於不同媒體查詢、頁面狀態或歷史覆寫區段；僅以選擇器名稱重複，不能判定為可安全刪除的重複規則。
- `common.js` 的導覽資料目前全部使用陣列格式，但渲染程式仍保留物件／子選單分支；列為可清理候選，暫不移除，以免改變導覽擴充能力。
- 本輪只盤點，不合併、不刪除 CSS 規則或 JavaScript 分支；尤其不觸碰已定案的索引樣式、字體、顏色與版面。

### 本輪限制
- 完成 GitHub 原始碼及資料引用靜態檢查；尚未進行桌面／手機瀏覽器實際載入與視覺驗收。
- 舊網址轉址頁、未確認用途的圖片與其他候選程式均保留，待依賴關係確認後再決定是否退役。


## 2026-12-16｜Podcast 外部連結、分頁及封面 metadata 修正
- 根據使用者提供的 Podcast 分類頁與第 91 集截圖，確認成員受訪卡片原先連到 `podcast-detail.html?id=...`，造成多餘的內部單集介紹頁。
- 修正 `film-tv-page.js`：成員受訪卡片直接連至原始外部影片／音訊平台；`film-tv.html` 新增「成員受訪」次分類按鈕，修復原有程式已支援 guest 篩選、但 HTML 缺少可點擊按鈕的問題。
- 修正 `podcast-series-page.js`：團體與成員系列頁仍作為節目／集數索引，但單集卡片直接連至原始外部平台，不再連至內部單集介紹頁。
- `podcast-detail.html` 保留舊網址相容性，改為依 ID 查詢 `podcasts.json` 後轉址到該集原始外部連結；不再渲染單集介紹內容。
- 新增 `assets/js/podcast-metadata.js`，對缺少圖片／日期／標題的 Apple Podcasts 項目查詢 Apple Lookup；只補前端執行時資料，不回寫或覆蓋原始 JSON。圖片備援順序包含 YouTube 縮圖、單集封面、備援圖片及頻道／系列封面。
- Podcast JSON 靜態盤點：86 筆（團體 23、成員 43、成員受訪 20）；86 筆均有外部連結及標題；20 筆缺少原始 image 欄位、1 筆系列型紀錄缺少 date 欄位。
- 全站 21 個根目錄 HTML 頁面、`common.js` 動態載入的 `index-tabs.css` 與 `ASSET_VERSION.md` 快取版本同步至 `20261216-24`。
- 驗證限制：目前完成程式碼及資料靜態檢查；尚未實際驗證 Apple Lookup 的瀏覽器跨域請求、外部圖片載入及各裝置點擊結果。不可將靜態檢查描述為實際瀏覽器驗收。


## 2026-12-16｜林倢 Ollie 雙階段職涯資料整合
- 更新 `members.json`：補充 AKB48 台灣研究生、TPE48／AKB48 Team TP 一期生及畢業後加入 LuxyGirls 的雙階段職涯簡介。
- 更新 `experiences.json`：新增 13 筆研究生／演出／劇場／演唱會／猜拳大會／Unit 經歷；原有 2018–2023 團體成員紀錄調整至「團體經歷」，並保留 2023 年 5 月 14 日畢業公告與 8 月 20 日最後公演兩個時間點。
- 更新 `works.json`：整理三次實體單曲主打選拔的標示，將〈機會的順序〉獨立列為第五張單曲 B 面曲及猜拳大會獲選歌曲，不納入三次主打選拔；保留第七張單曲三首收錄作品；將〈Luxy Light〉關聯至林倢的個人作品紀錄，依使用者提供資料標示歌唱參與。
- 更新 `sources.json`：新增使用者提供的 TPE48 團體歷史、畢業公告及 CheerOnAir 人物頁參考連結；來源狀態保留待逐項核對，不宣稱已完成獨立查證。
- 林倢目前關聯作品共 13 筆，其中音樂作品 10 筆。
- 尚未補寫加入 LuxyGirls 的確切月份；原始資料未提供的個人學歷及本名仍不列入。


## 2026-12-16｜林倢 Ollie 人物頁分類呈現調整
- 人物頁新增獨立的「劇場公演」、「單曲選拔紀錄」及「重要活動」區塊，依 experiences.json 的 performance、selection、activity 分類呈現。
- 林倢的研究生及個人職涯事件保留於「個人經歷」；AKB48 Team TP、Unit Bellflower、Unit TIC TAC TOE 與 LuxyGirls 團體歸屬保留於「團體經歷」。
- 將劇場公演、三次實體單曲主打選拔、猜拳大會獲選曲及演唱會活動分開建檔，避免選拔紀錄與實際作品混算。
- member-page.js 為共用人物頁程式，所有根目錄 HTML 的本地 CSS／JS 快取版本同步更新至 20261216-25；ASSET_VERSION.md 與 common.js 動態索引 CSS 版本同步。
- 靜態資料檢查：林倢目前有 22 筆經歷、13 筆關聯作品；音樂作品共 10 筆（含 LuxyGirls 團體單曲〈Luxy Light〉的個人關聯）。


## 2026-12-16｜新增三筆成員外部 Podcast 參與紀錄
- 冰淇淋老師 Katrina＋Ivanka：https://www.youtube.com/watch?v=SfR0WItZq5E
- 冰淇淋老師 Katrina：https://www.youtube.com/watch?v=NffyFoj5pw4
- Zoey：https://www.youtube.com/watch?v=fJZblpLVmhM
- 三筆均收錄於 `podcasts.json`，分類為外部來賓節目（guest），並分別關聯 Katrina（aaaicek1205）、Ivanka（ivankahua）及 Zoey（zoeycho_）。
- 人物頁的 Podcast 參與區會依 `memberIds` 顯示這三筆紀錄；影片封面使用 YouTube hqdefault 圖片。
- 使用者提供的名稱暫作紀錄標題；影片正式標題、發布日期、節目系列名稱及實際訪談內容尚待 YouTube metadata 核對，未自行補寫。
- Podcast 總筆數更新為 89；本次新增 3 筆。


## 2026-12-16｜修復精彩影音頁面無法載入
- `assets/js/film-tv-page.js` 的 `podcastThumb()` 與 `podcastExternalURL()` 之間誤植字面 `\\n`，造成整支 JavaScript 在解析階段發生 SyntaxError，頁面因此永久停留在載入提示。
- 將字面 `\\n` 改為正常換行，未變更作品、Podcast 或成員資料。
- `film-tv.html` 對此頁專用腳本加上 `?v=20261216-fix1`，避免瀏覽器沿用舊版快取；其他頁面與共用資產版本不變。
- 已確認原始錯誤字串只出現一次，修正後不再包含該語法錯誤標記。尚未完成真實手機瀏覽器端驗收。


## 2026-12-16｜成員人物頁 Podcast 封面與外部 metadata
- `member-page.js`：成員關聯 Podcast 卡片補入節目系列、集數、分段及日期欄位；無可用封面時使用與「精彩影音／成員受訪」相同方向的深色漸層、橘色系列字樣及圓弧線條，不再顯示空白灰底。
- 成員人物頁載入 Podcast 資料後，呼叫共用 `podcast-metadata.js`，依 Apple Podcasts URL 中的節目／單集 ID 查詢公開 Lookup API，動態補入可取得的單集標題、發布日期及封面；不回寫 JSON。
- 非 YouTube 外部 Podcast 頁面仍可透過 Microlink 讀取 Open Graph 圖片，若取得圖片則取代 fallback 封面；Podcast 原有系列、集數與日期標籤不被 publisher 欄位覆蓋。
- 修正 `podcast-metadata.js` 中 `bySeries` 與 `byTitle` 宣告之間誤植的字面 `\\n`，避免 metadata helper 自身語法解析失敗。
- `member.html` 更新 Podcast metadata helper 與 member-page 腳本快取版本為 `20261216-podcastfix1`。
- 注意：外部平台是否能回傳封面取決於該平台是否公開 metadata／是否允許跨域請求；無法取得時會穩定顯示設計 fallback，不會留白。


## 2026-12-16｜艾雲人物頁 Podcast 顯示調整
- 成員人物頁 Podcast 自動關聯規則排除艾雲（`ivankahua`）的「良師律友」節目紀錄，該節目不再出現在艾雲個人介紹的 Podcast 作品區。
- 僅調整艾雲人物頁的顯示關聯，不刪除 `podcasts.json` 中的節目／來賓紀錄，也不影響精彩影音總覽及其他成員資料。
- `member.html` 更新 member-page 腳本快取版本為 `20261216-ivanka-podcastfilter1`。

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


## 2026-12-17｜FURUKE metadata 擴大為全作品來源動態掃描
- 將 `scripts/audit-furuke-photoshoots.mjs` 從四筆雪莉測試 ID 改為動態掃描完整 `works.json`；逐筆讀取每個作品的 `sources`，只要主機名稱為 `furuke.com` 或其子網域即納入。
- 每個符合條件的 FURUKE 文章連結獨立產生一筆結果；不限制作品 ID、成員、文章路徑、CDN 目錄或圖片雜湊。
- 保留既有擷取順序與格式：`og:title` 只移除開頭 `Furuke |`；`og:image` 原樣保留；日期依發布時間 metadata、JSON-LD、time 標籤及可見日期擷取。
- 報告新增全作品掃描數、FURUKE 來源數及唯一網址數；fetch 失敗與欄位缺漏仍標示供人工檢查。
- 本次仍為 review-only，僅更新 `furuke-photoshoot-audit.json`，不自動修改 `works.json`，不下載或本地化外部圖片。
- 以目前 GitHub `works.json` 靜態盤點：191 筆作品中找到 4 個 FURUKE 來源網址（4 個唯一網址）；實際全面擷取結果須以更新後 GitHub Actions 報告為準。


## 2026-12-17｜FURUKE metadata 通過完整性核對後自動同步
- 只對標題、日期、`og:image` 全部成功且同一作品多個 FURUKE 來源結果一致的紀錄，自動更新 `works.json` 的 `title`、`date`、`image`。
- 欄位缺漏、擷取失敗、同一作品多來源 metadata 不一致或對應作品不存在時，保留原資料並記錄略過狀態；不會以空值覆蓋。
- 更新紀錄的 `updatedAt`，保留來源網址與其他作品欄位；外部 FURUKE CDN 圖片仍以原始網址引用。
- Workflow 同步提交 `works.json` 與稽核報告，並排除 Actions bot 自身 push 事件以避免循環。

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
- 已將成員頁照片輪播支援上限設為 4 組，資料由 `members.json.images[]` 提供，每組包含 `image` 與 `link`；舊 `image`／`imageLink` 欄位保留相容備援。
- 前端採 pointer 拖曳跟手、放開後滑動／回彈及首尾複製投影片無縫循環；另有左右控制與頁數指示。實際裝置手感仍以 iOS Safari 視覺與觸控驗收為準。
- 成員手機封面比例定為 3:4；照片與姓名區上方內距定為 12px，姓名區下方內距 30px。
- 手機頁首底線至返回成員列表上方 10px；返回文字下方至照片框上方 10px。此為兩個不同的間距設定。
- CSS 共用規則以 `assets/css/page-system.css` 維護；`member.html` 保留手機版照片比例與頁首／返回連結的局部規則。修改 CSS 後需同步更新 HTML 資源查詢版本。
- 本次為程式與設定記錄，不代表已完成所有裝置的視覺／互動驗收。

## 2026-12-20｜全站樣式、資源快取與頁面規則除舊健檢

### 本輪檢查範圍
- 公開頁面：首頁、團體、成員列表、成員個人頁、精彩影音、綜藝節目系列、Podcast 系列、新聞、活動、商店、作品、媒體、媒體詳細頁、經歷、職務、來源、關於本站及相容轉址頁。
- 共用資產：`style.css`、`design-system.css`、`site-shell.css`、`page-system.css`、`archive-list-system.css`、`preview-typography.css`、`common.js`。
- 成員作品卡、Podcast 系列卡、綜藝單集卡的頁面專屬呈現規則。

### 已確認並完成的清理
1. **移除完全重複的 CSS 規則**
   - `index.html`：移除 6 組完全相同的重複規則。
   - `film-tv.html`：移除 8 組完全相同的重複規則。
   - `page-system.css`：移除 1 組完全相同的重複規則。
   - 只移除 selector、作用範圍及 declarations 全部相同的規則；不同內容的覆寫不以猜測方式刪除。

2. **移除重複字型請求**
   - `member.html`、`members.html`、`groups.html` 各移除一個重複的 Google Fonts stylesheet link。
   - 保留第一個字型載入點及原字體家族。

3. **隔離舒子晨專屬卡片規則**
   - `archive-list-system.css` 不再放置無頁面限制的 `.lga-card-meta-line` 規則。
   - 特殊節目副標只作用於 `body.archive-member-page` 下，且同時符合 `data-member-handle="nikita.hsu"` 與 `data-work-category="節目"` 的卡片。
   - 移除先前追加的全域 `.work-gallery-overlay>small:not(.lga-card-meta-line)` 單行限制，避免其他成員及其他作品類別被套用。
   - Podcast 系列頁、綜藝系列頁保留各自的 HTML／CSS／JS 呈現結構，不套用舒子晨個人頁規則。

4. **統一資源快取版本**
   - 20 個根目錄 HTML 頁面及 `admin/index.html` 的本機 CSS／JavaScript 引用統一為 `?v=20261220-26`。
   - `common.js` 動態載入的 `index-tabs.css` 同步使用相同版本。
   - 更新 `ASSET_VERSION.md`，明確規定頁面專屬規則不得移入全站共用 selector。
   - 靜態回讀 21 個 HTML 入口：所有有本機 CSS／JS 引用的頁面只使用 `20261220-26`；無資產引用的相容轉址頁不需版本參數。

5. **成員頁 JavaScript 載入錯誤**
   - 修正 `member-page.js` 卡片 HTML 組字時的引號錯誤，避免整份成員頁程式無法解析。
   - 已回讀確認錯誤字串不存在，並確認修正後的屬性字串存在。

### 保留而未刪除的頁面專屬樣式
- `groups.html` 有多層團體時間軸、年份欄、手機統計及社群連結規則。這些規則 selector 不同且負責不同版面狀態，並非完全重複；在沒有逐尺寸瀏覽器回歸前不刪除，以免破壞已確認的時間軸。
- `program-series.html`、`podcast-series.html`、`film-tv.html` 的卡片比例、背景與單集資訊結構不同，保留各頁專屬 CSS。
- `member.html` 的手機頁首間距規則保留，因為它是頁面專屬的行動版修正。

### 本輪靜態驗證與限制
- 已回讀上述 CSS、HTML、JavaScript 檔案與資源引用。
- 已確認 21 個 HTML 入口的本機 CSS／JS 引用版本一致。
- 已確認動態索引 CSS 使用相同快取版本。
- 本輪沒有刪除人物、作品、經歷、Podcast、新聞、活動或來源 JSON 資料。
- 尚未執行真實瀏覽器桌面／手機全站視覺回歸，也未執行完整 JavaScript lint、連結可用性或第三方 API 即時測試；不能將靜態檢查描述為完整上線驗收。
