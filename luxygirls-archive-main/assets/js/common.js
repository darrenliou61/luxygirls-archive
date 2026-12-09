(function(){
 const header=document.getElementById('site-header');
 const footer=document.getElementById('site-footer');
 if(header) header.innerHTML=`<div class="site-header"><div class="site-header-inner"><a class="site-logo" href="index.html">LUXYGIRLS ARCHIVE</a><nav class="site-nav"><a href="index.html">首頁</a><a href="index.html#members">現役成員</a><a href="groups.html">團體</a><a href="roles.html">職務</a><a href="experiences.html">經歷</a><a href="works.html">作品</a><a href="media.html">媒體</a><a href="podcasts.html">Podcast</a><a href="events.html">活動</a></nav></div></div>`;
 if(footer) footer.innerHTML=`<div class="site-footer">本網站為非官方 LuxyGirls 粉絲資料庫，與團體、經紀公司及節目製作單位無隸屬或合作關係。<br>僅整理公開資訊；如有錯誤、更新或撤下需求，歡迎提供可核實來源。</div>`;
})();
