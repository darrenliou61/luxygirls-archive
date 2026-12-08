
/* =========================================
   LuxyGirls Archive
   Shared Components
   Version: 1.0
========================================= */

(function () {
  "use strict";

  const SITE_NAME = "LuxyGirls Archive";
  const SITE_DESCRIPTION =
    "LuxyGirls 非官方人物與活動資料庫";

  // 共用頁首
  function renderHeader() {
    const target = document.getElementById("site-header");

    if (!target) return;

    const currentPage = window.location.pathname
      .split("/")
      .pop() || "index.html";

    target.innerHTML = `
      <header class="lga-header">
        <div class="lga-header-inner">

          <a class="lga-brand" href="./index.html">
            <span class="lga-brand-name">
              ${SITE_NAME}
            </span>
            <span class="lga-brand-subtitle">
              Unofficial Archive
            </span>
          </a>

          <button
            class="lga-menu-button"
            type="button"
            aria-label="開啟導覽選單"
            aria-expanded="false"
            aria-controls="lga-navigation"
          >
            ☰
          </button>

          <nav
            class="lga-nav"
            id="lga-navigation"
            aria-label="主要導覽"
          >
            <a
              href="./index.html"
              class="${currentPage === "index.html" ? "is-active" : ""}"
            >
              首頁
            </a>
            <span aria-current="page">
              人物與資料庫持續建置中
            </span>
          </nav>

        </div>
      </header>
    `;

    const menuButton = target.querySelector(".lga-menu-button");
    const navigation = target.querySelector(".lga-nav");

    if (menuButton && navigation) {
      menuButton.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("is-open");

        menuButton.setAttribute(
          "aria-expanded",
          String(isOpen)
        );

        menuButton.setAttribute(
          "aria-label",
          isOpen ? "關閉導覽選單" : "開啟導覽選單"
        );

        menuButton.textContent = isOpen ? "×" : "☰";
      });

      navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          navigation.classList.remove("is-open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.textContent = "☰";
        });
      });
    }
  }

  // 共用頁尾
  function renderFooter() {
    const target = document.getElementById("site-footer");

    if (!target) return;

    target.innerHTML = `
      <footer class="lga-footer">
        <div class="lga-footer-inner">

          <h2 class="lga-footer-title">
            ${SITE_NAME}
          </h2>

          <p class="lga-footer-description">
            ${SITE_DESCRIPTION}
          </p>

          <div class="lga-footer-note">
            本網站為非官方整理資料庫，與 LuxyGirls
            及其相關單位並無官方隸屬關係。
            網站內容以公開資訊為基礎，若有錯誤或需修正之處，
            將依可查證資料更新。
          </div>

        </div>
      </footer>
    `;
  }

  // 初始化共用元件
  function init() {
    renderHeader();
    renderFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
