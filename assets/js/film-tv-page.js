const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let entries=[],filmFilter=new URLSearchParams(location.search).get('category')==='podcast'?'podcast':'single',podcastItems=[],podcastSeries=[],members=[],podcastFilter='group';
function youtubeThumb(...urls){return window.LuxyYouTubeThumbnail.thumbnail(...urls);}
function updateFilmTabs(){
 const buttons=[...document.querySelectorAll('#tabs button[data-filter]')];
 const counts={single:entries.filter(x=>x.bucket==='single').length,program:entries.filter(x=>x.bucket==='program').length,podcast:podcastSeries.length+podcastItems.length,dance:entries.filter(x=>x.bucket==='dance').length,'collab-mv':entries.filter(x=>x.bucket==='collab-mv').length};
 buttons.forEach(button=>{const count=counts[button.dataset.filter]||0;button.disabled=count===0;button.setAttribute('aria-disabled',String(count===0));button.title=count===0?'此分類目前沒有已整理的資料':'';});
 const requested=new URLSearchParams(location.search).get('category');const saved=requested==='podcast'?'podcast':window.LuxyIndexState.get('film-tv',filmFilter);
 if(buttons.some(b=>b.dataset.filter===saved&&!b.disabled))filmFilter=saved;
 if(!buttons.some(b=>b.dataset.filter===filmFilter&&!b.disabled)){const first=buttons.find(b=>!b.disabled);if(first)filmFilter=first.dataset.filter;}
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(!b.disabled&&b.dataset.filter===filmFilter)));
}
const peopleFor=item=>[...new Set([...(Array.isArray(item.hostIds)?item.hostIds:[]),...(Array.isArray(item.memberIds)?item.memberIds:[])])].map(id=>members.find(m=>m.handle===id)).filter(Boolean);
function podcastThumb(item){return youtubeThumb(item.videoUrl,item.url,item.sources||[])||item.image||item.resolvedImage||item.imageBackup||item.channelImage||'';}
function podcastExternalURL(item){return [item.videoUrl,item.audioUrl,...(item.sources||[]),...(item.videoVersions||[]).map(x=>x.url),...(item.audioVersions||[]).map(x=>x.url)].find(u=>String(u||'').startsWith('http'))||'';}
function podcastCard(href,title,meta,date,image,kind,external=false){
 const parts=String(meta||'Podcast').split(' · '),name=parts.shift()||'Podcast',episode=parts.join(' · ');
 return '<a class="podcast-card" href="'+esc(href)+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'>'+(image?'<img class="gallery-image" src="'+esc(image)+'" alt="'+esc(title)+'" loading="lazy" onerror="this.remove()">':'<div class="gallery-fallback podcast-no-cover" aria-hidden="true"></div>')+'<div class="gallery-overlay"><h2>'+esc(title)+'</h2><small>'+esc([name,episode,date].filter(Boolean).join(' · '))+'</small></div></a>';
}
function renderPodcast(){
 const grid=document.getElementById('grid');
 grid.classList.remove('archive-grid');grid.classList.add('podcast-grid');
 const guest=podcastFilter==='guest';
 document.getElementById('guest-search-tools').hidden=!guest;
 const query=guest?document.getElementById('podcast-search').value.trim().toLocaleLowerCase():'';
 let rows=[];
 if(podcastFilter==='group'||podcastFilter==='member'){
  const category=podcastFilter;
  rows=podcastSeries.filter(s=>s.category===category).filter(s=>[s.title,s.titleEn,s.description].join(' ').toLocaleLowerCase().includes(query));
  grid.innerHTML=rows.length?rows.map(series=>{
   const eps=podcastItems.filter(x=>(x.category===category)&&(x.seriesId===series.id||x.series===series.title)&&x.episode!=='節目');
   const related=eps.slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
   return podcastCard('podcast-series.html?id='+encodeURIComponent(series.id),(series.title||'未命名節目')+(series.titleEn?'｜'+series.titleEn:''),(category==='group'?'團體自製節目':'成員節目')+(eps.length?' · '+eps.length+' 集':''),related.find(x=>x.date)?.date||'',related.map(podcastThumb).find(Boolean)||series.image||'','PODCAST');
  }).join(''):'<div class="podcast-empty">目前沒有符合條件的節目。</div>';
  return;
 }
 const direction=document.getElementById('guest-sort').value;
 rows=podcastItems.filter(x=>x.category==='guest'||x.legacyCategory==='guest').filter(x=>[x.title,x.audioTitle,x.series,x.episode,x.part,x.description].join(' ').toLocaleLowerCase().includes(query)).sort((a,b)=>{const d=String(a.date||a.resolvedDate||'').localeCompare(String(b.date||b.resolvedDate||''));return d?(direction==='oldest'?d:-d):String(b.episode||'').localeCompare(String(a.episode||''),undefined,{numeric:true});});
 grid.innerHTML=rows.length?rows.map(x=>podcastCard(podcastExternalURL(x)||'#',x.title||x.audioTitle||'未命名單集',[x.series||'Podcast',[x.episode,x.part].filter(Boolean).join(' ')].filter(Boolean).join(' · '),x.date||x.resolvedDate,podcastThumb(x),'PODCAST',!!podcastExternalURL(x))).join(''):'<div class="podcast-empty">目前沒有符合此分類的紀錄。</div>';
}
function renderFilm(){
 const grid=document.getElementById('grid');grid.classList.remove('podcast-grid');grid.classList.add('archive-grid');
 document.getElementById('guest-search-tools').hidden=true;document.getElementById('podcast-tabs').hidden=true;
 const rows=entries.filter(x=>x.bucket===filmFilter);
 grid.innerHTML=rows.length?rows.map(x=>'<article class="archive-card">'+(x.image?'<img class="gallery-image" src="'+esc(x.image)+'" alt="'+esc(x.title)+'" loading="lazy" onerror="this.remove()">':'<div class="gallery-fallback"><span class="gallery-kind">'+esc(x.platform||x.kind)+'</span><span class="gallery-mark">LUXY</span></div>')+'<div class="gallery-overlay"><h2>'+esc(x.title)+'</h2><small>'+esc(x.platform||x.kind)+' · '+esc(x.date||'日期未提供')+(x.members?' · '+esc(x.members):'')+'</small></div>'+(x.url?'<a class="gallery-card-link" href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer" aria-label="另開新分頁觀看：'+esc(x.title)+'">'+esc(x.title)+'</a>':'')+'</article>').join(''):'<div class="archive-empty">目前沒有符合此分類的已確認資料。</div>';
}
function render(){
 const isPodcast=filmFilter==='podcast';
 document.body.classList.toggle('archive-podcast-view',isPodcast);
 const podcastTabs=document.getElementById('podcast-tabs');
 const guestTools=document.getElementById('guest-search-tools');
 podcastTabs.hidden=!isPodcast;
 podcastTabs.style.display=isPodcast?'flex':'none';
 if(!isPodcast){
  guestTools.hidden=true;
  guestTools.style.display='none';
 }
 if(isPodcast)renderPodcast();else renderFilm();
}
function updatePodcastTabs(){
 const buttons=[...document.querySelectorAll('#podcast-tabs button[data-filter]')];
 const counts={group:podcastSeries.filter(x=>x.category==='group').length,member:podcastSeries.filter(x=>x.category==='member').length,guest:podcastItems.filter(x=>x.category==='guest'||x.legacyCategory==='guest').length};
 buttons.forEach(b=>{const n=counts[b.dataset.filter]||0;b.disabled=n===0;b.setAttribute('aria-disabled',String(n===0));});
 const saved=window.LuxyIndexState.get('podcasts',podcastFilter);
 if(buttons.some(b=>b.dataset.filter===saved&&!b.disabled))podcastFilter=saved;
 if(!buttons.some(b=>b.dataset.filter===podcastFilter&&!b.disabled)){const first=buttons.find(b=>!b.disabled);if(first)podcastFilter=first.dataset.filter;}
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(!b.disabled&&b.dataset.filter===podcastFilter)));
}
async function load(){
 try{
  const [works,memberData,audit,pData,sData]=await LuxyData.loadMany([{path:'./works.json?v=film-gallery-11',options:{expected:'array'}},{path:'./members.json?v=film-gallery-11',options:{expected:'array'}},{path:'./youtube-video-audit.json?v=film-gallery-11',options:{expected:'object'}},{path:'./podcasts.json?v=10',options:{expected:'array'}},{path:'./podcast-groups.json?v=7',options:{expected:'array'}}]);
  members=memberData;podcastItems=pData.filter(x=>x&&x.id);podcastSeries=sData;await window.LuxyPodcastMetadata?.enrich(podcastItems,podcastSeries);
  const channelByRecordId=new Map((audit.records||[]).filter(r=>r.sourceFile==='works.json'&&r.youtube?.channelTitle).map(r=>[r.recordId,r.youtube.channelTitle]));
  const names=ids=>(ids||[]).map(id=>members.find(m=>m.handle===id)?.display).filter(Boolean).join('、');
  entries=works.filter(x=>['music','group-music','program','dance-video','collab-mv'].includes(x.type)).map(x=>{
   const mv=x.type==='collab-mv'||x.id==='work-mv-buyaoquclub',bucket=mv?'collab-mv':x.type==='music'||x.type==='group-music'?'single':x.type==='program'?'program':'dance';
   const kind=bucket==='single'?'單曲':bucket==='program'?'綜藝節目':bucket==='dance'?'舞蹈作品':'MV 合作';
   return{id:x.id,title:x.title,kind,bucket,date:x.date,image:youtubeThumb(x.videoUrl,x.url,x.sources||[])||x.image||'',url:(Array.isArray(x.sources)?x.sources.find(u=>/^https?:\/\//i.test(u)):'')||x.url||x.videoUrl||'',platform:channelByRecordId.get(x.id)||x.platform||'',members:names(x.memberIds),memberCount:new Set(Array.isArray(x.memberIds)?x.memberIds:[]).size,featuredInGroupProgram:x.featuredInGroupProgram===true};
  });
  // 僅限制「精彩影音」頁面的顯示，不刪除或修改 works.json 原始作品資料。
  entries=entries.filter(x=>{
   if(x.bucket==='single')return x.id==='work-group-luxy-light';
   if(x.bucket==='program')return x.featuredInGroupProgram===true||(/luxy\s*girls|luxygirls|luxy\s*girl/i.test(x.title||'')&&x.memberCount>=2);
   if(x.bucket==='dance')return x.platform.includes('LUXY GIRLS美式啦啦隊');
   return true;
  });
  const seen=new Set();entries=entries.filter(x=>{const key=(x.url||x.id||x.title||'').trim().toLowerCase();if(!key||seen.has(key))return false;seen.add(key);return true;}).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  updatePodcastTabs();updateFilmTabs();render();
 }catch(error){console.error(error);document.getElementById('grid').innerHTML='<div class="archive-empty">精彩影音資料載入失敗，請稍後再試。</div>';}
}
document.getElementById('tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-filter]');if(!b||b.disabled)return;filmFilter=b.dataset.filter;window.LuxyIndexState.set('film-tv',filmFilter);document.querySelectorAll('#tabs button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();});
document.getElementById('podcast-tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-filter]');if(!b||b.disabled)return;podcastFilter=b.dataset.filter;window.LuxyIndexState.set('podcasts',podcastFilter);document.querySelectorAll('#podcast-tabs button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderPodcast();});
document.getElementById('podcast-search').addEventListener('input',renderPodcast);
document.getElementById('guest-sort').addEventListener('change',renderPodcast);
load();
