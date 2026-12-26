/* Interactive controller for Ping Wenchao's portfolio */

(function () {
  "use strict";

  const EMAIL = "pingwenchao2003@outlook.com";
  const DATA = window.PORTFOLIO_DATA;

  const state = {
    lang: resolveInitialLang(),
    theme: document.documentElement.getAttribute("data-theme") || "light",
    filter: "all",
    activeProjectId: null,
    liveMeta: null,
  };

  let toastTimer = null;
  let lastFocusedEl = null;

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toLowerCase();
      if (q === "zh" || q === "zh-cn" || q === "cn") return "zh";
      if (q === "en") return "en";
      const saved = localStorage.getItem("pw_lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {
      /* ignore storage errors */
    }
    return "en";
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "zh") return;
    state.lang = lang;
    try {
      localStorage.setItem("pw_lang", lang);
      const url = new URL(window.location.href);
      if (lang === "zh") {
        url.searchParams.set("lang", "zh");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState({}, "", url.toString());
    } catch (_) {
      /* ignore */
    }
    renderAll();
  }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("pw_theme", theme);
    } catch (_) {
      /* ignore */
    }
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;
    const isDark = state.theme === "dark";
    btn.setAttribute(
      "aria-label",
      isDark
        ? state.lang === "zh"
          ? "切换到浅色模式"
          : "Switch to light mode"
        : state.lang === "zh"
          ? "切换到深色模式"
          : "Switch to dark mode"
    );
    btn.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getLiveRepoMeta(repoName) {
    if (!state.liveMeta || !state.liveMeta.repos || !repoName) return null;
    return state.liveMeta.repos[repoName] || null;
  }

  function resolveBadge(project, lang) {
    const live = getLiveRepoMeta(project.repoName);
    if (!live) return project.badge[lang];

    const parts = [];
    if (live.latestRelease) {
      parts.push(live.latestRelease);
    } else {
      return project.badge[lang];
    }
    if (typeof live.stars === "number" && live.stars > 0) {
      parts.push(`★${live.stars}`);
    } else if (project.id === "spendwise") {
      parts.push(lang === "zh" ? "自动发版" : "APK CI");
    } else {
      parts.push(lang === "zh" ? "CI 通过" : "CI Passing");
    }
    return parts.join(" · ");
  }

  function resolveLiveUrl(project) {
    const live = getLiveRepoMeta(project.repoName);
    if (project.liveType === "release" && live && live.releaseUrl) {
      return live.releaseUrl;
    }
    return project.liveUrl;
  }

  function resolveLiveLabel(project, t) {
    return project.liveType === "release" ? t.btnRelease : t.btnLive;
  }

  function renderTextBindings() {
    const t = DATA.ui[state.lang];
    const meta = DATA.meta[state.lang];

    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    const btnEn = document.getElementById("lang-en-btn");
    const btnZh = document.getElementById("lang-zh-btn");
    if (btnEn) btnEn.setAttribute("aria-pressed", String(state.lang === "en"));
    if (btnZh) btnZh.setAttribute("aria-pressed", String(state.lang === "zh"));

    const profileUrl =
      state.lang === "zh"
        ? "https://github.com/pingwenchao/pingwenchao/blob/main/README.zh-CN.md"
        : "https://github.com/pingwenchao";
    const footerProfileLink = document.getElementById("footer-profile-link");
    if (footerProfileLink) footerProfileLink.href = profileUrl;
  }

  function renderOverview() {
    const t = DATA.ui[state.lang];

    const focusEl = document.getElementById("focus-grid");
    if (focusEl) {
      focusEl.innerHTML = t.focusItems
        .map(
          (item) => `
          <div class="focus-item">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>`
        )
        .join("");
    }

    const metricsEl = document.getElementById("metrics-matrix");
    if (metricsEl) {
      metricsEl.innerHTML = t.metrics
        .map(
          (m) => `
          <a class="metric-cell" href="${m.href}" target="_blank" rel="noopener noreferrer">
            <span class="metric-value tabular">${escapeHtml(m.value)}</span>
            <span class="metric-desc">${escapeHtml(m.desc)}</span>
          </a>`
        )
        .join("");
    }

    const shipEl = document.getElementById("ship-list");
    if (shipEl) {
      shipEl.innerHTML = t.ships
        .map((s) => {
          const live = getLiveRepoMeta(s.repoName);
          const tag = live && live.latestRelease ? live.latestRelease : s.tag;
          const href = live && live.releaseUrl && s.repoName !== "HirePilot" ? live.releaseUrl : s.href;
          return `
          <li class="ship-row">
            <div class="ship-main">
              <a class="ship-repo" href="${href}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.repo)}</a>
              <span class="ship-note">${escapeHtml(s.note)}</span>
            </div>
            <span class="ship-tag">${escapeHtml(tag)}</span>
          </li>`;
        })
        .join("");
    }
  }

  function renderFilters() {
    const t = DATA.ui[state.lang];
    const bar = document.getElementById("project-filters");
    if (!bar) return;

    bar.innerHTML = t.filters
      .map((f) => {
        const count =
          f.id === "all"
            ? DATA.projects.length
            : DATA.projects.filter((p) => p.category === f.id).length;
        const pressed = state.filter === f.id;
        return `
          <button
            type="button"
            id="filter-btn-${f.id}"
            class="filter-btn"
            data-filter="${f.id}"
            aria-pressed="${pressed}">
            ${escapeHtml(f.label)}<span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-filter");
        renderFilters();
        renderProjects();
      });
    });
  }

  function computeCardLayout(project, filteredList) {
    if (state.filter === "all") {
      return `layout-${project.layout}`;
    }
    if (filteredList.length === 1) return "layout-full";
    if (filteredList.length === 2) return "layout-wide";
    if (filteredList.length === 3) return "layout-third";
    return "layout-wide";
  }

  function renderProjects() {
    const lang = state.lang;
    const t = DATA.ui[lang];
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      state.filter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === state.filter);

    grid.innerHTML = list
      .map((p) => {
        const layoutClass = computeCardLayout(p, list);
        const isFull = layoutClass === "layout-full";
        const tagsHtml = p.tags
          .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
          .join("");

        const liveUrl = resolveLiveUrl(p);
        const liveLabel = resolveLiveLabel(p, t);
        const liveLinkHtml = liveUrl
          ? `<a class="text-link text-link-accent" href="${liveUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(liveLabel)} ↗</a>`
          : "";

        const badgeText = resolveBadge(p, lang);

        const bodyHtml = isFull
          ? `
            <div class="project-body-split">
              <div>
                <h3 class="project-title">${escapeHtml(p.title[lang])}</h3>
                <p class="project-desc">${escapeHtml(p.desc[lang])}</p>
              </div>
              <div>
                <div class="project-proof">${escapeHtml(p.proof[lang])}</div>
                <div class="tag-row">${tagsHtml}</div>
              </div>
            </div>`
          : `
            <div>
              <h3 class="project-title">${escapeHtml(p.title[lang])}</h3>
              <p class="project-desc">${escapeHtml(p.desc[lang])}</p>
              <div class="project-proof">${escapeHtml(p.proof[lang])}</div>
              <div class="tag-row">${tagsHtml}</div>
            </div>`;

        return `
          <article class="card card-interactive project-card ${layoutClass}">
            <div>
              <div class="project-top">
                <span class="project-cat">${escapeHtml(p.catLabel[lang])}</span>
                <span class="project-badge">${escapeHtml(badgeText)}</span>
              </div>
              ${bodyHtml}
            </div>
            <div class="project-footer">
              <button
                type="button"
                id="details-btn-${p.id}"
                class="text-link text-link-accent"
                data-project-id="${p.id}">
                ${escapeHtml(t.btnDetails)} →
              </button>
              <div class="project-actions">
                ${liveLinkHtml}
                <a class="text-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.btnRepo)} ↗</a>
              </div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.getAttribute("data-project-id"), btn);
      });
    });
  }

  function renderArchive() {
    const lang = state.lang;
    const listEl = document.getElementById("archive-list");
    if (!listEl) return;

    listEl.innerHTML = DATA.archive
      .map(
        (item) => `
        <a class="archive-item" href="${item.url}" target="_blank" rel="noopener noreferrer">
          <span class="archive-name">${escapeHtml(item.name)} ↗</span>
          <span class="archive-desc">${escapeHtml(item.desc[lang])}</span>
          <span class="archive-lang">${escapeHtml(item.lang)}</span>
        </a>`
      )
      .join("");
  }

  function renderStack() {
    const lang = state.lang;
    const gridEl = document.getElementById("stack-grid");
    if (!gridEl) return;

    gridEl.innerHTML = DATA.stack
      .map(
        (col) => `
        <div class="card stack-card">
          <h3>${escapeHtml(col.title[lang])}</h3>
          <ul class="stack-items">
            ${col.items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
          </ul>
        </div>`
      )
      .join("");
  }

  function updateProjectHash(projectId) {
    try {
      const url = new URL(window.location.href);
      url.hash = projectId ? `project=${projectId}` : "";
      window.history.replaceState({}, "", url.toString());
    } catch (_) {
      /* ignore */
    }
  }

  function openProjectModal(projectId, triggerEl, syncHash = true) {
    const exists = DATA.projects.some((p) => p.id === projectId);
    if (!exists) return;

    state.activeProjectId = projectId;
    lastFocusedEl = triggerEl || document.activeElement;
    if (syncHash) updateProjectHash(projectId);
    renderModalContent();

    const backdrop = document.getElementById("project-modal-backdrop");
    if (backdrop) {
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const closeBtn = document.getElementById("modal-close-btn");
      if (closeBtn) closeBtn.focus();
    }
  }

  function closeProjectModal(syncHash = true) {
    state.activeProjectId = null;
    if (syncHash && window.location.hash.startsWith("#project=")) {
      updateProjectHash(null);
    }
    const backdrop = document.getElementById("project-modal-backdrop");
    if (backdrop) {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function checkDeepLinkHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#project=([a-z0-9-]+)$/i);
    if (match) {
      openProjectModal(match[1], null, false);
    } else if (state.activeProjectId && !hash.startsWith("#project=")) {
      closeProjectModal(false);
    }
  }

  function renderModalContent() {
    if (!state.activeProjectId) return;
    const project = DATA.projects.find((p) => p.id === state.activeProjectId);
    if (!project) return;

    const lang = state.lang;
    const t = DATA.ui[lang];
    const details = project.details[lang];
    const container = document.getElementById("project-modal-body");
    if (!container) return;

    const liveUrl = resolveLiveUrl(project);
    const liveLabel = resolveLiveLabel(project, t);
    const badgeText = resolveBadge(project, lang);

    const liveBtn = liveUrl
      ? `<a class="btn btn-secondary" href="${liveUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(liveLabel)} ↗</a>`
      : "";

    const previewsHtml =
      project.previews && project.previews.length
        ? `
      <div class="modal-section">
        <h4>${escapeHtml(t.modalPreviewHeading)}</h4>
        <div class="modal-previews">
          ${project.previews
            .map(
              (img) => `
            <a class="preview-figure" href="${img.src}" target="_blank" rel="noopener noreferrer">
              <img class="preview-img" src="${img.src}" alt="${escapeHtml(img.caption[lang])}" loading="lazy" onerror="this.closest('.preview-figure').remove()" />
              <div class="preview-caption">${escapeHtml(img.caption[lang])}</div>
            </a>`
            )
            .join("")}
        </div>
      </div>`
        : "";

    container.innerHTML = `
      <div class="modal-head">
        <div>
          <span class="project-cat">${escapeHtml(project.catLabel[lang])} · ${escapeHtml(badgeText)}</span>
          <h3 class="modal-title" id="project-modal-title">${escapeHtml(project.title[lang])}</h3>
          <p class="modal-subtitle">${escapeHtml(project.desc[lang])}</p>
        </div>
        <button type="button" id="modal-close-btn" class="icon-btn" aria-label="${escapeHtml(t.modalCloseLabel)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>

      <div class="project-proof">${escapeHtml(project.proof[lang])}</div>

      <div class="modal-section">
        <h4>${escapeHtml(t.modalArchHeading)}</h4>
        <ul class="modal-bullets">
          ${details.arch.map((line) => `<li>${line}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-section">
        <h4>${escapeHtml(t.modalOutcomesHeading)}</h4>
        <ul class="modal-bullets">
          ${details.outcomes.map((line) => `<li>${line}</li>`).join("")}
        </ul>
      </div>

      ${previewsHtml}

      <div class="modal-section">
        <h4>${escapeHtml(t.modalStackHeading)}</h4>
        <div class="tag-row">
          ${project.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </div>

      <div class="modal-actions">
        <a class="btn btn-primary" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.btnRepo)} ↗</a>
        ${liveBtn}
        <button type="button" id="modal-copy-link-btn" class="btn btn-ghost">${escapeHtml(t.btnCopyLink)}</button>
      </div>`;

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", () => closeProjectModal(true));

    const copyLinkBtn = document.getElementById("modal-copy-link-btn");
    if (copyLinkBtn) {
      copyLinkBtn.addEventListener("click", () => {
        const shareUrl = `${window.location.origin}${window.location.pathname}${state.lang === "zh" ? "?lang=zh" : ""}#project=${project.id}`;
        copyText(shareUrl, t.toastLinkCopied);
      });
    }
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = text;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(successMsg);
    } catch (_) {
      showToast(text);
    }
  }

  function copyEmail() {
    copyText(EMAIL, DATA.ui[state.lang].toastCopied);
  }

  function updateLocalClock() {
    const el = document.getElementById("local-clock");
    if (!el) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kuala_Lumpur",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      el.textContent = `${fmt.format(now)} MYT (UTC+8)`;
    } catch (_) {
      el.textContent = "UTC+8 (MYT)";
    }
  }

  async function loadLiveReleases() {
    try {
      const res = await fetch("./releases.json", { cache: "no-cache" });
      if (!res.ok) return;
      state.liveMeta = await res.json();
      renderOverview();
      renderProjects();
      if (state.activeProjectId) renderModalContent();
    } catch (_) {
      /* gracefully fall back to static data.js */
    }
  }

  function renderAll() {
    renderTextBindings();
    updateThemeIcon();
    renderOverview();
    renderFilters();
    renderProjects();
    renderArchive();
    renderStack();
    if (state.activeProjectId) {
      renderModalContent();
    }
  }

  function bindEvents() {
    const btnEn = document.getElementById("lang-en-btn");
    const btnZh = document.getElementById("lang-zh-btn");
    if (btnEn) btnEn.addEventListener("click", () => setLang("en"));
    if (btnZh) btnZh.addEventListener("click", () => setLang("zh"));

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        setTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    const heroCopyBtn = document.getElementById("hero-copy-email-btn");
    const contactCopyBtn = document.getElementById("contact-copy-email-btn");
    if (heroCopyBtn) heroCopyBtn.addEventListener("click", copyEmail);
    if (contactCopyBtn) contactCopyBtn.addEventListener("click", copyEmail);

    const backdrop = document.getElementById("project-modal-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeProjectModal(true);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeProjectId) {
        closeProjectModal(true);
      }
    });

    window.addEventListener("hashchange", checkDeepLinkHash);

    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      mq.addEventListener("change", (e) => {
        try {
          if (!localStorage.getItem("pw_theme")) {
            setTheme(e.matches ? "dark" : "light");
          }
        } catch (_) {
          /* ignore */
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderAll();
    checkDeepLinkHash();
    loadLiveReleases();
    updateLocalClock();
    setInterval(updateLocalClock, 1000);
  });
})();
