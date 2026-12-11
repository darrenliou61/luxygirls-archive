/* LuxyGirls Archive — shared navigation and footer */
(function(){
 const mainLinks=[
  {label:'首頁',href:'index.html'},
  {label:'團體歷史',href:'groups.html'},
  {label:'現役成員',href:'members.html'},
  {label:'職務索引',href:'roles.html'},
  {label:'經歷',href:'experiences.html'},
  {label:'作品',href:'works.html'},
  {label:'媒體資料',href:'media.html'},
  {label:'Podcast',href:'podcasts.html'},
  {label:'活動',href:'events.html'}
 ];
 const infoLinks=[
  {label:'資料來源',href:'sources.html'},
  {label:'網站導覽',href:'site-map.html'},
  {label:'關於本站',href:'about.html'}
 ];
 const path=location.pathname.split('/').pop()||'index.html';
 const link=(item)=>'<a href="'+item.href+'"'+(path===item.href?' aria-current="page" class="is-current"':'')+'>'+item.label+'</a>';
 const header='<div class="lga-header-inner"><a class="lga-brand" href="index.html"><span>LUXYGIRLS ARCHIVE</span><small>UNOFFICIAL PUBLIC INFORMATION ARCHIVE</small></a><nav class="lga-nav" aria-label="主要導覽">'+mainLinks.map(link).join('')+'<details class="lga-nav-more"><summary>網站資訊</summary><div class="lga-nav-menu">'+infoLinks.map(link).join('')+'</div></details></nav></div>';
 const footer='<div class="lga-footer-inner"><div><a class="lga-footer-brand" href="index.html">LUXYGIRLS ARCHIVE</a><p>非官方人物百科與粉絲資料庫</p><small>本網站與 LuxyGirls、經紀公司及節目製作單位無隸屬或合作關係。</small></div><nav aria-label="頁尾導覽">'+[{label:'首頁',href:'index.html'},...mainLinks.slice(1),...infoLinks].map(link).join('')+'<a href="admin/">管理員入口 ↗</a></nav><div class="lga-footer-bottom">僅整理公開資訊；如有錯誤、更新或撤下需求，歡迎提供可核實來源。</div></div>';
 const headerSlot=document.getElementById('site-header');
 if(headerSlot){headerSlot.innerHTML='<header class="lga-site-header">'+header+'</header>';}
 else {const existing=document.querySelector('header.site-header,.site-header');if(existing){existing.classList.add('lga-site-header');existing.innerHTML=header;}}
 const footerSlot=document.getElementById('site-footer');
 if(footerSlot){footerSlot.innerHTML='<footer class="lga-site-footer">'+footer+'</footer>';}
 else {const existingFooter=document.querySelector('footer.footer,footer.site-footer,.site-footer');if(existingFooter){existingFooter.classList.add('lga-site-footer');existingFooter.innerHTML=footer;}}
})();
