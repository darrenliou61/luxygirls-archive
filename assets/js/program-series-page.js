(async function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const params=new URLSearchParams(location.search),handle=params.get('handle')||'',program=params.get('program')||'';
const dateText=value=>String(value||'').replace(/^([0-9]{4})-([0-9]{2})-([0-9]{2})$/,'$1.$2.$3');
function youtubeId(url){const m=String(url||'').match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);return m?m[1]:'';}
function externalUrl(w){return [w.videoUrl,w.audioUrl,...(Array.isArray(w.sources)?w.sources:[])].find(u=>/^https?:\/\//i.test(String(u||'')))||'';}
function imageFor(w){const id=youtubeId(w.videoUrl||w.audioUrl||'');return w.image||w.resolvedImage||(id?'https://img.youtube.com/vi/'+id+'/hqdefault.jpg':'');}
try{
 if(!handle||!program){throw new Error('缺少成員帳號或節目名稱。');}
 const [members,works]=await LuxyData.loadMany([{path:'./members.json',options:{expected:'array'}},{path:'./works.json',options:{expected:'array'}}]);
 const member=members.find(x=>x.handle===handle);
 if(!member)throw new Error('找不到成員資料。');
 const rows=works.filter(w=>Array.isArray(w.memberIds)&&w.memberIds.includes(handle)&&String(w.category||'').trim()==='節目'&&String(w.programName||'').trim()===program&&youtubeId(externalUrl(w))&&w.id!=='work-program-ZIAUf8H6NoM'&&w.id!=='work-nikita-program-big-shot'&&!(Array.isArray(w.sources)&&w.sources.includes('https://www.cna.com.tw/news/amov/201911100176.aspx')));
 if(!rows.length)throw new Error('目前沒有這個節目的紀錄。');
 $('program-title').textContent=program;
 $('program-description').textContent=(member.display||handle)+' 的節目參與紀錄，共 '+rows.length+' 筆。點選單集卡片即可前往原始影片或來源。';
 $('program-back').href='member.html?handle='+encodeURIComponent(handle);
 document.title=program+'｜'+(member.display||handle)+'｜LuxyGirls Archive';
 const search=$('program-search'),sort=$('program-sort');
 function render(){
  const q=search.value.trim().toLocaleLowerCase(),direction=sort.value;
  const filtered=rows.filter(w=>[w.title,w.programName,w.date,w.description].filter(Boolean).join(' ').toLocaleLowerCase().includes(q)).sort((a,b)=>{
   const d=String(a.date||'').localeCompare(String(b.date||''));
   return direction==='oldest'?d:-d;
  });
  $('program-count').textContent='目前顯示 '+filtered.length+' / '+rows.length+' 筆紀錄'+(q?'（搜尋結果）':'');
  $('program-episodes').innerHTML=filtered.length?filtered.map((w,i)=>{
   const title=w.title||program+' 節目紀錄',url=externalUrl(w),image=imageFor(w),date=w.date?dateText(w.date):'日期待確認';
   const card='<div class="program-episode-fallback" aria-hidden="true"></div>'+(image?'<img class="program-episode-image" src="'+esc(image)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<div class="program-episode-overlay"><h2>'+esc(title)+'</h2><div class="program-episode-meta"><span class="program-episode-subtitle">'+esc(program)+'</span><span class="program-episode-date">'+esc(date)+'</span></div></div>';
   return url?'<a class="program-episode-card" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+card+'</a>':'<article class="program-episode-card">'+card+'</article>';
  }).join(''):'<div class="program-empty">找不到符合搜尋條件的紀錄。</div>';
 }
 search.addEventListener('input',render);sort.addEventListener('change',render);render();
}catch(error){
 $('program-count').textContent='資料載入失敗';
 $('program-episodes').innerHTML='<div class="program-error">'+esc(error.message||'發生錯誤')+'</div>';
}
})();