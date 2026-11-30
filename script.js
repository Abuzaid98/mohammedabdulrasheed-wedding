'use strict';

/* =========================
   DESIGN TOKENS (JS mirror)
========================= */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================
   TRANSLATIONS
   Invitation-specific details (people, dates, venue) sit at the top of each
   language so a new invitation only needs these keys changed.
========================= */
const translations = {
  ur: {
    heroGroom: 'محمد عبد الرشید',
    heroBride: 'نورِ چشمی، دُخترِ نیک اختر، سَلَّمَهَا',
    groomName: 'محمد عبد الرشید',
    groomFather: 'فرزند محترمہ و جناب محمد عبد الجبار صاحب',
    groomLocation: 'دعائیں: مرحومہ و مرحوم شیخ عبد الرشید صاحب',
    brideName: 'نورِ چشمی، دُخترِ نیک اختر، سَلَّمَهَا',
    brideFather: 'جناب سید عبد الواحد صاحب',
    nikahLabel: 'نکاح کی تقریب',
    nikahDay: '6',
    nikahMonth: 'دسمبر',
    nikahWeekday: 'بروز اتوار',
    nikahTime: 'بعد نمازِ عصر',
    nikahVenue: 'پیلی مسجد',
    nikahVenueSub: 'ریاست نگر، حیدرآباد',
    receptionLabel: 'تقریبِ استقبالیہ',
    receptionDay: '7',
    receptionMonth: 'دسمبر',
    receptionWeekday: 'بروز پیر',
    receptionTime: 'ڈنر: رات 9:00 بجے',
    receptionVenue: 'ٹی۔ وائی۔ رائل پیلس',
    receptionVenueSub: 'الیاسین کالونی، روشن الدولہ سرکل، بالاپور، حیدرآباد',
    waleemaLabel: 'ولیمہ',
    waleemaDay: '9',
    waleemaMonth: 'دسمبر',
    waleemaWeekday: 'بروز بدھ',
    hijriLabel: 'ہجری تاریخ',
    waleemaHijri: '28 جمادی الثانی 1448 ہجری · ان شاء اللہ',
    waleemaTime: 'ڈنر: رات 9:00 بجے',
    waleemaVenue: 'ایم۔ این۔ آر۔ گارڈن',
    waleemaVenueSub: 'دھانی نگر، سرور نگر ایسٹ، چمپا پیٹ، حیدرآباد',
    footerText: 'محمد عبد الرشید و دختر جناب سید عبد الواحد صاحب · 6–9 دسمبر',

    heroLabel: 'دعوت نامہ',
    heroSub: 'محبت اور دعاؤں کے ساتھ',
    openBtn: 'دعوت نامہ کھولیں',
    welcomeLabel: 'بسم اللہ',
    welcomeHeading: 'ایک مبارک تقریب',
    welcomeText: 'اللہ ﷻ کے فضل و کرم سے، ہم آپ کو اپنے پیارے بیٹے کے نکاح کی مبارک تقریب میں شرکت کی پُرخلوص دعوت دیتے ہیں۔',
    verseRef: 'سورۃ الروم، آیت 21',
    groomLabel: 'دولہا',
    brideLabel: 'دلہن',
    wedsWord: 'WEDS',
    venueLabel: 'مقام',
    timeLabel: 'وقت',
    countdownHeading: 'مبارک دن کا انتظار',
    days: 'دن',
    hours: 'گھنٹے',
    minutes: 'منٹ',
    seconds: 'سیکنڈ',
    blessingHeading: 'دولہا دلہن کے لیے دعا',
    blessingText: 'اللہ ﷻ اس مقدس رشتے کو محبت، رحمت، سکون اور برکت سے نوازے، اور دولہا دلہن کو ایمان، خوشی اور دائمی رفاقت سے بھرپور زندگی عطا فرمائے۔',
    closingText1: 'آپ کی شرکت اور دعائیں اس مبارک موقع کو مزید خاص بنا دیں گی۔',
    closingText2: 'پُرخلوص دعاؤں اور نیک تمناؤں کے ساتھ',
    closingFamily: 'منجانب: اہلِ خانہ دولہا',
    complimentsLabel: 'نیک خواہشات از',
    complimentsNames: 'شیخ رزاق، شیخ غفار، شیخ سلیم، شیخ غوث، شیخ ستار، شیخ احمد، شیخ قادر، عبد الرحمٰن، محمد عبید، عزیز و اقارب'
  },
  en: {
    heroGroom: 'Mohammed Abdul Rasheed',
    heroBride: 'Daughter of Mr. Syed Abdul Wahed Sahab',
    groomName: 'Mohammed Abdul Rasheed',
    groomFather: 'Son of Mrs. & Mr. Mohammed Abdul Jabbar Sahab',
    groomLocation: 'Blessings: Late Mrs. & Mr. Shaik Abdul Rasheed Sahab',
    brideName: 'Daughter of',
    brideFather: 'Mr. Syed Abdul Wahed Sahab',
    nikahLabel: 'NIKAH CEREMONY',
    nikahDay: '6',
    nikahMonth: 'DECEMBER',
    nikahWeekday: 'Sunday',
    nikahTime: 'After Asar',
    nikahVenue: 'Peeli Masjid',
    nikahVenueSub: 'Riyasath Nagar, Hyderabad',
    receptionLabel: 'WEDDING RECEPTION',
    receptionDay: '7',
    receptionMonth: 'DECEMBER',
    receptionWeekday: 'Monday',
    receptionTime: 'Dinner: 9:00 PM',
    receptionVenue: 'T.Y. Royal Palace',
    receptionVenueSub: 'Al-Yaseen Colony, Roshan Dowla Circle, Balapur, Hyderabad',
    waleemaLabel: 'VALIMA',
    waleemaDay: '9',
    waleemaMonth: 'DECEMBER',
    waleemaWeekday: 'Wednesday',
    hijriLabel: 'Hijri Date',
    waleemaHijri: '28th Jamadi-us-Sani, 1448 Hijri · In Sha Allah',
    waleemaTime: 'Dinner: 9:00 PM',
    waleemaVenue: 'M.N.R. Garden',
    waleemaVenueSub: 'Dhani Nagar, Saroornagar East, Champapet, Hyderabad',
    footerText: 'Mohammed Abdul Rasheed & Daughter of Mr. Syed Abdul Wahed Sahab · 6–9 December',

    heroLabel: 'Wedding Invitation',
    heroSub: 'With love and blessings',
    openBtn: 'Open Invitation',
    welcomeLabel: 'Bismillah',
    welcomeHeading: 'A Blessed Union',
    welcomeText: 'With the grace and blessings of Allah ﷻ, we joyfully invite you to share in the blessed occasion of the Nikah of our beloved son.',
    verseRef: 'Surah Ar-Rum 30:21',
    groomLabel: 'The Groom',
    brideLabel: 'The Bride',
    wedsWord: 'WEDS',
    venueLabel: 'Venue',
    timeLabel: 'Time',
    countdownHeading: 'Counting Down To The Blessed Day',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    blessingHeading: 'A Prayer For The Couple',
    blessingText: 'May Allah ﷻ bless this sacred union with love, mercy, tranquility and barakah, and may He grant the couple a life filled with faith, happiness and lasting companionship.',
    closingText1: 'Your presence and prayers will make this blessed occasion even more special.',
    closingText2: 'With heartfelt prayers and warm regards',
    closingFamily: "From the Groom's Family",
    complimentsLabel: 'Best Compliments From',
    complimentsNames: 'Shaik Razzak, Shaik Gaffar, Shaik Saleem, Shaik Ghouse, Shaik Sattar, Shaik Ahmed, Shaik Qadar, Abdul Rahman, Md. Obaid, Near & Dear'
  }
};

const DEFAULT_LANG = 'ur';
let currentLang = DEFAULT_LANG;

/* =========================
   LANGUAGE SWITCHER
========================= */
function applyTranslations(lang) {
  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
}

function setLanguage(lang) {
  if (!translations[lang]) lang = DEFAULT_LANG;
  currentLang = lang;
  const dir = lang === 'ur' ? 'rtl' : 'ltr';

  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', dir);
  applyTranslations(lang);

  // Content containers that sit inside LTR-locked layouts get their own direction
  document.querySelectorAll('[data-i18n-dir]').forEach((el) => el.setAttribute('dir', dir));

  const toggle = document.getElementById('langToggle');
  if (toggle) toggle.setAttribute('data-active', lang);

  document.querySelectorAll('.lang-toggle__option').forEach((opt) => {
    const isActive = opt.getAttribute('data-lang-label') === lang;
    opt.classList.toggle('is-active', isActive);
    opt.setAttribute('aria-pressed', String(isActive));
  });
}

function initLanguageSwitcher() {
  const toggle = document.getElementById('langToggle');
  if (!toggle) return;

  // Urdu is always the opening language
  setLanguage(DEFAULT_LANG);

  toggle.addEventListener('click', (event) => {
    const option = event.target.closest('.lang-toggle__option');
    if (!option) return;
    const lang = option.getAttribute('data-lang-label');
    if (lang !== currentLang) setLanguage(lang);
  });
}

/* =========================
   ENVELOPE OPENING EXPERIENCE
========================= */
function initEnvelope() {
  const envelope = document.getElementById('envelopeScreen');
  const openBtn = document.getElementById('openInvitationBtn');
  const body = document.body;
  if (!envelope || !openBtn) return;

  const durationVar = getComputedStyle(document.documentElement).getPropertyValue('--dur-envelope').trim();
  const duration = prefersReducedMotion ? 50 : (parseFloat(durationVar) * 1000 || 1150);

  openBtn.addEventListener('click', () => {
    envelope.classList.add('is-opening');
    spawnBurstParticles();

    window.setTimeout(() => {
      envelope.classList.add('is-hidden');
      body.classList.remove('envelope-active');
    }, duration);

    window.setTimeout(() => {
      envelope.setAttribute('aria-hidden', 'true');
      envelope.style.display = 'none';
    }, duration + 200);
  });
}

/* =========================
   BUTTON RIPPLE EFFECT
========================= */
function initRippleEffect() {
  document.addEventListener('click', (event) => {
    const btn = event.target.closest('.btn');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);

    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';

    btn.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 700);
  });
}

/* =========================
   PARTICLES
========================= */
function createParticle(container, burst) {
  const particle = document.createElement('span');
  particle.className = burst ? 'particle particle--burst' : 'particle';

  const size = 3 + Math.random() * 5;
  particle.style.setProperty('--size', size + 'px');
  particle.style.left = (10 + Math.random() * 80) + 'vw';
  particle.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');

  if (burst) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 160;
    particle.style.left = '50%';
    particle.style.top = '38%';
    particle.style.setProperty('--bx', Math.cos(angle) * distance + 'px');
    particle.style.setProperty('--by', Math.sin(angle) * distance - 60 + 'px');
    container.appendChild(particle);
    window.setTimeout(() => particle.remove(), 1200);
  } else {
    particle.style.setProperty('--dur', (10 + Math.random() * 10) + 's');
    particle.style.setProperty('--delay', (-Math.random() * 18) + 's');
    container.appendChild(particle);
  }
}

function initAmbientParticles() {
  const field = document.getElementById('particlesField');
  if (!field || prefersReducedMotion) return;

  const count = window.innerWidth < 600 ? 10 : 18;
  for (let i = 0; i < count; i++) createParticle(field, false);
}

function spawnBurstParticles() {
  if (prefersReducedMotion) return;
  const field = document.getElementById('particlesField');
  if (!field) return;

  for (let i = 0; i < 16; i++) createParticle(field, true);
}

/* =========================
   SCROLL PROGRESS
========================= */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  let ticking = false;

  function update() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = Math.min(100, Math.max(0, progress)) + '%';
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  update();
}

/* =========================
   SCROLL REVEAL (IntersectionObserver)
========================= */
function initScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

  targets.forEach((el) => observer.observe(el));
}

function initCoupleUnion() {
  const grid = document.querySelector('.couple-grid');
  if (!grid || prefersReducedMotion || !('IntersectionObserver' in window)) {
    if (grid) grid.classList.add('is-united');
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        window.setTimeout(() => grid.classList.add('is-united'), 500);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  observer.observe(grid);
}

/* =========================
   COUNTDOWN
========================= */
function initCountdown() {
  const target = new Date(2026, 11, 6, 0, 0, 0); // 6 December 2026 (Sunday), local time
  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds')
  };

  if (!els.days) return;

  function pad(n) { return String(n).padStart(2, '0'); }

  function render(value, el) {
    const formatted = pad(value);
    if (el.textContent !== formatted) {
      el.textContent = formatted;
      if (!prefersReducedMotion) {
        el.classList.remove('is-tick');
        void el.offsetWidth;
        el.classList.add('is-tick');
      }
    }
  }

  function tick() {
    const now = new Date();
    let diff = target.getTime() - now.getTime();

    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    render(days, els.days);
    render(hours, els.hours);
    render(minutes, els.minutes);
    render(seconds, els.seconds);

    if (diff <= 0) window.clearInterval(intervalId);
  }

  tick();
  const intervalId = window.setInterval(tick, 1000);
}

/* =========================
   PARALLAX (subtle, desktop only)
========================= */
function initParallax() {
  if (prefersReducedMotion) return;
  const glowOne = document.querySelector('.bg-glow--one');
  const glowTwo = document.querySelector('.bg-glow--two');
  if (!glowOne || !glowTwo) return;

  let ticking = false;

  function update() {
    const y = window.scrollY || 0;
    glowOne.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
    glowTwo.style.transform = `translate3d(0, ${y * -0.04}px, 0)`;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
}

/* =========================
   INIT
========================= */
document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initEnvelope();
  initRippleEffect();
  initAmbientParticles();
  initScrollProgress();
  initScrollReveal();
  initCoupleUnion();
  initCountdown();
  initParallax();
});
