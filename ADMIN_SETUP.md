# LuxyGirls Archive 管理後台建置包

## 目前完成範圍
- 新增 `/admin/` 管理員登入頁。
- 新增 Supabase PostgreSQL schema、RLS 權限政策。
- 支援多位管理員，角色為 `owner`、`admin`、`editor`。
- 後台 CRUD：成員、經歷、作品、來源、活動、影音、團體。
- 後台提供從現有網站 JSON 匯入資料的入口。
- 所有資料表啟用 RLS；公開資料可讀，寫入需管理員身分。
- 不在前端放置 `service_role` 金鑰。

## 管理後台資料範圍說明
- 目前 Supabase CRUD 與 JSON 匯入涵蓋成員、經歷、作品、來源、活動、媒體及團體。
- `podcasts.json` 與 `podcast-groups.json` 尚未建立 Supabase 資料表，也尚未納入管理後台；目前 Podcast 前台仍以 JSON 為資料來源。不要將「後台已支援所有網站資料」視為已完成。
- `groups.json` 的 `memberIds` 及 `media.json` 的 `eventIds` 會保存在對應資料表的 JSON 欄位中。

## 尚未完成／需要 Supabase 專案資訊的部分
1. 建立 Supabase 專案並執行 `supabase/schema.sql`。若先前已執行過舊版 schema，請重新執行更新後的整份 SQL；其中新增欄位使用 `ADD COLUMN IF NOT EXISTS`，可補齊既有資料表。
2. 在 Supabase Authentication 建立第一位使用者。
3. 將該使用者 UUID 設為第一位 owner（SQL 見下方）。
4. 編輯 `admin/config.js`，填入 Project URL 和 anon/public key。
5. 將網站部署到 GitHub Pages 後，開啟 `/admin/` 測試登入。
6. 由後台「匯入現有 JSON 資料」匯入網站現有資料。
7. 完成資料驗證後，再進行公開前台改為 Supabase 讀取的第二階段。

## 初始 owner 設定
在 Supabase Dashboard > Authentication > Users 建立使用者，複製 User UID，再到 SQL Editor 執行：

```sql
insert into public.admin_users(user_id, display_name, role)
values ('貼上使用者 UUID', '網站管理員', 'owner');
```

## 新增其他管理員
- 在 Authentication > Users 邀請或建立該管理員帳號。
- 複製其 User UID。
- 由 owner/admin 在 SQL Editor 指派角色：

```sql
insert into public.admin_users(user_id, display_name, role)
values ('管理員 UUID', '編輯人員名稱', 'editor')
on conflict (user_id) do update
set display_name = excluded.display_name, role = excluded.role;
```

`owner` / `admin` 可以管理管理員名單；`editor` 可編輯內容，但不能管理管理員。

## 重要安全提醒
- `admin/config.js` 只能放 Project URL 與 anon/public key。
- 絕對不可把 `service_role` key 放進 HTML、JS、GitHub repo 或任何瀏覽器端程式。
- 上線前請在 Supabase Authentication 設定停用公開註冊；管理員帳號應由 owner 邀請。
- 目前管理後台只允許資料列操作；管理員邀請仍透過 Supabase Dashboard 完成，避免把高權限邀請金鑰放在瀏覽器。
- 本版仍保留原本公開前台讀取 JSON；先完成後台資料管理與匯入驗證，再切換前台資料來源，避免未驗證資料直接影響公開網站。

## 資料模型
- `members`：人物基本資料
- `experiences`：個人／團體經歷（category 分開）
- `works`：個人／團體作品
- `sources`：資料來源
- `events`：活動
- `media`：影音
- `groups`：團體
- `admin_users`：管理員與角色
- `audit_logs`：操作紀錄
