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
 :root{--bg:#050505;--paper:#050505;--ink:#f3f1ee;--muted:#b9b7b3;--soft:#85817c;--line:#45413d;--accent:#e58b55;--lga-ink:#f3f1ee;--lga-navy:#e58b55;--lga-muted:#b9b7b3;--lga-paper:#050505;--lga-white:#101010;--lga-blue:#1c1b1a;--lga-blue-soft:#262321;--lga-line:#45413d;--lga-accent:#e58b55}
 body,body:has(.lga-topbar){background:#050505!important;color:#f3f1ee!important;font-family:"DM Sans","Noto Sans TC",sans-serif!important}
 body:has(.lga-topbar) main,body:has(.lga-topbar) .page,body:has(.lga-topbar) .archive-page,body:has(.lga-topbar) .content,body:has(.lga-topbar) .section{color:#f3f1ee!important}
 .lga-topbar{position:sticky;top:0;z-index:1000;width:100%;min-height:76px;padding:0 clamp(22px,5vw,64px);display:flex;align-items:center;justify-content:space-between;gap:28px;background:#050505!important;color:#f3f1ee!important;border-bottom:1px solid #45413d!important}
 .lga-top-brand{flex:0 0 auto;display:flex;flex-direction:column;gap:4px;text-decoration:none!important;color:#f3f1ee!important;font:600 13px/1.2 "DM Sans","Noto Sans TC",sans-serif;letter-spacing:.18em}
 .lga-top-brand small{font:500 8px/1.4 "DM Sans","Noto Sans TC",sans-serif;letter-spacing:.2em;color:#85817c!important}
 .lga-top-nav{display:flex;align-items:center;justify-content:flex-end;gap:clamp(12px,2.2vw,30px);min-width:0}
 .lga-top-nav a{white-space:nowrap;color:#d0ceca!important;text-decoration:none!important;font:500 13px/1.4 "Noto Sans TC",sans-serif;padding:27px 0 24px;border-bottom:2px solid transparent;transition:color .2s,border-color .2s}
 .lga-top-nav a:hover,.lga-top-nav a[aria-current="page"]{color:#e58b55!important;border-bottom-color:#e58b55!important}
 body:has(.lga-topbar) .archive-sidebar{display:none!important}
 body:has(.lga-topbar) .archive-main,body:has(.lga-topbar) main,body:has(.lga-topbar) .page,body:has(.lga-topbar) .archive-page{margin-left:auto!important;margin-right:auto!important}
 body:has(.lga-topbar) .site-header{display:none!important}
 body:has(.lga-topbar) .lga-site-footer{margin-left:0!important;background:#090909!important;color:#85817c!important;border-color:#45413d!important}
 body:has(.lga-topbar) h1,body:has(.lga-topbar) h2,body:has(.lga-topbar) h3,body:has(.lga-topbar) h4{color:#f3f1ee!important}
 body:has(.lga-topbar) p,body:has(.lga-topbar) li,body:has(.lga-topbar) dt,body:has(.lga-topbar) dd,body:has(.lga-topbar) label{color:#c8c5c0!important}
 body:has(.lga-topbar) a{color:#e58b55}
 body:has(.lga-topbar) .hero,body:has(.lga-topbar) .profile-hero,body:has(.lga-topbar) .intro,body:has(.lga-topbar) .roster,body:has(.lga-topbar) .official,body:has(.lga-topbar) .section-highlight{background:#1c1b1a!important;color:#f3f1ee!important;border-color:#45413d!important}
 body:has(.lga-topbar) .data-card,body:has(.lga-topbar) .work-card,body:has(.lga-topbar) .media-card,body:has(.lga-topbar) .experience-row,body:has(.lga-topbar) .podcast-card,body:has(.lga-topbar) .episode-card,body:has(.lga-topbar) .detail-card,body:has(.lga-topbar) .event-category,body:has(.lga-topbar) .directory article,body:has(.lga-topbar) .site-map-card,body:has(.lga-topbar) .archive-card,body:has(.lga-topbar) .podcast-series,body:has(.lga-topbar) .member-visual,body:has(.lga-topbar) .portrait{background:#101010!important;color:#f3f1ee!important;border-color:#45413d!important;box-shadow:none!important}
 body:has(.lga-topbar) .toolbar input,body:has(.lga-topbar) .toolbar select,body:has(.lga-topbar) .media-controls input,body:has(.lga-topbar) .media-controls select,body:has(.lga-topbar) .podcast-tools input,body:has(.lga-topbar) .archive-tabs button,body:has(.lga-topbar) .podcast-tabs button{background:#101010!important;color:#f3f1ee!important;border:1px solid #45413d!important}
 body:has(.lga-topbar) .archive-tabs button[aria-pressed=true],body:has(.lga-topbar) .podcast-tabs button[aria-pressed=true]{color:#e58b55!important;border-color:#e58b55!important}
 body:has(.lga-topbar) .eyebrow,body:has(.lga-topbar) .section-label,body:has(.lga-topbar) .archive-kicker,body:has(.lga-topbar) .archive-count,body:has(.lga-topbar) small{color:#85817c!important}
 body:has(.lga-topbar) .page-intro,body:has(.lga-topbar) .archive-intro,body:has(.lga-topbar) .bio,body:has(.lga-topbar) .work-meta,body:has(.lga-topbar) .member-info p{color:#b9b7b3!important}
 body:has(.lga-topbar) .site-footer,body:has(.lga-topbar) .footer{background:#090909!important;color:#85817c!important;border-color:#45413d!important}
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
