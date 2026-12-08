    /* ============================================================
   हुप्सेकोट स्वास्थ्य चौकी — shared site script
   - Renders header/footer from one template (edit HERE to change
     the logo, name, address or phone site-wide)
   - EN / नेपाली toggle (all text pairs live in data-en / data-np)
   - Mobile nav + gallery filters
   ============================================================ */

/* ---------------------------------------------------------------
   1) SITE SETTINGS — edit these once, they apply on every page
   --------------------------------------------------------------- */
const SITE = {
  nameNP: "हुप्सेकोट स्वास्थ्य चौकी",
  nameEN: "Hupsekot Health Post",
  taglineNP: "हुप्सेकोट गाउँपालिका",
  taglineEN: "Hupsekot Rural Municipality, Nawalpur",
  logo: "images/logo-emblem.png",
  addressNP: "मौलाथर-०६, हुप्सेकोट, नवलपुर",
  addressEN: "Maulathar-06, Hupsekot, Nawalpur",
  phone: "9999999999",
  email: "hupsekothealthpost@gmail.com",
  hours: "सोमबार – शुक्रबार, बिहान ९:०० - बेलुका ५:०० (आपतकालीन सेवा २४ घण्टा)",
  hoursEN: "Mon - Fri, 9:00 AM - 5:00 PM (Emergency service 24 hours)"
};

/* Notices for the top ticker — add / remove lines here, or later
   wire this to the News & Notices custom post type in WordPress. */
const TICKER_NOTICES = [
  { np: "फुर्सद खोप महा-अभियान: श्रावण २० गते देखि सुरु हुनेछ ।", en: "Special immunisation drive begins from Shrawan 20." },
  { np: "स्वास्थ्य चौकीमा निःशुल्क स्वास्थ्य शिविर — हरेक महिनाको १५ गते ।", en: "Free health camp — 15th of every month." },
  { np: "सुरक्षित मातृत्व सेवा उपलब्ध — २४ सै घण्टा ।", en: "Safe motherhood service available 24 hours." }
];

const NAV = [
  { href: "index.html", np: "गृहपृष्ठ", en: "Home" },
  { href: "about.html", np: "हाम्रो बारेमा", en: "About" },
  { href: "services.html", np: "सेवाहरू", en: "Services" },
  { href: "departments.html", np: "इकाइहरू", en: "Departments" },
  { href: "staff.html", np: "स्वास्थ्यकर्मी", en: "Staff" },
  { href: "programs.html", np: "कार्यक्रमहरू", en: "Programs" },
  { href: "gallery.html", np: "ग्यालरी", en: "Gallery" },
  { href: "contact.html", np: "सम्पर्क", en: "Contact" }
];

/* ---------------------------------------------------------------
   1b) LIVE CLOCK — day/date/time shown in the notice bar
   --------------------------------------------------------------- */
const NP_DIGITS = ["०","१","२","३","४","५","६","७","८","९"];
const NP_DAYS = ["आइतबार","सोमबार","मंगलबार","बुधबार","बिहीबार","शुक्रबार","शनिबार"];
const EN_DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const NP_MONTHS = ["जनवरी","फेब्रुअरी","मार्च","अप्रिल","मे","जुन","जुलाई","अगस्ट","सेप्टेम्बर","अक्टोबर","नोभेम्बर","डिसेम्बर"];
const EN_MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function toNpDigits(value) {
  return String(value).replace(/[0-9]/g, d => NP_DIGITS[d]);
}

function formatClock() {
  const now = new Date();
  const pad = n => String(n).padStart(2, "0");
  let h12 = now.getHours() % 12;
  if (h12 === 0) h12 = 12;
  const ampmEN = now.getHours() >= 12 ? "PM" : "AM";
  const ampmNP = now.getHours() >= 12 ? "अपराह्न" : "पूर्वाह्न";

  const en = `${EN_DAYS[now.getDay()]}, ${EN_MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()} · ${pad(h12)}:${pad(now.getMinutes())}:${pad(now.getSeconds())} ${ampmEN}`;
  const np = `${NP_DAYS[now.getDay()]}, ${toNpDigits(now.getDate())} ${NP_MONTHS[now.getMonth()]} ${toNpDigits(now.getFullYear())} · ${toNpDigits(pad(h12))}:${toNpDigits(pad(now.getMinutes()))}:${toNpDigits(pad(now.getSeconds()))} ${ampmNP}`;

  return { en, np };
}

function updateClock() {
  const el = document.getElementById("liveClock");
  if (!el) return;
  const { en, np } = formatClock();
  el.setAttribute("data-en", en);
  el.setAttribute("data-np", np);
  const lang = document.documentElement.getAttribute("lang") === "en" ? "en" : "np";
  el.textContent = lang === "en" ? en : np;
}

/* ---------------------------------------------------------------
   1c) FIXED HEADER OFFSETS — keep notice bar + nav stacked & fixed,
   and push page content down by their combined height
   --------------------------------------------------------------- */
function adjustFixedOffsets() {
  const notice = document.querySelector(".notice-bar");
  const header = document.querySelector("header.site-header");
  if (!notice || !header) return;
  const noticeH = notice.offsetHeight;
  header.style.top = noticeH + "px";
  document.body.style.paddingTop = (noticeH + header.offsetHeight) + "px";
}

/* ---------------------------------------------------------------
   2) RENDER HEADER + FOOTER
   --------------------------------------------------------------- */
function renderHeader(activePage) {
  const navHTML = NAV.map(item =>
    `<a href="${item.href}" class="${item.href === activePage ? "active" : ""}" data-en="${item.en}" data-np="${item.np}">${item.np}</a>`
  ).join("");

  const tickerHTML = TICKER_NOTICES.map(n =>
    `<span data-en="${n.en}" data-np="${n.np}">${n.np}</span>`
  ).join("");

  return `
  <div class="notice-bar">
    <div class="container">
      <span class="bs-date" id="bsDate" data-en="Notices" data-np="जरुरी सूचना"></span>
      <span class="live-clock" id="liveClock"></span>
      <div class="ticker-track"><div id="tickerInner">${tickerHTML}</div></div>
      <div class="lang-toggle" role="group" aria-label="Language">
        <button type="button" data-lang="np" onclick="setLang('np')">नेपाली</button>
        <button type="button" data-lang="en" onclick="setLang('en')">English</button>
      </div>
    </div>
  </div>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="brand">
        <img class="emblem" src="${SITE.logo}" alt="Nepal Government Emblem">
        <span class="brand-text">
          <span class="np" data-en="${SITE.nameEN}" data-np="${SITE.nameNP}">${SITE.nameNP}</span><br>
          <span class="en" data-en="${SITE.taglineEN}" data-np="${SITE.taglineNP}">${SITE.taglineNP}</span>
        </span>
      </a>
      <button class="nav-toggle" aria-label="Menu" onclick="document.querySelector('.main-nav').classList.toggle('open')">&#9776;</button>
      <nav class="main-nav">${navHTML}</nav>
    </div>
  </header>
  `;
}

function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <div class="brand-text">
          <img src="${SITE.logo}" alt="Emblem">
          <span class="np" data-en="${SITE.nameEN}" data-np="${SITE.nameNP}">${SITE.nameNP}</span>
        </div>
        <p data-en="A government health facility serving Hupsekot Rural Municipality and surrounding wards." data-np="हुप्सेकोट गाउँपालिका र वरपरका वडाहरूलाई सेवा पुर्‍याउने सरकारी स्वास्थ्य संस्था ।">हुप्सेकोट गाउँपालिका र वरपरका वडाहरूलाई सेवा पुर्‍याउने सरकारी स्वास्थ्य संस्था ।</p>
      </div>
      <div>
        <h4 data-en="Quick Links" data-np="द्रुत लिङ्कहरू">द्रुत लिङ्कहरू</h4>
        <ul>
          <li><a href="services.html" data-en="Services" data-np="सेवाहरू">सेवाहरू</a></li>
          <li><a href="staff.html" data-en="Our Staff" data-np="स्वास्थ्यकर्मी">स्वास्थ्यकर्मी</a></li>

        </ul>
      </div>
      <div>
        <h4 data-en="Resources" data-np="स्रोतहरू">स्रोतहरू</h4>
        <ul>
          <li><a href="gallery.html" data-en="Media Library" data-np="मिडिया ग्यालरी">मिडिया ग्यालरी</a></li>
          <li><a href="programs.html" data-en="Health Programs" data-np="स्वास्थ्य कार्यक्रम">स्वास्थ्य कार्यक्रम</a></li>
          <li><a href="about.html" data-en="About Us" data-np="हाम्रो बारेमा">हाम्रो बारेमा</a></li>
          <li><a href="contact.html" data-en="Contact" data-np="सम्पर्क">सम्पर्क</a></li>
        </ul>
      </div>
      <div>
        <h4 data-en="Contact" data-np="सम्पर्क">सम्पर्क</h4>
        <ul>
          <li data-en="${SITE.addressEN}" data-np="${SITE.addressNP}">${SITE.addressNP}</li>
          <li>&#9742; ${SITE.phone}</li>
          <li>&#9993; ${SITE.email}</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom" data-en="© 2026 Hupsekot Health Post · Ministry of Health & Population, Government of Nepal" data-np="© २०८३ हुप्सेकोट स्वास्थ्य चौकी · स्वास्थ्य तथा जनसंख्या मन्त्रालय, नेपाल सरकार">© २०८३ हुप्सेकोट स्वास्थ्य चौकी · स्वास्थ्य तथा जनसंख्या मन्त्रालय, नेपाल सरकार</div>
  </footer>`;
}

/* ---------------------------------------------------------------
   3) LANGUAGE TOGGLE
   --------------------------------------------------------------- */
function setLang(lang) {
  document.querySelectorAll("[data-en][data-np]").forEach(el => {
    el.textContent = lang === "en" ? el.getAttribute("data-en") : el.getAttribute("data-np");
  });
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  document.documentElement.setAttribute("lang", lang === "en" ? "en" : "ne");
  localStorage.setItem("hhp_lang", lang);
  updateClock();
}

/* ---------------------------------------------------------------
   4) INIT — call this at the bottom of every page
   --------------------------------------------------------------- */
function initPage(activePage) {
  document.getElementById("site-header").innerHTML = renderHeader(activePage);
  document.getElementById("site-footer").innerHTML = renderFooter();
  const saved = localStorage.getItem("hhp_lang") || "np";
  setLang(saved);

  updateClock();
  setInterval(updateClock, 1000);

  adjustFixedOffsets();
  window.addEventListener("resize", adjustFixedOffsets);
  window.addEventListener("load", adjustFixedOffsets);
}

/* ---------------------------------------------------------------
   5) Gallery / media-library filter (only runs if filter bar exists)
   --------------------------------------------------------------- */
function initGalleryFilters() {
  const bar = document.querySelector(".filter-bar");
  if (!bar) return;
  bar.addEventListener("click", e => {
    const btn = e.target.closest("button[data-filter]");
    if (!btn) return;
    bar.querySelectorAll("button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".media-item").forEach(item => {
      item.style.display = (filter === "all" || item.dataset.category === filter) ? "" : "none";
    });
  });
}

    
