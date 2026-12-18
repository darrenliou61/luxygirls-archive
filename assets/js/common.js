/* Shared navigation and footer for all inner archive pages. */
(function () {
  'use strict';

  // Load the shared equal-width index and active-state rules after page styles.
  if (!document.querySelector('link[data-lga-index-tabs]')) {
    const indexStyles = document.createElement('link');
    indexStyles.rel = 'stylesheet';
    indexStyles.href = 'assets/css/index-tabs.css?v=20261217-subindex-row-fix1';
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

  // Shared editorial hero banner: fixed visual frame with readable left-side copy.
  const introBannerUrl = 'assets/images/luxygirls-header-banner 4x1.png';
  if (!document.getElementById('lga-intro-banner-style')) {
    const style = document.createElement('style');
    style.id = 'lga-intro-banner-style';
    style.textContent = `
      .archive-title-panel,
      .archive-intro-block,
      main.media-page > .media-heading,
      body.home-page .main-inner > header{
        position:relative!important;
        isolation:isolate!important;
        display:flex!important;
        flex-direction:column!important;
        justify-content:center!important;
        align-items:flex-start!important;
        box-sizing:border-box!important;
        width:100%!important;
        min-height:240px!important;
        padding:34px 38px!important;
        margin:0 auto 34px!important;
        overflow:hidden!important;
        background:transparent!important;
      }
      .archive-title-panel::before,
      .archive-intro-block::before,
      main.media-page > .media-heading::before,
      body.home-page .main-inner > header::before{
        content:"";
        position:absolute;
        inset:0;
        z-index:-1;
        pointer-events:none;
        background:
          linear-gradient(90deg,rgba(5,5,5,.90) 0%,rgba(5,5,5,.78) 34%,rgba(5,5,5,.28) 76%,rgba(5,5,5,.08) 100%),
          url("${introBannerUrl}") center/cover no-repeat;
      }
      body.home-page .main-inner > header .page-heading,
      body.home-page .main-inner > header .heading-rule,
      body.home-page .main-inner > header .page-intro,
      .archive-title-panel > *,
      .archive-intro-block > *,
      main.media-page > .media-heading > *{
        position:relative!important;
        z-index:1!important;
      }
      body.home-page .main-inner > header .page-heading,
      .archive-title-panel h1,
      .archive-intro-block .page-heading{
        max-width:560px!important;
        margin:0 0 7px!important;
        text-align:left!important;
        text-shadow:0 1px 8px rgba(0,0,0,.35);
      }
      body.home-page .main-inner > header .heading-rule{
        margin:7px 0 14px!important;
      }
      body.home-page .main-inner > header .page-intro,
      .archive-title-panel > .archive-intro,
      .archive-title-panel > .page-intro,
      .archive-intro-block .page-intro{
        max-width:560px!important;
        margin:0!important;
        text-align:left!important;
        text-shadow:0 1px 7px rgba(0,0,0,.45);
      }
      @media(max-width:760px){
        .archive-intro-block h1,
        .archive-intro-block h2,
        .archive-title-panel h1,
        .archive-title-panel h2,
        main.media-page > .media-heading h1{
          font-size:30px!important;
          line-height:1.25!important;
        }
        .archive-intro-block .page-intro,
        .archive-title-panel .page-intro,
        .archive-title-panel .archive-intro{
          font-size:15px!important;
          line-height:1.8!important;
        }
        .archive-title-panel,
        .archive-intro-block,
        main.media-page > .media-heading,
        body.home-page .main-inner > header{
          min-height:210px!important;
          padding:25px 22px!important;
          margin-bottom:26px!important;
        }
        .archive-title-panel::before,
        .archive-intro-block::before,
        main.media-page > .media-heading::before,
        body.home-page .main-inner > header::before{
          background:
            linear-gradient(90deg,rgba(5,5,5,.88) 0%,rgba(5,5,5,.72) 52%,rgba(5,5,5,.28) 100%),
            url("${introBannerUrl}") center/cover no-repeat;
        }
        body.home-page .main-inner > header .page-heading,
        .archive-title-panel h1,
        .archive-intro-block .page-heading{
          max-width:100%!important;
        }
        body.home-page .main-inner > header .page-intro,
        .archive-title-panel > .archive-intro,
        .archive-title-panel > .page-intro,
        .archive-intro-block .page-intro{
          max-width:100%!important;
        }
      }
      /* Shared intro typography: orange titles, no decorative rule. */
      .archive-intro-block h1,
      .archive-intro-block h2,
      .archive-title-panel h1,
      .archive-title-panel h2,
      main.media-page > .media-heading h1{
        color:#e58b55!important;
        font-family:"DM Sans","Noto Sans TC",sans-serif!important;
        font-size:clamp(30px,3vw,38px)!important;
        font-weight:700!important;
        line-height:1.2!important;
        text-align:left!important;
      }
      .archive-intro-block .page-intro,
      .archive-title-panel .page-intro,
      .archive-title-panel .archive-intro{
        font-family:"Noto Sans TC",sans-serif!important;
        font-size:16px!important;
        line-height:1.8!important;
      }
      .archive-intro-block .heading-rule,
      .archive-title-panel .heading-rule,
      main.media-page > .media-heading .heading-rule{
        display:none!important;
      }
      .archive-intro-block .page-heading,
      .archive-title-panel .page-heading,
      main.media-page > .media-heading .page-heading{
        margin:0 0 10px!important;
      }
      .archive-intro-block .page-intro,
      .archive-title-panel .page-intro,
      .archive-title-panel .archive-intro,
      main.media-page > .media-heading .page-intro{
        margin:0!important;
      }
      .archive-intro-block .eyebrow,
      .archive-title-panel .eyebrow{
        margin-bottom:10px!important;
      }

      /* Final shared overrides: homepage and every inner-page hero use one visual language. */
      body.home-page .archive-intro-block,
      body.archive-group-page .archive-intro-block,
      body.archive-members-page .archive-intro-block,
      body:not(.home-page) .archive-title-panel{
        min-height:260px!important;
        padding:36px 38px!important;
        justify-content:center!important;
      }
      body.home-page .archive-intro-block .page-heading,
      body.archive-group-page .archive-intro-block .page-heading,
      body.archive-members-page .archive-intro-block .page-heading,
      body:not(.home-page) .archive-title-panel h1,
      body:not(.home-page) .archive-title-panel h2{
        color:#e58b55!important;
        font-family:"DM Sans","Noto Sans TC",sans-serif!important;
        font-size:clamp(34px,3.2vw,40px)!important;
        font-weight:700!important;
        line-height:1.2!important;
        letter-spacing:0!important;
        margin:0 0 10px!important;
      }
      body.home-page .archive-intro-block .heading-rule,
      body.archive-group-page .archive-intro-block .heading-rule,
      body.archive-members-page .archive-intro-block .heading-rule,
      body:not(.home-page) .archive-title-panel .heading-rule{
        display:none!important;
        width:0!important;height:0!important;margin:0!important;
      }
      body.home-page .archive-intro-block .page-intro,
      body.archive-group-page .archive-intro-block .page-intro,
      body.archive-members-page .archive-intro-block .page-intro,
      body:not(.home-page) .archive-title-panel .page-intro,
      body:not(.home-page) .archive-title-panel .archive-intro{
        max-width:700px!important;
        margin:0 0 10px!important;
        font-family:"Noto Sans TC",sans-serif!important;
        font-size:16px!important;
        line-height:1.85!important;
        text-align:left!important;
      }
      body.archive-group-page .archive-intro-block .archive-lead{
        margin-bottom:10px!important;
      }
      @media(max-width:760px){
        body.home-page .archive-intro-block,
        body.archive-group-page .archive-intro-block,
        body.archive-members-page .archive-intro-block,
        body:not(.home-page) .archive-title-panel{
          min-height:220px!important;
          padding:26px 22px!important;
        }
        body.home-page .archive-intro-block .page-heading,
        body.archive-group-page .archive-intro-block .page-heading,
        body.archive-members-page .archive-intro-block .page-heading,
        body:not(.home-page) .archive-title-panel h1,
        body:not(.home-page) .archive-title-panel h2{
          font-size:clamp(29px,7vw,34px)!important;
        }
        body.home-page .archive-intro-block .page-intro,
        body.archive-group-page .archive-intro-block .page-intro,
        body.archive-members-page .archive-intro-block .page-intro,
        body:not(.home-page) .archive-title-panel .page-intro,
        body:not(.home-page) .archive-title-panel .archive-intro{
          font-size:15px!important;
          line-height:1.8!important;
        }
      }

      /* One identical layout rule for every page introduction. */
      .lga-shared-hero{
        display:flex!important;
        flex-direction:column!important;
        align-items:flex-start!important;
        justify-content:center!important;
        box-sizing:border-box!important;
        width:100%!important;
        min-height:260px!important;
        padding:36px 38px!important;
        margin:0 auto 30px!important;
        overflow:hidden!important;
        position:relative!important;
        isolation:isolate!important;
      }
      .lga-shared-hero h1,
      .lga-shared-hero h2,
      .lga-shared-hero .page-heading{
        color:#e58b55!important;
        font-family:"DM Sans","Noto Sans TC",sans-serif!important;
        font-size:clamp(34px,3.2vw,40px)!important;
        font-weight:700!important;
        line-height:1.2!important;
        letter-spacing:0!important;
        text-align:left!important;
        margin:0 0 10px!important;
      }
      .lga-shared-hero .heading-rule{display:none!important;width:0!important;height:0!important;margin:0!important}
      .lga-shared-hero .page-intro,
      .lga-shared-hero .archive-intro{
        max-width:700px!important;
        margin:0 0 10px!important;
        font-family:"Noto Sans TC",sans-serif!important;
        font-size:16px!important;
        line-height:1.85!important;
        text-align:left!important;
      }
      .lga-shared-hero .eyebrow{margin:0 0 10px!important}
      .lga-shared-hero .archive-lead{margin-bottom:10px!important}
      @media(max-width:760px){
        .lga-shared-hero{min-height:220px!important;padding:26px 22px!important}
        .lga-shared-hero h1,
        .lga-shared-hero h2,
        .lga-shared-hero .page-heading{font-size:clamp(29px,7vw,34px)!important}
        .lga-shared-hero .page-intro,
        .lga-shared-hero .archive-intro{font-size:15px!important;line-height:1.8!important}
      }

      /* Canonical intro layout copied from the four reference archive pages. */
      .archive-title-panel{
        display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:flex-start!important;
        box-sizing:border-box!important;width:100%!important;max-width:var(--lga-content-width,930px)!important;
        min-height:320px!important;margin:0 auto 30px!important;padding:38px 40px!important;
        overflow:hidden!important;position:relative!important;isolation:isolate!important;text-align:left!important;
      }
      .archive-title-panel > .eyebrow,.archive-title-panel .eyebrow{
        width:100%!important;margin:0 0 14px!important;font:500 11px/1.6 "DM Sans","Noto Sans TC",sans-serif!important;
        letter-spacing:.16em!important;text-align:left!important;
      }
      .archive-title-panel h1,.archive-title-panel h2,.archive-title-panel .page-heading{
        width:100%!important;max-width:700px!important;margin:0 0 14px!important;color:#e58b55!important;
        font:700 40px/1.28 "DM Sans","Noto Sans TC",sans-serif!important;letter-spacing:0!important;text-align:left!important;
      }
      .archive-title-panel .heading-rule{display:none!important;width:0!important;height:0!important;margin:0!important}
      .archive-title-panel > .archive-intro,.archive-title-panel > .page-intro,.archive-title-panel .hero-copy{
        width:100%!important;max-width:700px!important;margin:0 0 10px!important;
        font:400 16px/1.95 "Noto Sans TC",sans-serif!important;text-align:left!important;
      }
      .archive-title-panel .archive-summary-stats{margin-top:24px!important}
      @media(max-width:760px){
        .archive-title-panel{min-height:0!important;margin-bottom:24px!important;padding:26px 22px!important}
        .archive-title-panel h1,.archive-title-panel h2,.archive-title-panel .page-heading{font-size:32px!important;line-height:1.3!important}
        .archive-title-panel > .archive-intro,.archive-title-panel > .page-intro,.archive-title-panel .hero-copy{font-size:15px!important;line-height:1.9!important}
      }
      @media(max-width:480px){
        .archive-title-panel{padding:23px 18px!important}
        .archive-title-panel h1,.archive-title-panel h2,.archive-title-panel .page-heading{font-size:29px!important}
      }

      /* Site-wide introduction panels use one consistent 4:1 desktop frame. */
      .lga-shared-hero{
        aspect-ratio:4 / 1!important;
        height:auto!important;
        min-height:0!important;
        padding-top:4px!important;
        padding-bottom:4px!important;
      }
      .lga-shared-hero .eyebrow{margin-bottom:4px!important;line-height:1.35!important}
      .lga-shared-hero h1,.lga-shared-hero h2,.lga-shared-hero .page-heading{
        margin-bottom:6px!important;line-height:1.15!important;
      }
      .lga-shared-hero > .archive-intro,.lga-shared-hero > .page-intro,
      .lga-shared-hero .archive-intro,.lga-shared-hero .page-intro,.lga-shared-hero .hero-copy{
        margin-bottom:4px!important;line-height:1.55!important;
      }
      .lga-shared-hero .archive-summary-stats{margin-top:8px!important}
      @media(max-width:760px){
        .lga-shared-hero{aspect-ratio:auto!important;height:auto!important}
      }

      /* Canonical hero: every page introduction follows the Group / Members layout. */
      .lga-shared-hero{
        display:flex!important;flex-direction:column!important;align-items:flex-start!important;
        justify-content:center!important;box-sizing:border-box!important;width:100%!important;
        min-height:320px!important;margin:0 auto 30px!important;padding:38px 40px!important;
        overflow:hidden!important;position:relative!important;isolation:isolate!important;
        background:transparent!important;border:0!important;text-align:left!important;
      }
      .lga-shared-hero::before{
        content:""!important;position:absolute!important;inset:0!important;z-index:-1!important;
        pointer-events:none!important;
        background:linear-gradient(90deg,rgba(5,5,5,.90) 0%,rgba(5,5,5,.78) 34%,rgba(5,5,5,.28) 76%,rgba(5,5,5,.08) 100%),url("${introBannerUrl}") center/cover no-repeat!important;
      }
      .lga-shared-hero > *{position:relative!important;z-index:1!important}
      .lga-shared-hero .eyebrow{
        display:block!important;width:100%!important;margin:0 0 14px!important;
        font:500 11px/1.6 "DM Sans","Noto Sans TC",sans-serif!important;
        letter-spacing:.16em!important;text-align:left!important;
      }
      .lga-shared-hero h1,.lga-shared-hero h2,.lga-shared-hero .page-heading{
        width:100%!important;max-width:700px!important;margin:0 0 14px!important;
        color:#e58b55!important;font:700 40px/1.28 "DM Sans","Noto Sans TC",sans-serif!important;
        letter-spacing:0!important;text-align:left!important;
      }
      .lga-shared-hero .heading-rule{display:none!important;width:0!important;height:0!important;margin:0!important}
      .lga-shared-hero > .archive-intro,.lga-shared-hero > .page-intro,
      .lga-shared-hero .archive-intro,.lga-shared-hero .page-intro,.lga-shared-hero .hero-copy{
        display:block!important;width:35em!important;max-width:100%!important;margin:0 0 10px!important;
        font:400 16px/1.95 "Noto Sans TC",sans-serif!important;text-align:left!important;
      }
      .lga-shared-hero .archive-lead{margin-bottom:10px!important}
      .lga-shared-hero .archive-summary-stats{margin-top:24px!important}
      @media(max-width:760px){
        .lga-shared-hero{min-height:0!important;margin-bottom:24px!important;padding:26px 22px!important}
        .lga-shared-hero h1,.lga-shared-hero h2,.lga-shared-hero .page-heading{font-size:32px!important;line-height:1.3!important}
        .lga-shared-hero > .archive-intro,.lga-shared-hero > .page-intro,
        .lga-shared-hero .archive-intro,.lga-shared-hero .page-intro,.lga-shared-hero .hero-copy{
          width:100%!important;font-size:15px!important;line-height:1.9!important;
        }
      }
      @media(max-width:480px){
        .lga-shared-hero{padding:23px 18px!important}
        .lga-shared-hero h1,.lga-shared-hero h2,.lga-shared-hero .page-heading{font-size:29px!important}
      /* Match the compact Group-page typography rhythm across every introduction panel. */
      .lga-shared-hero{
        min-height:0!important;
        padding:4px 40px 4px 0!important;
        justify-content:flex-start!important;
        text-align:left!important;
      }
      .lga-shared-hero .eyebrow{
        margin:0 0 4px!important;
        line-height:1.35!important;
        text-align:left!important;
      }
      .lga-shared-hero h1,.lga-shared-hero h2,.lga-shared-hero .page-heading{
        margin:0 0 6px!important;
        line-height:1.15!important;
        text-align:left!important;
      }
      .lga-shared-hero > .archive-intro,.lga-shared-hero > .page-intro,
      .lga-shared-hero .archive-intro,.lga-shared-hero .page-intro,.lga-shared-hero .hero-copy{
        display:block!important;
        width:35em!important;
        max-width:100%!important;
        margin:0 0 4px!important;
        font:400 16px/1.55 "Noto Sans TC",sans-serif!important;
        text-align:left!important;
        text-indent:0!important;
      }
      .lga-shared-hero .archive-lead{margin-bottom:4px!important}
      .lga-shared-hero .archive-summary-stats{margin:8px 0 0!important}
      @media(max-width:760px){
        .lga-shared-hero{padding:4px 18px!important;min-height:0!important}
        .lga-shared-hero > .archive-intro,.lga-shared-hero > .page-intro,
        .lga-shared-hero .archive-intro,.lga-shared-hero .page-intro,.lga-shared-hero .hero-copy{
          width:100%!important;font-size:15px!important;line-height:1.55!important;
        }
      }
      /* Higher-specificity fixes for pages with legacy page-specific typography. */
      body.home-page .archive-intro-block.lga-shared-hero{
        padding:4px 40px 4px 0!important;
        min-height:0!important;
        justify-content:flex-start!important;
        text-align:left!important;
      }
      body.home-page .archive-intro-block.lga-shared-hero > .eyebrow{
        margin:0 0 4px!important;line-height:1.35!important;text-align:left!important;
      }
      body.home-page .archive-intro-block.lga-shared-hero > .page-heading{
        max-width:700px!important;margin:0 0 6px!important;
        font-size:40px!important;line-height:1.15!important;text-align:left!important;
      }
      body.home-page .archive-intro-block.lga-shared-hero > .page-intro{
        display:block!important;width:35em!important;max-width:100%!important;
        margin:0 0 4px!important;font-size:16px!important;line-height:1.55!important;
        text-align:left!important;text-indent:0!important;
      }
      body.archive-members-page .archive-intro-block.lga-shared-hero{
        padding:4px 40px 4px 0!important;
        min-height:0!important;
        justify-content:flex-start!important;
        text-align:left!important;
      }
      body.archive-members-page .archive-intro-block.lga-shared-hero > .eyebrow{
        margin:0 0 4px!important;line-height:1.35!important;text-align:left!important;
      }
      body.archive-members-page .archive-intro-block.lga-shared-hero > .page-heading{
        max-width:700px!important;margin:0 0 6px!important;
        font-size:40px!important;line-height:1.15!important;text-align:left!important;
      }
      body.archive-members-page .archive-intro-block.lga-shared-hero > .heading-rule{
        display:none!important;width:0!important;height:0!important;margin:0!important;
      }
      body.archive-members-page .archive-intro-block.lga-shared-hero > .page-intro{
        display:block!important;width:35em!important;max-width:100%!important;
        margin:0 0 4px!important;font-size:16px!important;line-height:1.55!important;
        text-align:left!important;text-indent:0!important;
      }
      body.archive-members-page .archive-intro-block.lga-shared-hero > .archive-summary-stats{
        margin:8px 0 0!important;
      }
      @media(max-width:760px){
        body.home-page .archive-intro-block.lga-shared-hero,
        body.archive-members-page .archive-intro-block.lga-shared-hero{
          padding:4px 18px!important;min-height:0!important;
        }
        body.home-page .archive-intro-block.lga-shared-hero > .page-heading,
        body.archive-members-page .archive-intro-block.lga-shared-hero > .page-heading{
          font-size:32px!important;line-height:1.15!important;
        }
        body.home-page .archive-intro-block.lga-shared-hero > .page-intro,
        body.archive-members-page .archive-intro-block.lga-shared-hero > .page-intro{
          width:100%!important;font-size:15px!important;line-height:1.55!important;
        }
      }

      /* Exact Group-page intro typography, spacing and colors applied site-wide. */
      body .lga-shared-hero > .eyebrow,
      body .lga-shared-hero .eyebrow{
        color:#617b8a!important;
        font-family:"DM Sans","Noto Sans TC",sans-serif!important;
        font-size:12px!important;
        font-weight:500!important;
        line-height:1.6!important;
        letter-spacing:.16em!important;
        margin:0 0 4px!important;
        text-align:left!important;
      }
      body .lga-shared-hero > .page-heading,
      body .lga-shared-hero > h1,
      body .lga-shared-hero > h2,
      body .lga-shared-hero h1,
      body .lga-shared-hero h2{
        color:#e58b55!important;
        font-family:"DM Sans","Noto Sans TC",sans-serif!important;
        font-size:clamp(34px,3.2vw,42px)!important;
        font-weight:700!important;
        line-height:1.3!important;
        letter-spacing:.02em!important;
        margin:0 0 6px!important;
        text-align:left!important;
      }
      body .lga-shared-hero > p.page-intro,
      body .lga-shared-hero > .archive-intro,
      body .lga-shared-hero .page-intro,
      body .lga-shared-hero .archive-intro,
      body .lga-shared-hero .hero-copy{
        color:#f5f4f1!important;
        font-family:"Noto Sans TC",sans-serif!important;
        font-size:16px!important;
        font-weight:400!important;
        line-height:1.95!important;
        margin:0 0 4px!important;
        text-align:left!important;
        text-indent:0!important;
      }
      body .lga-shared-hero > p.page-intro,
      body .lga-shared-hero .hero-copy{
        display:block!important;
        width:35em!important;
        max-width:100%!important;
      }
      body .lga-shared-hero .archive-summary-stats{
        margin:8px 0 0!important;
      }
      body .lga-shared-hero .archive-summary-stat strong,
      body .lga-shared-hero .stat strong{
        color:#f5f4f1!important;
      }
      body .lga-shared-hero .archive-summary-stat span,
      body .lga-shared-hero .stat span{
        color:#8fa4b5!important;
      }
      /* Match the Group page's more specific paragraph rules as well. */
      body.archive-group-page > main > .archive-intro-block.lga-shared-hero > p.page-intro{
        font-size:16px!important;line-height:1.95!important;margin:0 0 4px!important;
      }
      body.archive-group-page > main > .archive-intro-block.lga-shared-hero > p.archive-lead{
        margin:0 0 4px!important;
      }
      @media(max-width:760px){
        body .lga-shared-hero > .page-heading,
        body .lga-shared-hero > h1,
        body .lga-shared-hero > h2,
        body .lga-shared-hero h1,
        body .lga-shared-hero h2{
          font-size:34px!important;line-height:1.3!important;
        }
        body .lga-shared-hero > p.page-intro,
        body .lga-shared-hero > .archive-intro,
        body .lga-shared-hero .page-intro,
        body .lga-shared-hero .archive-intro,
        body .lga-shared-hero .hero-copy{
          width:100%!important;font-size:15px!important;line-height:1.9!important;
        }
        body.archive-group-page > main > .archive-intro-block.lga-shared-hero > p.page-intro{
          font-size:15px!important;line-height:1.9!important;
        }
      }

      /* FINAL SOURCE OF TRUTH: copy the Group page's complete intro layout to every page. */
      body .lga-shared-hero{
        display:flex!important;flex-direction:column!important;align-items:flex-start!important;
        justify-content:flex-start!important;box-sizing:border-box!important;width:100%!important;
        height:auto!important;min-height:0!important;aspect-ratio:4 / 1!important;
        margin:0 auto 30px!important;padding:4px 0!important;overflow:hidden!important;
        position:relative!important;isolation:isolate!important;text-align:left!important;
        background:transparent!important;border:0!important;
      }
      body .lga-shared-hero::before{
        content:""!important;position:absolute!important;inset:0!important;z-index:-1!important;
        pointer-events:none!important;
        background:linear-gradient(90deg,rgba(5,5,5,.90) 0%,rgba(5,5,5,.78) 34%,rgba(5,5,5,.28) 76%,rgba(5,5,5,.08) 100%),url("${introBannerUrl}") center/cover no-repeat!important;
      }
      body .lga-shared-hero > *{position:relative!important;z-index:1!important;margin-left:0!important;text-align:left!important}
      body .lga-shared-hero > .eyebrow{
        display:block!important;width:100%!important;margin:0 0 4px!important;color:#617b8a!important;
        font:500 12px/1.35 "DM Sans","Noto Sans TC",sans-serif!important;letter-spacing:.25em!important;text-transform:uppercase!important;
      }
      body .lga-shared-hero > .page-heading,
      body .lga-shared-hero > h1,body .lga-shared-hero > h2{
        display:block!important;width:100%!important;max-width:100%!important;margin:0 0 6px!important;
        color:#e58b55!important;font:700 clamp(34px,3.2vw,42px)/1.15 "DM Sans","Noto Sans TC",sans-serif!important;
        letter-spacing:.02em!important;text-align:left!important;
      }
      body .lga-shared-hero > .heading-rule{display:none!important}
      body .lga-shared-hero > p.page-intro,
      body .lga-shared-hero > .archive-intro,body .lga-shared-hero > .hero-copy{
        display:block!important;width:35em!important;max-width:100%!important;margin:0 0 4px!important;
        color:#f5f4f1!important;font:400 16px/1.55 "Noto Sans TC",sans-serif!important;
        text-align:left!important;text-indent:0!important;
      }
      body .lga-shared-hero > .archive-lead{margin:0 0 4px!important}
      body .lga-shared-hero > .archive-summary-stats{margin:8px 0 0!important;text-align:left!important}
      body .lga-shared-hero .archive-summary-stat strong,body .lga-shared-hero .stat strong{color:#f5f4f1!important}
      body .lga-shared-hero .archive-summary-stat span,body .lga-shared-hero .stat span{color:#8fa4b5!important}
      @media(max-width:760px){
        body .lga-shared-hero{aspect-ratio:auto!important;height:auto!important;min-height:0!important;padding:4px 0!important;margin-bottom:24px!important}
        body .lga-shared-hero::before{
          background:linear-gradient(90deg,rgba(5,5,5,.88) 0%,rgba(5,5,5,.72) 52%,rgba(5,5,5,.28) 100%),url("${introBannerUrl}") center/cover no-repeat!important;
        }
        body .lga-shared-hero > .page-heading,body .lga-shared-hero > h1,body .lga-shared-hero > h2{font-size:34px!important;line-height:1.3!important}
        body .lga-shared-hero > p.page-intro,body .lga-shared-hero > .archive-intro,body .lga-shared-hero > .hero-copy{width:100%!important;font-size:15px!important;line-height:1.9!important}
      }

      /* Alignment override: defeat legacy page-system padding on title panels. */
      body.home-page main > header.archive-intro-block.lga-shared-hero,
      body:not(.home-page) main > .archive-title-panel.lga-shared-hero,
      body:not(.home-page) main > header.archive-intro-block.lga-shared-hero,
      body:not(.home-page) main > .archive-intro-block.lga-shared-hero{
        box-sizing:border-box!important;
        width:100%!important;
        max-width:var(--lga-content-width,930px)!important;
        min-height:0!important;
        height:auto!important;
        aspect-ratio:4 / 1!important;
        margin-left:auto!important;
        margin-right:auto!important;
        padding-left:0!important;
        padding-right:0!important;
        padding-top:4px!important;
        padding-bottom:4px!important;
        align-items:flex-start!important;
        justify-content:flex-start!important;
        text-align:left!important;
      }
      body.home-page main > header.archive-intro-block.lga-shared-hero > *,
      body:not(.home-page) main > .archive-title-panel.lga-shared-hero > *,
      body:not(.home-page) main > header.archive-intro-block.lga-shared-hero > *,
      body:not(.home-page) main > .archive-intro-block.lga-shared-hero > *{
        margin-left:0!important;
        padding-left:0!important;
        text-align:left!important;
      }
      body.home-page main > header.archive-intro-block.lga-shared-hero > .page-heading,
      body:not(.home-page) main > .archive-title-panel.lga-shared-hero > .page-heading,
      body:not(.home-page) main > header.archive-intro-block.lga-shared-hero > .page-heading,
      body:not(.home-page) main > .archive-intro-block.lga-shared-hero > .page-heading{
        width:100%!important;
        max-width:100%!important;
        margin-top:0!important;
        margin-right:0!important;
        margin-bottom:6px!important;
        margin-left:0!important;
      }
      body.home-page main > header.archive-intro-block.lga-shared-hero > .page-intro,
      body:not(.home-page) main > .archive-title-panel.lga-shared-hero > .page-intro,
      body:not(.home-page) main > header.archive-intro-block.lga-shared-hero > .page-intro,
      body:not(.home-page) main > .archive-intro-block.lga-shared-hero > .page-intro{
        width:35em!important;
        max-width:100%!important;
        margin-left:0!important;
        padding-left:0!important;
      }
      @media(max-width:760px){
        body.home-page main > header.archive-intro-block.lga-shared-hero,
        body:not(.home-page) main > .archive-title-panel.lga-shared-hero,
        body:not(.home-page) main > header.archive-intro-block.lga-shared-hero,
        body:not(.home-page) main > .archive-intro-block.lga-shared-hero{
          aspect-ratio:auto!important;
          min-height:0!important;
          padding:4px 0!important;
        }
        body.home-page main > header.archive-intro-block.lga-shared-hero > .page-intro,
        body:not(.home-page) main > .archive-title-panel.lga-shared-hero > .page-intro,
        body:not(.home-page) main > header.archive-intro-block.lga-shared-hero > .page-intro,
        body:not(.home-page) main > .archive-intro-block.lga-shared-hero > .page-intro{
          width:100%!important;
        }
      }

      /* Page-specific structural reset: homepage intro is nested in .main-inner;
         member intro is a direct child of main. Match the real DOM, not old selectors. */
      body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero,
      body.archive-members-page main > header.archive-intro-block.lga-shared-hero,
      body.archive-group-page main > header.archive-intro-block.lga-shared-hero{
        display:flex!important;
        flex-direction:column!important;
        align-items:flex-start!important;
        justify-content:flex-start!important;
        box-sizing:border-box!important;
        position:relative!important;
        isolation:isolate!important;
        width:100%!important;
        max-width:var(--lga-content-width,930px)!important;
        min-width:0!important;
        min-height:0!important;
        height:auto!important;
        aspect-ratio:4 / 1!important;
        margin:0 auto 30px!important;
        padding:4px 0 4px 0!important;
        overflow:hidden!important;
        text-align:left!important;
        background:transparent!important;
        border:0!important;
        box-shadow:none!important;
      }
      body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero > *,
      body.archive-members-page main > header.archive-intro-block.lga-shared-hero > *,
      body.archive-group-page main > header.archive-intro-block.lga-shared-hero > *{
        box-sizing:border-box!important;
        margin-left:0!important;
        padding-left:0!important;
        text-align:left!important;
        align-self:flex-start!important;
      }
      body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero > .eyebrow,
      body.archive-members-page main > header.archive-intro-block.lga-shared-hero > .eyebrow,
      body.archive-group-page main > header.archive-intro-block.lga-shared-hero > .eyebrow{
        margin:0 0 4px!important;
        color:#617b8a!important;
        font:500 12px/1.35 "DM Sans","Noto Sans TC",sans-serif!important;
        letter-spacing:.25em!important;
      }
      body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero > .page-heading,
      body.archive-members-page main > header.archive-intro-block.lga-shared-hero > .page-heading,
      body.archive-group-page main > header.archive-intro-block.lga-shared-hero > .page-heading{
        display:block!important;width:100%!important;max-width:100%!important;
        margin:0 0 6px!important;padding:0!important;
        color:#e58b55!important;
        font:700 clamp(34px,3.2vw,42px)/1.15 "DM Sans","Noto Sans TC",sans-serif!important;
        letter-spacing:.02em!important;text-align:left!important;
      }
      body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero > .heading-rule,
      body.archive-members-page main > header.archive-intro-block.lga-shared-hero > .heading-rule,
      body.archive-group-page main > header.archive-intro-block.lga-shared-hero > .heading-rule{display:none!important}
      body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero > p.page-intro,
      body.archive-members-page main > header.archive-intro-block.lga-shared-hero > p.page-intro,
      body.archive-group-page main > header.archive-intro-block.lga-shared-hero > p.page-intro{
        display:block!important;width:35em!important;max-width:100%!important;
        margin:0 0 4px!important;padding:0!important;
        color:#f5f4f1!important;font:400 16px/1.55 "Noto Sans TC",sans-serif!important;
        text-align:left!important;text-indent:0!important;
      }
      body.archive-group-page main > header.archive-intro-block.lga-shared-hero > p.archive-lead{
        margin:0 0 4px!important;font-size:16px!important;font-weight:400!important;line-height:1.55!important;
      }
      body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero::before,
      body.archive-members-page main > header.archive-intro-block.lga-shared-hero::before,
      body.archive-group-page main > header.archive-intro-block.lga-shared-hero::before{
        content:""!important;position:absolute!important;inset:0!important;z-index:-1!important;
        pointer-events:none!important;
        background:linear-gradient(90deg,rgba(5,5,5,.90) 0%,rgba(5,5,5,.78) 34%,rgba(5,5,5,.28) 76%,rgba(5,5,5,.08) 100%),url("${introBannerUrl}") center/cover no-repeat!important;
      }
      body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero .archive-summary-stats,
      body.archive-members-page main > header.archive-intro-block.lga-shared-hero .archive-summary-stats,
      body.archive-group-page main > header.archive-intro-block.lga-shared-hero .archive-summary-stats{
        margin:8px 0 0!important;
      }
      @media(max-width:760px){
        body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero,
        body.archive-members-page main > header.archive-intro-block.lga-shared-hero,
        body.archive-group-page main > header.archive-intro-block.lga-shared-hero{
          aspect-ratio:auto!important;height:auto!important;min-height:0!important;
          padding:4px 0!important;margin-bottom:24px!important;
        }
        body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero > .page-heading,
        body.archive-members-page main > header.archive-intro-block.lga-shared-hero > .page-heading,
        body.archive-group-page main > header.archive-intro-block.lga-shared-hero > .page-heading{font-size:34px!important;line-height:1.3!important}
        body.home-page main.archive-main > .main-inner > header.archive-intro-block.lga-shared-hero > p.page-intro,
        body.archive-members-page main > header.archive-intro-block.lga-shared-hero > p.page-intro,
        body.archive-group-page main > header.archive-intro-block.lga-shared-hero > p.page-intro{width:100%!important;font-size:15px!important;line-height:1.9!important}
      }
      }`;
    document.head.appendChild(style);
  }

  // Mark every page's introduction with one shared hero class before page-specific setup.
  document.querySelectorAll(
    'body.home-page .archive-intro-block, body:not(.home-page) .archive-intro-block, .archive-title-panel, main.media-page > .media-heading'
  ).forEach(function(panel) {
    panel.classList.add('archive-title-panel', 'lga-shared-hero');
  });

  // Homepage already has the shared intro markup; keep its own navigation.
  if (page === 'index.html') return;

  const pageClass = {
    'groups.html': 'archive-group-page',
    'members.html': 'archive-members-page',
    'member.html': 'archive-member-page'
  }[page];
  if (pageClass) document.body.classList.add(pageClass);

  // The group and member landing heroes are title panels too.
  if (document.body.classList.contains('archive-group-page') || document.body.classList.contains('archive-members-page')) {
    const landingHero = document.querySelector('main > .hero');
    if (landingHero) landingHero.classList.add('archive-title-panel');
  }

  // Build the same title-panel structure for archive pages, with an optional eyebrow.
  const archiveMain = document.querySelector('main.archive-page');
  if (archiveMain && !archiveMain.querySelector(':scope > .archive-title-panel')) {
    const first = archiveMain.children[0];
    const hasEyebrow = first && first.classList.contains('eyebrow');
    const title = hasEyebrow ? archiveMain.children[1] : first;
    const intro = hasEyebrow ? archiveMain.children[2] : archiveMain.children[1];
    if (title && title.tagName === 'H1' && intro &&
        (intro.classList.contains('archive-intro') || intro.classList.contains('page-intro'))) {
      const panel = document.createElement('section');
      panel.className = 'archive-title-panel';
      archiveMain.insertBefore(panel, first);
      if (hasEyebrow) panel.append(first);
      panel.append(title, intro);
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

  // Add the canonical class after dynamic title-panel creation.
  document.querySelectorAll(
    '.archive-title-panel, .archive-intro-block, main.media-page > .media-heading, body.home-page .main-inner > header'
  ).forEach(function(panel) {
    panel.classList.add('archive-title-panel', 'lga-shared-hero');
  });

  const navItems = [
    ['首頁', 'index.html'],
    ['團體', 'groups.html'],
    ['成員', 'members.html'],
    ['精彩影音', 'film-tv.html'],
    ['活動紀錄', 'events.html'],
    ['新聞', 'news.html'],
    ['商店', 'shop.html']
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
  const navLinks = navItems.map(item => {
    if (Array.isArray(item)) {
      const [label, href] = item;
      const current = currentPage === href ? ' aria-current="page"' : '';
      return '<a href="' + href + '"' + current + '>' + label + '</a>';
    }
    const current = currentPage === item.href ? ' aria-current="page"' : '';
    const childCurrent = item.children.some(child => currentPage === child.href);
    const children = item.children.map(child => {
      const childActive = currentPage === child.href ? ' aria-current="page"' : '';
      return '<a class="side-nav-sub-link" href="' + child.href + '"' + childActive + '>' + child.label + '</a>';
    }).join('');
    return '<div class="side-nav-group' + (childCurrent ? ' is-active' : '') + '"><a class="side-nav-parent" href="' + item.href + '"' + current + '>' + item.label + '</a><div class="side-nav-submenu">' + children + '</div></div>';
  }).join('');

  const navStyle = document.createElement('style');
  navStyle.textContent = `
    .side-nav-group{width:100%;text-align:center}
    .side-nav-submenu{display:grid;grid-template-columns:1fr;gap:0;max-height:none;opacity:1;overflow:visible;margin:0 0 5px}
    .side-nav .side-nav-sub-link{display:block;width:100%;padding:7px 8px 9px;color:#aaa39c;text-align:center;font-size:13px}
    .side-nav .side-nav-sub-link:hover,.side-nav .side-nav-sub-link[aria-current=page]{color:var(--accent,#e58b55)}
    .side-nav-group.is-active>.side-nav-parent{color:var(--accent,#e58b55)}
    @media(max-width:760px){.side-nav-submenu{max-height:none;opacity:1}.side-nav .side-nav-sub-link{padding:5px 8px 8px;font-size:12px}}
  `;
  document.head.appendChild(navStyle);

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

  // One site-wide rule: every in-page category/section index pins
  // immediately below the mobile masthead (or at the top on desktop).
  // A fixed bar plus a flow spacer keeps the document from jumping and
  // allows the index to outlive short content sections.
  (function initSharedPinnedIndexes() {
    const masthead = document.querySelector('.archive-sidebar');
    const selector = '.lga-page-index, .archive-tabs, .work-category-filters, .pill-links';
    const states = new Map();
    let frame = 0;

    const isVisible = function (element) {
      if (!element || !element.isConnected || element.hidden) return false;
      const style = window.getComputedStyle(element);
      return style.display !== 'none' && style.visibility !== 'hidden';
    };

    const unpin = function (state) {
      if (!state || !state.index || !state.spacer) return;
      state.index.classList.remove('is-pinned', 'lga-index-pinned');
      if (state.originalStyle === null) state.index.removeAttribute('style');
      else state.index.setAttribute('style', state.originalStyle);
      if (state.spacer.parentNode) state.spacer.parentNode.removeChild(state.spacer);
      state.spacer = null;
      state.originalStyle = null;
    };

    const refreshIndexes = function () {
      const found = Array.from(document.querySelectorAll(selector));
      states.forEach(function (state, index) {
        if (!found.includes(index)) {
          unpin(state);
          states.delete(index);
        }
      });
      found.forEach(function (index) {
        if (!states.has(index)) states.set(index, { index: index, spacer: null, originalStyle: null });
      });
      return found.map(function (index) { return states.get(index); });
    };

    const pin = function (state, headerBottom) {
      const index = state.index;
      if (!state.spacer) {
        const rect = index.getBoundingClientRect();
        const style = window.getComputedStyle(index);
        state.originalStyle = index.getAttribute('style');
        state.spacer = document.createElement('div');
        state.spacer.className = 'lga-index-spacer';
        state.spacer.setAttribute('aria-hidden', 'true');
        state.spacer.style.cssText = [
          'display:block','box-sizing:border-box','width:' + rect.width + 'px',
          'height:' + rect.height + 'px','margin-top:' + style.marginTop,
          'margin-right:' + style.marginRight,'margin-bottom:' + (
            (function () {
              const secondary = '.lga-page-subindex, .podcast-tabs, .archive-subtabs, .secondary-category-index, .music-subcategory-filters, [data-lga-index-level="secondary"]';
              let next = index.nextElementSibling;
              while (next && next.hidden) next = next.nextElementSibling;
              return next && next.matches(secondary) ? '0px' : style.marginBottom;
            })()
          ),
          'margin-left:' + style.marginLeft,'visibility:hidden','pointer-events:none'
        ].join(';');
        index.parentNode.insertBefore(state.spacer, index);
        index.classList.add('is-pinned', 'lga-index-pinned');
      }
      const rect = state.spacer.getBoundingClientRect();
      index.style.setProperty('position', 'fixed', 'important');
      index.style.setProperty('top', headerBottom + 'px', 'important');
      index.style.setProperty('left', rect.left + 'px', 'important');
      index.style.setProperty('width', rect.width + 'px', 'important');
      index.style.setProperty('max-width', 'none', 'important');
      index.style.setProperty('margin', '0', 'important');
      const isGroupQuickIndex = document.body.classList.contains('archive-group-page') && index.classList.contains('pill-links');
      index.style.setProperty('z-index', isGroupQuickIndex ? '2147483000' : '1090', 'important');
      index.style.setProperty('box-sizing', 'border-box', 'important');
      if (isGroupQuickIndex) {
        // On the group page only, the pinned index underline is a hard
        // scroll boundary: content must pass behind an opaque index surface.
        index.style.setProperty('background', '#050505', 'important');
        index.style.setProperty('background-color', '#050505', 'important');
        index.style.setProperty('border-bottom', '1px solid #45413d', 'important');
        index.style.setProperty('isolation', 'isolate', 'important');
        index.style.setProperty('pointer-events', 'auto', 'important');
      }
    };

    const secondarySelector = '.lga-page-subindex, .podcast-tabs, .archive-subtabs, .secondary-category-index, .music-subcategory-filters, [data-lga-index-level="secondary"]';
    const secondaryStates = new Map();

    const unpinSecondary = function (state) {
      if (!state || !state.index || !state.spacer) return;
      state.index.classList.remove('is-pinned', 'lga-index-pinned', 'lga-subindex-pinned');
      if (state.originalStyle === null) state.index.removeAttribute('style');
      else state.index.setAttribute('style', state.originalStyle);
      if (state.spacer.parentNode) state.spacer.parentNode.removeChild(state.spacer);
      state.spacer = null;
      state.originalStyle = null;
    };

    const refreshSecondaryIndexes = function () {
      const found = Array.from(document.querySelectorAll(secondarySelector));
      secondaryStates.forEach(function (state, index) {
        if (!found.includes(index)) {
          unpinSecondary(state);
          secondaryStates.delete(index);
        }
      });
      found.forEach(function (index) {
        if (!secondaryStates.has(index)) secondaryStates.set(index, { index: index, spacer: null, originalStyle: null });
      });
      return found.map(function (index) { return secondaryStates.get(index); });
    };

    const pinSecondary = function (state, top) {
      const sub = state.index;
      if (!state.spacer) {
        const rect = sub.getBoundingClientRect();
        const style = window.getComputedStyle(sub);
        state.originalStyle = sub.getAttribute('style');
        state.spacer = document.createElement('div');
        state.spacer.className = 'lga-index-spacer lga-subindex-spacer';
        state.spacer.setAttribute('aria-hidden', 'true');
        state.spacer.style.cssText = [
          'display:block','box-sizing:border-box','width:' + rect.width + 'px',
          'height:' + rect.height + 'px','margin:0','visibility:hidden','pointer-events:none'
        ].join(';');
        sub.parentNode.insertBefore(state.spacer, sub);
        sub.classList.add('is-pinned', 'lga-index-pinned', 'lga-subindex-pinned');
      }
      const rect = state.spacer.getBoundingClientRect();
      sub.style.setProperty('position', 'fixed', 'important');
      sub.style.setProperty('top', top + 'px', 'important');
      sub.style.setProperty('left', rect.left + 'px', 'important');
      sub.style.setProperty('width', rect.width + 'px', 'important');
      sub.style.setProperty('max-width', 'none', 'important');
      sub.style.setProperty('margin', '0', 'important');
      sub.style.setProperty('z-index', '1089', 'important');
      sub.style.setProperty('box-sizing', 'border-box', 'important');
    };

    let groupHistoryBoundary = null;
    let groupHistoryBoundaryActive = false;
    const syncGroupHistoryBoundary = function (activeIndex, mobile) {
      const isGroupIndex = document.body.classList.contains('archive-group-page')
        && activeIndex && activeIndex.classList.contains('pill-links');
      if (!isGroupIndex || mobile) {
        if (groupHistoryBoundary && groupHistoryBoundary.parentNode) groupHistoryBoundary.parentNode.removeChild(groupHistoryBoundary);
        groupHistoryBoundary = null;
        groupHistoryBoundaryActive = false;
        return;
      }
      const history = document.querySelector('body.archive-group-page #history.timeline-section');
      const main = document.querySelector('body.archive-group-page main');
      if (!history || !main) return;

      const indexRect = activeIndex.getBoundingClientRect();
      const historyRect = history.getBoundingClientRect();
      const boundaryY = Math.max(0, indexRect.bottom);

      // Activate when the history section top meets the pinned index bottom.
      // Keep the mask active while the group index remains pinned.
      if (historyRect.top <= boundaryY + 1) groupHistoryBoundaryActive = true;

      if (!groupHistoryBoundaryActive) {
        if (groupHistoryBoundary && groupHistoryBoundary.parentNode) groupHistoryBoundary.parentNode.removeChild(groupHistoryBoundary);
        groupHistoryBoundary = null;
        return;
      }

      if (!groupHistoryBoundary) {
        groupHistoryBoundary = document.createElement('div');
        groupHistoryBoundary.className = 'group-history-index-boundary-mask';
        groupHistoryBoundary.setAttribute('aria-hidden', 'true');
        groupHistoryBoundary.style.cssText = 'position:fixed;top:0;pointer-events:none;z-index:2147482999;box-sizing:border-box;background:#050505;border-bottom:1px solid #45413d;';
        document.body.appendChild(groupHistoryBoundary);
      }

      // Keep the boundary mask and its rule strictly within the history
      // section's own horizontal bounds, not the full main content width.
      groupHistoryBoundary.style.left = Math.max(0, historyRect.left) + 'px';
      groupHistoryBoundary.style.width = Math.max(0, Math.min(historyRect.width, window.innerWidth - historyRect.left)) + 'px';
      groupHistoryBoundary.style.height = boundaryY + 'px';
    };

    const update = function () {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        frame = 0;
        const current = refreshIndexes();
        const secondary = refreshSecondaryIndexes();

        const mobile = window.matchMedia('(max-width: 760px)').matches;
        const headerBottom = mobile && masthead && isVisible(masthead)
          ? Math.max(0, masthead.getBoundingClientRect().bottom)
          : 0;

        let active = null;
        current.forEach(function (state) {
          if (!isVisible(state.index)) {
            unpin(state);
            return;
          }
          const anchor = state.spacer || state.index;
          if (anchor.getBoundingClientRect().top <= headerBottom + 1) active = state;
        });

        current.forEach(function (state) {
          if (state !== active) unpin(state);
        });

        if (!active) {
          secondary.forEach(unpinSecondary);
          syncGroupHistoryBoundary(null, mobile);
          return;
        }

        pin(active, headerBottom);
        syncGroupHistoryBoundary(active.index, mobile);
        const mainRect = active.index.getBoundingClientRect();
        const stack = [];
        let stackHeight = 0;

        secondary.forEach(function (state) {
          const sub = state.index;
          if (!isVisible(sub)) {
            unpinSecondary(state);
            return;
          }
          const anchor = state.spacer || sub;
          const rect = anchor.getBoundingClientRect();
          if (rect.top > mainRect.bottom + stackHeight + 1) {
            unpinSecondary(state);
            return;
          }
          const height = (state.spacer || sub).getBoundingClientRect().height;
          stack.push({ state: state, top: mainRect.bottom + stackHeight, height: height });
          stackHeight += height;
        });

        const footer = document.querySelector('.lga-site-footer, footer.site-footer, footer.footer');
        const footerTop = footer && isVisible(footer)
          ? footer.getBoundingClientRect().top
          : Infinity;
        const mainHeight = (active.spacer || active.index).getBoundingClientRect().height;

        if (footerTop <= headerBottom + mainHeight + stackHeight + 1) {
          unpin(active);
          secondary.forEach(unpinSecondary);
          syncGroupHistoryBoundary(null, mobile);
          return;
        }

        stack.forEach(function (item) {
          pinSecondary(item.state, item.top);
        });
      });
    };

    update();
    let resizeObserver = null;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(update);
      if (masthead) resizeObserver.observe(masthead);
      refreshIndexes().forEach(function (state) { resizeObserver.observe(state.index); });
      refreshSecondaryIndexes().forEach(function (state) { resizeObserver.observe(state.index); });
    }
    const contentObserver = new MutationObserver(function () {
      const current = refreshIndexes();
      const secondary = refreshSecondaryIndexes();
      if (resizeObserver) {
        current.forEach(function (state) { resizeObserver.observe(state.index); });
        secondary.forEach(function (state) { resizeObserver.observe(state.index); });
      }
      update();
    });
    contentObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });
    window.addEventListener('load', update, { once: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(update).catch(function () {});
    }
  })();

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
