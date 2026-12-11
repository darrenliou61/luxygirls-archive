const $=id=>document.getElementById(id);
const clientReady=window.supabase&&LUXY_SUPABASE_URL&&!LUXY_SUPABASE_URL.startsWith("YOUR_")&&LUXY_SUPABASE_ANON_KEY&&!LUXY_SUPABASE_ANON_KEY.startsWith("YOUR_");
const db=clientReady?window.supabase.createClient(LUXY_SUPABASE_URL,LUXY_SUPABASE_ANON_KEY):null;
const configs={
members:{title:"成員管理",pk:"id",columns:["display","handle","status"],fields:[["id","資料 ID","text"],["handle","Instagram 帳號／識別碼","text"],["display","顯示名稱","text"],["status","狀態","text"],["image","人物照片 URL","text"],["birthday","生日","text"],["height","身高","text"],["role","身分／職稱","text"],["join_date","加入日期","text"],["group_name","所屬團體","text"],["bio","人物簡介","textarea"],["socials","社群連結 JSON","json"],["role_ids","角色 ID JSON","json"],["group_ids","團體 ID JSON","json"],["profile_status","資料狀態","text"],["source_ids","來源 ID JSON","json"]]},
experiences:{title:"經歷管理",pk:"id",columns:["member_id","category","date","description"],fields:[["id","資料 ID","text"],["member_id","成員 handle","text"],["category","分類（personal / group / note）","select","personal,group,note"],["date","日期／年份","text"],["description","經歷內容","textarea"],["source_ids","來源 ID JSON","json"]]},
works:{title:"作品管理",pk:"id",columns:["title","type","date","artist"],fields:[["id","作品 ID","text"],["title","作品名稱","text"],["member_ids","關聯成員 handle JSON 陣列","json"],["type","作品類型","text"],["date","發行／公開日期","text"],["artist","演唱者／創作者","text"],["album","收錄專輯","text"],["label","發行廠牌","text"],["credit_status","作品資訊／分工","textarea"],["sources","來源網址 JSON 陣列","json"]]},
sources:{title:"資料來源",pk:"id",columns:["title","source_type","publisher","url"],fields:[["id","來源 ID","text"],["title","標題","text"],["url","網址","text"],["source_type","來源類型","text"],["publisher","發布單位","text"],["published_at","發布日期","text"],["notes","備註","textarea"]]},
events:{title:"活動管理",pk:"id",columns:["title","date","location"],fields:[["id","活動 ID","text"],["title","活動名稱","text"],["date","日期","text"],["location","地點","text"],["description","活動內容","textarea"],["member_ids","成員 handle JSON 陣列","json"],["source_ids","來源 ID JSON 陣列","json"]]},
media:{title:"影音管理",pk:"id",columns:["title","media_type","date","url"],fields:[["id","影音 ID","text"],["title","標題","text"],["media_type","影音類型","text"],["date","日期","text"],["url","影音網址","text"],["image","封面圖片 URL","text"],["description","說明","textarea"],["member_ids","成員 handle JSON 陣列","json"],["source_ids","來源 ID JSON 陣列","json"]]},
groups:{title:"團體管理",pk:"id",columns:["name","start_date","end_date"],fields:[["id","團體 ID","text"],["name","團體名稱","text"],["description","簡介","textarea"],["start_date","開始日期","text"],["end_date","結束日期","text"]]},
admin_users:{title:"管理員權限",pk:"user_id",columns:["user_id","display_name","role"],fields:[["user_id","Supabase Auth 使用者 UUID","text"],["display_name","管理員名稱","text"],["role","權限角色","select","owner,admin,editor"]]}
};
let current="members",rows=[],editing=null,user=null,adminRole=null;
const say=t=>$("notice").textContent=t;
function mapToDb(table,obj){
 const x={...obj};
 if(table==="members"){x.id=x.handle;x.join_date=x.joinDate??x.join_date;x.group_name=x.group??x.group_name;x.role_ids=x.roleIds??x.role_ids;x.group_ids=x.groupIds??x.group_ids;x.profile_status=x.profileStatus??x.profile_status;x.source_ids=x.sourceIds??x.source_ids;["joinDate","group","roleIds","groupIds","profileStatus","sourceIds","experience","works"].forEach(k=>delete x[k]);}
 if(table==="experiences"){x.member_id=x.memberId??x.member_id;["memberId"].forEach(k=>delete x[k]);}
 if(table==="works"){x.member_ids=x.memberIds??x.member_ids;x.credit_status=x.creditStatus??x.credit_status;["memberIds","creditStatus"].forEach(k=>delete x[k]);}
 return x;
}
function mapFromDb(table,obj){
 const x={...obj};
 if(table==="members"){x.handle=x.handle||x.id;x.joinDate=x.join_date;x.group=x.group_name;x.roleIds=x.role_ids;x.groupIds=x.group_ids;x.profileStatus=x.profile_status;x.sourceIds=x.source_ids;}
 if(table==="experiences")x.memberId=x.member_id;
 if(table==="works"){x.memberIds=x.member_ids;x.creditStatus=x.credit_status;}
 return x;
}
async function load(){
 const cfg=configs[current];$("sectionTitle").textContent=cfg.title;
 const {data,error}=await db.from(current).select("*").order(cfg.pk,{ascending:true}).limit(1000);
 if(error){say("讀取失敗："+error.message);return;}
 rows=data||[];render();
}
function render(){
 const cfg=configs[current],q=$("search").value.toLowerCase();
 const filtered=rows.filter(r=>JSON.stringify(r).toLowerCase().includes(q));
 $("thead").innerHTML="<tr>"+cfg.columns.map(c=>`<th>${c}</th>`).join("")+"<th>操作</th></tr>";
 $("tbody").innerHTML=filtered.map(r=>`<tr>${cfg.columns.map(c=>`<td>${escapeHtml(Array.isArray(r[c])?JSON.stringify(r[c]):r[c]??"")}</td>`).join("")}<td><button class="secondary" data-edit="${escapeHtml(r[cfg.pk])}">編輯</button></td></tr>`).join("");
 $("tbody").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>openEditor(rows.find(r=>String(r[cfg.pk])===b.dataset.edit)));
}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openEditor(row){
 editing=row||null;$("editor").classList.remove("hidden");$("editorTitle").textContent=row?"編輯資料":"新增資料";$("deleteBtn").classList.toggle("hidden",!row);
 $("fields").innerHTML=configs[current].fields.map(([key,label,type,opts])=>{
 const val=row?.[key]??"";
 if(type==="textarea")return `<div class="field"><label>${label}</label><textarea name="${key}">${escapeHtml(val)}</textarea></div>`;
 if(type==="json")return `<div class="field"><label>${label}</label><textarea name="${key}">${escapeHtml(JSON.stringify(val??(key.includes("ids")||key==="sources"?[]:{}),null,2))}</textarea></div>`;
 if(type==="select")return `<div class="field"><label>${label}</label><select name="${key}">${opts.split(",").map(o=>`<option ${val===o?"selected":""}>${o}</option>`).join("")}</select></div>`;
 return `<div class="field"><label>${label}</label><input name="${key}" value="${escapeHtml(val)}" ${key===configs[current].pk&&row?"readonly":""}></div>`;
 }).join("");
}
$("recordForm").onsubmit=async ev=>{
 ev.preventDefault();const cfg=configs[current],obj={};
 for(const el of $("recordForm").elements){if(!el.name)continue;let v=el.value;if(el.closest(".field")?.querySelector("label")?.textContent.includes("JSON")){try{v=JSON.parse(v)}catch(e){say("JSON 格式錯誤："+el.name);return;}}obj[el.name]=v;}
 if(current==="members"&&!obj.id)obj.id=obj.handle;
 if(current==="experiences"&&!obj.member_id){say("請填寫成員 handle。");return;}
 const query=db.from(current);
 const result=editing?await query.update(obj).eq(cfg.pk,editing[cfg.pk]):await query.insert(obj);
 if(result.error){say("儲存失敗："+result.error.message);return;}
 await db.from("audit_logs").insert({actor:user.id,action:editing?"update":"insert",table_name:current,record_id:String(obj[cfg.pk]||"")});
 say("儲存成功。");$("editor").classList.add("hidden");await load();
};
$("deleteBtn").onclick=async()=>{
 if(!editing||!confirm("確定刪除這筆資料？"))return;
 const cfg=configs[current],{error}=await db.from(current).delete().eq(cfg.pk,editing[cfg.pk]);
 if(error){say("刪除失敗："+error.message);return;}
 await db.from("audit_logs").insert({actor:user.id,action:"delete",table_name:current,record_id:String(editing[cfg.pk])});
 $("editor").classList.add("hidden");say("已刪除。");await load();
};
$("newBtn").onclick=()=>openEditor(null);$("closeEditor").onclick=()=>$("editor").classList.add("hidden");
$("search").oninput=render;
$("tabs").onclick=ev=>{const b=ev.target.closest("button[data-table]");if(!b)return;current=b.dataset.table;$("tabs").querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));$("search").value="";load();};
$("loginBtn").onclick=async()=>{
 if(!db){$("loginMsg").textContent="請先在 admin/config.js 設定 Supabase Project URL 與 anon key。";return;}
 const {data,error}=await db.auth.signInWithPassword({email:$("email").value,password:$("password").value});
 if(error){$("loginMsg").textContent=error.message;return;}await boot(data.user);
};
async function boot(authUser){
 user=authUser;
 const {data:profile,error}=await db.from("admin_users").select("role,display_name").eq("user_id",user.id).maybeSingle();
 if(error||!profile){await db.auth.signOut();$("loginMsg").textContent="此帳號尚未獲得管理員授權。";return;}
 adminRole=profile.role;$("who").textContent=profile.display_name||user.email;$("roleText").textContent="權限："+adminRole;
 $("loginPanel").classList.add("hidden");$("appPanel").classList.remove("hidden");
 if(["owner","admin"].includes(adminRole))$("adminsTab").classList.remove("hidden");
 await load();
}
$("logoutBtn").onclick=async()=>{await db.auth.signOut();location.reload();};
$("importBtn").onclick=async()=>{
 if(!confirm("將網站根目錄現有 JSON 匯入 Supabase。相同 ID 的資料會更新；請先備份資料庫。繼續？"))return;
 const files=[["members","members.json"],["experiences","experiences.json"],["works","works.json"],["sources","sources.json"],["groups","groups.json"],["events","events.json"],["media","media.json"]];
 for(const [table,file] of files){
  try{
   const res=await fetch("../"+file);if(!res.ok)continue;const list=await res.json();if(!Array.isArray(list)||!list.length)continue;
   const payload=list.map(o=>mapToDb(table,o));
   const pk=table==="members"?"id":"id";
   const {error}=await db.from(table).upsert(payload,{onConflict:pk});
   if(error){say(file+" 匯入失敗："+error.message);return;}
  }catch(e){say(file+" 匯入失敗："+e.message);return;}
 }
 say("JSON 匯入完成。請逐表檢查資料與欄位對應。");await load();
};
if(db){db.auth.getSession().then(({data})=>{if(data.session)boot(data.session.user)});}
