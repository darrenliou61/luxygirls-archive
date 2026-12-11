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
 const aliases={'member.html':'members.html','podcast-detail.html':'podcasts.html','media-detail.html':'news.html','media.html':'news.html','works.html':'film-tv.html','experiences.html':'members.html','event.html':'events.html'};
 const current=aliases[path]||path;
 const links=navItems.map(item=>'<a href="'+item.href+'"'+(current===item.href?' aria-current="page"':'')+'>'+item.label+'</a>').join('');
 const style=`
 .lga-topbar{position:sticky;top:0;z-index:1000;width:100%;min-height:76px;padding:0 clamp(22px,5vw,64px);display:flex;align-items:center;justify-content:space-between;gap:28px;background:#fff;color:#34383a;border-bottom:1px solid #e5e5e2}
 .lga-top-brand{flex:0 0 auto;display:flex;flex-direction:column;gap:4px;text-decoration:none!important;color:#34383a!important;font:600 13px/1.2 "DM Sans","Noto Sans TC",sans-serif;letter-spacing:.18em}
 .lga-top-brand small{font:500 8px/1.4 "DM Sans","Noto Sans TC",sans-serif;letter-spacing:.2em;color:#92999c}
 .lga-top-nav{display:flex;align-items:center;justify-content:flex-end;gap:clamp(12px,2.2vw,30px);min-width:0}
 .lga-top-nav a{white-space:nowrap;color:#59666c!important;text-decoration:none!important;font:500 13px/1.4 "Noto Sans TC",sans-serif;padding:27px 0 24px;border-bottom:2px solid transparent;transition:color .2s,border-color .2s}
 .lga-top-nav a:hover,.lga-top-nav a[aria-current="page"]{color:#607b87!important;border-bottom-color:#9aabb2}
 .archive-sidebar{display:none!important}
 body:has(.lga-topbar) .archive-main,body:has(.lga-topbar) main,body:has(.lga-topbar) .page,body:has(.lga-topbar) .archive-page{margin-left:0!important}
 body:has(.lga-topbar) .site-header{display:none!important}
 body:has(.lga-topbar) .lga-site-footer{margin-left:0!important}
 @media(max-width:850px){.lga-topbar{align-items:flex-start;flex-direction:column;gap:10px;padding:15px 20px 0}.lga-top-nav{width:100%;justify-content:flex-start;overflow-x:auto;gap:22px}.lga-top-nav a{padding:10px 0 12px;font-size:12px}.lga-top-brand{font-size:12px}.lga-top-brand small{font-size:7px}}
 `;
 if(!document.getElementById('lga-topnav-style')){const st=document.createElement('style');st.id='lga-topnav-style';st.textContent=style;document.head.appendChild(st);}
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
