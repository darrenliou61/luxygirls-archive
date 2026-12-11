/* LuxyGirls Archive — single navigation source for every public page */
(function(){
 const primary=[
  {label:'首頁',href:'index.html'},
  {label:'團體歷史',href:'groups.html'},
  {label:'現役成員',href:'members.html'},
  {label:'關於本站',href:'about.html'}
 ];
 const database=[
  {label:'職務索引',href:'roles.html'},
  {label:'經歷資料庫',href:'experiences.html'},
  {label:'作品資料庫',href:'works.html'},
  {label:'媒體資料庫',href:'media.html'},
  {label:'Podcast 資料庫',href:'podcasts.html'},
  {label:'活動資料庫',href:'events.html'},
  {label:'資料來源',href:'sources.html'}
 ];
 const path=location.pathname.split('/').pop()||'index.html';
 const isDatabase=database.some(x=>x.href===path)||['media-detail.html','podcast-detail.html','event.html'].includes(path);
 const a=x=>'<a href="'+x.href+'"'+(path===x.href?' aria-current="page"':'')+'>'+x.label+'</a>';
 const db='<details class="lga-nav-more"'+(isDatabase?' open':'')+'><summary>資料庫</summary><div class="lga-nav-menu">'+database.map(a).join('')+'</div></details>';
 const nav=primary.map(a).join('')+db;
 const header='<div class="lga-header-inner"><a class="lga-brand" href="index.html"><span>LUXYGIRLS ARCHIVE</span><small>UNOFFICIAL PUBLIC INFORMATION ARCHIVE</small></a><nav class="lga-nav" aria-label="主要導覽">'+nav+'</nav><details class="lga-mobile-nav"><summary>選單</summary><div class="lga-mobile-menu">'+primary.map(a).join('')+'<details class="lga-mobile-sub"><summary>資料庫項目</summary><div>'+database.map(a).join('')+'</div></details></div></details></div>';
 const footer='<div class="lga-footer-inner"><div><a class="lga-footer-brand" href="index.html">LUXYGIRLS ARCHIVE</a><p>非官方人物百科與粉絲資料庫</p><small>本網站與 LuxyGirls、經紀公司及節目製作單位無隸屬或合作關係。</small></div><nav aria-label="頁尾導覽">'+primary.map(a).join('')+database.map(a).join('')+'<a href="site-map.html">網站導覽</a><a href="admin/">管理員入口 ↗</a></nav><div class="lga-footer-bottom">僅整理公開資訊；如有錯誤、更新或撤下需求，歡迎提供可核實來源。</div></div>';
 const hs=document.getElementById('site-header');
 if(hs) hs.innerHTML='<header class="lga-site-header">'+header+'</header>';
 else {const old=document.querySelector('header.site-header,.site-header');if(old){old.classList.add('lga-site-header');old.innerHTML=header;}}
 const fs=document.getElementById('site-footer');
 if(fs) fs.innerHTML='<footer class="lga-site-footer">'+footer+'</footer>';
 else {const oldf=document.querySelector('footer.footer,footer.site-footer,.site-footer');if(oldf){oldf.classList.add('lga-site-footer');oldf.innerHTML=footer;}}
})();
