const params=new URLSearchParams(location.search),handle=params.get('handle'),profile=document.getElementById('profile');
if("scrollRestoration" in history)history.scrollRestoration="manual";
window.scrollTo(0,0);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate=s=>String(s||'').replace(/^([0-9]{4})-([0-9]{2})-([0-9]{2})$/,'$1.$2.$3');
function englishName(display){const parts=String(display||'').trim().split(/\s+/);return parts.length>1?parts.slice(1).join(' '):'';}
function sourceLabel(url){try{const host=new URL(url).hostname.replace(/^www\./,'');const names={'instagram.com':'Instagram','youtube.com':'YouTube','facebook.com':'Facebook','jkforum.net':'JKF 捷克論壇','ctinews.com':'中天新聞','ettoday.net':'ETtoday','mirrormedia.mg':'鏡週刊','furuke.com':'Furuke','jvid.com':'JVID','tvbs.com.tw':'TVBS','ftvnews.com.tw':'民視新聞','nownews.com':'NOWnews 今日新聞','wdragons.com':'味全龍官方網站','justmake.tw':'Just Make'};return names[host]||host;}catch(e){return '原始來源';}}
function formatExperienceDate(value){
 const raw=String(value||'未註明').trim();
 if(/^\d{4}-\d{2}-\d{2}$/.test(raw)||/^\d{4}-\d{2}$/.test(raw))return raw.replace(/-/g,'.');
 return raw;
}
function cleanExperienceDescription(description,date){
 let text=String(description||'').trim();
 const raw=String(date||'').trim();
 if(!raw)return text;
 const variants=[raw,raw.replace(/-/g,'/'),raw.replace(/-/g,'.')];
 for(const prefix of variants){
  if(!text.startsWith(prefix))continue;
  let rest=text.slice(prefix.length);
  if(/^\s*[:：、-]\s*/.test(rest)){text=rest.replace(/^\s*[:：、-]\s*/,'');break;}
 }
 return text;
}
function expList(items,sources,showSources=true){
 if(!items.length)return '<p class="empty">目前尚無已整理的公開資料。</p>';
 return '<div class="experience-list">'+items.map(x=>{
  const refs=showSources?(x.sourceIds||[]).map(id=>sources.find(s=>s.id===id)).filter(Boolean):[];
  const date=formatExperienceDate(x.date);
  const description=cleanExperienceDescription(x.description,x.date);
  const sourceHtml=refs.length?'<div class="item-sources">'+refs.map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">參考資料「'+esc(s.title||sourceLabel(s.url))+'」 ↗</a>').join('')+'</div>':'';
  return '<article class="experience-item"><time class="experience-date">'+esc(date)+'</time><div class="experience-description">'+esc(description)+'</div>'+sourceHtml+'</article>';
 }).join('')+'</div>';
}
function isIDanceWork(w){return String(w.programName||"").trim()==="iDance Studio"||w.id==="work-idance-zoey-2020"||/^(work-idance-zoeycho--|work-idance-cutewa555-|work-idance-nicole-teng-)/.test(String(w.id||""));}
function workCategory(w){
 if(isIDanceWork(w))return "舞蹈作品";
 const map={
  "film-tv":"影視","film":"影視","drama":"影視",
  "mv":"MV","music-video":"MV",
  "program":"節目","tv-show":"節目","podcast":"Podcast",
  "photo-feature":"寫真拍攝","photoshoot":"寫真拍攝",
  "music":"音樂作品","group-music":"音樂作品",
  "video":"舞蹈作品","dance-video":"舞蹈作品",
  "影視":"影視","MV":"MV","節目":"節目","Podcast":"Podcast",
  "寫真拍攝":"寫真拍攝","寫真／圖文":"寫真拍攝",
  "音樂作品":"音樂作品","舞蹈作品":"舞蹈作品","舞蹈／影片":"舞蹈作品","舞蹈影片":"舞蹈作品",
  "其他作品":"其他作品"
 };
 return map[String(w.category||"").trim()]||map[String(w.type||"").trim()]||"其他作品";
}

function renderMemberWorks(works,handle){
 const makeCard=w=>{
  const cat=workCategory(w),target=w.videoUrl||w.audioUrl||(w.sources||[]).find(u=>/^https?:\/\//i.test(u))||'';
  const href=w.podcastId?'podcast-detail.html?id='+encodeURIComponent(w.podcastId):target;
  const youtubeUrl=[w.videoUrl,w.audioUrl,...(w.sources||[])].find(u=>typeof u==='string'&&/(youtube\.com\/(watch|shorts|embed)|youtu\.be\/)/i.test(u))||'';
  const youtubeId=youtubeUrl?(youtubeUrl.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)||[])[1]:'';
  const cover=w.image||(youtubeId?'https://img.youtube.com/vi/'+youtubeId+'/hqdefault.jpg':'');
  const isPodcast=cat==='Podcast',fallback=isPodcast?'<div class="work-gallery-podcast-fallback" aria-hidden="true"></div>':'';
  const imageReferrerPolicy=String(cover).startsWith('https://cdn.furuke.com/')?' referrerpolicy="no-referrer"':'';
  const imageHTML=cover?'<img class="work-gallery-image" src="'+esc(cover)+'" alt="'+esc(w.title)+'" loading="lazy"'+imageReferrerPolicy+' onerror="this.remove()">':'';
  const media=isPodcast?fallback+imageHTML:(cover?imageHTML:'<div class="work-gallery-no-image" aria-hidden="true"></div>');
  const metaText=isPodcast?[w.series,w.episode,w.part,w.date?fmtDate(w.date):''].filter(Boolean).join(' · '):[(cat==='寫真拍攝'?'':cat),w.publisher||w.photographer||w.author||'',w.date?fmtDate(w.date):'日期待確認'].filter(Boolean).join(' · ');
  // Only Nikita's programme cards use the programme/date metadata row. Other members and categories retain their own card format.
  const isNikitaProgram=handle==='nikita.hsu'&&cat==='節目';
  const metaHTML=isNikitaProgram
    ?'<small class="lga-card-meta-line"><span class="lga-card-meta-name">'+esc(w.programName||w.publisher||'綜藝節目')+'</span><span class="lga-card-meta-date">'+esc(w.date?fmtDate(w.date):'日期待確認')+'</span></small>'
    :'<small>'+esc(metaText)+'</small>';
  return '<a class="work-gallery-card" data-member-handle="'+esc(handle)+'" data-work-category="'+esc(cat)+'" data-work-subcategory="'+esc(w.subCategory||'')+'" data-program-name="'+esc(w.programName||'')+'" data-record-date="'+esc(w.date||'')+'" data-youtube-url="'+esc(youtubeUrl)+'" href="'+esc(href||'#')+'" '+(href?'target="_blank" rel="noopener noreferrer"':'aria-disabled="true"')+'>'+media+'<div class="work-gallery-overlay"><h3>'+esc(w.title||'未命名作品')+'</h3>'+metaHTML+'</div></a>';
 };
 if(handle!=='nikita.hsu')return works.map(makeCard).join('');
 const programs=['綜藝玩很大','小明星大跟班','百變智多星','小姐不熙娣','天才衝衝衝','綜藝大熱門','綜藝大集合','週末最強大','同學！搞什麼鬼','環遊世界800天','上班這黨事','食尚玩家','全明星電競女神'];
 const grouped=new Map(),others=[];
 const excludedNikitaProgramIds=new Set(['work-program-ZIAUf8H6NoM','work-nikita-hsu-program-x1B-ZXNG2PQ','work-nikita-program-big-shot']);
 const cnaSource='https://www.cna.com.tw/news/amov/201911100176.aspx';
 works.forEach(w=>{
  const isProgram=workCategory(w)==='節目';
  const hasCnaSource=Array.isArray(w.sources)&&w.sources.includes(cnaSource);
  if(isProgram&&(excludedNikitaProgramIds.has(w.id)||hasCnaSource))return;
  if(isProgram&&programs.includes(String(w.programName||'').trim())){
   if(!grouped.has(w.programName))grouped.set(w.programName,[]);
   grouped.get(w.programName).push(w);
  }else others.push(w);
 });
 const channelByProgram={
  '綜藝玩很大':'https://www.youtube.com/@Mr.Player',
  '小明星大跟班':'https://www.youtube.com/@我愛小明星大跟班',
  '百變智多星':'https://www.youtube.com/@百變智多星',
  '小姐不熙娣':'https://www.youtube.com/@deegirlstalk',
  '天才衝衝衝':'https://www.youtube.com/@CTSSHOW',
  '綜藝大熱門':'https://www.youtube.com/@HotDoorNight',
  '綜藝大集合':'https://www.youtube.com/@FTV_Show'
 };
 const coverByProgram={
'綜藝玩很大':'https://scontent.fkhh1-1.fna.fbcdn.net/v/t39.30808-6/312852157_685167529634622_1030267327863543757_n.jpg?stp=dst-jpg_tt6&cstp=mx750x750&ctp=s750x750&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=GfRNkm4k_yQQ7kNvwHNCXl0&_nc_oc=Adqh6rK5bGP1KTGX7DQOYNFssjMFEWjF8Irf2uxQTRRVPIPsNzFAGVuSDLrG8H_oxwU&_nc_zt=23&_nc_ht=scontent.fkhh1-1.fna&_nc_gid=Qm7RVsvpG-LDRHxdxNnHMQ&_nc_ss=7a3a8&oh=00_AQVP4QGFehhsdw5aTc3beDSESjEhr5Zu1YQhCpmKJA2QiQ&oe=6B2D714B',
'小明星大跟班':'https://scontent.fkhh1-1.fna.fbcdn.net/v/t39.30808-6/348610537_789365409175848_1789243012312985375_n.jpg?stp=dst-jpg_tt6&cstp=mx853x853&ctp=s853x853&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=b_A2HRRL_EsQ7kNvwGTzfMf&_nc_oc=Adp61lH-PgkjB5RFGoHk5ZoUv89ixxjr9iRxLKGeRfYIldRCjnbsM23nlSqI0s4f7-s&_nc_zt=23&_nc_ht=scontent.fkhh1-1.fna&_nc_gid=VkayIU7RI2YdUTgWSco6Qw&_nc_ss=7a3a8&oh=00_AQWdXX_Bxmw-92knGmH5cnJnRa3epMkl3l7tPoLHRLC8PQ&oe=6B2D7352',
'百變智多星':'https://scontent.fkhh1-2.fna.fbcdn.net/v/t39.30808-6/472893231_122176480508105312_3271184428017555613_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=86c6b0&_nc_ohc=2qujrGZoa3UQ7kNvwHQCftS&_nc_oc=AdoFAkdXg4tjsJkhH_coQGmgOSY5Hdx0O7HDmJVn7jDoGtUDot2IQodgic3ydawKPIs&_nc_zt=23&_nc_ht=scontent.fkhh1-2.fna&_nc_gid=a3btoATRUxKtyGCYvWGMrw&_nc_ss=7a3a8&oh=00_AQXEiCjvXZqVWeOWwYFcBtunCSoBLu8_HwfsdpDAd1tnRQ&oe=6B2D77C6',
'小姐不熙娣':'https://scontent.fkhh1-1.fna.fbcdn.net/v/t39.30808-6/269812309_113313127879213_2855835175190720504_n.jpg?stp=dst-jpg_tt6&cstp=mx1151x1151&ctp=s1151x1151&_nc_cat=1&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=ADOuMqbkIX8Q7kNvwGsv49Q&_nc_oc=AdqTBC_Epx83HR3UjfK68htv-NhAtZnxmEX0a6WoJpLfxz1LO3ci7D45E0UJUiLeqho&_nc_zt=23&_nc_ht=scontent.fkhh1-1.fna&_nc_gid=ZGoWhlAtuwA0Qmj7fj9WVA&_nc_ss=7a3a8&oh=00_AQXw083OUOY6yo5FvszWLJGMbl5nXRC-gjQ5BJURRRAYeQ&oe=6B2D83F0',
'天才衝衝衝':'https://www.cts.com.tw/data/images/3e/26/c3/d1/3e26c3d177614f9060edbca3ae198547.webp',
'綜藝大熱門':'https://scontent.fkhh1-1.fna.fbcdn.net/v/t39.30808-6/932867982_1712473880911604_5130072341063253956_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=aGGQ3330dBcQ7kNvwF4s7nt&_nc_oc=Adr9WshIn6mbjTxKbq63j8GJ9OIyZPnkce9W6uwXeU8izmqOD7kQ9kcrfNppiQ-z7CI&_nc_zt=23&_nc_ht=scontent.fkhh1-1.fna&_nc_gid=ZV5AbZr9Y1DyBuKQCYQu3g&_nc_ss=7a3a8&oh=00_AQUk79E1wcbPh03BhgMPMnTbFstKhkxxA56WcDq3SrpleQ&oe=6B2D95BD',
'綜藝大集合':'https://scontent-tpe5-1.cdninstagram.com/v/t51.2885-19/43378329_317394852377741_7570018294585884672_n.jpg?_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=GJnmlQKN9G0-qyABAAAAAACIGw5pbkULAAAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=A1fubdO6R2EQ7kNvwE1LAnW&_nc_oc=AdqGuTfKx_wPC_zuzSxbHZW_8VEANjCFU79onQQDrc4b24ym8wkNGwIW1q7glaT63W8&_nc_zt=24&_nc_ht=scontent-tpe5-1.cdninstagram.com&_nc_ss=7a7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQWF4L5V-MIPqKb6EpBxMGYNQGspWLdlQgC2u1XTwgtorQ&oe=6B2D8A95',
'週末最強大':'https://www.cts.com.tw/data/images/fe/51/e6/18/fe51e6187fb8d33c7350738dea28edf3.webp',
 '同學！搞什麼鬼':'https://www.gtv.com.tw/Program/P2017053101/images/preview.jpg',
 '環遊世界800天':'https://images.kktv.com.tw/resized_covers/0200023901/landscape.jpg',
 '上班這黨事':'https://material.asset.catchplay.com/TVA-TW-D0057-02/artworks/posters/TVA-TW-D0057-02-P448.jpg?hash=1672981105158',
 '食尚玩家':'https://scontent.fkhh1-1.fna.fbcdn.net/v/t39.30808-6/674234742_1419271296902834_6402791460253614818_n.avif?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=1&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=a6movQwKS9EQ7kNvwGOmYB0&_nc_oc=AdrCvOYVbNavXaCQD3wqHM8356nyoFaa3HIbRq8pNnQ3Ts_KN5CMpSvfAMUagtLsigU&_nc_zt=23&_nc_ht=scontent.fkhh1-1.fna&_nc_gid=FU-BrOhPQE9IOysuqA3Ohg&_nc_ss=7a3a8&oh=00_AQVGKcYf5z-X0j_AS8IY96zIZsm5Qq5GXaMLF-JGOrhgzA&oe=6B2DA774',
 '全明星電競女神':'https://yt3.googleusercontent.com/ytc/AIdro_nJrD8mUoGZvWeiWJlo-YirQKFCc31GMWfhVyzDkR3cTg=s900-c-k-c0x00ffffff-no-rj'
};
const groupCards=programs.map(name=>{
  const items=grouped.get(name)||[],videos=items.filter(w=>w.videoUrl||w.audioUrl).sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));
  const first=videos[0],id=first?.videoUrl?.match(/[?&]v=([A-Za-z0-9_-]{11})/)?.[1]||'',fallbackCover=first?.image||(id?'https://img.youtube.com/vi/'+id+'/hqdefault.jpg':'');
   const latestDate=videos.map(w=>w.date||'').filter(Boolean).sort().pop()||'';
   const cardMeta='綜藝節目 · '+videos.length+' 集'+(latestDate?' · '+fmtDate(latestDate):'');
  const channelUrl=channelByProgram[name]||'';
  const cardCover=coverByProgram[name]||fallbackCover;
  const thumb=cardCover?'<img class="work-gallery-image" src="'+esc(cardCover)+'" alt="'+esc(name)+'節目封面" loading="lazy" referrerpolicy="no-referrer">':'<div class="work-gallery-no-image" aria-hidden="true"></div>';
  const cardHref='program-series.html?handle='+encodeURIComponent(handle)+'&program='+encodeURIComponent(name);
  const cardBody=thumb+'<div class="work-gallery-overlay"><h3>'+esc(name)+'</h3><small>'+esc('綜藝節目 · '+items.length+' 筆紀錄'+(latestDate?' · '+fmtDate(latestDate):''))+( ["綜藝玩很大","小明星大跟班","百變智多星","小姐不熙娣","天才衝衝衝","綜藝大熱門","綜藝大集合","週末最強大"].includes(name)?' · 查看節目列表 ↗':'')+'</small></div>';
  return ["綜藝玩很大","小明星大跟班","百變智多星","小姐不熙娣","天才衝衝衝","綜藝大熱門","綜藝大集合","週末最強大"].includes(name)
   ? '<a class="work-gallery-card" data-work-category="節目" data-program-group="'+esc(name)+'" href="'+esc(cardHref)+'">'+cardBody+'</a>'
   : '<div class="work-gallery-card program-card-disabled" data-work-category="節目" data-program-group="'+esc(name)+'" aria-disabled="true" style="opacity:.38;filter:grayscale(.9);cursor:default;pointer-events:none">'+cardBody+'</div>';
 });
 return [...others.map(makeCard),...groupCards].join('');
}
window.lgaPortraitImageFallback=function(img){
 const urls=JSON.parse(img.dataset.fallbacks||"[]");
 const next=Number(img.dataset.fallbackIndex||0)+1;
 if(next<urls.length){img.dataset.fallbackIndex=String(next);img.src=urls[next];return;}
 img.style.visibility="hidden";
};
function show(m,worksList,experiences,sources,podcasts){document.title=`${m.display}｜LuxyGirls Archive`;const photos=(Array.isArray(m.images)?m.images:[]).filter(x=>x&&typeof x.image==='string'&&x.image.trim()).slice(0,4).map(x=>({image:x.image.trim(),link:typeof x.link==='string'?x.link.trim():''}));if(!photos.length){const legacyImage=m.image||m.photo||m.avatar||'';if(legacyImage)photos.push({image:legacyImage,link:m.imageLink||''});}const photo=photos[0]?.image||'';const en=englishName(m.display);const zh=String(m.display||'').trim().split(/\s+/)[0]||m.display;const social=m.socials||{};const instagramUrl=typeof social.instagram==='string'&&social.instagram.trim()?social.instagram.trim():'';const socialEntries=Object.entries(social).filter(([k,v])=>k.toLowerCase()!=='instagram'&&typeof v==='string'&&v.trim());const links=socialEntries.map(([k,v])=>`<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k.toUpperCase())}</a>`).join('');const memberExperiences=experiences.filter(x=>x.memberId===m.handle);const personal=memberExperiences.filter(x=>x.category==='personal').sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));const group=memberExperiences.filter(x=>x.category==='group').sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));const notes=memberExperiences.filter(x=>x.category==='note');const performances=memberExperiences.filter(x=>x.category==='performance').sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));const selections=memberExperiences.filter(x=>x.category==='selection').sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));const activities=memberExperiences.filter(x=>x.category==='activity').sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));const nikitaProgramVideoIds=new Set();const linkedWorks=worksList.filter(w=>Array.isArray(w.memberIds)&&w.memberIds.includes(m.handle));const memberPodcasts=['acat0324'].includes(m.handle)?[]:podcasts.filter(p=>p.series!=='果子貍'&&p.series!=='Luxy黑白宮'&&p.seriesEn!=='The White House'&&((p.hostIds||[]).includes(m.handle)||(p.memberIds||[]).includes(m.handle))).map(p=>({id:'work-'+p.id,title:p.title||p.audioTitle||'未命名 Podcast',memberIds:[m.handle],type:'podcast',category:'Podcast',date:p.date||p.resolvedDate||'',image:p.image||p.resolvedImage||p.channelImage||'',videoUrl:p.videoUrl||'',audioUrl:p.audioUrl||'',sources:p.sources||[],series:p.series||'Podcast',episode:p.episode||'',part:p.part||'',platform:p.platform||'',podcastId:p.id,podcastRole:(p.hostIds||[]).includes(m.handle)?'主持':'參與／來賓'}));const works=[...new Map([...linkedWorks,...memberPodcasts].map(w=>[w.id,w])).values()].sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));const facts=[['生日',m.birthday?m.birthday.replace('-',' / '):'尚未公開'],['身高',m.height?m.height+' cm':'尚未公開'],['體重',m.weight?m.weight+' kg':'尚未公開'],['團內職務',m.role||'尚未確認'],['加入時間',m.joinDate||'尚未確認'],['所屬團體',m.group||'LuxyGirls'],['資料更新',m.updatedAt||'']];const groupLinks=(m.groupIds||[]).map(id=>`<a href="./groups.html#${encodeURIComponent(id)}">${esc(id==='luxygirls'?'LuxyGirls':id)}</a>`).join('');
profile.innerHTML=`<a class="back mobile-profile-back" href="./members.html">← 返回成員列表</a><section class="profile-hero"><div class="portrait-column"><div class="portrait" data-portrait-carousel><div class="portrait-track">${photos.length?photos.map((item,index)=>`<a class="portrait-slide" href="${esc(item.link||instagramUrl||"#")}" target="_blank" rel="noopener noreferrer" aria-label="${esc(m.display)}照片 ${index+1}"><img src="${esc(item.image)}" data-fallbacks="${esc(JSON.stringify(photos.map(p=>p.image)))}" data-fallback-index="${index}" alt="${esc(m.display)}照片 ${index+1}" style="width:100%;height:100%;object-fit:cover;object-position:center 35%;display:block" onerror="window.lgaPortraitImageFallback(this)"></a>`).join(""):`<div class="portrait-placeholder">${esc((m.display||"夏").slice(0,1))}</div>`}</div>${photos.length>1?`<div class="portrait-dots" aria-label="照片頁數">${photos.map((_,index)=>`<button type="button" class="portrait-dot${index===0?" is-active":""}" data-slide-to="${index}" aria-label="第 ${index+1} 張照片"></button>`).join("")}</div>`:""}</div></div><div class="intro"><div><h1>${esc(zh)}${en?` <span class="english-name-inline">${esc(en)}</span>`:''}</h1><div class="handle">${instagramUrl?`<a href="${esc(instagramUrl)}" target="_blank" rel="noopener noreferrer">@${esc(m.handle||'')} ↗</a>`:`@${esc(m.handle||'')}`}</div><p class="bio">${esc(m.bio||'人物介紹資料持續整理中，後續將依本人或官方公開資訊補充。')}</p>${links?`<div class="quick-links">${links}</div>`:'' }</div><div class="hero-foot"><span>MEMBER PROFILE</span></div></div></section><div class="signature">${esc(en||m.display)}</div>
<section class="content-section"><div class="section-heading"><h2>基本資料</h2><span>PROFILE DETAILS</span></div><dl class="facts">${facts.map(([k,v])=>`<div class="fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
<section class="content-section"><div class="section-heading"><h2>個人經歷</h2><span>PERSONAL EXPERIENCE</span></div>${expList(personal,sources,false)}</section>
<section class="content-section"><div class="section-heading"><h2>團體經歷</h2><span>GROUP EXPERIENCE</span></div>${expList(group,sources,false)}</section>${notes.length?`<section class="content-section"><div class="section-heading"><h2>資料備註</h2><span>EDITORIAL NOTES</span></div>${expList(notes,sources,false)}</section>`:''}
${performances.length?`<section class="content-section"><div class="section-heading"><h2>劇場公演</h2><span>STAGE PERFORMANCES</span></div>${expList(performances,sources,false)}</section>`:''}${selections.length?`<section class="content-section"><div class="section-heading"><h2>單曲選拔紀錄</h2><span>SINGLE SELECTIONS</span></div>${expList(selections,sources,false)}</section>`:''}${activities.length?`<section class="content-section"><div class="section-heading"><h2>重要活動</h2><span>PUBLIC ACTIVITIES</span></div>${expList(activities,sources,false)}</section>`:''}<section class="content-section"><div class="section-heading"><h2>作品紀錄</h2><span>WORKS</span></div><nav class="lga-page-index work-category-filters" aria-label="作品分類"><button type="button" data-work-filter="影視">影視</button><button type="button" data-work-filter="MV">MV</button><button type="button" data-work-filter="節目">節目</button><button type="button" data-work-filter="Podcast">Podcast</button><button type="button" data-work-filter="寫真拍攝">寫真拍攝</button><button type="button" data-work-filter="音樂作品">音樂作品</button><button type="button" data-work-filter="舞蹈作品">舞蹈作品</button><button type="button" data-work-filter="其他作品">其他作品</button></nav>${m.handle==="acat0324" ? '<nav class="lga-page-subindex music-subcategory-filters" aria-label="音樂作品次分類" hidden><button type="button" data-music-subfilter="個人創作">個人創作</button><button type="button" data-music-subfilter="FEAT.">FEAT.</button><button type="button" data-music-subfilter="COVER">COVER</button></nav>' : ''}<div class="work-gallery" id="member-work-gallery">${renderMemberWorks(works,m.handle)}</div></section><section class="content-section"><div class="section-heading"><h2>所屬團體</h2><span>GROUP AFFILIATION</span></div><div class="group-links">${groupLinks||'<p class="empty">尚未建立團體關聯。</p>'}</div></section>
`;
const portraitCarousel=profile.querySelector("[data-portrait-carousel]");
if(portraitCarousel){
 const track=portraitCarousel.querySelector(".portrait-track");
 const originalSlides=[...portraitCarousel.querySelectorAll(".portrait-slide")];
 const dots=[...portraitCarousel.querySelectorAll(".portrait-dot")];
 if(originalSlides.length>1){
  const firstClone=originalSlides[0].cloneNode(true);
  const lastClone=originalSlides[originalSlides.length-1].cloneNode(true);
  firstClone.classList.add("is-clone");
  lastClone.classList.add("is-clone");
  track.insertBefore(lastClone,originalSlides[0]);
  track.appendChild(firstClone);
  const slides=[...track.querySelectorAll(".portrait-slide")];
  let active=1,startX=0,currentX=0,dragging=false,moved=false,suppressClick=false,settling=false;
  const paintDots=()=>dots.forEach((dot,i)=>dot.classList.toggle("is-active",i===active-1));
  const render=(animate=true,offset=0)=>{
   track.style.transition=animate?"transform .32s cubic-bezier(.22,.61,.36,1)":"none";
   track.style.transform="translate3d(calc(-"+(active*100)+"% + "+offset+"px),0,0)";
   paintDots();
  };
  const settleLoop=()=>{
   if(active===0||active===slides.length-1){
    active=active===0?slides.length-2:1;
    render(false);
   }
   settling=false;
  };
  track.addEventListener("transitionend",event=>{
   if(event.target!==track)return;
   settleLoop();
  });
  const move=step=>{
   if(settling)return;
   settling=true;
   active+=step;
   render(true);
   if(active>0&&active<slides.length-1){
    window.setTimeout(()=>{settling=false;},360);
   }
  };
  dots.forEach((dot,i)=>dot.addEventListener("click",()=>{
   if(settling)return;
   settling=true;active=i+1;render(true);
   window.setTimeout(()=>{settling=false;},360);
  }));
  portraitCarousel.addEventListener("pointerdown",event=>{
   if(event.pointerType==="mouse"&&event.button!==0)return;
   if(event.target.closest("button"))return;
   if(settling)return;
   startX=event.clientX;currentX=startX;dragging=true;moved=false;
   track.style.transition="none";
  });
  window.addEventListener("pointermove",event=>{
   if(!dragging)return;
   currentX=event.clientX;
   const delta=currentX-startX;
   if(Math.abs(delta)>5)moved=true;
   render(false,delta);
  });
  const finishDrag=()=>{
   if(!dragging)return;
   dragging=false;
   const delta=currentX-startX;
   const threshold=Math.max(42,(portraitCarousel.clientWidth||300)*0.16);
   if(Math.abs(delta)>threshold){
    active+=delta<0?1:-1;
    settling=true;
    render(true);
    window.setTimeout(()=>{settling=false;},380);
   }else render(true);
   if(moved){suppressClick=true;window.setTimeout(()=>{suppressClick=false;},350);}
  };
  window.addEventListener("pointerup",finishDrag);
  window.addEventListener("pointercancel",finishDrag);
  portraitCarousel.addEventListener("click",event=>{
   if(suppressClick){event.preventDefault();event.stopPropagation();suppressClick=false;}
  },true);
  portraitCarousel.addEventListener("keydown",event=>{
   if(event.key==="ArrowLeft"){event.preventDefault();move(-1);}
   if(event.key==="ArrowRight"){event.preventDefault();move(1);}
  });
  render(false);
 }
}

async function applyProgramChannelAvatars(){
 const cards=[...profile.querySelectorAll('.program-channel-avatar[data-channel-url]')];
 if(!cards.length)return;
 const endpoints=['https://pipedapi.ducks.party','https://api.piped.private.coffee'];
 await Promise.all(cards.map(async img=>{
  const url=img.dataset.channelUrl||'';
  const handle=(url.match(/youtube\.com\/@([^/?#]+)/i)||[])[1];
  if(!handle)return;
  const cacheKey='lga-channel-avatar:'+handle;
  try{
   const cached=JSON.parse(localStorage.getItem(cacheKey)||'null');
   if(cached&&cached.avatar&&cached.expires>Date.now()){img.src=cached.avatar;return;}
  }catch(_){}
  for(const base of endpoints){
   try{
    const response=await fetch(base+'/channel/'+encodeURIComponent('@'+decodeURIComponent(handle)),{headers:{Accept:'application/json'}});
    if(!response.ok)continue;
    const data=await response.json(),avatar=data.avatarUrl||data.thumbnail||'';
    if(!avatar)continue;
    img.src=avatar;
    try{localStorage.setItem(cacheKey,JSON.stringify({avatar,expires:Date.now()+86400000}));}catch(_){}
    return;
   }catch(_){}
  }
 }));
}

async function applyYouTubeTitles(){
 const cards=[...profile.querySelectorAll('.work-gallery-card')];
 if(!window.LuxyYouTubeMetadata)return;
 await Promise.all(cards.map(async card=>{
  const link=card.dataset.youtubeUrl||card.getAttribute('href')||'';
  if(!window.LuxyYouTubeMetadata.videoId(link))return;
  const heading=card.querySelector('.work-gallery-overlay h3');
  const meta=card.querySelector('.work-gallery-overlay small');
  if(!heading||!meta)return;
  const storedDate=card.dataset.recordDate||'';
  const program=card.dataset.programName||'';
  const result=await window.LuxyYouTubeMetadata.fetch(link);
  // Podcast artwork may be enriched, but title/meta rendering remains owned by each card's page-specific rule.
  if(card.dataset.workCategory==='Podcast'&&result.channelImage&&!card.querySelector('.work-gallery-image')){
   const fallback=card.querySelector('.work-gallery-podcast-fallback');
   if(fallback){const img=document.createElement('img');img.className='work-gallery-image';img.src=result.channelImage;img.alt=(result.author||'Podcast')+' 頻道圖片';img.loading='lazy';img.onerror=()=>img.remove();fallback.insertAdjacentElement('afterend',img);}
  }
  // Suppress automatic YouTube metadata replacement only for Nikita's programme cards.
  if(card.dataset.memberHandle==='nikita.hsu'&&card.dataset.workCategory==='節目')return;
  const date=storedDate||result.date||'';
  const channel=result.author||program||'YouTube';
  const dateLabel=date?window.LuxyYouTubeMetadata.formatDate(date):'日期待確認';
  meta.classList.add('lga-card-meta-line');
  meta.innerHTML='<span class="lga-card-meta-name">'+esc(channel)+'</span><span class="lga-card-meta-date">'+esc(dateLabel)+'</span>';
 }));
}
applyYouTubeTitles();
applyProgramChannelAvatars();
async function applyExternalSourceMetadata(){
 const cards=[...profile.querySelectorAll('.work-gallery-card')];
 await Promise.all(cards.map(async card=>{
  if(card.classList.contains('program-group-card'))return;
  const link=card.getAttribute('href')||''; let url; try{url=new URL(link,location.href);}catch(error){return;}
  if(url.hostname==='youtu.be'||url.hostname.endsWith('youtube.com')||url.hostname.endsWith('youtube-nocookie.com'))return;
  // FURUKE metadata has already been verified and stored in works.json.
  // Keep the curated title/date instead of overwriting them with link-preview metadata.
  if(url.hostname==='furuke.com'||url.hostname.endsWith('.furuke.com'))return;
  const heading=card.querySelector('.work-gallery-overlay h3'),meta=card.querySelector('.work-gallery-overlay small'); if(!heading||!meta)return;
  try{
   const api='https://api.microlink.io/?url='+encodeURIComponent(url.href)+'&meta.title=true&meta.date=true&meta.author=true&meta.publisher=true&meta.image=true&filter=title,date,author,publisher,image';
   const response=await fetch(api); if(!response.ok)return; const result=await response.json(); if(result.status!=='success'||!result.data)return;
   const data=result.data; // Keep the curated works.json title; use external metadata only for supporting metadata.
   if(card.dataset.workCategory==='Podcast'&&data.image?.url){const fallback=card.querySelector('.work-gallery-podcast-fallback');if(fallback&&!card.querySelector('.work-gallery-image')){const img=document.createElement('img');img.className='work-gallery-image';img.src=data.image.url;img.alt=heading.textContent;img.loading='lazy';img.onerror=()=>img.remove();fallback.insertAdjacentElement('afterend',img);}}
   if(card.dataset.workCategory==='Podcast')return;
   const date=data.date?new Date(data.date):null; const dateText=date&&!Number.isNaN(date.getTime())?date.getFullYear()+'.'+String(date.getMonth()+1).padStart(2,'0')+'.'+String(date.getDate()).padStart(2,'0'):'';
   const sourceName=data.publisher||data.author||url.hostname.replace(/^www\./,'');
   meta.textContent=sourceName+(dateText?' · '+dateText:' · 日期未提供');
  }catch(error){}
 }));
}
applyExternalSourceMetadata();

const workFilters=profile.querySelector(".work-category-filters");
if(workFilters){
 const workCards=[...profile.querySelectorAll(".work-gallery-card")];
 const gallery=profile.querySelector("#member-work-gallery");
 const subFilters=profile.querySelector(".music-subcategory-filters");
 let cuteWaSubFilters=null;
 if(handle==="cutewa555"){
  cuteWaSubFilters=document.createElement("nav");
  cuteWaSubFilters.className="lga-page-subindex cute-wa-subcategory-filters";
  cuteWaSubFilters.setAttribute("aria-label","其他作品次分類");
  cuteWaSubFilters.hidden=true;
  cuteWaSubFilters.innerHTML='<button type="button" data-work-subfilter="專訪">專訪</button><button type="button" data-work-subfilter="小龍女嗨賴">小龍女嗨賴</button>';
  workFilters.insertAdjacentElement("afterend",cuteWaSubFilters);
 }
 let emptyNotice=profile.querySelector("#work-filter-empty");
 if(!emptyNotice&&gallery){
  emptyNotice=document.createElement("p");
  emptyNotice.id="work-filter-empty";
  emptyNotice.className="empty";
  emptyNotice.textContent="目前尚無已整理的作品紀錄。";
  emptyNotice.hidden=true;
  gallery.insertAdjacentElement("afterend",emptyNotice);
 }
 const normalizeCategory=value=>String(value||"").normalize("NFC").trim();
 const stateKey="lga:member-index:"+String(handle||"");
 const readState=()=>{try{return JSON.parse(localStorage.getItem(stateKey)||"{}");}catch(error){return {};}};
 const savedState=readState();
 let selectedCategory="";
 let selectedSubcategory="";
 let restoring=true;
 let saveFrame=0;
 const saveState=()=>{
  if(restoring)return;
  try{localStorage.setItem(stateKey,JSON.stringify({category:selectedCategory,subcategory:selectedSubcategory}));}catch(error){}
 };
 const scheduleSave=()=>{
  if(saveFrame)return;
  saveFrame=requestAnimationFrame(()=>{saveFrame=0;saveState();});
 };
 const buttons=[...workFilters.querySelectorAll("button[data-work-filter]")];
 const available=buttons.filter(button=>workCards.some(card=>normalizeCategory(card.dataset.workCategory)===normalizeCategory(button.dataset.workFilter))||(handle==="cutewa555"&&normalizeCategory(button.dataset.workFilter)==="其他作品"));
 buttons.forEach(button=>{
  const enabled=available.includes(button);
  button.disabled=!enabled;
  button.setAttribute("aria-disabled",String(!enabled));
  button.title=enabled?"":"此分類目前沒有已整理的作品";
  button.setAttribute("aria-pressed","false");
 });
 const musicSubButtons=subFilters?[...subFilters.querySelectorAll("button[data-music-subfilter]")]:[];
 const cuteWaSubButtons=cuteWaSubFilters?[...cuteWaSubFilters.querySelectorAll("button[data-work-subfilter]")]:[];
 const subButtons=[...musicSubButtons,...cuteWaSubButtons];
 musicSubButtons.forEach(button=>{
  const hasWorks=workCards.some(card=>normalizeCategory(card.dataset.workCategory)==="音樂作品"&&normalizeCategory(card.dataset.workSubcategory)===normalizeCategory(button.dataset.musicSubfilter));
  button.disabled=!hasWorks;
  button.setAttribute("aria-disabled",String(!hasWorks));
  button.title=hasWorks?"":"此分類目前沒有已整理的作品";
 });
 cuteWaSubButtons.forEach(button=>{
  button.disabled=false;
  button.setAttribute("aria-disabled","false");
  button.title="次分類已建立，作品待補充";
 });
 const applySubFilter=selected=>{
  selectedSubcategory=normalizeCategory(selected);
  if(subFilters)subFilters.hidden=selectedCategory!=="音樂作品";
  if(cuteWaSubFilters)cuteWaSubFilters.hidden=selectedCategory!=="其他作品";
  musicSubButtons.forEach(button=>button.setAttribute("aria-pressed",String(normalizeCategory(button.dataset.musicSubfilter)===selectedSubcategory)));
  cuteWaSubButtons.forEach(button=>button.setAttribute("aria-pressed",String(normalizeCategory(button.dataset.workSubfilter)===selectedSubcategory)));
  let visibleCount=0;
  workCards.forEach(card=>{
   const matchesPrimary=normalizeCategory(card.dataset.workCategory)===selectedCategory;
   const matchesSub=!selectedSubcategory||normalizeCategory(card.dataset.workSubcategory)===selectedSubcategory;
   const matches=matchesPrimary&&(!selectedSubcategory||matchesSub);
   card.hidden=!matches;
   card.style.display=matches?"block":"none";
   card.setAttribute("aria-hidden",String(!matches));
   if(matches)visibleCount++;
  });
  if(emptyNotice)emptyNotice.hidden=visibleCount!==0;
  if(gallery)gallery.dataset.visibleCount=String(visibleCount);
 };
 const applyWorkFilter=selected=>{
  selectedCategory=normalizeCategory(selected);
  if(selectedCategory!=="音樂作品")selectedSubcategory="";
  if(subFilters)subFilters.hidden=selectedCategory!=="音樂作品";
  if(cuteWaSubFilters)cuteWaSubFilters.hidden=selectedCategory!=="其他作品";
  buttons.forEach(button=>button.setAttribute("aria-pressed",String(!button.disabled&&normalizeCategory(button.dataset.workFilter)===selectedCategory)));
  applySubFilter((selectedCategory==="音樂作品"||selectedCategory==="其他作品")?selectedSubcategory:"");
 };
 workFilters.addEventListener("click",event=>{
  const button=event.target.closest("button[data-work-filter]");
  if(!button||!workFilters.contains(button)||button.disabled)return;
  applyWorkFilter(button.dataset.workFilter);
  saveState();
 });
 if(subFilters)subFilters.addEventListener("click",event=>{
  const button=event.target.closest("button[data-music-subfilter]");
  if(!button||!subFilters.contains(button))return;
  applySubFilter(button.dataset.musicSubfilter);
  saveState();
 });
 if(cuteWaSubFilters)cuteWaSubFilters.addEventListener("click",event=>{
  const button=event.target.closest("button[data-work-subfilter]");
  if(!button||!cuteWaSubFilters.contains(button))return;
  applySubFilter(button.dataset.workSubfilter);
  saveState();
 });
 const initialButton=available.find(button=>normalizeCategory(button.dataset.workFilter)===normalizeCategory(savedState.category))||available[0];
 if(initialButton){
  selectedSubcategory=normalizeCategory(savedState.subcategory);
  if(!subButtons.some(button=>normalizeCategory(button.dataset.musicSubfilter||button.dataset.workSubfilter)===selectedSubcategory))selectedSubcategory="";
  applyWorkFilter(initialButton.dataset.workFilter);
 }else if(emptyNotice)emptyNotice.hidden=false;
 restoring=false;
 window.addEventListener("scroll",scheduleSave,{passive:true});
 window.addEventListener("pagehide",saveState);
}
}
if(!handle){profile.innerHTML='<p class="empty">缺少成員帳號參數，請從成員總覽進入個人頁。</p>';}else LuxyData.loadMany([{path:'./members.json',options:{expected:'array'}},{path:'./works.json',options:{expected:'array'}},{path:'./experiences.json',options:{optional:true,fallback:[],expected:'array'}},{path:'./sources.json',options:{optional:true,fallback:[],expected:'array'}},{path:'./podcasts.json',options:{optional:true,fallback:[],expected:'array'}}]).then(async ([members,works,experiences,sources,podcasts])=>{const m=members.find(x=>x.handle===handle&&x.status==='現役');if(!m){profile.innerHTML='<p class="empty">找不到這位成員的資料。<a href="./members.html">返回成員總覽</a></p>';return;}const relatedPodcasts=podcasts.filter(p=>(p.hostIds||[]).includes(handle)||(p.memberIds||[]).includes(handle));try{await window.LuxyPodcastMetadata?.enrich(relatedPodcasts,[]);}catch(error){console.warn('Podcast metadata enrichment skipped:',error);}try{show(m,works,experiences,sources,relatedPodcasts);window.scrollTo(0,0);}catch(error){console.error('Member profile render failed:',error);profile.innerHTML='<p class="empty">成員資料已讀取，但頁面顯示時發生錯誤：'+esc(error&&error.message?error.message:String(error))+'。請重新整理；若仍出現，請回報這段錯誤文字。</p>';}}).catch(error=>{console.error('Member data loading failed:',error);profile.innerHTML='<p class="empty">資料檔載入失敗：'+esc(error&&error.message?error.message:String(error))+'。請確認網路連線後重新整理。</p>';});
