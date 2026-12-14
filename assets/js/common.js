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

  const header = `
    <header class="lga-topbar">
      <a class="lga-top-brand" href="index.html">
        LUXYGIRLS ARCHIVE
        <small>UNOFFICIAL PUBLIC INFORMATION ARCHIVE</small>
      </a>
      <nav class="lga-top-nav" aria-label="主要導覽">${navLinks}</nav>
    </header>
  `;

  document.querySelectorAll('.archive-sidebar').forEach(element => element.remove());

  const headerSlot = document.getElementById('site-header')
    || document.querySelector('header.site-header, .site-header');

  if (headerSlot) {
    headerSlot.outerHTML = header;
  } else {
    document.body.insertAdjacentHTML('afterbegin', header);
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

  const footerSlot = document.getElementById('site-footer');
  if (footerSlot) footerSlot.innerHTML = footer;
})();
