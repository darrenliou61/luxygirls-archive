const DATA_URL = "media.json";

    const grid = document.getElementById("media-grid");
    const searchInput = document.getElementById("search-input");
    const typeFilter = document.getElementById("type-filter");
    const sortSelect = document.getElementById("sort-select");

    let mediaItems = [];

    function escapeHTML(value) {
      return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]);
    }

    function safeURL(value) {
      if (!value || typeof value !== "string") return "";

      try {
        const url = new URL(value, location.href);

        if (url.protocol === "http:" || url.protocol === "https:") {
          return url.href;
        }
      } catch (error) {}

      return "";
    }

    function getDate(item) {
      const value = item.date || item.publishedAt || "";
      return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "";
    }

    function getType(item) {
      return item.type || "未分類";
    }

    function getMemberIds(item) {
      return Array.isArray(item.memberIds) ? item.memberIds : [];
    }

    function updateStats(items) {
      const types = new Set(items.map(getType));
      const members = new Set(items.flatMap(getMemberIds));

      document.getElementById("total-count").textContent = items.length;
      document.getElementById("type-count").textContent = types.size;
      document.getElementById("member-count").textContent = members.size;
    }

    function buildTypeFilter(items) {
      const types = [...new Set(items.map(getType))].sort((a, b) =>
        a.localeCompare(b, "zh-Hant")
      );

      typeFilter.innerHTML =
        '<option value="">全部媒體類型</option>' +
        types.map(type =>
          `<option value="${escapeHTML(type)}">${escapeHTML(type)}</option>`
        ).join("");
    }

    function renderMedia(items) {
      if (!items.length) {
        grid.innerHTML = `
          <div class="media-empty" style="grid-column:1/-1">
            <strong>目前沒有符合條件的媒體資料</strong>
            <br>
            媒體資料將於後續逐步整理與新增。
          </div>
        `;
        return;
      }

      grid.innerHTML = items.map(item => {
        const id = String(item.id || "");
        const title = item.title || "未命名媒體";
        const description = item.description || "尚無內容介紹。";
        const type = getType(item);
        const date = getDate(item);

        const image = safeURL(item.image);
        const imageAlt = item.imageAlt || title;

        const articleURL = safeURL(item.url) ||
          (Array.isArray(item.sources) ? item.sources.map(safeURL).find(Boolean) : "") ||
          "";

        const imageHTML = image
          ? `
            <img
              class="media-cover"
              src="${escapeHTML(image)}"
              alt="${escapeHTML(imageAlt)}"
              loading="lazy"
            >
            <div class="media-cover-placeholder" hidden>
              封面圖片暫時無法顯示
            </div>
          `
          : `
            <div class="media-cover-placeholder">
              尚未提供媒體封面
            </div>
          `;

        const cardTag = articleURL
          ? `<a class="media-card" href="${escapeHTML(articleURL)}" target="_blank" rel="noopener noreferrer">`
          : `<article class="media-card">`;
        const cardEnd = articleURL ? "</a>" : "</article>";

        return `
          ${cardTag}
            ${imageHTML}

            <div class="media-card-content">
              <span class="media-type">${escapeHTML(type)}</span>
              <h2>${escapeHTML(title)}</h2>
              <p>${escapeHTML(description)}</p>
              <div class="media-date">
                ${date ? escapeHTML(date) : "日期未提供"}
              </div>
            </div>
          ${cardEnd}
        `;
      }).join("");

      // 圖片載入失敗時，切換成預設封面
      grid.querySelectorAll(".media-cover").forEach(img => {
        img.addEventListener("error", function () {
          this.hidden = true;

          const fallback = this.nextElementSibling;

          if (fallback) {
            fallback.hidden = false;
          }
        });
      });
    }

    function applyFilters() {
      const keyword = searchInput.value.trim().toLowerCase();
      const selectedType = typeFilter.value;
      const sort = sortSelect.value;

      let result = mediaItems.filter(item => {
        const text = [
          item.title,
          item.description,
          item.type,
          item.platform
        ].filter(Boolean).join(" ").toLowerCase();

        const matchesKeyword =
          !keyword || text.includes(keyword);

        const matchesType =
          !selectedType || getType(item) === selectedType;

        return matchesKeyword && matchesType;
      });

      if (sort === "newest") {
        result.sort((a, b) => getDate(b).localeCompare(getDate(a)));
      } else if (sort === "oldest") {
        result.sort((a, b) => getDate(a).localeCompare(getDate(b)));
      } else if (sort === "title") {
        result.sort((a, b) =>
          String(a.title || "").localeCompare(
            String(b.title || ""),
            "zh-Hant"
          )
        );
      }

      renderMedia(result);
    }

    async function loadMedia() {
      try {
        mediaItems = await LuxyData.load(DATA_URL,{expected:'array'});
        
        updateStats(mediaItems);
        buildTypeFilter(mediaItems);
        applyFilters();

      } catch (error) {
        console.error("媒體資料載入失敗：", error);

        grid.innerHTML = `
          <div class="media-error" style="grid-column:1/-1">
            媒體資料載入失敗，請確認 media.json 是否存在且格式正確。
          </div>
        `;
      }
    }

    searchInput.addEventListener("input", applyFilters);
    typeFilter.addEventListener("change", applyFilters);
    sortSelect.addEventListener("change", applyFilters);

    loadMedia();
