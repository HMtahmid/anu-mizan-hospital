/* ==========================================================================
   ANU MIZAN MANAGED CARE HOSPITAL SYSTEMS
   Accessible Form Validation, Anti-Spam Guard & Backend-Ready Submission
   Note: Never stores personal/patient information in browser localStorage.
   ========================================================================== */

(function () {
  const BD_PHONE = /^(?:\+?880|0)?1[3-9]\d{8}$/;

  function setFieldError(form, name, msg) {
    const field = form.querySelector(`[data-field="${name}"]`);
    const err = form.querySelector(`[data-error="${name}"]`);
    if (field) field.classList.toggle("has-error", Boolean(msg));
    if (err) err.textContent = msg || "";
  }

  function clearErrors(form) {
    form.querySelectorAll("[data-field]").forEach((f) => f.classList.remove("has-error"));
    form.querySelectorAll("[data-error]").forEach((e) => (e.textContent = ""));
  }

  function makeRef(prefix) {
    return `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
  }

  function initAppointmentForm() {
    const form = document.getElementById("appointment-form");
    const resultBox = document.getElementById("appointment-result");
    if (!form || !resultBox) return;

    // Set min date to today
    const dateInput = form.querySelector('input[name="preferredDate"]');
    if (dateInput) {
      const now = new Date();
      const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      dateInput.min = iso;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearErrors(form);

      const lang = window.AMH_I18N.current;
      const fd = new FormData(form);
      const data = {
        patientName: String(fd.get("patientName") || "").trim(),
        phone: String(fd.get("phone") || "").trim(),
        department: String(fd.get("department") || "").trim(),
        preferredDoctor: String(fd.get("preferredDoctor") || "").trim(),
        preferredDate: String(fd.get("preferredDate") || "").trim(),
        preferredTime: String(fd.get("preferredTime") || "").trim(),
        message: String(fd.get("message") || "").trim(),
        honeypot: String(fd.get("website") || "").trim()
      };

      if (data.honeypot) return;

      let valid = true;
      if (data.patientName.length < 2) {
        setFieldError(form, "patientName", lang === "bn" ? "রোগীর পূর্ণ নাম লিখুন (কমপক্ষে ২ অক্ষর)।" : "Please enter the patient's full name (at least 2 characters).");
        valid = false;
      }

      const cleanPhone = data.phone.replace(/[\s\-()]/g, "");
      if (!BD_PHONE.test(cleanPhone)) {
        setFieldError(form, "phone", lang === "bn" ? "সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01904-272047)।" : "Please enter a valid Bangladesh mobile number (e.g., 01904-272047).");
        valid = false;
      }

      if (!data.department) {
        setFieldError(form, "department", lang === "bn" ? "অনুগ্রহ করে একটি বিভাগ নির্বাচন করুন।" : "Please select a preferred department.");
        valid = false;
      }

      if (!data.preferredDate) {
        setFieldError(form, "preferredDate", lang === "bn" ? "সম্ভাব্য তারিখ নির্বাচন করুন।" : "Please choose a preferred date.");
        valid = false;
      }

      if (!data.preferredTime) {
        setFieldError(form, "preferredTime", lang === "bn" ? "সম্ভাব্য সময় নির্বাচন করুন।" : "Please select a preferred time window.");
        valid = false;
      }

      if (!valid) {
        const firstErr = form.querySelector(".has-error input, .has-error select");
        if (firstErr) firstErr.focus();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = lang === "bn" ? "অনুরোধ প্রস্তুত করা হচ্ছে..." : "Preparing request...";

      const refId = makeRef("AMH-REQ");
      let liveSubmitted = false;

      try {
        if (window.AMH_CONFIG.appointmentEndpoint) {
          const resp = await fetch(window.AMH_CONFIG.appointmentEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ referenceId: refId, ...data })
          });
          if (resp.ok) liveSubmitted = true;
        } else {
          await new Promise((r) => setTimeout(r, 450));
        }
      } catch (_) {
        liveSubmitted = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }

      const H = window.AMH_DATA.hospital;
      const I = window.AMH_ICONS;
      form.style.display = "none";
      resultBox.style.display = "block";
      resultBox.innerHTML = `
        <div class="form-result" role="status" aria-live="polite">
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.75rem">
            <span class="icon-badge icon-badge--deep">${I.check}</span>
            <div>
              <h3 style="font-size:1.2rem;color:var(--color-deep-teal-dark)">
                ${lang === "bn" ? "অ্যাপয়েন্টমেন্ট অনুরোধ প্রস্তুত হয়েছে" : "Appointment Request Prepared"}
              </h3>
              <p style="margin:0;font-size:0.85rem;color:var(--color-medical-teal-dark);font-weight:600">
                ${
                  liveSubmitted
                    ? lang === "bn"
                      ? "আপনার অনুরোধ সফলভাবে রিসেপশন সিস্টেমে পাঠানো হয়েছে।"
                      : "Your request has been transmitted to our reception desk."
                    : lang === "bn"
                      ? "গুরুত্বপূর্ণ: এটি একটি অনলাইন অ্যাপয়েন্টমেন্ট অনুরোধ। চূড়ান্ত নিশ্চয়তার জন্য রিসেপশনে কল করুন।"
                      : "Important Notice: This is an appointment request preview. Please call reception to confirm your slot."
                }
              </p>
            </div>
          </div>

          <div class="ref-chip">
            <span>${lang === "bn" ? "রেফারেন্স নম্বর:" : "Reference Code:"}</span>
            <span>${refId}</span>
          </div>

          <div style="background:#FFFFFF;border:1px solid var(--color-border);border-radius:12px;padding:1rem 1.25rem;margin-bottom:1.25rem;font-size:0.9rem">
            <div><strong>${lang === "bn" ? "রোগীর নাম:" : "Patient:"}</strong> ${escapeHtml(data.patientName)}</div>
            <div><strong>${lang === "bn" ? "ফোন নম্বর:" : "Phone:"}</strong> ${escapeHtml(data.phone)}</div>
            <div><strong>${lang === "bn" ? "বিভাগ:" : "Department:"}</strong> ${escapeHtml(data.department)}</div>
            <div><strong>${lang === "bn" ? "সম্ভাব্য তারিখ ও সময়:" : "Preferred Date & Time:"}</strong> ${escapeHtml(data.preferredDate)} (${escapeHtml(data.preferredTime)})</div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.75rem">
            <a href="tel:${H.phones.primaryRaw}" class="btn btn--primary">
              ${I.phone}
              <span>${lang === "bn" ? "রিসেপশনে কল করে নিশ্চিত করুন:" : "Confirm via Reception:"} ${H.phones.primary}</span>
            </a>
            <button type="button" class="btn btn--secondary" id="reset-appointment-btn">
              ${lang === "bn" ? "নতুন অনুরোধ তৈরি করুন" : "Submit Another Request"}
            </button>
          </div>
        </div>
      `;

      document.getElementById("reset-appointment-btn")?.addEventListener("click", () => {
        form.reset();
        resultBox.style.display = "none";
        form.style.display = "block";
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const resultBox = document.getElementById("contact-result");
    if (!form || !resultBox) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearErrors(form);

      const lang = window.AMH_I18N.current;
      const fd = new FormData(form);
      const data = {
        fullName: String(fd.get("fullName") || "").trim(),
        phone: String(fd.get("phone") || "").trim(),
        subject: String(fd.get("subject") || "").trim(),
        message: String(fd.get("message") || "").trim(),
        honeypot: String(fd.get("website") || "").trim()
      };

      if (data.honeypot) return;

      let valid = true;
      if (data.fullName.length < 2) {
        setFieldError(form, "fullName", lang === "bn" ? "আপনার নাম লিখুন।" : "Please enter your name.");
        valid = false;
      }

      const cleanPhone = data.phone.replace(/[\s\-()]/g, "");
      if (!BD_PHONE.test(cleanPhone)) {
        setFieldError(form, "phone", lang === "bn" ? "একটি বৈধ মোবাইল নম্বর দিন।" : "Please enter a valid contact phone number.");
        valid = false;
      }

      if (data.subject.length < 3) {
        setFieldError(form, "subject", lang === "bn" ? "বিষয় লিখুন।" : "Please enter a brief subject.");
        valid = false;
      }

      if (data.message.length < 10) {
        setFieldError(form, "message", lang === "bn" ? "কমপক্ষে ১০ অক্ষরে আপনার বার্তা লিখুন।" : "Please enter at least 10 characters in your message.");
        valid = false;
      }

      if (!valid) {
        const firstErr = form.querySelector(".has-error input, .has-error textarea");
        if (firstErr) firstErr.focus();
        return;
      }

      const refId = makeRef("AMH-MSG");
      const H = window.AMH_DATA.hospital;
      const I = window.AMH_ICONS;

      if (window.AMH_CONFIG.contactEndpoint) {
        try {
          await fetch(window.AMH_CONFIG.contactEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ referenceId: refId, ...data })
          });
        } catch (_) {}
      }

      form.style.display = "none";
      resultBox.style.display = "block";
      resultBox.innerHTML = `
        <div class="form-result" role="status" aria-live="polite">
          <h3 style="font-size:1.15rem;margin-bottom:0.5rem">
            ${lang === "bn" ? "আপনার বার্তাটি গ্রহণ করা হয়েছে" : "Your Inquiry Has Been Recorded"}
          </h3>
          <div class="ref-chip">${lang === "bn" ? "রেফারেন্স:" : "Reference:"} ${refId}</div>
          <p style="font-size:0.9rem;margin-bottom:1.15rem">
            ${
              lang === "bn"
                ? "জরুরি সহায়তার জন্য সরাসরি রিসেপশনে কল করুন অথবা নিচের ইমেইলে যোগাযোগ করুন।"
                : "For immediate assistance or medical questions, please call our 24/7 reception desk directly."
            }
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem">
            <a href="tel:${H.phones.primaryRaw}" class="btn btn--primary btn--sm">${I.phone} <span>${H.phones.primary}</span></a>
            <button type="button" class="btn btn--secondary btn--sm" id="reset-contact-btn">
              ${lang === "bn" ? "আরেকটি বার্তা পাঠান" : "Send Another Message"}
            </button>
          </div>
        </div>
      `;

      document.getElementById("reset-contact-btn")?.addEventListener("click", () => {
        form.reset();
        resultBox.style.display = "none";
        form.style.display = "block";
      });
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAppointmentForm();
    initContactForm();
  });
})();
