/* ==========================================================================
   ANU MIZAN MANAGED CARE HOSPITAL SYSTEMS
   Dynamic Page Modules: Services, Departments, Diagnostics, Doctors,
   Facilities, Gallery + Accessible Lightbox & FAQs
   ========================================================================== */

(function () {
  const t = (v) => window.AMH_I18N.t(v);
  const I = () => window.AMH_ICONS;
  const D = () => window.AMH_DATA;
  const C = () => window.AMH_UI.common;

  // ---------- 1. HOMEPAGE SERVICES PREVIEW ----------
  function renderHomeServices() {
    const el = document.getElementById("home-services-grid");
    if (!el) return;
    el.innerHTML = D()
      .services.slice(0, 6)
      .map(
        (s, idx) => `
      <article class="card card--interactive reveal reveal-delay-${(idx % 3) + 1}">
        <span class="icon-badge">${I()[s.icon] || I().activity}</span>
        <h3 class="card__title">${t(s.title)}</h3>
        <p class="card__desc">${t(s.shortDescription)}</p>
        <div class="card__meta">
          <span>${t(s.availability)}</span>
          <a href="services.html" class="card__link">
            <span>${t(C().learnMore)}</span>
            ${I().arrowRight}
          </a>
        </div>
      </article>
    `
      )
      .join("");
  }

  // ---------- 2. HOMEPAGE DEPARTMENTS PREVIEW ----------
  function renderHomeDepartments() {
    const el = document.getElementById("home-departments-grid");
    if (!el) return;
    el.innerHTML = D()
      .departments.map(
        (dept, idx) => `
      <article class="card card--interactive reveal reveal-delay-${(idx % 3) + 1}">
        <span class="icon-badge">${I()[dept.icon] || I().stethoscope}</span>
        <h3 class="card__title">${t(dept.name)}</h3>
        <p class="card__desc">${t(dept.tagline)}</p>
        <div class="card__meta">
          <span>${dept.services.length} ${t({ en: "key services", bn: "প্রধান সেবা" })}</span>
          <a href="departments.html#${dept.slug}" class="card__link">
            <span>${t(C().learnMore)}</span>
            ${I().arrowRight}
          </a>
        </div>
      </article>
    `
      )
      .join("");
  }

  // ---------- 3. FULL SERVICES PAGE (FILTER + SEARCH) ----------
  function renderServicesPage() {
    const grid = document.getElementById("services-directory-grid");
    if (!grid) return;

    const filterBtns = document.querySelectorAll("[data-service-filter]");
    const searchEl = document.getElementById("services-search-input");
    let activeCat = "all";
    let query = "";

    const draw = () => {
      const items = D().services.filter((s) => {
        const catOk = activeCat === "all" || s.category === activeCat;
        const text = `${s.title.en} ${s.title.bn} ${s.shortDescription.en} ${s.shortDescription.bn}`.toLowerCase();
        const qOk = !query || text.includes(query);
        return catOk && qOk;
      });

      if (!items.length) {
        grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center"><p style="margin:0">${t(window.AMH_UI.nav.noResults)}</p></div>`;
        return;
      }

      grid.innerHTML = items
        .map(
          (s) => `
        <article class="card card--interactive">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem">
            <span class="icon-badge">${I()[s.icon] || I().activity}</span>
            <span class="test-badge">${t(C()[s.category] || { en: s.category, bn: s.category })}</span>
          </div>
          <h3 class="card__title">${t(s.title)}</h3>
          <p class="card__desc">${t(s.shortDescription)}</p>
          <ul class="check-list" style="margin-bottom:1.25rem">
            ${s.highlights.map((h) => `<li>${I().check}<span>${t(h)}</span></li>`).join("")}
          </ul>
          <div class="card__meta">
            <span>${t(s.availability)}</span>
            <a href="appointment.html" class="card__link">
              <span>${t(window.AMH_UI.nav.appointment)}</span>
              ${I().arrowRight}
            </a>
          </div>
        </article>
      `
        )
        .join("");
    };

    filterBtns.forEach((btn) => {
      btn.onclick = () => {
        activeCat = btn.getAttribute("data-service-filter") || "all";
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        draw();
      };
    });

    if (searchEl) {
      searchEl.oninput = (e) => {
        query = e.target.value.trim().toLowerCase();
        draw();
      };
    }

    draw();
  }

  // ---------- 4. DEPARTMENTS EXPLORER ----------
  function renderDepartmentsPage() {
    const sidebar = document.getElementById("dept-sidebar");
    const panel = document.getElementById("dept-panel");
    if (!sidebar || !panel) return;

    const depts = D().departments;
    const hash = window.location.hash.replace("#", "");
    let selectedSlug = depts.some((d) => d.slug === hash) ? hash : depts[0].slug;

    const draw = () => {
      sidebar.innerHTML = depts
        .map(
          (d) => `
        <button type="button" class="dept-tab ${d.slug === selectedSlug ? "is-active" : ""}" data-dept-slug="${d.slug}" role="tab" aria-selected="${d.slug === selectedSlug}">
          ${I()[d.icon] || I().stethoscope}
          <span>${t(d.name)}</span>
        </button>
      `
        )
        .join("");

      const active = depts.find((d) => d.slug === selectedSlug) || depts[0];
      const H = D().hospital;

      panel.innerHTML = `
        <div class="dept-panel" role="tabpanel">
          <div class="split-editorial" style="gap:2rem;margin-bottom:2rem">
            <div>
              <span class="eyebrow">${t({ en: "Hospital Department", bn: "হাসপাতাল বিভাগ" })}</span>
              <h2 class="section-title" style="margin-bottom:0.7rem">${t(active.name)}</h2>
              <p style="font-size:1.02rem;color:var(--color-deep-teal);font-weight:600;margin-bottom:0.9rem">${t(active.tagline)}</p>
              <p>${t(active.overview)}</p>
            </div>
            <div style="border-radius:var(--radius-xl);overflow:hidden;border:1px solid var(--color-border);aspect-ratio:4/3;box-shadow:var(--shadow-sm)">
              <img src="${active.photo}" alt="${t(active.name)} - ${t(H.name)}" style="width:100%;height:100%;object-fit:cover" loading="lazy" />
            </div>
          </div>

          <div class="grid-2" style="margin-bottom:1.75rem">
            <div style="background:var(--color-off-white);padding:1.35rem;border-radius:var(--radius-lg);border:1px solid var(--color-light-grey)">
              <h3 style="font-size:1rem;margin-bottom:0.85rem">${t({ en: "Available Services", bn: "উপলব্ধ সেবাসমূহ" })}</h3>
              <ul class="check-list">
                ${active.services.map((item) => `<li>${I().check}<span>${t(item)}</span></li>`).join("")}
              </ul>
            </div>
            <div style="background:var(--color-off-white);padding:1.35rem;border-radius:var(--radius-lg);border:1px solid var(--color-light-grey)">
              <h3 style="font-size:1rem;margin-bottom:0.85rem">${t({ en: "Diagnostic & Clinical Support", bn: "ডায়াগনস্টিক ও ক্লিনিক্যাল সহায়তা" })}</h3>
              <ul class="check-list">
                ${active.diagnostics.map((item) => `<li>${I().check}<span>${t(item)}</span></li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="notice-box" style="margin-bottom:1.5rem">
            ${I().info}
            <span>${t(active.consultationNote)}</span>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.85rem">
            <a href="appointment.html" class="btn btn--primary">${I().calendar}<span>${t(C().requestAppointment)}</span></a>
            <a href="tel:${H.phones.primaryRaw}" class="btn btn--secondary">${I().phone}<span>${H.phones.primary}</span></a>
          </div>
        </div>
      `;

      sidebar.querySelectorAll("[data-dept-slug]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedSlug = btn.getAttribute("data-dept-slug");
          history.replaceState(null, "", `#${selectedSlug}`);
          draw();
        });
      });
    };

    draw();
  }

  // ---------- 5. DIAGNOSTICS SEARCHABLE DIRECTORY ----------
  function renderDiagnosticsPage() {
    const grid = document.getElementById("diagnostics-grid");
    if (!grid) return;

    const filterBtns = document.querySelectorAll("[data-dx-filter]");
    const searchEl = document.getElementById("diagnostics-search-input");
    let activeCat = "all";
    let query = "";

    const draw = () => {
      const items = D().diagnosticTests.filter((dx) => {
        const catOk = activeCat === "all" || dx.category === activeCat;
        const hay = `${dx.name.en} ${dx.name.bn} ${dx.modality.en} ${dx.modality.bn} ${dx.explanation.en} ${dx.explanation.bn}`.toLowerCase();
        return catOk && (!query || hay.includes(query));
      });

      if (!items.length) {
        grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center"><p style="margin:0">${t(window.AMH_UI.nav.noResults)}</p></div>`;
        return;
      }

      grid.innerHTML = items
        .map(
          (dx) => `
        <article class="test-card">
          <div class="test-card__top">
            <h3 style="font-size:1.06rem;font-weight:700;color:var(--color-deep-teal-dark)">${t(dx.name)}</h3>
            <span class="test-badge">${t(dx.modality)}</span>
          </div>
          <p style="font-size:0.9rem;margin:0">${t(dx.explanation)}</p>
          <div class="test-specs">
            <div class="test-spec-row"><span>${t(C().sampleLabel)}</span><span>${t(dx.sample)}</span></div>
            <div class="test-spec-row"><span>${t(C().prepLabel)}</span><span>${t(dx.preparation)}</span></div>
            <div class="test-spec-row"><span>${t(C().priceLabel)}</span><span>${t(dx.price)}</span></div>
            <div class="test-spec-row"><span>${t(C().reportLabel)}</span><span>${t(dx.delivery)}</span></div>
          </div>
        </article>
      `
        )
        .join("");
    };

    filterBtns.forEach((btn) => {
      btn.onclick = () => {
        activeCat = btn.getAttribute("data-dx-filter") || "all";
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        draw();
      };
    });

    if (searchEl) {
      searchEl.oninput = (e) => {
        query = e.target.value.trim().toLowerCase();
        draw();
      };
    }

    draw();
  }

  // ---------- 6. DOCTORS DIRECTORY (STRICT NO-HUMAN EMBLEMS) ----------
  function renderDoctorsPage() {
    const grid = document.getElementById("doctors-directory-grid");
    if (!grid) return;

    const filterBtns = document.querySelectorAll("[data-doc-filter]");
    let activeDept = "all";
    const H = D().hospital;

    const draw = () => {
      const slots = D().doctorSlots.filter((s) => activeDept === "all" || s.departmentSlug === activeDept);
      grid.innerHTML = slots
        .map(
          (slot) => `
        <article class="card card--interactive">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem">
            <span class="icon-badge icon-badge--deep">${I()[slot.icon] || I().stethoscope}</span>
            <span class="test-badge">${t({ en: "Roster Updating", bn: "তালিকা হালনাগাদ হচ্ছে" })}</span>
          </div>
          <h3 class="card__title">${t(slot.specialty)}</h3>
          <p style="font-size:0.86rem;font-weight:600;color:var(--color-medical-teal);margin-bottom:0.65rem">${t(slot.designation)}</p>
          <p class="card__desc" style="font-size:0.9rem">${t(slot.statusNote)} ${t(slot.scheduleNote)}</p>
          <div class="card__meta">
            <a href="tel:${H.phones.primaryRaw}" class="card__link">${I().phone}<span>${H.phones.primary}</span></a>
            <a href="appointment.html" class="card__link"><span>${t(window.AMH_UI.nav.appointment)}</span>${I().arrowRight}</a>
          </div>
        </article>
      `
        )
        .join("");
    };

    filterBtns.forEach((btn) => {
      btn.onclick = () => {
        activeDept = btn.getAttribute("data-doc-filter") || "all";
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        draw();
      };
    });

    draw();
  }

  // ---------- 7. FACILITIES SHOWCASE ----------
  function renderFacilitiesPage() {
    const grid = document.getElementById("facilities-grid");
    if (!grid) return;

    grid.innerHTML = D()
      .facilities.map(
        (f) => `
      <article class="photo-card">
        <div class="photo-card__media">
          <img src="${f.image}" alt="${t(f.title)}" loading="lazy" />
        </div>
        <div class="photo-card__body">
          <span class="photo-card__tag">${t(f.tag)}</span>
          <h3 style="font-size:1.14rem;margin-bottom:0.55rem">${t(f.title)}</h3>
          <p style="font-size:0.92rem;margin-bottom:1rem">${t(f.description)}</p>
          <ul class="check-list">
            ${f.points.map((p) => `<li>${I().check}<span>${t(p)}</span></li>`).join("")}
          </ul>
        </div>
      </article>
    `
      )
      .join("");
  }

  // ---------- 8. GALLERY & ACCESSIBLE LIGHTBOX ----------
  let lightboxPhotos = [];
  let lightboxIndex = 0;

  function ensureLightbox() {
    if (document.getElementById("amh-lightbox")) return;
    const div = document.createElement("div");
    div.className = "lightbox";
    div.id = "amh-lightbox";
    div.setAttribute("role", "dialog");
    div.setAttribute("aria-modal", "true");
    div.setAttribute("aria-label", "Hospital Image Preview");
    div.setAttribute("aria-hidden", "true");
    div.innerHTML = `
      <div class="lightbox__dialog">
        <div class="lightbox__stage">
          <img id="lb-img" src="" alt="" />
        </div>
        <div class="lightbox__bar">
          <div>
            <div id="lb-title" style="font-weight:700;font-size:1rem"></div>
            <div id="lb-caption" style="font-size:0.84rem;color:rgba(255,255,255,0.78)"></div>
          </div>
          <div style="display:flex;gap:0.5rem;flex-shrink:0">
            <button type="button" class="lightbox__nav-btn" id="lb-prev" aria-label="Previous photo">${I().arrowLeft}</button>
            <button type="button" class="lightbox__nav-btn" id="lb-next" aria-label="Next photo">${I().arrowRight}</button>
            <button type="button" class="lightbox__nav-btn" id="lb-close" aria-label="Close preview">${I().close}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(div);

    const close = () => {
      div.classList.remove("is-open");
      div.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    const show = (idx) => {
      if (!lightboxPhotos.length) return;
      lightboxIndex = (idx + lightboxPhotos.length) % lightboxPhotos.length;
      const p = lightboxPhotos[lightboxIndex];
      document.getElementById("lb-img").src = p.src;
      document.getElementById("lb-img").alt = t(p.alt);
      document.getElementById("lb-title").textContent = t(p.title);
      document.getElementById("lb-caption").textContent = t(p.caption);
    };

    document.getElementById("lb-close").onclick = close;
    document.getElementById("lb-prev").onclick = () => show(lightboxIndex - 1);
    document.getElementById("lb-next").onclick = () => show(lightboxIndex + 1);
    div.addEventListener("click", (e) => {
      if (e.target === div) close();
    });
    document.addEventListener("keydown", (e) => {
      if (!div.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(lightboxIndex - 1);
      if (e.key === "ArrowRight") show(lightboxIndex + 1);
    });

    window.__amhOpenLightbox = (photos, startIdx) => {
      lightboxPhotos = photos;
      show(startIdx);
      div.classList.add("is-open");
      div.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      document.getElementById("lb-close").focus();
    };
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;
    ensureLightbox();

    const isPreview = grid.getAttribute("data-preview") === "true";
    const filterBtns = document.querySelectorAll("[data-gallery-filter]");
    let activeCat = "all";

    const draw = () => {
      const photos = D().photos.filter((p) => activeCat === "all" || p.category === activeCat);
      const list = isPreview ? photos.slice(0, 6) : photos;

      grid.innerHTML = list
        .map(
          (p, i) => `
        <button type="button" class="gallery-tile" data-lb-index="${i}" aria-label="${t(p.title)}">
          <div class="gallery-tile__img-wrap">
            <img src="${p.src}" alt="${t(p.alt)}" loading="lazy" />
          </div>
          <div class="gallery-tile__caption">
            <div class="gallery-tile__title">${t(p.title)}</div>
            <div class="gallery-tile__sub">${t(p.caption)}</div>
          </div>
        </button>
      `
        )
        .join("");

      grid.querySelectorAll("[data-lb-index]").forEach((tile) => {
        tile.addEventListener("click", () => {
          const idx = parseInt(tile.getAttribute("data-lb-index") || "0", 10);
          window.__amhOpenLightbox(list, idx);
        });
      });
    };

    filterBtns.forEach((btn) => {
      btn.onclick = () => {
        activeCat = btn.getAttribute("data-gallery-filter") || "all";
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        draw();
      };
    });

    draw();
  }

  // Hero thumbnail interactive switcher
  function initHeroMediaSwitcher() {
    const mainImg = document.getElementById("hero-main-img");
    const mainTitle = document.getElementById("hero-main-title");
    const mainSub = document.getElementById("hero-main-sub");
    const thumbs = document.querySelectorAll("[data-hero-photo]");
    if (!mainImg || !thumbs.length) return;

    thumbs.forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute("data-hero-photo");
        const photo = D().photos.find((p) => p.id === id);
        if (!photo) return;
        mainImg.src = photo.src;
        mainImg.alt = t(photo.alt);
        if (mainTitle) mainTitle.textContent = t(photo.title);
        if (mainSub) mainSub.textContent = t(photo.caption);
      };
    });
  }

  // ---------- 9. FAQ ACCORDION ----------
  function renderFaqs() {
    const mount = document.getElementById("faq-accordion");
    if (!mount) return;

    mount.innerHTML = D()
      .faqs.map(
        (faq, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${t(faq.question)}</span>
          ${I().chevronDown}
        </button>
        <div class="faq-panel">
          <div class="faq-panel__inner">
            <div class="faq-panel__body">${t(faq.answer)}</div>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    mount.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".faq-item");
        const isOpen = item.classList.contains("is-open");
        mount.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("is-open");
          other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function renderAllDynamic() {
    renderHomeServices();
    renderHomeDepartments();
    renderServicesPage();
    renderDepartmentsPage();
    renderDiagnosticsPage();
    renderDoctorsPage();
    renderFacilitiesPage();
    renderGallery();
    renderFaqs();
    initHeroMediaSwitcher();
    if (window.AMH_MOTION) window.AMH_MOTION.initReveals();
  }

  document.addEventListener("DOMContentLoaded", renderAllDynamic);
  window.addEventListener("amh:languagechange", renderAllDynamic);
})();
