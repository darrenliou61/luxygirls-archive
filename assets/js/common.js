/* Shared navigation and footer for all inner archive pages. */
(function () {
  'use strict';

  // Load the shared equal-width index and active-state rules after page styles.
  if (!document.querySelector('link[data-lga-index-tabs]')) {
    const indexStyles = document.createElement('link');
    indexStyles.rel = 'stylesheet';
    indexStyles.href = 'assets/css/index-tabs.css?v=20261215-1';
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

  // Pin the member work index below the mobile masthead.
  // A CSS sticky child cannot outlive its short .content-section parent (especially
  // when the selected category has no cards). Use a fixed bar plus a flow spacer.
  if (page === 'member.html') {
    const masthead = document.querySelector('.archive-sidebar');
    if (masthead) {
      let index = null;
      let spacer = null;
      let originalStyle = null;
      let frame = 0;

      const unpin = function () {
        if (!index) return;
        index.classList.remove('is-pinned');
        if (originalStyle === null) index.removeAttribute('style');
        else index.setAttribute('style', originalStyle);
        if (spacer && spacer.parentNode) spacer.parentNode.removeChild(spacer);
        spacer = null;
        originalStyle = null;
      };

      const bindIndex = function () {
        const found = document.querySelector('.work-category-filters');
        if (found === index) return;
        unpin();
        index = found;
        originalStyle = null;
      };

      const update = function () {
        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(function () {
          frame = 0;
          bindIndex();
          if (!index) return;
          if (!window.matchMedia('(max-width: 760px)').matches) {
            unpin();
            return;
          }

          const headerBottom = Math.max(0, masthead.getBoundingClientRect().bottom);
          const anchor = spacer || index;
          const anchorTop = anchor.getBoundingClientRect().top;
          const indexHeight = spacer ? spacer.getBoundingClientRect().height : index.getBoundingClientRect().height;
          const footer = document.querySelector('.lga-site-footer, footer.site-footer');
          const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
          const shouldPin = anchorTop <= headerBottom + 1 && footerTop > headerBottom + indexHeight;

          if (shouldPin && !spacer) {
            const rect = index.getBoundingClientRect();
            const style = window.getComputedStyle(index);
            originalStyle = index.getAttribute('style');
            spacer = document.createElement('div');
            spacer.setAttribute('aria-hidden', 'true');
            spacer.style.cssText = [
              'display:block',
              'width:' + rect.width + 'px',
              'height:' + rect.height + 'px',
              'margin-top:' + style.marginTop,
              'margin-right:' + style.marginRight,
              'margin-bottom:' + style.marginBottom,
              'margin-left:' + style.marginLeft,
              'visibility:hidden',
              'pointer-events:none'
            ].join(';');
            index.parentNode.insertBefore(spacer, index);
            index.classList.add('is-pinned');
            index.style.setProperty('position', 'fixed', 'important');
            index.style.setProperty('top', headerBottom + 'px', 'important');
            index.style.setProperty('left', rect.left + 'px', 'important');
            index.style.setProperty('width', rect.width + 'px', 'important');
            index.style.setProperty('margin', '0', 'important');
            index.style.setProperty('z-index', '1090', 'important');
          } else if (!shouldPin && spacer) {
            unpin();
          } else if (shouldPin && spacer) {
            const rect = spacer.getBoundingClientRect();
            index.style.setProperty('top', headerBottom + 'px', 'important');
            index.style.setProperty('left', rect.left + 'px', 'important');
            index.style.setProperty('width', rect.width + 'px', 'important');
          }
        });
      };

      update();
      if ('ResizeObserver' in window) {
        const observer = new ResizeObserver(update);
        observer.observe(masthead);
        const watchIndex = function () {
          bindIndex();
          if (index) observer.observe(index);
        };
        watchIndex();
      }
      const contentObserver = new MutationObserver(update);
      contentObserver.observe(document.body, { childList: true, subtree: true });
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });
      window.addEventListener('orientationchange', update, { passive: true });
      window.addEventListener('load', update, { once: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(update).catch(function () {});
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
