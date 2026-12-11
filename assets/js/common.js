/* Shared navigation for the LuxyGirls Archive */
(function(){
 const navItems=[
  {label:'首頁',href:'index.html'},
  {label:'團體',href:'groups.html'},
  {label:'成員',href:'members.html'},
  {label:'Podcast',href:'podcasts.html'},
  {label:'影視',href:'film-tv.html'},
  {label:'活動紀錄',href:'events.html'},
  {label:'新聞',href:'news.html'}
 ];
 const path=location.pathname.split('/').pop()||'index.html';
 const aliases={'member.html':'members.html','podcast-detail.html':'podcasts.html','media-detail.html':'news.html','media.html':'news.html'};
 const current=aliases[path]||path;
 const links=navItems.map(item=>'<a href="'+item.href+'"'+(current===item.href?' aria-current="page"':'')+'>'+item.label+'</a>').join('');
 const sidebar='<aside class="archive-sidebar"><a class="archive-side-brand" href="index.html" aria-label="LuxyGirls Archive 首頁"><div class="archive-brand-mark"><svg viewBox="0 0 64 76" fill="none" aria-hidden="true"><path d="M36 5v43.5a13.5 13.5 0 1 1-6-11.2V15.5L50 7v31" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="51" cy="46" r="3.2" fill="currentColor"/><circle cx="51" cy="56" r="3.2" fill="currentColor"/><circle cx="51" cy="66" r="3.2" fill="currentColor"/></svg></div><h1 class="archive-brand-title">LuxyGirls Archive</h1><p class="archive-brand-subtitle">記錄團體與成員的公開資料</p></a><nav class="archive-side-nav" aria-label="主要導覽">'+links+'</nav><div class="archive-side-note">UNOFFICIAL PUBLIC ARCHIVE<br><a href="site-map.html">網站導覽</a></div></aside>';
 const headerSlot=document.getElementById('site-header');
 if(headerSlot)headerSlot.outerHTML=sidebar;
 else if(!document.querySelector('.archive-sidebar')){
  const oldHeader=document.querySelector('header.site-header,.site-header');
  if(oldHeader)oldHeader.outerHTML=sidebar;
  else document.body.insertAdjacentHTML('afterbegin',sidebar);
 }
 const footer='<div class="lga-footer-inner"><div><a class="lga-footer-brand" href="index.html">LUXYGIRLS ARCHIVE</a><p>非官方人物百科與粉絲資料庫</p><small>本網站與 LuxyGirls、經紀公司及節目製作單位無隸屬或合作關係。</small></div><nav aria-label="網站輔助連結"><a href="site-map.html">網站導覽</a><a href="sources.html">資料來源</a><a href="about.html">關於本站</a><a href="admin/">管理員入口 ↗</a></nav><div class="lga-footer-bottom">僅整理公開資訊；如有錯誤、更新或撤下需求，歡迎提供可核實來源。</div></div>';
 const footerSlot=document.getElementById('site-footer');
 if(footerSlot)footerSlot.innerHTML='<footer class="lga-site-footer">'+footer+'</footer>';
})();
