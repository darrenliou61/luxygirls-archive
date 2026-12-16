async function load() {
'use strict';
const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe = value => { try { const u = new URL(value); return ['http:','https:'].includes(u.protocol) ? u.href : ''; } catch(e) { return ''; } };
function thumbnail(ep){
 return window.LuxyYouTubeThumbnail.thumbnail(ep.videoUrl,ep.url,ep.sources||[]) || ep.image || ep.resolvedImage || ep.imageBackup || ep.channelImage || '';
}
 const id = new URLSearchParams(location.search).get('id');
 if(!id){ $('series').innerHTML='<div class="episode-error">尚未指定節目。<a href="film-tv.html?category=podcast">返回 Podcast 分類</a></div>'; return; }
 try{
  const [seriesList,podcasts,members]=await LuxyData.loadMany([{path:'podcast-groups.json?v=6',options:{expected:'array'}},{path:'podcasts.json?v=13',options:{expected:'array'}},{path:'members.json?v=6',options:{expected:'array'}}]);
  const series=seriesList.find(x=>x.id===id && ['group','member'].includes(x.category));
  if(!series){ $('series').innerHTML='<div class="episode-error">找不到這個節目。</div>'; return; }
  const categoryLabel=series.category==='group'?'團體自製節目':'成員節目';
  const episodes=podcasts.filter(x=>x.category===series.category && (x.seriesId===series.id || x.series===series.title) && x.episode!=='節目');
  async function fillMissingEpisodeDates(){
   if(!window.LuxyYouTubeMetadata)return;
   await Promise.all(episodes.map(async ep=>{
    if(ep.date||!ep.videoUrl||!window.LuxyYouTubeMetadata.videoId(ep.videoUrl))return;
    const result=await window.LuxyYouTubeMetadata.fetch(ep.videoUrl);
    if(result.date)ep.resolvedDate=result.date;
   }));
   renderEpisodes();
  }
  const searchInput=$('episode-search'), sortSelect=$('episode-sort');
  function renderEpisodes(){
   const query=searchInput.value.trim().toLocaleLowerCase();
   const direction=sortSelect.value;
   const rows=episodes.filter(ep=>{
    const searchable=[series.title,ep.episode,ep.part,ep.title,ep.audioTitle,ep.date,ep.resolvedDate].filter(Boolean).join(' ').toLocaleLowerCase();
    return searchable.includes(query);
   })
    .sort((a,b)=>{
     const byDate=String(a.date||'').localeCompare(String(b.date||''));
     if(byDate) return direction==='oldest'?byDate:-byDate;
     return String(b.episode||'').localeCompare(String(a.episode||''),undefined,{numeric:true});
    });
   $('episode-count').textContent='目前顯示 '+rows.length+' / '+episodes.length+' 集'+(query?'（標題搜尋）':'');
   $('episodes').innerHTML=rows.length?rows.map(ep=>{
    const rawTitle=ep.title||ep.audioTitle||'未命名單集';
    const title=ep.episode && !rawTitle.toLocaleLowerCase().includes(ep.episode.toLocaleLowerCase())
      ? ep.episode+'｜'+rawTitle : rawTitle;
    const episodeDate=ep.date||ep.resolvedDate||'';
    const meta=[series.title,ep.episode,ep.part,episodeDate?window.LuxyYouTubeMetadata.formatDate(episodeDate):'日期待確認'].filter(Boolean).join(' · ');
    const image=thumbnail(ep);
    const externalURL=[ep.videoUrl,ep.audioUrl,...(ep.sources||[]),...(ep.videoVersions||[]).map(v=>v.url),...(ep.audioVersions||[]).map(v=>v.url)].find(u=>String(u||'').startsWith('http'))||'';
    return '<a class="episode-card" href="'+esc(externalURL||'#')+'"'+(externalURL?' target="\_blank" rel="noopener noreferrer"':'')+'><div class="gallery-fallback"><span class="gallery-kind">PODCAST EPISODE</span><span class="gallery-mark">LUXY</span></div>'+(image?'<img class="gallery-image" src="'+esc(image)+'" alt="'+esc(title)+'" loading="lazy" onerror="this.remove()">':'')+'<div class="gallery-overlay"><h2>'+esc(title)+'</h2><small>'+esc(meta)+'</small></div></a>';
   }).join(''):'<div class="episode-empty">找不到符合標題的單集。</div>';
  }
  searchInput.addEventListener('input',renderEpisodes);
  sortSelect.addEventListener('change',renderEpisodes);
  const memberHosts=(series.memberIds||[]).map(id=>members.find(m=>m.handle===id)).filter(Boolean).map(m=>m.display||m.handle);
  const hosts=[...(series.nonRosterHosts||[]),...memberHosts];
  $('series-eyebrow').textContent=series.category==='group'?'GROUP PODCAST / SERIES':'MEMBER PODCAST / SERIES';
  $('series').innerHTML='<div class="episode-meta">'+categoryLabel+'</div><h1>'+esc(series.title||'未命名節目')+(series.titleEn?' '+esc(series.titleEn):'')+'</h1><p class="series-description">'+esc(series.description||'')+'</p>'+(hosts.length?'<p class="series-description">共同主持：'+hosts.map(esc).join('、')+'</p>':'')+'<div class="podcast-links">'+(safe(series.youtubePlaylist)?'<a href="'+esc(safe(series.youtubePlaylist))+'" target="_blank" rel="noopener noreferrer">YouTube 播放清單 ↗</a>':'')+(safe(series.appleShow)?'<a href="'+esc(safe(series.appleShow))+'" target="_blank" rel="noopener noreferrer">Apple Podcasts ↗</a>':'')+'</div>';
  $('episode-heading').textContent=series.category==='group'?'節目單集':'單集紀錄';
  // Render the page immediately; external metadata lookups must never block the series UI.
  renderEpisodes();
  if(window.LuxyPodcastMetadata && typeof window.LuxyPodcastMetadata.enrich==='function'){
   window.LuxyPodcastMetadata.enrich(episodes,seriesList)
    .then(renderEpisodes)
    .catch(error=>console.warn('Podcast 外部資料補查失敗，保留原始資料：',error));
  }
  fillMissingEpisodeDates().catch(error=>console.warn('Podcast 日期補查失敗，保留原始資料：',error));
  document.title=(series.title||'團體節目')+'｜LuxyGirls Archive';
 }catch(e){$('episode-count').textContent='資料無法載入';$('episodes').innerHTML='<div class="episode-error">'+esc(e.message||'發生錯誤')+'</div>';}
}
load();
