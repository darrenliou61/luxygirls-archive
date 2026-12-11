/* LuxyGirls Archive — six fixed top-level categories */
(function(){
 const navItems=[
  {label:'團體',href:'groups.html'},
  {label:'成員',href:'members.html'},
  {label:'Podcast',href:'podcasts.html'},
  {label:'影視',href:'film-tv.html'},
  {label:'活動紀錄',href:'events.html'},
  {label:'新聞',href:'news.html'}
 ];
 const path=location.pathname.split('/').pop()||'index.html';
 const aliases={'member.html':'members.html','podcast-detail.html':'podcasts.html','media-detail.html':'news.html','event.html':'events.html','media.html':'news.html'};\n const current=aliases[path]||path;
 const link=x=>'<a href="'+x.href+'"'+(current===x.href?' aria-current="page"':'')+'>'+x.label+'</a>';
 const header='<div class="lga-header-inner"><a class="lga-brand" href="index.html"><span>LUXYGIRLS ARCHIVE</span><small>UNOFFICIAL PUBLIC INFORMATION ARCHIVE</small></a><nav class="lga-nav" aria-label="六大資料分類">'+navItems.map(link).join('')+'</nav><details class="lga-mobile-nav"><summary>分類選單</summary><div class="lga-mobile-menu">'+navItems.map(link).join('')+'</div></details></div>';
 const footer='<div class="lga-footer-inner"><div><a class="lga-footer-brand" href="index.html">LUXYGIRLS ARCHIVE</a><p>非官方人物百科與粉絲資料庫</p><small>本網站與 LuxyGirls、經紀公司及節目製作單位無隸屬或合作關係。</small></div><nav aria-label="網站輔助連結"><a href="index.html">首頁</a><a href="site-map.html">網站導覽</a><a href="sources.html">資料來源</a><a href="about.html">關於本站</a><a href="admin/">管理員入口 ↗</a></nav><div class="lga-footer-bottom">僅整理公開資訊；如有錯誤、更新或撤下需求，歡迎提供可核實來源。</div></div>';
 const hs=document.getElementById('site-header');
 if(hs)hs.innerHTML='<header class="lga-site-header">'+header+'</header>';
 else {const old=document.querySelector('header.site-header,.site-header');if(old){old.classList.add('lga-site-header');old.innerHTML=header;}}
 const fs=document.getElementById('site-footer');
 if(fs)fs.innerHTML='<footer class="lga-site-footer">'+footer+'</footer>';
 else {const oldf=document.querySelector('footer.footer,footer.site-footer,.site-footer');if(oldf){oldf.classList.add('lga-site-footer');oldf.innerHTML=footer;}}
})();
