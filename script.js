(function () {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  if (!CFG) return;

  const STORAGE_KEYS = {
    wishes: "wedding_dd_ht_wishes_v1",
    rsvps: "wedding_dd_ht_rsvps_v1",
  };

  /* =========================================================
     HELPER: ELEGANT SVG FALLBACK FOR MISSING PHOTOS
     ========================================================= */
  function createEditorialPlaceholder(label, subtitle, tone, cleanOverlay) {
    const palettes = {
      warm: ["#efe5d2", "#dcc7a1", "#8e6700"],
      deep: ["#4d3e31", "#2c221a", "#e8d2a6"],
      ivory: ["#f6efe2", "#e5d4b6", "#8e6700"],
      rose: ["#f1e4dc", "#dcc2b4", "#8b5c4a"],
    };
    const [c1, c2, accent] = palettes[tone] || palettes.warm;
    const textColor = tone === "deep" ? "#f8edd6" : "#6c5220";
    const subColor = tone === "deep" ? "#dfd0b5" : "#8b775b";
    const cy = cleanOverlay ? 250 : 310;
    const textBlock = cleanOverlay
      ? ""
      : `<text x="300" y="458" text-anchor="middle" font-family="Georgia, serif" font-size="24" letter-spacing="3" fill="${textColor}">${escapeXml(label)}</text>
        <text x="300" y="495" text-anchor="middle" font-family="sans-serif" font-size="16" fill="${subColor}">${escapeXml(subtitle)}</text>`;

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c2}"/>
          </linearGradient>
        </defs>
        <rect width="600" height="800" fill="url(#g)"/>
        <rect x="28" y="28" width="544" height="744" rx="14" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
        <circle cx="300" cy="${cy}" r="88" fill="none" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.5"/>
        <circle cx="300" cy="${cy}" r="76" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="1"/>
        <text x="300" y="${cy + 15}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="48" fill="${textColor}">D &amp; T</text>
        ${textBlock}
      </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function setImageWithFallback(imgEl, src, label, subtitle, tone, cleanOverlay) {
    if (!imgEl) return;
    const fallback = createEditorialPlaceholder(label, subtitle, tone, cleanOverlay);
    imgEl.onerror = function () {
      this.onerror = null;
      this.src = fallback;
    };
    imgEl.src = src || fallback;
  }

  /* =========================================================
     1. PERSONALIZED GUEST NAME FROM URL (?to=, ?g=, or /slug)
     ========================================================= */
  function resolveGuestName() {
    const params = new URLSearchParams(window.location.search);
    const direct = params.get("to") || params.get("guest") || params.get("name");
    if (direct && direct.trim()) {
      return direct.trim();
    }

    const slugParam = params.get("g") || params.get("slug");
    if (slugParam && slugParam.trim()) {
      const key = slugParam.trim().toLowerCase();
      if (CFG.guestSlugs && CFG.guestSlugs[key]) return CFG.guestSlugs[key];
      return formatSlugToName(key);
    }

    // Support pretty paths like /em-thu-trang on Netlify / Cloudflare / Vercel
    const pathSegments = window.location.pathname
      .split("/")
      .filter(Boolean)
      .filter((s) => !s.endsWith(".html"));
    if (pathSegments.length > 0) {
      const last = decodeURIComponent(pathSegments[pathSegments.length - 1]).toLowerCase();
      if (CFG.guestSlugs && CFG.guestSlugs[last]) {
        return CFG.guestSlugs[last];
      }
      // Only treat single-level custom slug as guest name if it contains a hyphen
      if (last.includes("-") && last !== "thiep-cuoi") {
        return formatSlugToName(last);
      }
    }

    return CFG.defaultGuestName || "Quý Khách";
  }

  function formatSlugToName(slug) {
    return slug
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  /* =========================================================
     2. POPULATE CONTENT FROM CONFIG
     ========================================================= */
  const guestName = resolveGuestName();

  function populateContent() {
    const coupleNamesStr = `${CFG.couple.displayOrder[0]} & ${CFG.couple.displayOrder[1]}`;

    document.querySelectorAll(".js-guest-name").forEach((el) => {
      el.textContent = guestName;
    });
    document.querySelectorAll(".js-couple-names").forEach((el) => {
      el.textContent = coupleNamesStr;
    });
    document.querySelectorAll(".js-wedding-date-dot").forEach((el) => {
      el.textContent = CFG.date.formattedDot;
    });
    document.querySelectorAll(".js-wedding-lunar").forEach((el) => {
      el.textContent = CFG.date.lunarText;
    });

    // Hero
    document.getElementById("hero-name-1").textContent = CFG.couple.displayOrder[0].toUpperCase();
    document.getElementById("hero-name-2").textContent = CFG.couple.displayOrder[1].toUpperCase();

    // Couple polaroids & quote
    document.getElementById("groom-name").textContent = CFG.couple.groomFullName;
    document.getElementById("bride-name").textContent = CFG.couple.brideFullName;
    document.getElementById("couple-quote").textContent = `“${CFG.couple.quote}”`;
    document.getElementById("footer-thankyou").textContent = CFG.couple.thankYouMessage;

    // Images with editorial fallbacks
    setImageWithFallback(
      document.getElementById("envelope-card-img"),
      CFG.photos.envelopeCard,
      "SAVE THE DATE",
      "14 . 02 . 2027",
      "deep",
      true
    );
    setImageWithFallback(
      document.getElementById("hero-img"),
      CFG.photos.hero,
      "ĐĂNG DƯƠNG & HUYỀN TRANG",
      "images/hero.jpg",
      "deep",
      true
    );
    setImageWithFallback(
      document.getElementById("groom-img"),
      CFG.photos.groom,
      "CHÚ RỂ",
      CFG.couple.groomFullName,
      "warm"
    );
    setImageWithFallback(
      document.getElementById("bride-img"),
      CFG.photos.bride,
      "CÔ DÂU",
      CFG.couple.brideFullName,
      "rose"
    );
    setImageWithFallback(
      document.getElementById("family-img"),
      CFG.photos.familyBanner,
      "TRĂM NĂM HẠNH PHÚC",
      "images/family.jpg",
      "ivory"
    );
    setImageWithFallback(
      document.getElementById("footer-img"),
      CFG.photos.footerBanner,
      "THANK YOU",
      "images/footer.jpg",
      "deep",
      true
    );

    // Pre-fill RSVP & Guestbook name if personalized
    if (guestName && guestName !== CFG.defaultGuestName) {
      const rsvpInput = document.getElementById("rsvp-name");
      const wishInput = document.getElementById("wish-name");
      if (rsvpInput) rsvpInput.value = guestName;
      if (wishInput) wishInput.value = guestName;
    }

    // Family Info
    document.getElementById("groom-family-title").textContent = CFG.family.groomSide.title;
    document.getElementById("groom-father").textContent = CFG.family.groomSide.father;
    document.getElementById("groom-mother").textContent = CFG.family.groomSide.mother;
    document.getElementById("groom-address").textContent = CFG.family.groomSide.address;

    document.getElementById("bride-family-title").textContent = CFG.family.brideSide.title;
    document.getElementById("bride-father").textContent = CFG.family.brideSide.father;
    document.getElementById("bride-mother").textContent = CFG.family.brideSide.mother;
    document.getElementById("bride-address").textContent = CFG.family.brideSide.address;

    renderCalendar();
    renderEvents();
    renderTimeline();
    renderLoveStory();
    renderGallery();
    setupBankQr();
  }

  /* =========================================================
     3. MONTHLY CALENDAR WITH HEART ON WEDDING DAY
     ========================================================= */
  function renderCalendar() {
    const { year, month, day } = CFG.date;
    document.getElementById("cal-month-label").textContent = `Tháng ${String(month).padStart(2, "0")}`;
    document.getElementById("cal-year-label").textContent = year;

    const grid = document.getElementById("calendar-grid");
    grid.innerHTML = "";

    // Monday = 0 ... Sunday = 6
    const firstDayJs = new Date(year, month - 1, 1).getDay();
    const startOffset = (firstDayJs + 6) % 7;
    const daysInMonth = new Date(year, month, 0).getDate();

    for (let i = 0; i < startOffset; i++) {
      const empty = document.createElement("div");
      empty.className = "cal-day";
      grid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement("div");
      cell.className = "cal-day" + (d === day ? " is-wedding" : "");
      cell.textContent = d;
      if (d === day) {
        cell.setAttribute("aria-label", `Ngày cưới ${d}/${month}/${year}`);
        cell.innerHTML = `${d}
          <svg viewBox="0 0 40 36" fill="none" aria-hidden="true">
            <path d="M20 33C20 33 4 23.2 4 12.2C4 7.1 8 3.5 12.6 3.5C15.8 3.5 18.4 5.2 20 7.7C21.6 5.2 24.2 3.5 27.4 3.5C32 3.5 36 7.1 36 12.2C36 23.2 20 33 20 33Z" stroke="#9B7334" stroke-width="1.8"/>
          </svg>`;
      }
      grid.appendChild(cell);
    }
  }

  /* =========================================================
     4. EVENTS TICKET & ADD-TO-CALENDAR (.ICS)
     ========================================================= */
  function renderEvents() {
    const container = document.getElementById("events-ticket");
    container.innerHTML = CFG.events
      .map(
        (ev) => `
      <article class="event-slot">
        <h4 class="event-title">${escapeHtml(ev.title)}</h4>
        <p class="event-datetime">${escapeHtml(ev.weekday)} | ${escapeHtml(ev.time)} · ${escapeHtml(ev.dateText)}</p>
        <p class="event-lunar">${escapeHtml(ev.lunarText)}</p>
        <p class="event-venue-title">${escapeHtml(ev.venueTitle)}</p>
        <p class="event-address">${escapeHtml(ev.address)}</p>
        <a class="btn-map-pill" href="${escapeHtml(ev.mapUrl)}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z"/>
            <circle cx="12" cy="11" r="2.2"/>
          </svg>
          CHỈ ĐƯỜNG
        </a>
      </article>`
      )
      .join("");

    document.getElementById("add-calendar-btn").addEventListener("click", downloadIcsFile);
  }

  function downloadIcsFile() {
    const ev = CFG.events[0];
    const couple = `${CFG.couple.displayOrder[0]} & ${CFG.couple.displayOrder[1]}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ThiepCuoi//VI",
      "BEGIN:VEVENT",
      `DTSTART;TZID=Asia/Ho_Chi_Minh:${ev.calendarStart}`,
      `DTEND;TZID=Asia/Ho_Chi_Minh:${ev.calendarEnd}`,
      `SUMMARY:Đám cưới ${couple}`,
      `DESCRIPTION:${ev.title} - ${ev.lunarText}`,
      `LOCATION:${ev.address}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dam-cuoi-dang-duong-huyen-trang.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Đã tải tệp lịch hẹn (.ics)!");
  }

  /* =========================================================
     5. LIVE COUNTDOWN
     ========================================================= */
  function startCountdown() {
    const targetMs = new Date(CFG.date.isoTarget).getTime();
    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-mins");
    const sEl = document.getElementById("cd-secs");

    function tick() {
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      dEl.textContent = String(days).padStart(2, "0");
      hEl.textContent = String(hours).padStart(2, "0");
      mEl.textContent = String(mins).padStart(2, "0");
      sEl.textContent = String(secs).padStart(2, "0");
    }

    tick();
    setInterval(tick, 1000);
  }

  /* =========================================================
     6. WEDDING DAY TIMELINE
     ========================================================= */
  const TIMELINE_ICONS = {
    camera: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 8h3l2-2h6l2 2h3v11H4V8z"/><circle cx="12" cy="13.5" r="3.2"/></svg>`,
    dining: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3v8M9 3v8M7.5 11v10M16 3c2 2 2 6 0 8v10"/></svg>`,
    rings: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9.5" cy="13.5" r="5"/><circle cx="15" cy="13.5" r="5"/><path d="M9.5 6.5l1.2 1.8-1.2 1.2-1.2-1.2z"/></svg>`,
    party: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 21h8M12 15v6M7 4h10l-1 6a4 4 0 0 1-8 0L7 4z"/></svg>`,
  };

  function renderTimeline() {
    const list = document.getElementById("timeline-list");
    list.innerHTML = CFG.timeline
      .map(
        (item) => `
      <div class="timeline-item">
        <div class="timeline-time">${escapeHtml(item.time)}</div>
        <div class="timeline-icon-badge" aria-hidden="true">${TIMELINE_ICONS[item.icon] || TIMELINE_ICONS.rings}</div>
        <div class="timeline-text">${escapeHtml(item.label)}</div>
      </div>`
      )
      .join("");
  }

  /* =========================================================
     7. LOVE STORY
     ========================================================= */
  function renderLoveStory() {
    const list = document.getElementById("story-list");
    list.innerHTML = "";

    CFG.loveStory.forEach((step, idx) => {
      const article = document.createElement("article");
      article.className = "story-item reveal" + (idx % 2 === 1 ? " is-reversed" : "");

      const media = document.createElement("div");
      media.className = "story-media";
      const img = document.createElement("img");
      img.alt = step.title;
      setImageWithFallback(img, step.image, step.date, step.title, idx % 2 === 0 ? "warm" : "rose");
      media.appendChild(img);

      const content = document.createElement("div");
      content.className = "story-content";
      content.innerHTML = `
        <span class="story-date">${escapeHtml(step.date)}</span>
        <h4 class="story-title">${escapeHtml(step.title)}</h4>
        <p class="story-desc">${escapeHtml(step.description)}</p>`;

      article.appendChild(media);
      article.appendChild(content);
      list.appendChild(article);
    });
  }

  /* =========================================================
     8. PHOTO GALLERY & LIGHTBOX
     ========================================================= */
  let lbIndex = 0;
  let lbTimer = null;

  function renderGallery() {
    const collage = document.getElementById("gallery-collage");
    const photos = CFG.photos.gallery || [];
    const maxVisible = Math.min(7, photos.length);
    collage.innerHTML = "";

    for (let i = 0; i < maxVisible; i++) {
      const item = photos[i];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-tile" + (i === 3 ? " is-wide" : "");
      btn.setAttribute("aria-label", `Xem ảnh ${i + 1}`);

      const img = document.createElement("img");
      img.alt = item.caption || `Ảnh cưới ${i + 1}`;
      setImageWithFallback(img, item.src, `ALBUM 0${i + 1}`, item.caption || "", i % 2 === 0 ? "ivory" : "warm");
      btn.appendChild(img);

      if (i === maxVisible - 1 && photos.length > maxVisible) {
        const more = document.createElement("span");
        more.className = "gallery-more-badge";
        more.textContent = `+${photos.length - maxVisible}`;
        btn.appendChild(more);
      }

      btn.addEventListener("click", () => openLightbox(i));
      collage.appendChild(btn);
    }

    setupLightboxControls();
  }

  function setupLightboxControls() {
    const modal = document.getElementById("lightbox-modal");
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => showLightboxSlide(lbIndex - 1));
    document.getElementById("lightbox-next").addEventListener("click", () => showLightboxSlide(lbIndex + 1));
    document.getElementById("lightbox-play").addEventListener("click", toggleSlideshow);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightboxSlide(lbIndex - 1);
      if (e.key === "ArrowRight") showLightboxSlide(lbIndex + 1);
    });
  }

  function openLightbox(index) {
    const modal = document.getElementById("lightbox-modal");
    const thumbs = document.getElementById("lightbox-thumbs");
    const photos = CFG.photos.gallery || [];

    thumbs.innerHTML = "";
    photos.forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lb-thumb";
      const img = document.createElement("img");
      setImageWithFallback(img, p.src, `0${idx + 1}`, "", "warm");
      btn.appendChild(img);
      btn.addEventListener("click", () => showLightboxSlide(idx));
      thumbs.appendChild(btn);
    });

    modal.hidden = false;
    showLightboxSlide(index);
  }

  function showLightboxSlide(index) {
    const photos = CFG.photos.gallery || [];
    if (!photos.length) return;
    lbIndex = (index + photos.length) % photos.length;

    const current = photos[lbIndex];
    const lbImg = document.getElementById("lightbox-img");
    setImageWithFallback(lbImg, current.src, `ALBUM ${lbIndex + 1}`, current.caption || "", "deep");
    document.getElementById("lightbox-counter").textContent = `${lbIndex + 1} / ${photos.length}`;
    document.getElementById("lightbox-caption").textContent = current.caption || "";

    document.querySelectorAll(".lb-thumb").forEach((el, idx) => {
      el.classList.toggle("is-active", idx === lbIndex);
    });
  }

  function toggleSlideshow() {
    const playBtn = document.getElementById("lightbox-play");
    if (lbTimer) {
      clearInterval(lbTimer);
      lbTimer = null;
      playBtn.textContent = "▶";
    } else {
      lbTimer = setInterval(() => showLightboxSlide(lbIndex + 1), 2800);
      playBtn.textContent = "❚❚";
    }
  }

  function closeLightbox() {
    document.getElementById("lightbox-modal").hidden = true;
    if (lbTimer) {
      clearInterval(lbTimer);
      lbTimer = null;
      document.getElementById("lightbox-play").textContent = "▶";
    }
  }

  /* =========================================================
     9. RSVP & GUESTBOOK (LOCALSTORAGE + OPTIONAL GOOGLE SHEETS)
     ========================================================= */
  function setupForms() {
    const rsvpForm = document.getElementById("rsvp-form");
    const rsvpFeedback = document.getElementById("rsvp-feedback");

    rsvpForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("rsvp-name").value.trim();
      const status = document.getElementById("rsvp-status").value;
      const guests = document.getElementById("rsvp-guests").value;
      const side = document.getElementById("rsvp-side").value;

      if (!name || !status) {
        rsvpFeedback.style.color = "#a83333";
        rsvpFeedback.textContent = "Vui lòng nhập tên và chọn xác nhận tham dự nhé!";
        return;
      }

      const payload = {
        type: "rsvp",
        name,
        status,
        guests,
        side,
        createdAt: new Date().toLocaleString("vi-VN"),
      };

      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.rsvps) || "[]");
      saved.unshift(payload);
      localStorage.setItem(STORAGE_KEYS.rsvps, JSON.stringify(saved));

      if (CFG.googleSheetWebhookUrl) {
        try {
          await fetch(CFG.googleSheetWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } catch (_) {
          // Ignore network error; local save already succeeded
        }
      }

      rsvpFeedback.style.color = "#2f6f3e";
      rsvpFeedback.textContent = `Cảm ơn ${name}! Chúng mình đã nhận được xác nhận của bạn ❤️`;
      showToast("Đã gửi xác nhận tham dự!");
    });

    // Guestbook
    const wishForm = document.getElementById("wish-form");
    wishForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("wish-name").value.trim();
      const message = document.getElementById("wish-message").value.trim();

      if (!name || !message) {
        showToast("Vui lòng nhập tên và lời chúc nhé!");
        return;
      }

      const newWish = {
        type: "wish",
        name,
        message,
        time: new Date().toLocaleDateString("vi-VN"),
      };

      const wishes = getStoredWishes();
      wishes.unshift(newWish);
      localStorage.setItem(STORAGE_KEYS.wishes, JSON.stringify(wishes));
      renderWishes(wishes);
      document.getElementById("wish-message").value = "";
      showToast("Cảm ơn lời chúc tuyệt đẹp của bạn ❤️");

      if (CFG.googleSheetWebhookUrl) {
        try {
          await fetch(CFG.googleSheetWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newWish),
          });
        } catch (_) {
          // Ignore network error
        }
      }
    });

    loadWishes();
  }

  function getStoredWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.wishes);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return [...(CFG.initialWishes || [])];
  }

  async function loadWishes() {
    const localWishes = getStoredWishes();
    renderWishes(localWishes);

    if (CFG.googleSheetWebhookUrl) {
      try {
        const res = await fetch(CFG.googleSheetWebhookUrl + "?action=wishes");
        if (res.ok) {
          const remote = await res.json();
          if (Array.isArray(remote) && remote.length) {
            renderWishes(remote);
          }
        }
      } catch (_) {}
    }
  }

  function renderWishes(wishes) {
    const list = document.getElementById("wishes-list");
    list.innerHTML = wishes
      .map(
        (w) => `
      <article class="wish-card">
        <div class="wish-head">
          <span class="wish-author">${escapeHtml(w.name)}</span>
          <span class="wish-time">${escapeHtml(w.time || "")}</span>
        </div>
        <p class="wish-text">${escapeHtml(w.message)}</p>
      </article>`
      )
      .join("");
  }

  /* =========================================================
     10. BANK VIETQR MODAL (NHÀ TRAI & NHÀ GÁI RIÊNG)
     ========================================================= */
  let activeGiftSide = "groom";

  function getBankInfo(side) {
    if (CFG.banks && CFG.banks[side]) return CFG.banks[side];
    return CFG.bank || {};
  }

  function getQrUrl(bankInfo) {
    if (bankInfo.customQrImage) return bankInfo.customQrImage;
    const acc = String(bankInfo.accountNumber || "").trim();
    if (!acc || acc.includes("[")) return "";
    const holder = encodeURIComponent(bankInfo.accountHolder || "");
    const note = encodeURIComponent(bankInfo.transferNote || "");
    return `https://img.vietqr.io/image/${bankInfo.bankCode}-${acc}-compact2.png?accountName=${holder}&addInfo=${note}`;
  }

  function renderGiftModalSide(side) {
    activeGiftSide = side === "bride" ? "bride" : "groom";
    const info = getBankInfo(activeGiftSide);
    const qrUrl = getQrUrl(info);
    const qrImg = document.getElementById("bank-qr-img");

    document.querySelectorAll("[data-gift-tab]").forEach((tab) => {
      const isActive = tab.getAttribute("data-gift-tab") === activeGiftSide;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    document.getElementById("gift-modal-role").textContent = `${info.sideLabel || ""} • ${info.roleLabel || ""}`.toUpperCase();
    document.getElementById("gift-modal-title").textContent = info.recipientName || "";
    document.getElementById("bank-name").textContent = info.bankName || "Đang cập nhật";

    const acc = String(info.accountNumber || "").trim();
    document.getElementById("bank-number").textContent = acc || "Chưa cập nhật STK";
    document.getElementById("bank-holder").textContent = info.accountHolder || "Đang cập nhật";

    const copyBtn = document.getElementById("copy-stk-btn");
    const dlBtn = document.getElementById("download-qr-btn");
    copyBtn.disabled = !acc;
    dlBtn.disabled = !qrUrl;
    copyBtn.style.opacity = acc ? "1" : "0.45";
    dlBtn.style.opacity = qrUrl ? "1" : "0.45";

    setImageWithFallback(
      qrImg,
      qrUrl,
      info.sideLabel ? `QR ${info.sideLabel.toUpperCase()}` : "QR MỪNG CƯỚI",
      acc || "Điền STK trong config.js",
      activeGiftSide === "bride" ? "rose" : "ivory"
    );
  }

  function setupBankQr() {
    const groomInfo = getBankInfo("groom");
    const brideInfo = getBankInfo("bride");
    const groomNameEl = document.getElementById("gift-groom-name");
    const brideNameEl = document.getElementById("gift-bride-name");
    if (groomNameEl && groomInfo.recipientName) groomNameEl.textContent = groomInfo.recipientName;
    if (brideNameEl && brideInfo.recipientName) brideNameEl.textContent = brideInfo.recipientName;

    const modal = document.getElementById("gift-modal");

    document.querySelectorAll("[data-gift-side]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderGiftModalSide(btn.getAttribute("data-gift-side"));
        modal.hidden = false;
      });
    });

    document.querySelectorAll("[data-gift-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        renderGiftModalSide(tab.getAttribute("data-gift-tab"));
      });
    });

    modal.querySelector("[data-close-modal]").addEventListener("click", () => {
      modal.hidden = true;
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });

    document.getElementById("copy-stk-btn").addEventListener("click", async () => {
      const info = getBankInfo(activeGiftSide);
      const acc = String(info.accountNumber || "").trim();
      if (!acc) return;
      try {
        await navigator.clipboard.writeText(acc);
        showToast(`Đã sao chép STK ${info.sideLabel}: ${acc}`);
      } catch (_) {
        showToast(`STK ${info.sideLabel}: ${acc}`);
      }
    });

    document.getElementById("download-qr-btn").addEventListener("click", async () => {
      const info = getBankInfo(activeGiftSide);
      const qrUrl = getQrUrl(info);
      if (!qrUrl) return;
      try {
        const res = await fetch(qrUrl);
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = `QR-${info.bankName || "Bank"}-${info.accountNumber}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(blobUrl);
        showToast(`Đã tải mã QR ${info.sideLabel} về máy!`);
      } catch (_) {
        window.open(qrUrl, "_blank", "noopener");
      }
    });

    renderGiftModalSide("groom");
  }

  /* =========================================================
     11. ENVELOPE INTRO & MUSIC PLAYER (WITH GENTLE FALLBACK)
     ========================================================= */
  let isMusicPlaying = false;
  let synthInterval = null;
  let audioCtx = null;
  let useSynthFallback = false;

  function setupEnvelopeAndMusic() {
    const cover = document.getElementById("envelope-cover");
    const openBtn = document.getElementById("open-envelope-btn");
    const shell = document.getElementById("invitation-shell");
    const audioEl = document.getElementById("bg-audio");
    const musicBtn = document.getElementById("music-toggle-btn");

    if (CFG.music && CFG.music.src) {
      audioEl.src = CFG.music.src;
      audioEl.volume = 0.65;
      audioEl.preload = "auto";
      audioEl.addEventListener("error", () => {
        useSynthFallback = true;
      });
    } else {
      useSynthFallback = true;
    }

    openBtn.addEventListener("click", () => {
      if (cover.classList.contains("is-opening")) return;
      cover.classList.add("is-opening");
      startMusic();

      setTimeout(() => {
        cover.classList.add("is-hidden");
        document.body.classList.remove("locked");
        shell.removeAttribute("aria-hidden");
      }, 1050);
    });

    musicBtn.addEventListener("click", () => {
      if (isMusicPlaying) {
        stopMusic();
      } else {
        startMusic();
      }
    });

    function startMusic() {
      isMusicPlaying = true;
      musicBtn.classList.add("is-playing");

      if (!useSynthFallback && audioEl.src) {
        audioEl.play().catch(() => {
          useSynthFallback = true;
          startGentleMusicBox();
        });
      } else {
        startGentleMusicBox();
      }
    }

    function stopMusic() {
      isMusicPlaying = false;
      musicBtn.classList.remove("is-playing");
      audioEl.pause();
      stopGentleMusicBox();
    }
  }

  function startGentleMusicBox() {
    if (synthInterval) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Soft Canon-like wedding music box notes (Hz)
    const notes = [523.25, 659.25, 783.99, 659.25, 493.88, 587.33, 783.99, 587.33, 440.0, 523.25, 659.25, 523.25, 392.0, 493.88, 587.33, 493.88];
    let step = 0;

    const playNote = () => {
      if (!isMusicPlaying) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.2);
      step++;
    };

    playNote();
    synthInterval = setInterval(playNote, 750);
  }

  function stopGentleMusicBox() {
    if (synthInterval) {
      clearInterval(synthInterval);
      synthInterval = null;
    }
  }

  /* =========================================================
     12. FALLING PARTICLES & SCROLL REVEAL
     ========================================================= */
  function createParticles() {
    const layer = document.getElementById("particles-layer");
    const symbols = ["❅", "❆", "❤", "✦"];
    const count = 18;

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "particle";
      const sym = symbols[i % symbols.length];
      el.textContent = sym;
      el.style.left = `${Math.random() * 100}%`;
      el.style.fontSize = sym === "❤" ? `${10 + Math.random() * 6}px` : `${12 + Math.random() * 8}px`;
      el.style.color = sym === "❤" ? "rgba(184, 62, 62, 0.55)" : "rgba(218, 193, 146, 0.65)";
      el.style.animationDuration = `${9 + Math.random() * 9}s`;
      el.style.animationDelay = `${Math.random() * 8}s`;
      el.style.setProperty("--drift", `${(Math.random() - 0.5) * 80}px`);
      layer.appendChild(el);
    }
  }

  function setupScrollReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  /* =========================================================
     TOAST
     ========================================================= */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  /* =========================================================
     INIT
     ========================================================= */
  populateContent();
  startCountdown();
  setupForms();
  setupEnvelopeAndMusic();
  createParticles();
  setupScrollReveal();
})();
