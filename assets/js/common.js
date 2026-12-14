/* Shared navigation and footer for all inner archive pages. */
(function () {
  'use strict';

  const page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === 'index.html') return;

  const pageClass = {
    'groups.html': 'archive-group-page',
    'members.html': 'archive-members-page',
    'member.html': 'archive-member-page'
  }[page];
  if (pageClass) document.body.classList.add(pageClass);

  // Give every standard archive page the same title-panel treatment.
  const archiveMain = document.querySelector('main.archive-page');
  if (archiveMain) {
    const first = archiveMain.children[0];
    const second = archiveMain.children[1];
    const third = archiveMain.children[2];
    if (first && first.classList.contains('eyebrow') && second && second.tagName === 'H1' && third && third.classList.contains('archive-intro')) {
      const titlePanel = document.createElement('section');
      titlePanel.className = 'archive-title-panel';
      archiveMain.insertBefore(titlePanel, first);
      titlePanel.append(first, second, third);
    }
  }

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
      <div class="brand-mark" aria-hidden="true"><svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M38 8V48.5C38 57.5 31.5 64 22.5 64C15.5 64 10 59.5 10 53C10 46.5 15.5 41 22.5 41C26 41 29 42.2 31.5 44.5V18L53 11V28" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="53" cy="39" r="3.2" fill="currentColor"/><circle cx="53" cy="50" r="3.2" fill="currentColor"/></svg></div>
      <h1 class="brand-title">LuxyGirls Archive</h1>
      <p class="brand-subtitle">記錄團體與成員的公開資料</p>
      <nav class="side-nav" aria-label="主要導覽">${navLinks}</nav>
      <div class="side-note">UNOFFICIAL PUBLIC ARCHIVE<br><a href="site-map.html">網站導覽</a></div>
    </aside>
  `;

  document.querySelectorAll('.archive-sidebar, .lga-topbar, header.site-header, .site-header').forEach(element => element.remove());
  document.body.insertAdjacentHTML('afterbegin', sidebar);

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
    || document.querySelector('.site-footer, .footer');
  if (footerSlot) {
    footerSlot.outerHTML = footer;
  } else {
    const main = document.querySelector('main');
    if (main) main.insertAdjacentHTML('afterend', footer);
    else document.body.insertAdjacentHTML('beforeend', footer);
  }

})();
