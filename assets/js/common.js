/* Shared navigation and footer for all inner archive pages. */
(function () {
  'use strict';

  // Load the shared equal-width index and active-state rules after page styles.
  if (!document.querySelector('link[data-lga-index-tabs]')) {
    const indexStyles = document.createElement('link');
    indexStyles.rel = 'stylesheet';
    indexStyles.href = 'assets/css/index-tabs.css?v=20261214-2';
    indexStyles.setAttribute('data-lga-index-tabs', '');
    document.head.appendChild(indexStyles);
  }

  // Persist the active category index across refreshes, independently per page.
  window.LuxyIndexState = {
    get: function (key, fallback) {
      try { return window.localStorage.getItem('lga:index:' + key) || fallback; }
      catch (error) { return fallback; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem('lga:index:' + key, String(value)); }
      catch (error) {}
    }
  };

  const page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === 'index.html') return;

  const pageClass = {
    'groups.html': 'archive-group-page',
    'members.html': 'archive-members-page',
    'member.html': 'archive-member-page'
  }[page];
  if (pageClass) document.body.classList.add(pageClass);


  // The group and member landing heroes are title panels too.
  // Apply the same shared heading frame used by the archive subpages.
  if (document.body.classList.contains('archive-group-page') || document.body.classList.contains('archive-members-page')) {
    const landingHero = document.querySelector('main > .hero');
    if (landingHero) landingHero.classList.add('archive-title-panel');
  }

  // Use one title-panel treatment where pages have a title and intro pair.
  const archiveMain = document.querySelector('main.archive-page');
  if (archiveMain) {
    const first = archiveMain.children[0], second = archiveMain.children[1], third = archiveMain.children[2];
    if (first && first.classList.contains('eyebrow') && second && second.tagName === 'H1' && third && third.classList.contains('archive-intro')) {
      const panel = document.createElement('section'); panel.className = 'archive-title-panel';
      archiveMain.insertBefore(panel, first); panel.append(first, second, third);
    }
  }
  document.querySelectorAll('main.page').forEach(function(main) {
    const first = main.children[0], second = main.children[1];
    if (first && first.tagName === 'H1' && second && second.classList.contains('page-intro')) {
      const panel = document.createElement('section'); panel.className = 'archive-title-panel';
      main.insertBefore(panel, first); panel.append(first, second);
    }
  });
  const mediaHeading = document.querySelector('main.media-page > .media-heading');
  if (mediaHeading) mediaHeading.classList.add('archive-title-panel');

  const navItems = [
    ['首頁', 'index.html'],
    ['團體', 'groups.html'],
    ['成員', 'members.html'],
    ['Podcast', 'podcasts.html'],
    ['影視', 'film-tv.html'],
    ['活動紀錄', 'events.html'],
    ['新聞', 'news.html']
  ];

  const pageAliases = {
    'member.html': 'members.html',
    'podcast-detail.html': 'podcasts.html',
    'podcast-series.html': 'podcasts.html',
    'media-detail.html': 'news.html',
    'media.html': 'news.html',
    'works.html': 'film-tv.html',
    'experiences.html': 'members.html',
    'event.html': 'events.html'
  };

  const currentPage = pageAliases[page] || page;
  const navLinks = navItems.map(([label, href]) => {
    const current = currentPage === href ? ' aria-current="page"' : '';
    return '<a href="' + href + '"' + current + '>' + label + '</a>';
  }).join('');

  const sidebar = `
    <aside class="archive-sidebar" aria-label="主要導覽">
      <div class="brand-mark" aria-hidden="true"><img src="https://raw.githubusercontent.com/darrenliou61/luxygirls-archive/main/assets/images/luxygirls-djt-league-logo.png?v=3" alt="" style="width:100%;height:auto;max-width:100%;object-fit:contain;display:block"></div>
      <h1 class="brand-title">LuxyGirls Archive</h1>
      <p class="brand-subtitle">記錄團體與成員的公開資料</p>
      <nav class="side-nav" aria-label="主要導覽">${navLinks}</nav>
    </aside>
  `;

  document.querySelectorAll('.archive-sidebar, .lga-topbar, header.site-header').forEach(element => element.remove());
  document.body.insertAdjacentHTML('afterbegin', sidebar);

  // Keep the member work index directly below the sticky masthead.
  // Set the sticky offset on the index itself so it cannot be lost to CSS
  // cascade/order differences between the page stylesheet and shared styles.
  if (page === 'member.html') {
    const masthead = document.querySelector('.archive-sidebar');
    if (masthead) {
      let measureFrame = 0;
      const updateMemberIndexOffset = function () {
        if (measureFrame) cancelAnimationFrame(measureFrame);
        measureFrame = requestAnimationFrame(function () {
          measureFrame = 0;
          const height = masthead.offsetHeight;
          document.documentElement.style.setProperty('--mobile-sidebar-bottom', height + 'px');
          document.querySelectorAll('.work-category-filters').forEach(function (index) {
            index.style.setProperty('top', height + 'px', 'important');
          });
        });
      };
      updateMemberIndexOffset();
      if ('ResizeObserver' in window) {
        const mastheadObserver = new ResizeObserver(updateMemberIndexOffset);
        mastheadObserver.observe(masthead);
      }
      const indexObserver = new MutationObserver(function () {
        if (document.querySelector('.work-category-filters')) updateMemberIndexOffset();
      });
      indexObserver.observe(document.body, { childList: true, subtree: true });
      window.addEventListener('resize', updateMemberIndexOffset, { passive: true });
      window.addEventListener('orientationchange', updateMemberIndexOffset, { passive: true });
      window.addEventListener('load', updateMemberIndexOffset, { once: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(updateMemberIndexOffset).catch(function () {});
      }
    }
  }

  const footer = `
    <footer class="lga-site-footer">
      <div class="lga-footer-inner">
        <div>
          <a class="lga-footer-brand" href="index.html">LUXYGIRLS ARCHIVE</a>
          <p>非官方人物百科與粉絲資料庫</p>
          <small>本網站與 LuxyGirls、經紀公司及節目製作單位無隸屬或合作關係。</small>
        </div>
        <nav aria-label="網站輔助連結">
          <a href="site-map.html">網站導覽</a>
          <a href="sources.html">資料來源</a>
          <a href="about.html">關於本站</a>
          <a href="admin/">管理員入口 ↗</a>
        </nav>
        <div class="lga-footer-bottom">僅整理公開資訊；如有錯誤、更新或撤下需求，歡迎提供可核實來源。</div>
      </div>
    </footer>
  `;

  const footerSlot = document.getElementById('site-footer')
    || document.querySelector('footer.site-footer, footer.footer');
  if (footerSlot) {
    footerSlot.outerHTML = footer;
  } else {
    const main = document.querySelector('main');
    if (main) main.insertAdjacentHTML('afterend', footer);
    else document.body.insertAdjacentHTML('beforeend', footer);
  }

})();
