/* =====================================================================
   main.js — builds the page from CONFIG (js/config.js) and adds the
   small interactive bits: mobile menu, day tabs, FAQ, form, animations.
   No gym details should ever be typed in this file.
   ===================================================================== */

(function () {
  "use strict";

  const C = CONFIG;
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const DAY_NAMES = {
    Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday",
    Fri: "Friday", Sat: "Saturday", Sun: "Sunday",
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Small helpers ---------- */

  // Escape text before putting it inside HTML strings, so an apostrophe
  // or "<" in config.js can't break the markup.
  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Shortcuts for finding elements by their data-* hook.
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // Replaces {gym}, {plan} etc. in message templates.
  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
  }

  function waLink(number, message) {
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }

  // Indian number formatting: 14999 -> "14,999"
  function rupees(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  // Real photo if a path is set in config, otherwise a labelled gradient
  // placeholder so the layout still looks finished.
  function media(image, alt, label, position) {
    if (image) {
      const pos = position ? ` style="object-position:${esc(position)}"` : "";
      return `<img src="${esc(image)}" alt="${esc(alt)}"${pos} loading="lazy" decoding="async" />`;
    }
    return `<div class="placeholder" role="img" aria-label="${esc(alt)} (photo coming soon)">
              <span class="placeholder__label">${esc(label)}</span>
            </div>`;
  }

  /* ---------- Theme & meta ---------- */

  function applyTheme() {
    const root = document.documentElement.style;
    root.setProperty("--accent", C.theme.accent);
    root.setProperty("--accent-strong", C.theme.accentStrong);
    root.setProperty("--bg", C.theme.background);
    root.setProperty("--surface", C.theme.surface);

    document.title = C.gym.pageTitle || (C.gym.name + " | " + C.gym.tagline);
    $('meta[name="description"]').setAttribute("content", C.gym.metaDescription);
    $('meta[name="theme-color"]').setAttribute("content", C.theme.background);
  }

  /* ---------- Section renderers ---------- */

  function renderLogo() {
    const [first, second] = C.gym.logoText;
    const html = `<span class="logo__mark" aria-hidden="true">${esc(first.charAt(0))}</span>
                  <span>${esc(first)} <span class="logo__accent">${esc(second || "")}</span></span>`;
    $$("[data-logo]").forEach((el) => {
      el.innerHTML = html;
      el.setAttribute("aria-label", C.gym.name + " home");
    });
  }

  function renderHero() {
    const h = C.hero;
    $("[data-hero-eyebrow]").textContent = h.eyebrow;
    $("[data-hero-title]").innerHTML = h.headline
      .map((line) => `<span${line.highlight ? ' class="is-accent"' : ""}>${esc(line.text)}</span>`)
      .join("");
    $("[data-hero-sub]").textContent = h.subtext;
    $("[data-hero-primary]").textContent = h.primaryButton;
    $("[data-hero-secondary]").textContent = h.secondaryButton;

    if (h.image) {
      const bg = $("[data-hero-bg]");
      bg.style.backgroundImage = `url("${h.image}")`;
      if (h.imagePosition) bg.style.backgroundPosition = h.imagePosition;
      bg.classList.add("has-image");
    }
  }

  function renderStats() {
    $("[data-stats]").innerHTML = C.stats
      .map(
        (s) => `<div class="stat">
          <div class="stat__value"><span data-count="${Number(s.value)}">${esc(s.value)}</span>${esc(s.suffix)}</div>
          <div class="stat__label">${esc(s.label)}</div>
        </div>`
      )
      .join("");
  }

  function renderPlans() {
    $("[data-plans]").innerHTML = C.plans
      .map((p) => {
        const message = fill(C.messages.plan, { gym: C.gym.name, plan: `${p.name} (${rupees(p.price)} ${p.period})` });
        return `<article class="card plan reveal${p.popular ? " plan--popular" : ""}">
          ${p.popular ? '<span class="plan__badge">Most popular</span>' : ""}
          <h3 class="plan__name">${esc(p.name)}</h3>
          <p class="plan__price">
            <span class="plan__amount">${rupees(p.price)}</span>
            <span class="plan__period">${esc(p.period)}</span>
          </p>
          <p class="plan__note">${esc(p.note)}</p>
          <ul class="plan__features">
            ${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}
          </ul>
          <a class="btn ${p.popular ? "btn--primary" : "btn--ghost"} btn--block"
             href="${waLink(C.contact.whatsapp, message)}" target="_blank" rel="noopener">
             Choose ${esc(p.name)}
          </a>
        </article>`;
      })
      .join("");
  }

  /* Timetable: accessible tabs (arrow keys move between days) */
  function renderTimetable() {
    const tabList = $("[data-day-tabs]");
    const panel = $("[data-day-panel]");

    // Open on today's day so visitors see what's on right now.
    const todayIndex = (new Date().getDay() + 6) % 7; // JS: 0 = Sunday
    let current = DAYS[todayIndex];

    tabList.innerHTML = DAYS.map(
      (d) => `<button class="tab" role="tab" id="tab-${d}" aria-controls="dayPanel"
                 aria-selected="false" tabindex="-1" data-day="${d}">
                 <span aria-hidden="true">${d}</span><span class="sr-only">${DAY_NAMES[d]}</span>
              </button>`
    ).join("");

    function show(day, focus) {
      current = day;
      tabList.querySelectorAll(".tab").forEach((t) => {
        const active = t.dataset.day === day;
        t.setAttribute("aria-selected", active);
        t.tabIndex = active ? 0 : -1;
        if (active && focus) t.focus();
      });
      panel.setAttribute("aria-labelledby", "tab-" + day);

      const classes = C.timetable[day] || [];
      panel.innerHTML = classes.length
        ? classes
            .map(
              (c, i) => `<div class="class-row" style="animation-delay:${i * 50}ms">
                <span class="class-row__time">${esc(c.time)}</span>
                <span class="class-row__name">${esc(c.name)}</span>
                <span class="class-row__meta">${esc(c.duration)} · with ${esc(c.trainer)}</span>
              </div>`
            )
            .join("")
        : `<p class="empty-day">No classes on ${DAY_NAMES[day]}. Open gym hours apply.</p>`;
    }

    tabList.addEventListener("click", (e) => {
      const tab = e.target.closest(".tab");
      if (tab) show(tab.dataset.day);
    });

    tabList.addEventListener("keydown", (e) => {
      let i = DAYS.indexOf(current);
      if (e.key === "ArrowRight") i = (i + 1) % DAYS.length;
      else if (e.key === "ArrowLeft") i = (i - 1 + DAYS.length) % DAYS.length;
      else if (e.key === "Home") i = 0;
      else if (e.key === "End") i = DAYS.length - 1;
      else return;
      e.preventDefault();
      show(DAYS[i], true);
    });

    show(current);
  }

  function renderTrainers() {
    $("[data-trainers]").innerHTML = C.trainers
      .map(
        (t) => `<article class="card trainer reveal">
          <div class="media">${media(t.image, t.imageAlt || `${t.name}, ${t.role}`, "Trainer photo", t.imagePosition)}</div>
          <div class="trainer__body">
            <h3 class="trainer__name">${esc(t.name)}</h3>
            <p class="trainer__role">${esc(t.role)}</p>
            <p class="trainer__bio">${esc(t.bio)}</p>
            <ul class="tags" aria-label="Specialties">
              ${t.specialties.map((s) => `<li>${esc(s)}</li>`).join("")}
            </ul>
          </div>
        </article>`
      )
      .join("");
  }

  function renderGallery() {
    $("[data-gallery]").innerHTML = C.gallery
      .map(
        (g) => `<figure class="media gallery__item reveal">${media(g.image, g.alt, g.label, g.position)}</figure>`
      )
      .join("");
  }

  function renderTestimonials() {
    $("[data-testimonials]").innerHTML = C.testimonials
      .map((t) => {
        const initials = t.name.split(" ").map((w) => w.charAt(0)).join("").slice(0, 2);
        return `<figure class="card testimonial reveal">
          <div class="testimonial__stars" aria-hidden="true">★★★★★</div>
          <blockquote>“${esc(t.quote)}”</blockquote>
          <figcaption>
            <span class="avatar" aria-hidden="true">${esc(initials)}</span>
            <span>
              <span class="testimonial__name">${esc(t.name)}</span><br />
              <span class="testimonial__detail">${esc(t.detail)}</span>
            </span>
          </figcaption>
        </figure>`;
      })
      .join("");
  }

  function renderFaq() {
    $("[data-faq]").innerHTML = C.faqs
      .map(
        (f, i) => `<div class="faq__item">
          <h3>
            <button class="faq__q" id="faq-q-${i}" aria-expanded="false" aria-controls="faq-a-${i}">
              <span>${esc(f.q)}</span><span class="faq__icon" aria-hidden="true"></span>
            </button>
          </h3>
          <div class="faq__a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
            <div><p>${esc(f.a)}</p></div>
          </div>
        </div>`
      )
      .join("");

    $("[data-faq]").addEventListener("click", (e) => {
      const btn = e.target.closest(".faq__q");
      if (!btn) return;
      const item = btn.closest(".faq__item");
      const open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open);
    });
  }

  function renderVisit() {
    $("[data-address]").innerHTML =
      `<strong>${esc(C.gym.name)}</strong><br />` + C.contact.addressLines.map(esc).join("<br />");
    $("[data-maps-link]").href = C.contact.mapsUrl;

    // Highlight today's row. Matches day names inside ranges like "Monday – Friday".
    const today = new Date().getDay(); // 0 = Sunday
    $("[data-hours]").innerHTML = C.hours
      .map((h) => {
        const isToday = dayInRange(h.days, today);
        return `<div class="hours__row${isToday ? " is-today" : ""}">
          <dt>${esc(h.days)}${isToday ? " (today)" : ""}</dt><dd>${esc(h.time)}</dd>
        </div>`;
      })
      .join("");
  }

  // "Monday – Friday" or "Sunday" -> is `day` (0-6, 0 = Sunday) included?
  function dayInRange(text, day) {
    const order = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const found = order.filter((d) => text.toLowerCase().includes(d)).map((d) => order.indexOf(d));
    if (found.length === 0) return false;
    if (found.length === 1) return found[0] === day;
    // Range: take first and last mentioned day in the order they appear in the text.
    const parts = text.toLowerCase().split(/[–-]|to/).map((p) => order.findIndex((d) => p.includes(d)));
    const start = parts[0];
    const end = parts[parts.length - 1];
    if (start < 0 || end < 0) return found.includes(day);
    return start <= end ? day >= start && day <= end : day >= start || day <= end;
  }

  function renderFooter() {
    $("[data-tagline]").textContent = C.gym.tagline;

    const ct = C.contact;
    $("[data-footer-contact]").innerHTML = `
      <li><a href="${waLink(ct.whatsapp, fill(C.messages.general, { gym: C.gym.name }))}" target="_blank" rel="noopener">WhatsApp: ${esc(ct.phoneDisplay)}</a></li>
      <li><a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a></li>
      <li><a href="https://instagram.com/${esc(ct.instagram)}" target="_blank" rel="noopener">Instagram: @${esc(ct.instagram)}</a></li>`;

    $("[data-copyright]").textContent = `© ${new Date().getFullYear()} ${C.gym.name}. All rights reserved.`;

    $("[data-credit-text]").textContent = C.credit.text;
    const credit = $("[data-credit-link]");
    credit.textContent = C.credit.linkText;
    credit.href = waLink(C.credit.whatsapp, C.credit.message);
  }

  // Every "general enquiry" WhatsApp link (floating button, Message us).
  function wireWhatsAppLinks() {
    const href = waLink(C.contact.whatsapp, fill(C.messages.general, { gym: C.gym.name }));
    $$("[data-wa-general]").forEach((a) => (a.href = href));
  }

  /* ---------- Trial form ---------- */

  function setupTrialForm() {
    $("[data-trial-heading]").textContent = C.trial.heading;
    $("[data-trial-sub]").textContent = C.trial.subtext;

    // Class list comes straight from the timetable, without duplicates.
    const classNames = [...new Set(DAYS.flatMap((d) => (C.timetable[d] || []).map((c) => c.name)))];
    const options = (list) => list.map((v) => `<option>${esc(v)}</option>`).join("");

    $("[data-class-options]").innerHTML = '<option value="">Not sure yet</option>' + options(classNames);
    $("[data-day-options]").innerHTML = '<option value="">Any day</option>' + options(DAYS.map((d) => DAY_NAMES[d]));
    $("[data-time-options]").innerHTML = options(C.trial.timeSlots);
    $("[data-goal-options]").innerHTML = options(C.trial.goals);

    const form = $("#trialForm");
    const name = $("#fName");
    const phone = $("#fPhone");

    // Keep only digits as people type.
    phone.addEventListener("input", () => {
      phone.value = phone.value.replace(/\D/g, "").slice(0, 10);
    });

    function setError(input, message) {
      const errorEl = $("#" + input.id + "Error");
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;

      if (name.value.trim().length < 2) {
        setError(name, "Please enter your name.");
        ok = false;
      } else setError(name, "");

      // Indian mobile numbers: 10 digits starting with 6-9.
      if (!/^[6-9]\d{9}$/.test(phone.value)) {
        setError(phone, "Please enter a valid 10-digit mobile number.");
        ok = false;
      } else setError(phone, "");

      if (!ok) {
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }

      const data = new FormData(form);
      const message = [
        `Hi ${C.gym.name}! I'd like to book a free trial class.`,
        "",
        `Name: ${data.get("name").trim()}`,
        `Phone: +91 ${data.get("phone")}`,
        `Class: ${data.get("class") || "Not sure yet"}`,
        `Preferred day: ${data.get("day") || "Any day"}`,
        `Preferred time: ${data.get("time")}`,
        `Goal: ${data.get("goal")}`,
      ].join("\n");

      window.open(waLink(C.contact.whatsapp, message), "_blank", "noopener");
    });
  }

  /* ---------- Navbar ---------- */

  function setupNavbar() {
    const navbar = $("#navbar");
    const toggle = $("#navToggle");
    const nav = $("#nav");

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    // Close after choosing a link, or with Escape.
    nav.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Add a border once the page is scrolled so the bar separates from content.
    const onScroll = () => navbar.classList.toggle("is-scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Animations ---------- */

  function countUp(el) {
    const target = Number(el.dataset.count);
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function setupAnimations() {
    const reveals = $$(".reveal");
    const counters = $$("[data-count]");

    // No animation: show everything immediately with final numbers.
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      counters.forEach((el) => (el.textContent = Number(el.dataset.count).toLocaleString("en-IN")));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => {
      // Small stagger for siblings in the same grid.
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.transitionDelay = Math.min(siblings.indexOf(el), 5) * 80 + "ms";
      revealObserver.observe(el);
    });

    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          countUp(entry.target);
          countObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => {
      el.textContent = "0";
      countObserver.observe(el);
    });
  }

  /* ---------- Start ---------- */
  applyTheme();
  renderLogo();
  renderHero();
  renderStats();
  renderPlans();
  renderTimetable();
  renderTrainers();
  renderGallery();
  renderTestimonials();
  renderFaq();
  renderVisit();
  renderFooter();
  wireWhatsAppLinks();
  setupTrialForm();
  setupNavbar();
  setupAnimations(); // last, so it sees all rendered .reveal elements
})();
