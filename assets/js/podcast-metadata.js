(function(){
'use strict';
const cache=new Map();
function appleIds(value){
 try{const u=new URL(value);if(!u.hostname.includes('apple.com'))return null;const part=u.pathname.split('/').find(x=>x.startsWith('id'))||'';return {track:u.searchParams.get('i')||'',show:part.slice(2)};}catch(e){return null;}
}
async function lookup(id){
 if(!id)return null;
 if(cache.has(id))return cache.get(id);
 const task=(async()=>{try{const r=await fetch('https://itunes.apple.com/lookup?id='+encodeURIComponent(id)+'&entity=podcastEpisode');if(!r.ok)return null;const j=await r.json();const found=(j.results||[]).find(x=>x.wrapperType==='track'||x.wrapperType==='collection');if(found)return found;const fallback=await fetch('https://itunes.apple.com/lookup?id='+encodeURIComponent(id));if(!fallback.ok)return null;const other=await fallback.json();return (other.results||[])[0]||null;}catch(e){return null;}})();
 cache.set(id,task);return task;
}
async function resolve(record){
 const urls=[record.audioUrl,...(record.sources||[]),...(record.audioVersions||[]).map(x=>x.url)].filter(Boolean);
 const ids=urls.map(appleIds).find(Boolean);if(!ids)return null;
 const episode=ids.track?await lookup(ids.track):null;
 const show=ids.show?await lookup(ids.show):null;
 return {title:episode?.trackName||'',date:episode?.releaseDate||'',image:episode?.artworkUrl600||episode?.artworkUrl160||show?.artworkUrl600||show?.artworkUrl100||'',showImage:show?.artworkUrl600||show?.artworkUrl100||''};
}
async function enrich(records,series){
 const bySeries=new Map((series||[]).map(x=>[x.id,x]));\n const byTitle=new Map((series||[]).map(x=>[x.title,x]));
 await Promise.all((records||[]).map(async p=>{
  const r=await resolve(p);
  if(r){if(!p.title&&!p.audioTitle&&r.title)p.title=r.title;if(!p.date&&r.date)p.resolvedDate=r.date.slice(0,10);if(!p.image&&r.image)p.resolvedImage=r.image;if(!p.channelImage&&r.showImage)p.channelImage=r.showImage;}
  const s=bySeries.get(p.seriesId)||byTitle.get(p.series);if(!p.image&&!p.resolvedImage&&!p.channelImage&&s?.image)p.channelImage=s.image;
 }));
 return records;
}
window.LuxyPodcastMetadata={enrich};
})();