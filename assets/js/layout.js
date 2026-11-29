/* ==========================================================================
   ANU MIZAN MANAGED CARE HOSPITAL SYSTEMS
   Shared Layout Components: Topbar, Glass Header, Mobile Drawer, Global Search,
   Multi-Column Footer, Mobile Emergency Bar & Back-to-Top
   ========================================================================== */

(function () {
  const PAGE = document.body.getAttribute("data-page") || "home";

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    const I = window.AMH_ICONS;
    const UI = window.AMH_UI.nav;
    const H = window.AMH_DATA.hospital;
    const t = (v) => window.AMH_I18N.t(v);

    const active = (id) => (PAGE === id ? " is-active" : "");

    mount.innerHTML = `
      <a href="#main-content" class="skip-link" data-en="Skip to main content" data-bn="মূল বিষয়বস্তুতে যান">${t({ en: "Skip to main content", bn: "মূল বিষয়বস্তুতে যান" })}</a>
      <div class="topbar">
        <div class="container topbar__inner">
          <div class="topbar__group">
            <span class="topbar__item">
              ${I.clock}
              <span>${t(H.hours)}</span>
            </span>
            <span class="topbar__item topbar__hide-sm">
              ${I.mapPin}
              <span>${t(H.shortAddress)}</span>
            </span>
          </div>
          <div class="topbar__group">
            <a class="topbar__item topbar__emergency" href="tel:${H.phones.primaryRaw}" aria-label="Call 24/7 Emergency Desk">
              <span class="pulse-dot pulse-dot--red" aria-hidden="true"></span>
              <span>${t(UI.emergency)}: ${H.phones.primary}</span>
            </a>
          </div>
        </div>
      </div>

      <header class="site-header" id="site-header">
        <div class="container header__inner">
          <a href="index.html" class="brand" aria-label="${t(H.name)}">
            <span class="brand__mark">${I.logo}</span>
            <span class="brand__text">
              <span class="brand__name">${t(H.shortName)}</span>
              <span class="brand__sub">${t({ en: "Managed Care Hospital Systems", bn: "ম্যানেজড কেয়ার হসপিটাল সিস্টেমস" })}</span>
            </span>
          </a>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            <a href="index.html" class="nav-link${active("home")}">${t(UI.home)}</a>
            <a href="about.html" class="nav-link${active("about")}">${t(UI.about)}</a>

            <div class="nav-dropdown">
              <a href="services.html" class="nav-link${active("services") || active("departments") || active("diagnostics")}" aria-haspopup="true">
                <span>${t(UI.services)}</span>
                ${I.chevronDown}
              </a>
              <div class="nav-dropdown__menu" role="menu">
                <a href="services.html" class="dropdown-item" role="menuitem">
                  <span class="dropdown-item__title">${t(UI.services)}</span>
                  <span class="dropdown-item__desc">${t({ en: "24/7 Emergency, OT, OPD & Inpatient Care", bn: "২৪ ঘণ্টা জরুরি, ওটি, বহির্বিভাগ ও ভর্তি" })}</span>
                </a>
                <a href="departments.html" class="dropdown-item" role="menuitem">
                  <span class="dropdown-item__title">${t(UI.departments)}</span>
                  <span class="dropdown-item__desc">${t({ en: "Medicine, Surgery, Gynae & Obs, Dental", bn: "মেডিসিন, সার্জারি, গাইনি ও ডেন্টাল" })}</span>
                </a>
                <a href="diagnostics.html" class="dropdown-item" role="menuitem">
                  <span class="dropdown-item__title">${t(UI.diagnostics)}</span>
                  <span class="dropdown-item__desc">${t({ en: "500 mA X-Ray, Color USG, Echo, ECG & Lab", bn: "৫০০ mA এক্স-রে, ইউএসজি, ইকো, ইসিজি ও ল্যাব" })}</span>
                </a>
              </div>
            </div>

            <a href="doctors.html" class="nav-link${active("doctors")}">${t(UI.doctors)}</a>
            <a href="facilities.html" class="nav-link${active("facilities")}">${t(UI.facilities)}</a>
            <a href="gallery.html" class="nav-link${active("gallery")}">${t(UI.gallery)}</a>
            <a href="contact.html" class="nav-link${active("contact")}">${t(UI.contact)}</a>
          </nav>

          <div class="header-actions">
            <button type="button" class="icon-btn" id="open-search-btn" aria-label="${t(UI.searchPlaceholder)}" title="Search (Ctrl+K)">
              ${I.search}
            </button>

            <div class="lang-toggle" role="group" aria-label="Language Switcher">
              <button type="button" class="lang-toggle__btn ${window.AMH_I18N.current === "en" ? "is-active" : ""}" data-lang-switch="en" aria-pressed="${window.AMH_I18N.current === "en"}">EN</button>
              <button type="button" class="lang-toggle__btn ${window.AMH_I18N.current === "bn" ? "is-active" : ""}" data-lang-switch="bn" aria-pressed="${window.AMH_I18N.current === "bn"}">বাংলা</button>
            </div>

            <a href="appointment.html" class="btn btn--primary btn--sm header-cta">
              ${I.calendar}
              <span>${t(UI.appointment)}</span>
            </a>

            <button type="button" class="icon-btn mobile-menu-btn" id="open-mobile-menu" aria-label="Open Navigation Menu" aria-expanded="false" aria-controls="mobile-drawer">
              ${I.menu}
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-backdrop" id="mobile-backdrop" aria-hidden="true"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation" aria-hidden="true">
        <div class="mobile-drawer__head">
          <a href="index.html" class="brand">
            <span class="brand__mark">${I.logo}</span>
            <span class="brand__text">
              <span class="brand__name">${t(H.shortName)}</span>
              <span class="brand__sub">${t(H.hours)}</span>
            </span>
          </a>
          <button type="button" class="icon-btn" id="close-mobile-menu" aria-label="Close Menu">${I.close}</button>
        </div>
        <nav class="mobile-drawer__nav">
          <a href="index.html" class="mobile-nav-link${active("home")}">${t(UI.home)}</a>
          <a href="about.html" class="mobile-nav-link${active("about")}">${t(UI.about)}</a>
          <a href="services.html" class="mobile-nav-link${active("services")}">${t(UI.services)}</a>
          <a href="departments.html" class="mobile-nav-link${active("departments")}">${t(UI.departments)}</a>
          <a href="doctors.html" class="mobile-nav-link${active("doctors")}">${t(UI.doctors)}</a>
          <a href="diagnostics.html" class="mobile-nav-link${active("diagnostics")}">${t(UI.diagnostics)}</a>
          <a href="facilities.html" class="mobile-nav-link${active("facilities")}">${t(UI.facilities)}</a>
          <a href="gallery.html" class="mobile-nav-link${active("gallery")}">${t(UI.gallery)}</a>
          <a href="contact.html" class="mobile-nav-link${active("contact")}">${t(UI.contact)}</a>
        </nav>
        <div class="mobile-drawer__footer">
          <a href="appointment.html" class="btn btn--primary" style="width:100%">
            ${I.calendar}
            <span>${t(UI.appointment)}</span>
          </a>
          <a href="tel:${H.phones.primaryRaw}" class="btn btn--emergency" style="width:100%">
            ${I.phone}
            <span>${t(UI.emergency)}: ${H.phones.primary}</span>
          </a>
        </div>
      </aside>

      <div class="search-modal" id="global-search-modal" role="dialog" aria-modal="true" aria-labelledby="global-search-title" aria-hidden="true">
        <div class="search-modal__box">
          <div class="search-modal__top">
            ${I.search}
            <h2 id="global-search-title" class="sr-only">${t(UI.searchPlaceholder)}</h2>
            <input type="search" id="global-search-input" class="search-modal__input" placeholder="${t(UI.searchPlaceholder)}" autocomplete="off" />
            <button type="button" class="icon-btn" id="close-search-btn" aria-label="Close Search">${I.close}</button>
          </div>
          <div class="search-modal__results" id="global-search-results"></div>
        </div>
      </div>
    `;

    bindHeaderEvents();
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const I = window.AMH_ICONS;
    const UI = window.AMH_UI.nav;
    const C = window.AMH_UI.common;
    const H = window.AMH_DATA.hospital;
    const t = (v) => window.AMH_I18N.t(v);
    const year = new Date().getFullYear();

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand" style="margin-bottom:1.1rem">
                <span class="brand__mark">${I.logo}</span>
                <span class="brand__text">
                  <span class="brand__name" style="color:#FFFFFF">${t(H.name)}</span>
                  <span class="brand__sub" style="color:#DFF3F1">${t(H.facilityType)}</span>
                </span>
              </a>
              <p style="color:rgba(255,255,255,0.78);font-size:0.92rem;max-width:340px;margin-bottom:1rem">
                ${t({
                  en: "Dedicated to accessible, sincere, and dependable hospital and diagnostic care for Palash, Charsindur, and surrounding communities in Narsingdi since 2016.",
                  bn: "২০১৬ সাল থেকে নরসিংদীর পলাশ, চরসিন্দুর ও পার্শ্ববর্তী এলাকার মানুষের জন্য আন্তরিক, নির্ভরযোগ্য ও মানসম্মত হাসপাতাল ও ডায়াগনস্টিক সেবা প্রদান করে আসছে।"
                })}
              </p>
              <p style="font-size:0.82rem;color:#DFF3F1;font-weight:600;border-left:2px solid #218C89;padding-left:0.75rem">
                "${t(H.motto)}"
              </p>
            </div>

            <div>
              <h3 class="footer-heading">${t({ en: "Quick Navigation", bn: "দ্রুত নেভিগেশন" })}</h3>
              <ul class="footer-links">
                <li><a href="index.html">${t(UI.home)}</a></li>
                <li><a href="about.html">${t(UI.about)}</a></li>
                <li><a href="departments.html">${t(UI.departments)}</a></li>
                <li><a href="doctors.html">${t(UI.doctors)}</a></li>
                <li><a href="facilities.html">${t(UI.facilities)}</a></li>
                <li><a href="gallery.html">${t(UI.gallery)}</a></li>
                <li><a href="appointment.html">${t(UI.appointment)}</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">${t({ en: "Medical Services", bn: "চিকিৎসা সেবাসমূহ" })}</h3>
              <ul class="footer-links">
                <li><a href="departments.html#emergency">${t({ en: "24/7 Emergency Care", bn: "২৪ ঘণ্টা জরুরি বিভাগ" })}</a></li>
                <li><a href="departments.html#medicine">${t({ en: "Internal Medicine", bn: "মেডিসিন বিভাগ" })}</a></li>
                <li><a href="departments.html#surgery">${t({ en: "General Surgery & OT", bn: "সার্জারি ও অপারেশন থিয়েটার" })}</a></li>
                <li><a href="departments.html#gynae">${t({ en: "Gynae & Obstetrics", bn: "গাইনি ও অবস্টেট্রিক্স" })}</a></li>
                <li><a href="diagnostics.html">${t({ en: "Digital X-Ray & Color USG", bn: "ডিজিটাল এক্স-রে ও রঙিন ইউএসজি" })}</a></li>
                <li><a href="diagnostics.html">${t({ en: "Digital Pathology Lab", bn: "ডিজিটাল প্যাথলজি ল্যাব" })}</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">${t({ en: "Contact & Location", bn: "যোগাযোগ ও অবস্থান" })}</h3>
              <ul class="footer-links" style="gap:0.85rem">
                <li style="display:flex;gap:0.6rem;align-items:flex-start">
                  <span style="color:#DFF3F1;flex-shrink:0;margin-top:2px">${I.mapPin}</span>
                  <span>${t(H.address)}</span>
                </li>
                <li style="display:flex;gap:0.6rem;align-items:center">
                  <span style="color:#FCA5A5;flex-shrink:0">${I.phone}</span>
                  <a href="tel:${H.phones.primaryRaw}" style="font-weight:700;color:#FFFFFF">${H.phones.primary}</a>
                </li>
                <li style="display:flex;gap:0.6rem;align-items:center">
                  <span style="color:#DFF3F1;flex-shrink:0">${I.clock}</span>
                  <span>${t(H.hours)}</span>
                </li>
                <li style="display:flex;gap:0.6rem;align-items:center">
                  <span style="color:#DFF3F1;flex-shrink:0">${I.mail}</span>
                  <a href="mailto:${H.emails[0]}">${H.emails[0]}</a>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <p style="margin:0;color:rgba(255,255,255,0.68)">
              &copy; ${year} ${t(H.name)}. ${t({ en: "All rights reserved.", bn: "সর্বস্বত্ব সংরক্ষিত।" })}
            </p>
            <div style="display:flex;gap:1.25rem;flex-wrap:wrap">
              <a href="privacy.html">${t(C.privacyPolicy)}</a>
              <a href="terms.html">${t(C.termsConditions)}</a>
              <a href="contact.html">${t(UI.contact)}</a>
            </div>
          </div>
        </div>
      </footer>

      <div class="mobile-sticky-bar" role="region" aria-label="Quick Mobile Actions">
        <a href="tel:${H.phones.primaryRaw}" class="btn btn--emergency btn--sm" style="width:100%">
          ${I.phone}
          <span>${t(UI.callNow)}</span>
        </a>
        <a href="appointment.html" class="btn btn--primary btn--sm" style="width:100%">
          ${I.calendar}
          <span>${t(UI.appointment)}</span>
        </a>
      </div>

      <button type="button" class="back-to-top" id="back-to-top-btn" aria-label="Back to top">
        ${I.arrowUp}
      </button>
    `;

    bindFooterEvents();
  }

  function bindHeaderEvents() {
    // Language Switcher
    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AMH_I18N.setLanguage(btn.getAttribute("data-lang-switch"));
      });
    });

    // Mobile Menu
    const openBtn = document.getElementById("open-mobile-menu");
    const closeBtn = document.getElementById("close-mobile-menu");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-backdrop");

    const toggleDrawer = (open) => {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      backdrop.setAttribute("aria-hidden", String(!open));
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open && closeBtn) closeBtn.focus();
      if (!open && openBtn) openBtn.focus();
    };

    if (openBtn) openBtn.addEventListener("click", () => toggleDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => toggleDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => toggleDrawer(false));

    // Global Search Modal
    const searchOpen = document.getElementById("open-search-btn");
    const searchClose = document.getElementById("close-search-btn");
    const searchModal = document.getElementById("global-search-modal");
    const searchInput = document.getElementById("global-search-input");
    const searchResults = document.getElementById("global-search-results");

    const buildSearchIndex = () => {
      const D = window.AMH_DATA;
      const t = (v) => window.AMH_I18N.t(v);
      const items = [];
      D.services.forEach((s) =>
        items.push({
          type: t({ en: "Service", bn: "সেবা" }),
          title: t(s.title),
          desc: t(s.shortDescription),
          url: "services.html",
          haystack: `${s.title.en} ${s.title.bn} ${s.shortDescription.en} ${s.shortDescription.bn}`.toLowerCase()
        })
      );
      D.departments.forEach((d) =>
        items.push({
          type: t({ en: "Department", bn: "বিভাগ" }),
          title: t(d.name),
          desc: t(d.tagline),
          url: `departments.html#${d.slug}`,
          haystack: `${d.name.en} ${d.name.bn} ${d.tagline.en} ${d.tagline.bn}`.toLowerCase()
        })
      );
      D.diagnosticTests.forEach((dx) =>
        items.push({
          type: t({ en: "Diagnostic", bn: "ডায়াগনস্টিক" }),
          title: t(dx.name),
          desc: t(dx.explanation),
          url: "diagnostics.html",
          haystack: `${dx.name.en} ${dx.name.bn} ${dx.modality.en} ${dx.modality.bn} ${dx.explanation.en}`.toLowerCase()
        })
      );
      return items;
    };

    const renderSearchHits = (query) => {
      if (!searchResults) return;
      const q = (query || "").trim().toLowerCase();
      const index = buildSearchIndex();
      const matches = q ? index.filter((item) => item.haystack.includes(q)) : index.slice(0, 6);

      if (!matches.length) {
        searchResults.innerHTML = `<p style="padding:1.25rem;text-align:center;color:var(--color-muted-grey)">${window.AMH_I18N.t(window.AMH_UI.nav.noResults)}</p>`;
        return;
      }

      searchResults.innerHTML = matches
        .slice(0, 10)
        .map(
          (m) => `
          <a href="${m.url}" class="search-hit">
            <div>
              <div style="font-weight:700;font-size:0.93rem;color:var(--color-deep-teal-dark)">${m.title}</div>
              <div style="font-size:0.8rem;color:var(--color-muted-grey)">${m.desc.slice(0, 95)}</div>
            </div>
            <span class="test-badge">${m.type}</span>
          </a>
        `
        )
        .join("");
    };

    const toggleSearch = (open) => {
      if (!searchModal) return;
      searchModal.classList.toggle("is-open", open);
      searchModal.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open && searchInput) {
        searchInput.value = "";
        renderSearchHits("");
        setTimeout(() => searchInput.focus(), 40);
      }
    };

    if (searchOpen) searchOpen.addEventListener("click", () => toggleSearch(true));
    if (searchClose) searchClose.addEventListener("click", () => toggleSearch(false));
    if (searchModal) {
      searchModal.addEventListener("click", (e) => {
        if (e.target === searchModal) toggleSearch(false);
      });
    }
    if (searchInput) {
      searchInput.addEventListener("input", (e) => renderSearchHits(e.target.value));
    }

    // Keyboard shortcuts (Escape & Ctrl/Cmd+K)
    if (!window.__amhGlobalKeysBound) {
      window.__amhGlobalKeysBound = true;
      document.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          const sm = document.getElementById("global-search-modal");
          if (sm) {
            const isOpen = sm.classList.contains("is-open");
            if (isOpen) {
              document.getElementById("close-search-btn")?.click();
            } else {
              document.getElementById("open-search-btn")?.click();
            }
          }
        } else if (e.key === "Escape") {
          document.getElementById("close-search-btn")?.click();
          document.getElementById("close-mobile-menu")?.click();
        }
      });
    }
  }

  function bindFooterEvents() {
    const topBtn = document.getElementById("back-to-top-btn");
    const header = document.getElementById("site-header");

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (topBtn) topBtn.classList.toggle("is-visible", y > 420);
    };

    if (!window.__amhScrollBound) {
      window.__amhScrollBound = true;
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    onScroll();

    if (topBtn) {
      topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function mountLayout() {
    renderHeader();
    renderFooter();
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.AMH_I18N.init();
    mountLayout();
  });

  window.addEventListener("amh:languagechange", () => {
    mountLayout();
  });
})();
