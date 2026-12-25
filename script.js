/* =========================================================
   Rajat & Riya · Wedding Invitation — behaviour.
   Everything you would want to change lives in config.js.
   ========================================================= */

const STR = {
  en: {
    shubhVivah: "Shubh Vivah",
    invited: "You are cordially invited",
    tapSeal: "Tap the seal to open",
    openLabel: "Open the invitation",
    amp: "&",
    blessings: "With the blessings of our elders",
    invites: "the Verma family joyfully invites you to celebrate the wedding of",
    journey: "as they begin their journey together",
    days: "Days", hours: "Hours", mins: "Minutes", secs: "Seconds",
    begun: "The celebrations have begun!",
    thanks: "Thank you for blessing the couple",
    scrollCue: "Scroll for the celebrations",
    families: "Our Families",
    residence: "Residence",
    weds: "weds",
    programme: "Programme",
    celebrations: "The Celebrations",
    tapHint: "Tap a ceremony for its details",
    ceremony: (n, total) => `Ceremony ${n} of ${total}`,
    departs: "Departs from",
    baratVenue: "Barat venue",
    venue: "Venue",
    directions: "Directions",
    addCal: "Add to Calendar",
    googleCal: "Google Calendar",
    appleCal: "Apple / Outlook",
    calTitle: "Rajat & Riya's Wedding",
    kidsTitle: "Special Invitation from the Kids",
    rsvp: "R.S.V.P.",
    rsvpBtn: "RSVP on WhatsApp",
    waMsg: "Namaste Verma family 🙏 We will be delighted to attend Rajat & Riya's wedding celebrations. — ",
    compliments: "With compliments from",
    closing: "Your gracious presence and blessings will make our joy complete.",
    pauseMusic: "Pause music",
    playMusic: "Play music",
    nav: { home: "Home", families: "Families", programme: "Programme", kids: "From the Kids", rsvp: "R.S.V.P." },
  },
  hi: {
    shubhVivah: "शुभ विवाह",
    invited: "आप सादर आमंत्रित हैं",
    tapSeal: "खोलने के लिए मुहर को स्पर्श करें",
    openLabel: "निमंत्रण खोलें",
    amp: "संग",
    blessings: "बड़ों के आशीर्वाद से",
    invites: "वर्मा परिवार आपको सादर आमंत्रित करता है",
    journey: "के शुभ विवाह के पावन अवसर पर",
    days: "दिन", hours: "घंटे", mins: "मिनट", secs: "सेकंड",
    begun: "मंगल उत्सव आरंभ हो चुका है!",
    thanks: "नवदम्पति को आशीर्वाद देने हेतु हार्दिक धन्यवाद",
    scrollCue: "उत्सव देखने के लिए नीचे स्क्रॉल करें",
    families: "हमारे परिवार",
    residence: "निवास",
    weds: "संग",
    programme: "कार्यक्रम",
    celebrations: "मंगल उत्सव",
    tapHint: "विवरण के लिए किसी भी रस्म पर स्पर्श करें",
    ceremony: (n, total) => `रस्म ${n} / ${total}`,
    departs: "प्रस्थान स्थल",
    baratVenue: "बारात स्थल",
    venue: "स्थान",
    directions: "रास्ता देखें",
    addCal: "कैलेंडर में जोड़ें",
    googleCal: "Google कैलेंडर",
    appleCal: "Apple / Outlook",
    calTitle: "रजत एवं रिया का शुभ विवाह",
    kidsTitle: "बच्चों की ओर से ख़ास न्योता",
    rsvp: "दर्शनाभिलाषी",
    rsvpBtn: "WhatsApp पर उपस्थिति बताएँ",
    waMsg: "नमस्ते वर्मा परिवार 🙏 हम रजत एवं रिया के शुभ विवाह में अवश्य सम्मिलित होंगे। — ",
    compliments: "स्वागतोत्सुक",
    closing: "आपकी उपस्थिति एवं आशीर्वाद से ही हमारी खुशियाँ पूर्ण होंगी।",
    pauseMusic: "संगीत रोकें",
    playMusic: "संगीत चलाएँ",
    nav: { home: "मुख्य", families: "परिवार", programme: "कार्यक्रम", kids: "बच्चों की ओर से", rsvp: "संपर्क" },
  },
};

// On the friends' link (Reception only) these lines replace the ones above.
const STR_FRIENDS = {
  en: {
    shubhVivah: "Let's Celebrate!",
    invited: "Rajat & Riya's Wedding Reception",
    blessings: "Good news, friends!",
    invites: "the Verma family warmly invites you to the wedding reception of",
    journey: "Come celebrate the newlyweds with us — an evening of music, dance & lots of love!",
    begun: "The party has begun!",
    scrollCue: "Scroll for the party details",
    youreInvited: "You're invited to the",
    waMsg: "Hi Verma family 🎉 Count us in for Rajat & Riya's wedding reception! — ",
    compliments: "With love from",
    closing: "It won't be a party without you — see you on the dance floor!",
  },
  hi: {
    shubhVivah: "चलो जश्न मनाएँ!",
    invited: "रजत एवं रिया का स्वागत समारोह",
    blessings: "दोस्तों, ख़ुशख़बरी!",
    invites: "वर्मा परिवार आपको सस्नेह आमंत्रित करता है",
    journey: "के स्वागत समारोह में — संगीत, नृत्य और ढेर सारी खुशियों की एक शाम!",
    begun: "जश्न शुरू हो चुका है!",
    scrollCue: "जश्न का विवरण देखने के लिए नीचे स्क्रॉल करें",
    youreInvited: "आप आमंत्रित हैं",
    waMsg: "नमस्ते वर्मा परिवार 🎉 हम रजत एवं रिया के स्वागत समारोह में ज़रूर आएँगे! — ",
    compliments: "सस्नेह",
    closing: "आपके बिना ये जश्न अधूरा है — डांस फ़्लोर पर मिलते हैं!",
  },
};

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
};
const DAYS = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  hi: ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"],
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const ROOT = document.body.dataset.root || "";
const IS_FAMILY = document.body.dataset.audience === "family";
const IS_FRIENDS = !IS_FAMILY;
const LINK = CONFIG.links[IS_FAMILY ? "family" : "friends"];
const EVENTS = CONFIG.events.filter((e) => IS_FAMILY || e.forFriends);
const PARAMS = new URLSearchParams(location.search);
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

let lang = localStorage.getItem("rr-lang") === "hi" ? "hi" : "en";
let opened = false;

const t = (key) => (IS_FRIENDS ? STR_FRIENDS[lang][key] : undefined) ?? STR[lang][key] ?? STR.en[key];
// The Hindi value of a CONFIG field lives next to it as `<field>Hi`.
const tr = (obj, field) => (lang === "hi" && obj[field + "Hi"]) || obj[field] || "";
const tagline = (ev) => tr(ev, IS_FRIENDS && ev.friendsTagline ? "friendsTagline" : "tagline");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Family lines may break between people, but never inside a name ("Sh. Desh Bandhu").
function keepTogether(s) {
  return s
    .replace(/(?:(?:Late|स्व\.) )?(?:Sh\.|Smt\.|Mr\.|Mrs\.|श्रीमती|श्री) .+?(?= & | एवं |$)/g, (m) => m.replace(/ /g, "\u00a0"))
    .replace(/ (&|एवं) /g, " $1\u00a0");
}

/* ---------- Dates & times (all in IST) ---------- */

const toDate = (date, time = "00:00") => new Date(`${date}T${time}:00+05:30`);

function dateParts(date) {
  const [y, m, d] = date.split("-").map(Number);
  return { y, m, d, wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}
function ordinal(d) {
  const teen = d >= 11 && d <= 13;
  return d + (!teen && d % 10 === 1 ? "st" : !teen && d % 10 === 2 ? "nd" : !teen && d % 10 === 3 ? "rd" : "th");
}

function fmtDate(date) {
  const p = dateParts(date);
  return lang === "hi"
    ? `${DAYS.hi[p.wd]}, ${p.d} ${MONTHS.hi[p.m - 1]} ${p.y}`
    : `${DAYS.en[p.wd]}, ${ordinal(p.d)} ${MONTHS.en[p.m - 1]} ${p.y}`;
}
const fmtDots = (date) => date.split("-").reverse().join(" · ");

function clock(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return { h, text: `${h % 12 || 12}:${String(m).padStart(2, "0")}` };
}
function fmtTime(ev) {
  if (!ev.start) return tr(ev, "timeNote");
  const a = clock(ev.start);
  const b = ev.end && clock(ev.end);
  if (lang === "hi") {
    const period = (h) => (h < 12 ? "सुबह" : h < 16 ? "दोपहर" : h < 20 ? "शाम" : "रात");
    return b ? `${period(a.h)} ${a.text} से ${b.text} बजे तक` : `${period(a.h)} ${a.text} बजे`;
  }
  const ap = (h) => (h < 12 ? "AM" : "PM");
  if (b) return ap(a.h) === ap(b.h) ? `${a.text} – ${b.text} ${ap(b.h)}` : `${a.text} ${ap(a.h)} – ${b.text} ${ap(b.h)}`;
  return ev.start === "12:00" ? "12:00 Noon" : `${a.text} ${ap(a.h)}`;
}

/* ---------- Links ---------- */

const mapsUrl = (place) =>
  place.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapsQuery || `${place.name}, ${place.address}`)}`;

function googleCalUrl(ev) {
  const day = ev.date.replaceAll("-", "");
  let dates;
  if (ev.start) {
    const [h, m] = ev.start.split(":").map(Number);
    const end = ev.end || `${String(Math.min(h + 2, 23)).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    dates = `${day}T${ev.start.replace(":", "")}00/${day}T${end.replace(":", "")}00`;
  } else {
    const next = new Date(Date.UTC(...ev.date.split("-").map((n, i) => (i === 1 ? n - 1 : +n))) + 864e5);
    dates = `${day}/${next.toISOString().slice(0, 10).replaceAll("-", "")}`;
  }
  const place = ev.to && !ev.start ? ev.to : ev.place;
  const details = [tagline(ev), ev.start ? "" : tr(ev, "timeNote"), CONFIG.siteUrl + (IS_FAMILY ? "family/" : "")].filter(Boolean).join("\n");
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: `${tr(ev, "name")} · ${t("calTitle")}`,
    dates,
    ctz: "Asia/Kolkata",
    details,
    location: `${place.name}, ${place.address}`,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

const telHref = (n) => `tel:+91${n}`;
const fmtPhone = (n) => `${n.slice(0, 5)} ${n.slice(5)}`;

/* ---------- Icons ---------- */

const ICON = {
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.6"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13.5v4M10 15.5h4"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 6 6l1.4-2.3L20 15.5V19a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/></svg>`,
  chev: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`,
};

/* =========================================================
   Rendering
   ========================================================= */

function fillText() {
  document.documentElement.lang = lang;
  // A dash stays with the two words before it, so lines break after "without you —", never before the dash.
  $$("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t).replace(/ (\S+) —/g, "\u00a0$1\u00a0—")));
  $$("[data-c]").forEach((el) => {
    const path = el.dataset.c.split(".");
    const field = path.pop();
    const obj = path.reduce((o, k) => o[k], CONFIG);
    el.textContent = keepTogether(tr(obj, field));
  });
  $$("[data-date-long]").forEach((el) => (el.textContent = fmtDate(LINK.coverDate)));
  $$("[data-date-dots]").forEach((el) => (el.textContent = fmtDots(LINK.coverDate)));

  // The envelope is removed from the page once opened.
  $("#envelope")?.setAttribute("aria-label", t("openLabel"));
  $$("#langBtn span").forEach((s) => s.classList.toggle("on", s.dataset.lang === lang));
  $("#waBtn").href = `https://wa.me/91${CONFIG.whatsapp}?text=${encodeURIComponent(t("waMsg"))}`;
  updateMusicLabel();

  // Each word of the kids' note gets its own crayon colour and tilt.
  const crayons = ["#e63946", "#f77f00", "#2a9d8f", "#3a86ff", "#8338ec", "#ff006e", "#43aa8b"];
  $("#kidMsg").innerHTML = tr(CONFIG.kids, "message").split(" ")
    .map((w, i) => `<span style="color:${crayons[i % crayons.length]};rotate:${((i * 37) % 9) - 4}deg;animation-delay:${i * 0.18}s">${esc(w)}</span>`)
    .join(" ");

  $("#rsvpList").innerHTML = CONFIG.rsvp
    .map((r) => `<li><span class="r-name">${esc(keepTogether(tr(r, "name")))}</span><span class="r-rel">${esc(tr(r, "relation"))}</span></li>`)
    .join("");

  $("#contacts").innerHTML = CONFIG.phones
    .map((n) => `<a class="btn ghost" href="${telHref(n)}">${ICON.phone}<span>${fmtPhone(n)}</span></a>`)
    .join("");
}

function luminance(hex) {
  const [r, g, b] = hex.match(/\w\w/g).map((h) => parseInt(h, 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function venueHtml(label, place, withMap = false) {
  const map = withMap
    ? `<br><a class="map-link" href="${mapsUrl(place)}" target="_blank" rel="noopener">${ICON.pin}<span>${t("directions")}</span></a>`
    : "";
  return `<div class="ev-venue"><small>${esc(label)}</small><b>${esc(tr(place, "name"))}</b>${esc(tr(place, "address"))}${map}</div>`;
}

function renderTimeline() {
  const list = $("#timeline");
  if (!list) return; // no programme on the friends' link
  let lastDate = "";
  list.innerHTML = EVENTS.map((ev) => {
    const p = dateParts(ev.date);
    const first = ev.date !== lastDate;
    lastDate = ev.date;
    const where = ev.to ? `${tr(ev.place, "name")} → ${tr(ev.to, "name")}` : tr(ev.place, "name");
    const month = lang === "hi" ? MONTHS.hi[p.m - 1] : MONTHS.en[p.m - 1].slice(0, 3);
    const day = lang === "hi" ? DAYS.hi[p.wd] : DAYS.en[p.wd].slice(0, 3);
    return `<li><button class="tl-item${first ? "" : " cont"}" type="button" data-go="ev-${ev.id}" style="--dot:${ev.theme.bg1}">
      <span class="tl-date">${first ? `<b>${p.d}</b><i>${month}</i><em>${day}</em>` : ""}</span>
      <span class="tl-dot"></span>
      <span class="tl-body"><strong>${esc(tr(ev, "name"))}</strong><small>${esc(fmtTime(ev))} · ${esc(where)}</small></span>
      <span class="tl-chev">${ICON.chev}</span>
    </button></li>`;
  }).join("");
}

function renderEvents() {
  const other = lang === "hi" ? "en" : "hi";
  $("#events").innerHTML = EVENTS.map((ev, i) => {
    const th = ev.theme;
    const light = luminance(th.ink) < 0.35; // dark text means a light colour world
    const name = tr(ev, "name");
    const altName = other === "hi" ? ev.nameHi : ev.name;
    // Two places (Barat): each gets its own small directions link; one place: a main button.
    const venues = ev.to
      ? venueHtml(t("departs"), ev.place, true) + venueHtml(t("baratVenue"), ev.to, true)
      : venueHtml(t("venue"), ev.place);
    const maps = ev.to
      ? ""
      : `<a class="btn" href="${mapsUrl(ev.place)}" target="_blank" rel="noopener">${ICON.pin}<span>${t("directions")}</span></a>`;
    return `<section id="ev-${ev.id}" class="section event${light ? " light" : ""}" data-label="${esc(name)}"
        style="--bg1:${th.bg1};--bg2:${th.bg2};--accent:${th.accent};--ink:${th.ink};--card:${th.card};--btn-ink:${th.btnInk}">
      <div class="mandala" aria-hidden="true">${ART.mandala()}</div>
      <article class="ev-card reveal">
        <div class="ev-art">${ART[ev.art]()}</div>
        <p class="ev-count">${EVENTS.length > 1 ? t("ceremony")(i + 1, EVENTS.length) : t("youreInvited")}</p>
        <h2 class="ev-name${name.length > 12 && lang === "en" ? " long" : ""}">${esc(name)}</h2>
        <p class="ev-alt" lang="${other}">${esc(altName)}</p>
        <p class="ev-tagline">${esc(tagline(ev))}</p>
        <div class="divider"><i></i></div>
        <p class="ev-date">${esc(fmtDate(ev.date))}</p>
        <p class="ev-time${ev.start ? "" : " note"}">${esc(fmtTime(ev))}</p>
        <div class="ev-venues">${venues}</div>
        <div class="ev-actions">
          ${maps}
          <div class="cal">
            <button class="btn ghost" type="button" aria-expanded="false" aria-haspopup="true">${ICON.cal}<span>${t("addCal")}</span></button>
            <div class="cal-menu" role="menu" hidden>
              <a role="menuitem" href="${googleCalUrl(ev)}" target="_blank" rel="noopener">${t("googleCal")}</a>
              <a role="menuitem" href="${ROOT}assets/calendar/${ev.id}.ics">${t("appleCal")}</a>
            </div>
          </div>
        </div>
      </article>
    </section>`;
  }).join("");
}

function decorate() {
  $$('[data-art="mandala"]').forEach((el) => (el.innerHTML = ART.mandala()));
  $$('[data-art="seal"]').forEach((el) => (el.innerHTML = ART.seal()));
  $$(".frame").forEach((el) => (el.innerHTML = ART.corner().repeat(4)));
  drawToran();

  const sky = $(".kids-sky");
  const balloons = [["#ff6b8b", "6%", "12%", 0], ["#4dabf7", "84%", "8%", -2], ["#ffd43b", "88%", "64%", -4], ["#b197fc", "4%", "70%", -1]];
  sky.innerHTML =
    balloons.map(([c, x, y, d]) => `<div class="balloon" style="left:${x};top:${y};animation-delay:${d}s">${ART.doodles.balloon(c)}</div>`).join("") +
    `<div class="doodle" style="right:10%;top:20%">${ART.doodles.sun}</div>` +
    `<div class="doodle" style="left:12%;bottom:14%;animation-delay:-1s">${ART.doodles.star}</div>` +
    `<div class="doodle" style="right:16%;bottom:10%;animation-delay:-2s">${ART.doodles.heart}</div>`;
}

function drawToran() {
  $(".toran").innerHTML = ART.toran(innerWidth);
}

function render() {
  fillText();
  renderTimeline();
  renderEvents();
  setupReveals();
  buildDots();
  tickCountdown();
}

/* =========================================================
   Scrolling: reveals, section dots
   ========================================================= */

let revealObserver, dotObserver, viewObserver;

function setupReveals() {
  revealObserver?.disconnect();
  $$(".reveal").forEach((el) => [...el.children].forEach((c, i) => c.style.setProperty("--i", i)));
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && opened) {
        e.target.classList.add("in");
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.18 });
  $$(".reveal:not(.in)").forEach((el) => revealObserver.observe(el));
}

function buildDots() {
  const nav = $("#dots");
  const sections = $$(".section");
  nav.innerHTML = sections.map((s) => {
    const label = t("nav")[s.dataset.label] || s.dataset.label;
    return `<button type="button" data-go="${s.id}" aria-label="${esc(label)}"><span>${esc(label)}</span></button>`;
  }).join("");

  dotObserver?.disconnect();
  dotObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      $$("button", nav).forEach((b) => b.classList.toggle("on", b.dataset.go === e.target.id));
      document.body.classList.toggle("on-light", e.target.matches(".families, .kids, .event.light"));
    });
  }, { threshold: 0.5 });
  sections.forEach((s) => dotObserver.observe(s));

  // Mandalas only turn while their section is on screen.
  viewObserver?.disconnect();
  viewObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("in-view", e.isIntersecting));
  });
  sections.forEach((s) => viewObserver.observe(s));
}

function goTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
}

/* =========================================================
   Countdown & fireworks
   ========================================================= */

const TARGET = toDate(LINK.countdownTo.date, LINK.countdownTo.time).getTime();
const LAST_DAY_OVER = toDate(EVENTS[EVENTS.length - 1].date).getTime() + 2 * 864e5;
let countdownTimer;
let fireworksShown = false;

function tickCountdown() {
  const diff = TARGET - Date.now();
  const box = $("#countdown");
  const done = $("#countdownDone");
  if (diff <= 0) {
    box.hidden = true;
    done.hidden = false;
    done.textContent = Date.now() > LAST_DAY_OVER ? t("thanks") : t("begun");
    clearInterval(countdownTimer);
    if (opened && !fireworksShown && Date.now() <= LAST_DAY_OVER) {
      fireworksShown = true;
      fireworks();
    }
    return;
  }
  const s = Math.floor(diff / 1000);
  const parts = { "cd-days": Math.floor(s / 86400), "cd-hours": Math.floor(s / 3600) % 24, "cd-mins": Math.floor(s / 60) % 60, "cd-secs": s % 60 };
  for (const [id, v] of Object.entries(parts)) {
    const el = document.getElementById(id);
    const text = String(v).padStart(2, "0");
    if (el.textContent !== text) {
      el.textContent = text;
      el.classList.remove("tick");
      void el.offsetWidth;
      el.classList.add("tick");
    }
  }
}

function fireworks(duration = 9000) {
  const canvas = $("#fireworks");
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const resize = () => {
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  const colors = ["#ffd27a", "#fff3c4", "#ff8fab", "#ffb347", "#f6e2a6", "#ff5d73", "#c3a6ff"];
  const rockets = [];
  const sparks = [];
  const end = performance.now() + (REDUCED ? 2500 : duration);
  let nextLaunch = 0;

  function launch() {
    rockets.push({
      x: innerWidth * (0.15 + Math.random() * 0.7),
      y: innerHeight,
      vy: -(innerHeight / 75) * (0.85 + Math.random() * 0.3),
      color: colors[(Math.random() * colors.length) | 0],
    });
  }
  function burst(r) {
    const n = 60 + ((Math.random() * 40) | 0);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const sp = 1.5 + Math.random() * 3.2;
      sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color: Math.random() < 0.3 ? "#fff6d8" : r.color });
    }
  }
  function frame(now) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = "lighter";

    if (now < end && now > nextLaunch) {
      launch();
      nextLaunch = now + 280 + Math.random() * 520;
    }
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      r.vy *= 0.985;
      ctx.fillStyle = r.color;
      ctx.fillRect(r.x - 1, r.y, 2, 6);
      if (r.vy > -2.2) { burst(r); rockets.splice(i, 1); }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx; p.y += p.vy;
      p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.05;
      p.life -= 0.012;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (now < end || rockets.length || sparks.length) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, innerWidth, innerHeight);
  }
  requestAnimationFrame(frame);
}

/* =========================================================
   Music
   ========================================================= */

const audio = $("#bgm");
const musicBtn = $("#musicBtn");
let musicWanted = true;

function updateMusicLabel() {
  musicBtn.setAttribute("aria-label", audio.paused ? t("playMusic") : t("pauseMusic"));
  musicBtn.classList.toggle("paused", audio.paused);
}

function fadeVolume(to, ms = 2500) {
  const from = audio.volume;
  const start = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - start) / ms);
    audio.volume = from + (to - from) * k;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function startMusic() {
  if (!CONFIG.music?.src) return;
  audio.src = ROOT + CONFIG.music.src;
  audio.volume = 0;
  audio.play()
    .then(() => {
      musicBtn.hidden = false;
      fadeVolume(CONFIG.music.volume ?? 0.5);
      updateMusicLabel();
    })
    .catch(() => (musicBtn.hidden = true));
}
audio.addEventListener("error", () => (musicBtn.hidden = true));
audio.addEventListener("play", updateMusicLabel);
audio.addEventListener("pause", updateMusicLabel);

musicBtn.addEventListener("click", () => {
  musicWanted = audio.paused;
  if (audio.paused) audio.play(); else audio.pause();
});
document.addEventListener("visibilitychange", () => {
  if (musicBtn.hidden) return;
  if (document.hidden) audio.pause();
  else if (musicWanted) audio.play().catch(() => {});
});

/* =========================================================
   Petals
   ========================================================= */

function startPetals() {
  if (REDUCED) return;
  const box = $("#petals");
  const n = innerWidth < 600 ? 14 : 24;
  const rand = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i");
    p.className = `petal p${i % 3}`;
    p.style.left = `${rand(0, 100)}%`;
    p.style.setProperty("--size", `${rand(9, 16)}px`);
    p.style.setProperty("--dur", `${rand(11, 19)}s`);
    p.style.setProperty("--delay", `${-rand(0, 19)}s`);
    p.style.setProperty("--drift", `${rand(-70, 70)}px`);
    box.appendChild(p);
  }
}

/* =========================================================
   Auto-advance
   ========================================================= */

// Turns the pages by itself on links with `autoAdvance` (timings in config.js). Any touch, scroll or
// key press pauses it until the guest has been still for a few seconds; the last page stays.
const AutoAdvance = {
  timer: 0,
  idleTimer: 0,
  moving: false,
  start() {
    if (!LINK.autoAdvance || REDUCED || this.cfg) return;
    this.cfg = CONFIG.autoAdvance;
    this.bar = $("#autoBar");
    const pause = () => this.pause();
    ["touchstart", "wheel", "mousedown", "keydown"].forEach((ev) => addEventListener(ev, pause, { passive: true }));
    // Scrolling by other means (scrollbar, momentum) counts too, but not our own slide.
    addEventListener("scroll", () => this.moving || pause(), { passive: true });
    document.addEventListener("visibilitychange", () => (document.hidden ? this.stop() : this.schedule()));
    this.schedule();
  },
  // Where the next slide goes, and how long to wait first: the bottom part of a page taller
  // than the screen, otherwise the top of the next page.
  nextStop() {
    const y = scrollY;
    const sections = $$(".section");
    const tops = sections.map((s) => Math.round(s.getBoundingClientRect().top + y));
    const i = Math.max(0, tops.findLastIndex((top) => top <= y + 4));
    const wait = y - tops[i] < 4 ? this.cfg.seconds[sections[i].id] ?? this.cfg.otherPages : this.cfg.restOfPage;
    const bottom = tops[i] + sections[i].offsetHeight;
    if (bottom - (y + innerHeight) > 60) return { y: bottom - innerHeight, wait };
    return i + 1 < sections.length ? { y: tops[i + 1], wait } : null;
  },
  schedule() {
    this.stop();
    if (document.hidden || this.idleTimer) return;
    const stop = this.nextStop();
    if (!stop) return;
    const ms = stop.wait * 1000;
    this.bar.style.setProperty("--auto-ms", `${ms}ms`);
    this.bar.hidden = false;
    void this.bar.offsetWidth; // so the bar fills from empty again
    this.bar.classList.add("run");
    this.timer = setTimeout(() => this.slide(), ms);
  },
  slide() {
    // An open calendar menu means the guest is busy with it.
    if ($$(".cal-menu").some((m) => !m.hidden)) return this.pause();
    this.stop();
    const stop = this.nextStop();
    if (!stop) return;
    this.moving = true;
    scrollTo({ top: stop.y, behavior: "smooth" });
    settle().then(() => {
      this.moving = false;
      this.schedule();
    });
  },
  stop() {
    clearTimeout(this.timer);
    this.bar.classList.remove("run");
    this.bar.hidden = true;
  },
  pause() {
    this.stop();
    clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => {
      this.idleTimer = 0;
      this.schedule();
    }, this.cfg.resumeAfter * 1000);
  },
};

// Resolves once a smooth scroll has come to rest.
function settle() {
  return new Promise((done) => {
    const began = performance.now();
    let last = scrollY;
    let moved = false;
    let still = 0;
    (function check() {
      const elapsed = performance.now() - began;
      if (scrollY !== last) { moved = true; still = 0; } else still++;
      last = scrollY;
      if ((moved && still >= 6) || (!moved && elapsed > 400) || elapsed > 2000) return done();
      requestAnimationFrame(check);
    })();
  });
}

/* =========================================================
   Opening the envelope
   ========================================================= */

function openInvite(instant = false) {
  if (opened) return;
  opened = true;
  const intro = $("#intro");
  const finish = () => {
    intro.classList.add("gone");
    document.documentElement.classList.remove("locked");
    document.body.classList.remove("locked");
    $("#main").removeAttribute("aria-hidden");
    $("#dots").hidden = false;
    window.scrollTo(0, 0);
    setupReveals();
    startPetals();
    tickCountdown();
    AutoAdvance.start();
    setTimeout(() => intro.remove(), 1200);
  };
  if (instant || REDUCED) return finish();

  startMusic();
  const steps = [["opening", 0], ["flap-open", 380], ["card-out", 1150], ["zoom", 2050]];
  steps.forEach(([cls, ms]) => setTimeout(() => intro.classList.add(cls), ms));
  setTimeout(finish, 2500);
}

/* =========================================================
   Wiring
   ========================================================= */

function init() {
  document.documentElement.classList.add("locked");
  // A single ceremony (the friends' link) needs no programme, and its details come straight after the cover.
  if (EVENTS.length < 2) {
    $("#programme").remove();
    $("#home").after($("#events"));
  }
  decorate();
  render();
  countdownTimer = setInterval(tickCountdown, 1000);

  const env = $("#envelope");
  env.addEventListener("click", () => openInvite());
  env.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openInvite(); }
  });

  $("#langBtn").addEventListener("click", () => {
    lang = lang === "en" ? "hi" : "en";
    localStorage.setItem("rr-lang", lang);
    const seen = new Set($$(".section").filter((s) => $(".reveal.in", s)).map((s) => s.id));
    render();
    // Sections already revealed stay revealed instead of animating in again.
    seen.forEach((id) => $(`#${id} .reveal`)?.classList.add("in"));
  });

  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) return goTo(go.dataset.go);

    if (e.target.closest("[data-next]")) {
      const next = e.target.closest(".section")?.nextElementSibling;
      return goTo((next?.matches(".section") ? next : $(".event"))?.id);
    }

    const calBtn = e.target.closest(".cal > button");
    $$(".cal-menu").forEach((m) => {
      if (calBtn && m.previousElementSibling === calBtn) return;
      m.hidden = true;
      m.previousElementSibling.setAttribute("aria-expanded", "false");
    });
    if (calBtn) {
      const menu = calBtn.nextElementSibling;
      menu.hidden = !menu.hidden;
      calBtn.setAttribute("aria-expanded", String(!menu.hidden));
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $$(".cal-menu").forEach((m) => (m.hidden = true));
  });

  let resizeTimer;
  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawToran, 200);
  });

  // ?open skips the envelope; ?fireworks previews the celebration.
  if (PARAMS.has("open")) openInvite(true);
  if (PARAMS.has("fireworks")) setTimeout(fireworks, PARAMS.has("open") ? 300 : 3000);
}

init();
