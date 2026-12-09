(function(){
  const header=document.getElementById('site-header');
  const footer=document.getElementById('site-footer');
  if(header) header.innerHTML=`<div class="site-header"><div class="site-header-inner">
    <a class="site-logo" href="index.html">LUXYGIRLS ARCHIVE</a>
    <nav class="site-nav" aria-label="主要導覽">
      <a href="index.html">首頁</a><a href="members.html">現役成員</a><a href="groups.html">團體</a>
      <a href="roles.html">職務</a><a href="experiences.html">經歷</a><a href="works.html">作品</a>
      <a href="media.html">媒體</a><a href="podcasts.html">Podcast</a><a href="events.html">活動</a><a href="sources.html">資料來源</a><a href="about.html">關於本站</a>
    </nav></div></div>`;
  if(footer) footer.innerHTML=`<div class="site-footer">LuxyGirls Archive｜非官方人物百科與粉絲資料庫<br>本網站與 LuxyGirls、經紀公司及節目製作單位無隸屬或合作關係。<br>僅整理公開資訊；如有錯誤、更新或撤下需求，歡迎提供可核實來源。</div>`;
})();
