/* Shared top navigation for the LuxyGirls Archive */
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
 if(path==='index.html'||path==='')return;
 const aliases={'member.html':'members.html','podcast-detail.html':'podcasts.html','media-detail.html':'news.html','media.html':'news.html','works.html':'film-tv.html','film-detail.html':'film-tv.html','experiences.html':'members.html','event.html':'events.html'};
 const current=aliases[path]||path;
 const links=navItems.map(item=>'<a href="'+item.href+'"'+(current===item.href?' aria-current="page"':'')+'>'+item.label+'</a>').join('');
 const header='<header class="lga-topbar"><a class="lga-top-brand" href="index.html">LUXYGIRLS ARCHIVE<small>UNOFFICIAL PUBLIC INFORMATION ARCHIVE</small></a><nav class="lga-top-nav" aria-label="主要導覽">'+links+'</nav></header>';
 document.querySelectorAll('.archive-sidebar').forEach(x=>x.remove());
 const headerSlot=document.getElementById('site-header');
 if(headerSlot)headerSlot.outerHTML=header;
 else{
  const oldHeader=document.querySelector('header.site-header,.site-header');
  if(oldHeader)oldHeader.outerHTML=header;
  else document.body.insertAdjacentHTML('afterbegin',header);
 }
 const footer='<div class="lga-footer-inner"><div><a class="lga-footer-brand" href="index.html">LUXYGIRLS ARCHIVE</a><p>非官方人物百科與粉絲資料庫</p><small>本網站與 LuxyGirls、經紀公司及節目製作單位無隸屬或合作關係。</small></div><nav aria-label="網站輔助連結"><a href="site-map.html">網站導覽</a><a href="sources.html">資料來源</a><a href="about.html">關於本站</a><a href="admin/">管理員入口 ↗</a></nav><div class="lga-footer-bottom">僅整理公開資訊；如有錯誤、更新或撤下需求，歡迎提供可核實來源。</div></div>';
 const footerSlot=document.getElementById('site-footer');
 if(footerSlot)footerSlot.innerHTML='<footer class="lga-site-footer">'+footer+'</footer>';
})();
