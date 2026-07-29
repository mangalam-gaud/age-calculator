(function () {
  'use strict';

  /* ==============================================================
     1. Config
     ============================================================== */

  const CONFIG = {
    THEME_KEY: 'mangaud_theme',
    DATA_KEY: 'mangaud_data',
    LIFESPAN: 80,
    HEARTBEAT_RATE: 70,
    BREATH_RATE: 16,
    SLEEP_RATIO: 0.33
  };

  const MILESTONES = [1,5,10,13,16,18,21,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95,100];

  /* ==============================================================
     2. DOM Cache
     ============================================================== */

  let $ = {};

  function cacheDOM() {
    const g = id => document.getElementById(id);
    const qs = (s, p) => (p || document).querySelector(s);
    const qsa = (s, p) => (p || document).querySelectorAll(s);

    $.html = document.documentElement;
    $.themeToggle = g('theme-toggle');
    $.mobileToggle = g('mobile-toggle');
    $.mobileMenu = g('mobile-menu');
    $.footerYear = g('footer-year');
    $.toastWrap = g('toast-wrap');

    // Nav
    $.navLinks = qsa('.nav-link');
    $.mobileNavLinks = qsa('.nav-mobile-link');

    // Hero quick
    $.quickForm = g('quick-form');
    $.quickDob = g('quick-dob');
    $.quickResult = g('quick-result');
    $.quickAge = g('quick-age');
    $.quickLabel = g('quick-label');
    $.quickDetails = g('quick-details');

    // Age calculator
    $.ageForm = g('age-form');
    $.dob = g('dob');
    $.asof = g('asof');
    $.ageResult = g('age-result');
    $.ageEmpty = g('age-empty');
    $.ageYears = g('age-years');
    $.ageMonths = g('age-months');
    $.ageDays = g('age-days');
    $.ageHours = g('age-hours');
    $.ageMinutes = g('age-minutes');
    $.ageSeconds = g('age-seconds');
    $.progressRing = g('progress-ring');
    $.progressPct = g('progress-pct');
    $.progressCaption = g('progress-caption');
    $.statHeartbeats = g('stat-heartbeats');
    $.statBreaths = g('stat-breaths');
    $.statOrbits = g('stat-orbits');
    $.statSleep = g('stat-sleep');
    $.identityStage = g('identity-stage');
    $.identityGeneration = g('identity-generation');
    $.identityZodiac = g('identity-zodiac');
    $.identityChinese = g('identity-chinese');
    $.identityDay = g('identity-day');
    $.planetMercury = g('planet-mercury');
    $.planetVenus = g('planet-venus');
    $.planetEarth = g('planet-earth');
    $.planetMars = g('planet-mars');
    $.planetJupiter = g('planet-jupiter');
    $.planetSaturn = g('planet-saturn');
    $.planetUranus = g('planet-uranus');
    $.planetNeptune = g('planet-neptune');
    $.birthdayBadge = g('birthday-badge');
    $.totalSeconds = g('total-seconds');
    $.msPastVal = g('ms-past-val');
    $.msPastDate = g('ms-past-date');
    $.msNextVal = g('ms-next-val');
    $.msNextDate = g('ms-next-date');
    $.leapBadge = g('leap-badge');
    $.specialBadge = g('special-badge');
    $.downloadAge = g('download-age');
    $.fxMatrix = g('fx-matrix');
    $.fxFireworks = g('fx-fireworks');
    $.logoClickDots = null;
    $.cardModal = g('card-modal');
    $.cardCanvas = g('card-preview-canvas');
    $.cardMessage = g('card-message');
    $.cardMsgCount = g('card-msg-count');
    $.cardClose = g('card-close');
    $.cardDownload = g('card-download');
    $.cardThemeOptions = g('card-theme-options');
    $.cdMonths = g('cd-months');
    $.cdDays = g('cd-days');
    $.cdHours = g('cd-hours');
    $.cdMinutes = g('cd-minutes');
    $.cdSeconds = g('cd-seconds');
    $.userName = g('user-name');
    $.speakAge = g('speak-age');
    $.copyAge = g('copy-age');
    $.kbdHint = document.querySelector('.kbd-hint');
    $.calcSubmit = g('calc-submit');
    $.calcToday = g('calc-today');
  }

  /* ==============================================================
     3. Utilities
     ============================================================== */

  const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let konamiIdx = 0;
  let partyMode = false;
  let _prAF = null;

  const EASTER_EGGS = {
    opencode: 'Hello, fellow AI! \u{1F916}',
    mangaud: 'Mangaud in the house! \u{1F525}',
    '42': 'Answer to the Ultimate Question of Life, the Universe, and Everything \u{2728}',
    darth: 'May the Force be with you \u{1F4AB}',
    vader: 'May the Force be with you \u{1F4AB}',
    yoda: 'May the Force be with you \u{1F4AB}',
    harry: 'Mischief managed \u{1F3F0}',
    potter: 'Mischief managed \u{1F3F0}',
    gandalf: 'You shall not pass! \u{1F9D9}\u200D\u2642\uFE0F',
    frodo: 'The ring is destroyed! \u{1F3F7}\uFE0F',
    matrix: 'Wake up, Neo... \u{1F47E}',
    trinity: 'The Matrix has you \u{1F311}',
    neo: 'The Matrix has you \u{1F311}',
    quake: 'Feel the ground shake! \u{1F300}',
    earthquake: 'Feel the ground shake! \u{1F300}'
  };

  function getCalendarDiff(from, to) {
    let years = to.getFullYear() - from.getFullYear();
    let months = to.getMonth() - from.getMonth();
    let days = to.getDate() - from.getDate();
    let hours = to.getHours() - from.getHours();
    let minutes = to.getMinutes() - from.getMinutes();
    let seconds = to.getSeconds() - from.getSeconds();
    let milliseconds = to.getMilliseconds() - from.getMilliseconds();

    if (milliseconds < 0) { milliseconds += 1000; seconds--; }
    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) { const prev = new Date(to.getFullYear(), to.getMonth(), 0); days += prev.getDate(); months--; }
    if (months < 0) { months += 12; years--; }

    return { years, months, days, hours, minutes, seconds, milliseconds };
  }

  function computeAge(dob, asof) {
    if (!dob || !asof || isNaN(dob.getTime()) || isNaN(asof.getTime())) return null;
    if (dob > asof) return null;
    const diff = getCalendarDiff(dob, asof);
    diff.totalMs = asof - dob;
    return diff;
  }

  function formatDiff(d) {
    if (!d) return '';
    return `${d.years}y ${d.months}m ${d.days}d ${d.hours}h ${d.minutes}m ${d.seconds}s`;
  }

  function formatReadable(d) {
    if (!d) return '';
    const p = [];
    if (d.years) p.push(`${d.years} year${d.years !== 1 ? 's' : ''}`);
    if (d.months) p.push(`${d.months} month${d.months !== 1 ? 's' : ''}`);
    if (d.days) p.push(`${d.days} day${d.days !== 1 ? 's' : ''}`);
    if (d.hours) p.push(`${d.hours} hour${d.hours !== 1 ? 's' : ''}`);
    if (d.minutes) p.push(`${d.minutes} minute${d.minutes !== 1 ? 's' : ''}`);
    if (d.seconds) p.push(`${d.seconds} second${d.seconds !== 1 ? 's' : ''}`);
    return p.join(', ');
  }

  function getTotalDays(dob, asof) {
    return Math.floor((asof - dob) / 86400000);
  }

  function getLifeStage(age) {
    if (age < 0) return 'Unborn';
    if (age < 2) return 'Infant';
    if (age < 12) return 'Child';
    if (age < 18) return 'Adolescent';
    if (age < 30) return 'Young Adult';
    if (age < 50) return 'Adult';
    if (age < 65) return 'Middle-aged';
    return 'Senior';
  }

  function getGeneration(year) {
    if (year < 1946) return 'Greatest Generation';
    if (year < 1965) return 'Baby Boomer';
    if (year < 1981) return 'Gen X';
    if (year < 1997) return 'Millennial';
    if (year < 2013) return 'Gen Z';
    return 'Gen Alpha';
  }

  function getZodiac(month, day) {
    const m = month + 1;
    const boundaries = [
      { name: 'Capricorn', m: 1, d: 1 },
      { name: 'Aquarius', m: 1, d: 20 },
      { name: 'Pisces', m: 2, d: 19 },
      { name: 'Aries', m: 3, d: 21 },
      { name: 'Taurus', m: 4, d: 20 },
      { name: 'Gemini', m: 5, d: 21 },
      { name: 'Cancer', m: 6, d: 21 },
      { name: 'Leo', m: 7, d: 23 },
      { name: 'Virgo', m: 8, d: 23 },
      { name: 'Libra', m: 9, d: 23 },
      { name: 'Scorpio', m: 10, d: 23 },
      { name: 'Sagittarius', m: 11, d: 22 },
      { name: 'Capricorn', m: 12, d: 22 }
    ];
    for (let i = boundaries.length - 1; i >= 0; i--) {
      const b = boundaries[i];
      if (m > b.m || (m === b.m && day >= b.d)) return b.name;
    }
    return 'Capricorn';
  }

  function getChineseZodiac(year) {
    const animals = ['Monkey', 'Rooster', 'Dog', 'Pig', 'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat'];
    return animals[((year % 12) + 12) % 12];
  }

  const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  function getDayOfWeek(date) {
    return DAYS[date.getDay()];
  }

  const PLANETS = [
    { id: 'mercury', name: 'Mercury', days: 87.97, el: 'planetMercury' },
    { id: 'venus',   name: 'Venus',   days: 224.7,  el: 'planetVenus' },
    { id: 'earth',   name: 'Earth',   days: 365.25, el: 'planetEarth' },
    { id: 'mars',    name: 'Mars',    days: 687,    el: 'planetMars' },
    { id: 'jupiter', name: 'Jupiter', days: 4333,   el: 'planetJupiter' },
    { id: 'saturn',  name: 'Saturn',  days: 10759,  el: 'planetSaturn' },
    { id: 'uranus',  name: 'Uranus',  days: 30687,  el: 'planetUranus' },
    { id: 'neptune', name: 'Neptune', days: 60190,  el: 'planetNeptune' }
  ];

  /* ==============================================================
     3a. Easter Eggs
     ============================================================== */

  function checkKonami(key) {
    if (key === KONAMI[konamiIdx]) {
      konamiIdx++;
      if (konamiIdx === KONAMI.length) {
        konamiIdx = 0;
        triggerPartyMode();
      }
    } else {
      konamiIdx = 0;
    }
  }

  function triggerPartyMode() {
    if (partyMode || !$.progressRing) return;
    partyMode = true;
    toast('\u{1F389} Developer Mode Activated! \u{2728}', 'success');

    if (typeof gsap === 'undefined') { partyMode = false; return; }

    const colors = ['#FF6B6B','#FFD93D','#6BCB77','#4D96FF','#9B59B6','#FF9FF3','#54A0FF','#5F27CD'];

    // Simple chain — no repeat/yoyo to avoid freezing
    const tl = gsap.timeline({ onComplete: () => { partyMode = false; } });
    colors.forEach((c, i) => {
      tl.to($.progressRing, { stroke: c, duration: .1, ease: 'none' }, i * .08);
    });
    tl.to($.progressRing, { stroke: '', duration: .05, ease: 'none' });

    burstConfetti(window.innerWidth / 2, window.innerHeight / 2);
    setTimeout(() => burstConfetti(window.innerWidth / 3, window.innerHeight / 3), 200);
    setTimeout(() => burstConfetti(window.innerWidth * .66, window.innerHeight * .4), 400);

    document.body.classList.add('party');
    setTimeout(() => document.body.classList.remove('party'), 3000);
  }

  // ---- Name-based Easter Eggs ----

  function checkNameEgg(name) {
    if (!name) return false;
    const lower = name.trim().toLowerCase();
    for (const [key, msg] of Object.entries(EASTER_EGGS)) {
      if (lower === key || lower.includes(key)) {
        toast(msg, 'success');
        if (key === 'matrix' || key === 'neo' || key === 'trinity') startMatrixRain();
        if (key === 'quake' || key === 'earthquake') triggerEarthquake();
        return true;
      }
    }
    return false;
  }

  // ---- Discoverable Click Triggers ----

  let _clickPartyCount = 0;
  let _clickPartyTimer = null;

  function initClickTriggers() {
    // Rapid-click age number 5 times -> party
    if ($.ageYears) {
      $.ageYears.addEventListener('click', () => {
        _clickPartyCount++;
        if (_clickPartyCount === 1) {
          _clickPartyTimer = setTimeout(() => _clickPartyCount = 0, 1500);
        }
        if (_clickPartyCount >= 5) {
          clearTimeout(_clickPartyTimer);
          _clickPartyCount = 0;
          triggerPartyMode();
        }
      });
    }

    // Double-click seconds alive -> Matrix
    if ($.totalSeconds) {
      $.totalSeconds.addEventListener('dblclick', () => startMatrixRain());
    }

    // Triple-click stat-heartbeats -> fireworks
    let _heartClicks = 0;
    if ($.statHeartbeats) {
      $.statHeartbeats.addEventListener('click', () => {
        _heartClicks++;
        if (_heartClicks >= 3) { _heartClicks = 0; startFireworks(); }
        setTimeout(() => _heartClicks = 0, 1500);
      });
    }
  }

  // ---- Keyboard Easter Egg Hints ----

  const EGG_HINTS = [
    '\u{1F52E} Try clicking the age number rapidly\u2026',
    '\u{1F50D} Double-click the seconds counter\u2026',
    '\u{1F30D} Click "Heartbeats" 3 times\u2026',
    '\u{2328} Press P-A-R-T-Y on your keyboard\u2026',
    '\u{1F3B2} Type special names in the Name field\u2026',
    '\u{1F4A5} Click the MG logo 7 times\u2026',
    '\u{1F389} Visit on your birthday for a surprise!',
  ];
  let _hintIdx = 0;

  function showNextHint() {
    toast(EGG_HINTS[_hintIdx % EGG_HINTS.length], 'info');
    _hintIdx++;
  }

  // ---- Matrix Rain (canvas overlay) ----

  let _matrixAnim = null;
  let _matrixTimeout = null;

  function startMatrixRain() {
    if (!$.fxMatrix) return;
    stopMatrixRain();
    $.fxMatrix.hidden = false;
    $.fxMatrix.width = window.innerWidth;
    $.fxMatrix.height = window.innerHeight;
    const ctx = $.fxMatrix.getContext('2d');
    const chars = '\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F30123456789ABCDEF';
    const fontSize = 14;
    const cols = Math.floor($.fxMatrix.width / fontSize);
    const drops = Array.from({ length: cols }, () => Math.random() * -100);

    function draw() {
      if ($.fxMatrix.hidden) return;
      ctx.fillStyle = 'rgba(0,0,0,.04)';
      ctx.fillRect(0, 0, $.fxMatrix.width, $.fxMatrix.height);
      ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = i % 3 === 0 ? '#10B981' : '#064E3B';
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        drops[i]++;
        if (drops[i] * fontSize > $.fxMatrix.height && Math.random() > .98) drops[i] = 0;
      }
      _matrixAnim = requestAnimationFrame(draw);
    }
    draw();
    _matrixTimeout = setTimeout(stopMatrixRain, 8000);
    toast('\u{1F47E} Welcome to the Matrix', 'success');
  }

  function stopMatrixRain() {
    if (_matrixTimeout) { clearTimeout(_matrixTimeout); _matrixTimeout = null; }
    if (_matrixAnim) { cancelAnimationFrame(_matrixAnim); _matrixAnim = null; }
    if ($.fxMatrix) {
      const ctx = $.fxMatrix.getContext('2d');
      ctx.clearRect(0, 0, $.fxMatrix.width, $.fxMatrix.height);
      $.fxMatrix.hidden = true;
    }
  }

  // ---- Fireworks (canvas overlay) ----

  let _fwAnim = null;
  let _fwParticles = [];
  let _fwInterval = null;

  function startFireworks() {
    if (!$.fxFireworks) return;
    stopFireworks();
    $.fxFireworks.hidden = false;
    $.fxFireworks.width = window.innerWidth;
    $.fxFireworks.height = window.innerHeight;
    const ctx = $.fxFireworks.getContext('2d');

    function burst(x, y) {
      const count = 60 + Math.random() * 40;
      const hue = Math.random() * 360;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 4;
        _fwParticles.push({
          x, y, hue,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: .01 + Math.random() * .015,
          size: 2 + Math.random() * 2
        });
      }
    }

    let launches = 0;
    const maxLaunches = 8;
    _fwInterval = setInterval(() => {
      burst(Math.random() * $.fxFireworks.width, Math.random() * $.fxFireworks.height * .5);
      launches++;
      if (launches >= maxLaunches) clearInterval(_fwInterval);
    }, 400);

    function draw() {
      if ($.fxFireworks.hidden) { _fwParticles = []; return; }
      ctx.fillStyle = 'rgba(0,0,0,.15)';
      ctx.fillRect(0, 0, $.fxFireworks.width, $.fxFireworks.height);
      _fwParticles = _fwParticles.filter(p => p.life > 0);
      for (const p of _fwParticles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += .04;
        p.life -= p.decay;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = `hsl(${p.hue}, 100%, 60%)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (_fwParticles.length > 0 || launches < maxLaunches) {
        _fwAnim = requestAnimationFrame(draw);
      } else {
        $.fxFireworks.hidden = true;
      }
    }
    draw();
  }

  function stopFireworks() {
    if (_fwInterval) { clearInterval(_fwInterval); _fwInterval = null; }
    if (_fwAnim) { cancelAnimationFrame(_fwAnim); _fwAnim = null; }
    _fwParticles = [];
    if ($.fxFireworks) {
      const ctx = $.fxFireworks.getContext('2d');
      ctx.clearRect(0, 0, $.fxFireworks.width, $.fxFireworks.height);
      $.fxFireworks.hidden = true;
    }
  }

  // ---- Logo Click Spree ----

  let _logoClicks = 0;
  let _logoDots = null;

  function initLogoSprees() {
    const logo = document.querySelector('.nav-logo');
    if (!logo) return;
    _logoClicks = 0;

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'logo-clicks-dots';
    dotsWrap.style.display = 'none';
    _logoDots = [];
    for (let i = 0; i < 7; i++) {
      const dot = document.createElement('span');
      dot.className = 'logo-dot';
      dotsWrap.appendChild(dot);
      _logoDots.push(dot);
    }
    document.body.appendChild(dotsWrap);
    $.logoClickDots = dotsWrap;

    logo.addEventListener('click', e => {
      e.stopPropagation();
      _logoClicks++;
      dotsWrap.style.display = 'flex';
      if (_logoDots[_logoClicks - 1]) _logoDots[_logoClicks - 1].classList.add('filled');

      if (_logoClicks >= 7) {
        _logoClicks = 0;
        toast('\u{2728} Mangaud Prime \u2014 you found the secret! \u{1F451}', 'success');
        burstConfetti(window.innerWidth / 2, window.innerHeight / 2);
        setTimeout(() => {
          _logoDots.forEach(d => d.classList.remove('filled'));
          dotsWrap.style.display = 'none';
        }, 2000);
      }
    });
  }

  // ---- Earthquake ----

  function triggerEarthquake() {
    if (typeof gsap === 'undefined') return;
    document.body.classList.add('quake');
    gsap.timeline()
      .to('.main-wrap', { x: -6, rotation: -.5, duration: .04, ease: 'none' })
      .to('.main-wrap', { x: 5, rotation: .3, duration: .04, ease: 'none' })
      .to('.main-wrap', { x: -4, rotation: -.4, duration: .04, ease: 'none' })
      .to('.main-wrap', { x: 3, rotation: .2, duration: .04, ease: 'none' })
      .to('.main-wrap', { x: -2, rotation: -.1, duration: .04, ease: 'none' })
      .to('.main-wrap', { x: 1, duration: .04, ease: 'none' })
      .to('.main-wrap', { x: -1, duration: .04, ease: 'none' })
      .to('.main-wrap', { x: 1, duration: .04, ease: 'none' })
      .to('.main-wrap', { x: 0, rotation: 0, duration: .04, ease: 'none' })
      .repeat(2)
      .eventCallback('onComplete', () => document.body.classList.remove('quake'));
    toast('\u{1F300} Earthquake!', 'info');
  }

  // ---- Midnight Mode (auto 12am-5am) ----

  function initMidnightMode() {
    const h = new Date().getHours();
    if (h >= 0 && h < 5) {
      document.body.classList.add('midnight');
      toast('\u{1F319} Night owl mode activated', 'info');
    }
  }

  // ---- Special date helpers ----

  function hasLeapYear(dob) {
    return dob.getMonth() === 1 && dob.getDate() === 29;
  }

  function isMillenniumBaby(dob) {
    return dob.getFullYear() === 2000 && dob.getMonth() === 0 && dob.getDate() === 1;
  }

  /* ==============================================================
     3b. Card Renderer
     ============================================================== */

  const CARD_THEMES = {
    dark:     { bg: ['#0C0A09','#131110','#1A1614'], text: '#FCFCFA', muted: '#6B6560', statBg: 'rgba(255,255,255,.03)', statBorder: 'rgba(255,255,255,.06)' },
    midnight: { bg: ['#0F172A','#1E293B','#334155'], text: '#F1F5F9', muted: '#64748B', statBg: 'rgba(255,255,255,.03)', statBorder: 'rgba(255,255,255,.06)' },
    charcoal:{ bg: ['#1C1917','#292524','#3C3531'], text: '#FCFCFA', muted: '#78716C', statBg: 'rgba(255,255,255,.03)', statBorder: 'rgba(255,255,255,.06)' },
    slate:   { bg: ['#1E293B','#334155','#475569'], text: '#F1F5F9', muted: '#94A3B8', statBg: 'rgba(255,255,255,.03)', statBorder: 'rgba(255,255,255,.06)' },
  };

  function renderCard(canvas, themeKey, customMsg) {
    if (!$.ageYears) return;
    const theme = CARD_THEMES[themeKey] || CARD_THEMES.dark;
    const W = 600, H = 900;
    canvas.width = W * 2;
    canvas.height = H * 2;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);
    ctx.clearRect(0, 0, W, H);

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, theme.bg[0]);
    grad.addColorStop(.5, theme.bg[1]);
    grad.addColorStop(1, theme.bg[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle grid pattern
    ctx.strokeStyle = 'rgba(255,255,255,.03)';
    ctx.lineWidth = .5;
    for (let x = 0; x <= W; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y <= H; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Top accent bar
    const accent = ctx.createLinearGradient(0, 0, W, 0);
    accent.addColorStop(0, '#10B981');
    accent.addColorStop(.5, '#34D399');
    accent.addColorStop(1, '#FBBF24');
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, W, 5);

    // ---- Brand ----
    ctx.shadowColor = 'rgba(16,185,129,.12)';
    ctx.shadowBlur = 15;
    ctx.fillStyle = theme.text;
    ctx.font = 'bold 28px "Syne",sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Mangaud', W / 2, 72);
    ctx.shadowBlur = 0;
    ctx.fillStyle = theme.muted;
    ctx.font = '11px "Space Grotesk",sans-serif';
    ctx.fillText('Precision Life Analytics', W / 2, 94);

    // ---- Age ring visual ----
    const ringCX = W / 2, ringCY = 200, ringR = 72;
    ctx.beginPath();
    ctx.arc(ringCX, ringCY, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.06)';
    ctx.lineWidth = 8;
    ctx.stroke();

    // Age arc (estimate life progress)
    const age = parseFloat($.ageYears.textContent) || 0;
    const pct = Math.min(age / 80, 1);
    ctx.beginPath();
    ctx.arc(ringCX, ringCY, ringR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Age number inside ring
    ctx.shadowColor = 'rgba(16,185,129,.15)';
    ctx.shadowBlur = 20;
    ctx.fillStyle = theme.text;
    ctx.font = 'bold 54px "Syne",sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText($.ageYears.textContent, ringCX, ringCY - 4);
    ctx.shadowBlur = 0;
    ctx.fillStyle = theme.muted;
    ctx.font = '11px "Space Grotesk",sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('years', ringCX, ringCY + 30);

    ctx.textBaseline = 'alphabetic';

    // ---- Stats section ----
    const stats = [
      { label: 'Total Time', value: `${$.ageYears.textContent}y ${$.ageMonths.textContent}m ${$.ageDays.textContent}d`, icon: '\u{1F4C5}' },
      { label: 'Seconds Alive', value: $.totalSeconds ? $.totalSeconds.textContent : '0', icon: '\u{23F1}' },
      { label: 'Life Stage', value: $.identityStage ? $.identityStage.textContent : '—', icon: '\u{1F9CD}' },
      { label: 'Generation', value: $.identityGeneration ? $.identityGeneration.textContent : '—', icon: '\u{1F4C8}' },
    ];

    const statStartY = 300;
    const statGap = 76;
    const statH = 62;

    stats.forEach((s, i) => {
      const y = statStartY + i * statGap;

      ctx.fillStyle = theme.statBg;
      ctx.beginPath();
      ctx.roundRect(40, y, W - 80, statH, 10);
      ctx.fill();

      ctx.strokeStyle = theme.statBorder;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(40, y, W - 80, statH, 10);
      ctx.stroke();

      ctx.fillStyle = theme.text;
      ctx.font = 'bold 16px "Space Grotesk",sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`${s.icon}  ${s.label}`, 58, y + 26);

      ctx.fillStyle = theme.muted;
      ctx.font = '13px "Space Grotesk",sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(s.value, W - 58, y + 26);
    });

    // ---- Identity row ----
    ctx.fillStyle = theme.statBg;
    ctx.beginPath();
    ctx.roundRect(40, statStartY + 4 * statGap, W - 80, 40, 10);
    ctx.fill();

    ctx.fillStyle = theme.muted;
    ctx.font = '12px "Space Grotesk",sans-serif';
    ctx.textAlign = 'center';
    const zodiac = $.identityZodiac ? $.identityZodiac.textContent : '—';
    const chinese = $.identityChinese ? $.identityChinese.textContent : '—';
    const day = $.identityDay ? $.identityDay.textContent : '—';
    ctx.fillText(`\u{1F90D} ${zodiac}  \u{00B7}  \u{1F9EE} ${chinese}  \u{00B7}  \u{1F4C5} ${day}`, W / 2, statStartY + 4 * statGap + 26);

    // ---- Name + message ----
    const name = $.userName ? $.userName.value.trim() || 'You' : 'You';
    ctx.fillStyle = theme.text;
    ctx.font = 'bold 18px "Syne",sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(name, 40, 670);

    if (customMsg) {
      ctx.fillStyle = theme.muted;
      ctx.font = 'italic 13px "Space Grotesk",sans-serif';
      ctx.textAlign = 'left';
      wrapText(ctx, customMsg, 40, 700, W - 80, 20, 3);
    }

    // ---- Footer ----
    ctx.fillStyle = theme.muted;
    ctx.font = '10px "Space Grotesk",sans-serif';
    ctx.textAlign = 'center';
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    ctx.fillText(`Generated ${dateStr}  \u{00B7}  mangaud.app`, W / 2, H - 30);

    return canvas;
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = text.split(' ');
    let line = '', lineCount = 0;
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y);
        line = w;
        y += lineHeight;
        lineCount++;
        if (lineCount >= maxLines) { ctx.fillText(line + '…', x, y); return; }
      } else {
        line = test;
      }
    }
    if (line && lineCount < maxLines) ctx.fillText(line, x, y);
  }

  let _cardTheme = 'dark';
  let _rendering = false;

  function openCardModal() {
    if (!ageData || !ageData.diff) { toast('Calculate your age first', 'error'); return; }
    if (!$.cardModal) return;
    $.cardModal.hidden = false;
    _cardTheme = 'dark';
    if ($.cardMessage) $.cardMessage.value = '';
    if ($.cardMsgCount) $.cardMsgCount.textContent = '0 / 80';

    // Reset theme buttons
    if ($.cardThemeOptions) {
      $.cardThemeOptions.querySelectorAll('.card-theme-btn').forEach(b => b.classList.remove('is-active'));
      const def = $.cardThemeOptions.querySelector('[data-theme="dark"]');
      if (def) def.classList.add('is-active');
    }

    renderPreview();
    if (typeof gsap !== 'undefined') {
      gsap.fromTo($.cardModal.querySelector('.card-modal'), { opacity: 0, y: 20, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .35, ease: 'power3.out' });
    }
  }

  function renderPreview() {
    if (_rendering || !$.cardCanvas) return;
    _rendering = true;
    renderCard($.cardCanvas, _cardTheme, $.cardMessage ? $.cardMessage.value : '');
    _rendering = false;
  }

  function closeCardModal() {
    if ($.cardModal) $.cardModal.hidden = true;
  }

  function downloadCardPNG() {
    if (!$.cardCanvas) return;
    const offscreen = document.createElement('canvas');
    renderCard(offscreen, _cardTheme, $.cardMessage ? $.cardMessage.value : '');
    const link = document.createElement('a');
    link.download = 'mangaud-age-card.png';
    link.href = offscreen.toDataURL('image/png');
    link.click();
    toast('Card downloaded!', 'success');
  }

  function formatNumber(num) {
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return Math.round(num).toLocaleString();
  }

  /* ==============================================================
     4. Theme
     ============================================================== */

  function initTheme() {
    try {
      const saved = localStorage.getItem(CONFIG.THEME_KEY);
      if (saved) { $.html.setAttribute('data-theme', saved); return; }
    } catch {}
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      $.html.setAttribute('data-theme', 'dark');
    }
  }

  function toggleTheme() {
    const cur = $.html.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    $.html.setAttribute('data-theme', next);
    try { localStorage.setItem(CONFIG.THEME_KEY, next); } catch {}
  }

  /* ==============================================================
     5. Persistence
     ============================================================== */

  function saveData() {
    try {
      const data = {};
      if ($.dob && $.dob.value) data.dob = $.dob.value;
      if ($.userName && $.userName.value.trim()) data.name = $.userName.value.trim();
      if ($.asof && $.asof.value) data.asof = $.asof.value;
      localStorage.setItem(CONFIG.DATA_KEY, JSON.stringify(data));
    } catch {}
  }

  function loadData() {
    try {
      const hash = location.hash.replace('#','').trim();
      if (hash && /^\d{4}-\d{2}-\d{2}$/.test(hash)) {
        if ($.dob) $.dob.value = hash;
        return hash;
      }
      const raw = localStorage.getItem(CONFIG.DATA_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (data.dob && $.dob) $.dob.value = data.dob;
      if (data.name && $.userName) $.userName.value = data.name;
      if (data.asof && $.asof) $.asof.value = data.asof;
      return data.dob || null;
    } catch { return null; }
  }

  /* ==============================================================
     6. Toast
     ============================================================== */

  function toast(message, type) {
    if (!$.toastWrap) return;
    const t = document.createElement('div');
    t.className = 'toast toast--' + (type || 'info');

    let iconPath = '';
    if (type === 'success') iconPath = '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>';
    else if (type === 'error') iconPath = '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>';
    else iconPath = '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>';

    t.innerHTML =
      `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPath}</svg>` +
      `<span class="toast-msg">${message}</span>` +
      `<button class="toast-close" type="button" onclick="this.parentElement.remove()">&times;</button>`;
    $.toastWrap.appendChild(t);

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(t, { opacity: 0, x: 80, scale: .9 }, { opacity: 1, x: 0, scale: 1, duration: .4, ease: 'back.out(1.7)' });
    }

    setTimeout(() => {
      if (typeof gsap !== 'undefined') {
        gsap.to(t, { opacity: 0, x: 40, scale: .9, duration: .3, ease: 'power2.in', onComplete: () => { if (t.parentNode) t.remove(); } });
      } else {
        if (t.parentNode) t.remove();
      }
    }, 4000);
  }

  /* ==============================================================
     6. Mobile Menu
     ============================================================== */

  function initMobileMenu() {
    if (!$.mobileToggle || !$.mobileMenu) return;

    $.mobileToggle.addEventListener('click', () => {
      const open = $.mobileToggle.getAttribute('aria-expanded') === 'true';
      $.mobileToggle.setAttribute('aria-expanded', String(!open));
      if (open) {
        $.mobileMenu.classList.remove('open');
        $.mobileMenu.setAttribute('hidden', '');
      } else {
        $.mobileMenu.classList.add('open');
        $.mobileMenu.removeAttribute('hidden');
      }
    });

    $.mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        $.mobileToggle.setAttribute('aria-expanded', 'false');
        $.mobileMenu.classList.remove('open');
        $.mobileMenu.setAttribute('hidden', '');
      });
    });
  }

  /* ==============================================================
     7. Speech
     ============================================================== */

  let isSpeaking = false;

  const LANG_VOICES = { en: 'en-US', hi: 'hi-IN', mr: 'hi-IN', awa: 'hi-IN' };
  const LANG_TAGS = { en: 'en-US', hi: 'hi-IN', mr: 'mr-IN', awa: 'hi-IN' };

  function pickVoice(lang) {
    const v = window.speechSynthesis.getVoices();
    if (!v || !v.length) return null;
    const voiceLang = LANG_VOICES[lang] || 'en-US';

    const femaleHints = ['female','zira','kalpana','susan','linda','mary','karen','nancy','betty','samantha','vicki','tessa','moira','marta','catherine','hazel','ayana','lipi','heera','lekha','nita','priya'];
    const maleHints = ['male','david','mark','ravi','james','daniel','john','alex','paul','mike','aarav','arav','madhur','prabhat','hemant','steffen','stefan','george','peter','richard','tomas','william','steve','robert','harold','frank','charles','richard'];

    const langVoices = v.filter(vv => vv.lang.toLowerCase().startsWith(voiceLang.slice(0,2)));

    const isMale = voice => maleHints.some(h => (voice.name||'').toLowerCase().includes(h));
    const isFemale = voice => femaleHints.some(h => (voice.name||'').toLowerCase().includes(h));

    const male = langVoices.filter(isMale);
    if (male.length) return male[male.length - 1];

    const neutral = langVoices.filter(vv => !isFemale(vv));
    if (neutral.length) return neutral[neutral.length - 1];

    if (langVoices.length) return langVoices[langVoices.length - 1];

    const enVoices = v.filter(vv => vv.lang.startsWith('en'));
    const enMale = enVoices.filter(isMale);
    if (enMale.length) return enMale[enMale.length - 1];
    if (enVoices.length) return enVoices[enVoices.length - 1];

    return null;
  }

  const LANG_TEXTS = {
    en: {
      greeting: (name) => name
        ? `Greetings and salutations, ${name}! Let me take you through the story of your life, measured in moments and milestones.`
        : `Greetings and salutations! Let me take you through the story of your life, measured in moments and milestones.`,
      age: (d, stage, cdM, cdD) =>
        `You are ${formatReadable(d)} old. ` +
        `That is exactly ${d.years} years, ${d.months} months, and ${d.days} days. ` +
        `You are in the ${stage} stage of life. ` +
        `Your next birthday arrives in ${cdM} months and ${cdD} days. ` +
        `Every heartbeat, every breath, every orbit around the sun has brought you here.`,
      blessing: 'May your coming days be filled with radiant joy, profound purpose, and the warmth of loved ones. Go forth and shine!'
    },
    hi: {
      greeting: (name) => name
        ? `नमस्ते ${name}! आइए आपकी आयु की यात्रा को जानें और महसूस करें।`
        : `नमस्ते! आइए आपकी आयु की यात्रा को जानें और महसूस करें।`,
      age: (d, stage, cdM, cdD) =>
        `आपकी आयु ${formatReadable(d)} है। ` +
        `यानी ${d.years} साल, ${d.months} महीने, और ${d.days} दिन। ` +
        `आप जीवन की ${stage} अवस्था में हैं। ` +
        `आपका अगला जन्मदिन ${cdM} महीने और ${cdD} दिन में है। ` +
        `हर पल, हर साँस, हर दिन आपकी कहानी लिख रहा है।`,
      blessing: 'आपको लंबी उम्र, उत्तम स्वास्थ्य, और अपार सफलता मिले। आपका जीवन खुशियों से भरा रहे!'
    },
    mr: {
      greeting: (name) => name
        ? `नमस्कार ${name}! तुमच्या वयाचा प्रवास जाणून घेऊ या आणि अनुभवू या.`
        : `नमस्कार! तुमच्या वयाचा प्रवास जाणून घेऊ या आणि अनुभवू या.`,
      age: (d, stage, cdM, cdD) =>
        `तुमचे वय ${formatReadable(d)} आहे. ` +
        `म्हणजे ${d.years} वर्षे, ${d.months} महिने, आणि ${d.days} दिवस. ` +
        `तुम्ही जीवनाच्या ${stage} अवस्थेत आहात. ` +
        `तुमचा पुढचा वाढदिवस ${cdM} महिने आणि ${cdD} दिवसांत येत आहे. ` +
        `प्रत्येक श्वास, प्रत्येक क्षण तुमची गोष्ट सांगत आहे.`,
      blessing: 'तुम्हाला दीर्घायुष्य, चांगले आरोग्य आणि अपार आनंद लाभो. तुमचे आयुष्य सुखाने भरलेले राहो!'
    },
    awa: {
      greeting: (name) => name
        ? `राम राम ${name}! आपने उमर के सफर के बारे में बतावा जावे, सुनावा जावे।`
        : `राम राम! आपने उमर के सफर के बारे में बतावा जावे, सुनावा जावे।`,
      age: (d, stage, cdM, cdD) =>
        `आपने उमर ${formatReadable(d)} है। ` +
        `मतलब ${d.years} साल, ${d.months} महीना, और ${d.days} दिन। ` +
        `आप जिंदगी के ${stage} अवस्था में हैं। ` +
        `आपने अगला जनमदिन ${cdM} महीना और ${cdD} दिन में आवत है। ` +
        `हर साँस, हर पल आपने कहानी सुना रहा है।`,
      blessing: 'आपका जिंदगी खुशी से भरल रहे, भगवान आपका सब सुख देवे। नाचो, गाओ, और जिंदगी के हर पल का मजा लेओ!'
    }
  };

  function getLang() {
    const r = document.querySelector('input[name="voice-lang"]:checked');
    return (r && LANG_TEXTS[r.value]) ? r.value : 'en';
  }

  function speakText(text) {
    if (!window.speechSynthesis) {
      toast('Speech not supported in this browser', 'error');
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      isSpeaking = false;
      toast('Speech stopped', 'info');
      return;
    }
    if (!text || !text.trim()) {
      toast('Nothing to speak', 'error');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.88;
    utterance.pitch = 0.95;
    utterance.volume = 1;

    const lang = getLang();
    utterance.lang = LANG_TAGS[lang] || 'en-US';

    const voice = pickVoice(lang);
    if (voice) utterance.voice = voice;
    else if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        const v2 = pickVoice(lang);
        if (v2) utterance.voice = v2;
        window.speechSynthesis.speak(utterance);
      }, { once: true });
      return;
    }

    utterance.onstart = () => { isSpeaking = true; };
    utterance.onend = () => { isSpeaking = false; };
    utterance.onerror = () => { isSpeaking = false; };

    window.speechSynthesis.speak(utterance);
    toast('Speaking\u2026', 'info');
  }

  function speakAgeResult(diff) {
    if (!diff) return;
    const lang = getLang();
    const t = LANG_TEXTS[lang];
    if (!t) return speakText(formatReadable(diff) + ' old.');

    const name = $.userName ? $.userName.value.trim() : '';
    const stage = $.identityStage ? $.identityStage.textContent : 'adult';
    const cdM = $.cdMonths ? $.cdMonths.textContent : '0';
    const cdD = $.cdDays ? $.cdDays.textContent : '0';

    let text = t.greeting(name) + ' ';
    text += t.age(diff, stage, cdM, cdD) + ' ';
    text += t.blessing;
    speakText(text);
  }

  /* ==============================================================
     8. Age Calculator
     ============================================================== */

  let ageData = null;
  let liveFrameId = null;
  let lastLiveMs = 0;

  /* ==============================================================
     8a. Magic — Rolling counter
     ============================================================== */

  function animateNumber(el, target, duration) {
    if (!el) return;
    if (typeof gsap === 'undefined') { el.textContent = target; return; }
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: duration || 1.8,
      ease: 'power3.out',
      onUpdate: () => { el.textContent = Math.round(obj.val); }
    });
  }

  /* ==============================================================
     8b. Magic — Confetti burst
     ============================================================== */

  function burstConfetti(x, y) {
    if (typeof gsap === 'undefined') return;
    const colors = ['#10B981','#34D399','#FBBF24','#FCD34D','#F59E0B','#FFF'];
    const shapes = ['circle','rect'];
    const els = [];
    for (let i = 0; i < 40; i++) {
      const el = document.createElement('div');
      const shape = shapes[i % 2];
      const size = 4 + Math.random() * 6;
      const radius = shape === 'circle' ? '50%' : '2px';
      el.style.cssText = `position:fixed;width:${size}px;height:${size}px;border-radius:${radius};background:${colors[i%6]};pointer-events:none;z-index:9999;`;
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      document.body.appendChild(el);
      els.push(el);
      gsap.to(el, {
        x: (Math.random() - 0.5) * 400,
        y: (Math.random() - 0.5) * 400 + 80,
        rotation: Math.random() * 720 - 360,
        scale: Math.random() * 1.5,
        opacity: 0,
        duration: 0.8 + Math.random() * 1.2,
        ease: 'power3.out',
        delay: Math.random() * 0.15,
      });
    }
    // Hard cleanup after max possible animation duration
    setTimeout(() => {
      els.forEach(el => { if (el.parentNode) el.remove(); });
    }, 3000);
  }

  function calculateAge(dobStr, asofStr) {
    const dob = new Date(dobStr);
    const asof = asofStr ? new Date(asofStr) : new Date();
    const diff = computeAge(dob, asof);
    if (!diff) {
      toast('Birth date must be before the reference date', 'error');
      return;
    }

    ageData = { dob, asof, diff };
    displayAge(dob, asof, diff, true);
    updateCountdown(new Date());

    if (typeof gsap !== 'undefined') {
      if ($.ageResult) gsap.fromTo($.ageResult, { autoAlpha: 0, scale: .95, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: .6, ease: 'power3.out', clearProps: 'scale' });
      if ($.ageYears) {
        animateNumber($.ageYears, diff.years, 1.8);
        const rect = $.ageYears.getBoundingClientRect();
        burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
        if ($.ageYears._heartbeat) $.ageYears._heartbeat.play();
      }
    }
    $.ageResult.hidden = false;
    $.ageEmpty.hidden = true;
    startLiveLoop();
    saveData();
    checkNameEgg($.userName ? $.userName.value : '');
    if (!window._shortcutsHinted) {
      window._shortcutsHinted = true;
      toast('Keyboard: S=speak \u00B7 C=copy \u00B7 Esc=clear', 'info');
    }
    toast('Age calculated', 'success');
    scrollToResult($.ageResult);
  }

  function displayAge(dob, asof, diff, animate) {
    $.ageResult.hidden = false;
    $.ageEmpty.hidden = true;
    const age = diff.years;
    if (!animate && $.ageYears) $.ageYears.textContent = age;
    if ($.ageMonths) $.ageMonths.textContent = diff.months;
    if ($.ageDays) $.ageDays.textContent = diff.days;
    if ($.ageHours) $.ageHours.textContent = diff.hours;
    if ($.ageMinutes) $.ageMinutes.textContent = diff.minutes;
    if ($.ageSeconds) $.ageSeconds.textContent = diff.seconds;

    const pct = Math.min(age / CONFIG.LIFESPAN * 100, 100);
    const circ = 314.16;
    const offset = circ - (pct / 100) * circ;

    if ($.progressRing) {
      if (animate && typeof gsap !== 'undefined') {
        gsap.to($.progressRing, { strokeDashoffset: offset, duration: 1.5, ease: 'power2.out' });
      } else {
        $.progressRing.setAttribute('stroke-dashoffset', offset);
      }
    }
    if ($.progressPct) $.progressPct.textContent = pct.toFixed(1) + '%';
    if ($.progressCaption) $.progressCaption.textContent = `Based on ${CONFIG.LIFESPAN}-year life expectancy`;

    const totalDays = getTotalDays(dob, asof);
    const totalMin = totalDays * 24 * 60;
    if ($.statHeartbeats) $.statHeartbeats.textContent = formatNumber(totalMin * CONFIG.HEARTBEAT_RATE);
    if ($.statBreaths) $.statBreaths.textContent = formatNumber(totalMin * CONFIG.BREATH_RATE);
    if ($.statOrbits) $.statOrbits.textContent = Math.floor(age);
    if ($.statSleep) $.statSleep.textContent = ((totalDays * 24 * CONFIG.SLEEP_RATIO) / (365 * 24)).toFixed(1) + ' yrs';

    if ($.identityStage) $.identityStage.textContent = getLifeStage(age);
    if ($.identityGeneration) $.identityGeneration.textContent = getGeneration(dob.getFullYear());
    if ($.identityZodiac) $.identityZodiac.textContent = getZodiac(dob.getMonth(), dob.getDate());
    if ($.identityChinese) $.identityChinese.textContent = getChineseZodiac(dob.getFullYear());
    if ($.identityDay) $.identityDay.textContent = getDayOfWeek(dob);

    const totalDaysFloat = (asof - dob) / 86400000;
    PLANETS.forEach(p => {
      const val = totalDaysFloat / p.days;
      const el = $[p.el];
      if (el) el.textContent = val >= 100 ? Math.round(val).toLocaleString() : val.toFixed(2);
    });

    // Total seconds
    const totalSec = Math.floor((asof - dob) / 1000);
    if ($.totalSeconds) $.totalSeconds.textContent = totalSec.toLocaleString();

    // Birthday detection
    const today = new Date();
    const isBirthday = dob.getMonth() === today.getMonth() && dob.getDate() === today.getDate();
    if ($.birthdayBadge) $.birthdayBadge.hidden = !isBirthday;
    if (isBirthday) startFireworks();

    // Special date badges
    if ($.leapBadge) $.leapBadge.hidden = !hasLeapYear(dob);
    if ($.specialBadge) {
      if (isMillenniumBaby(dob)) {
        $.specialBadge.hidden = false;
        $.specialBadge.textContent = '\u{1F4AB} Millennium Baby!';
      } else {
        $.specialBadge.hidden = true;
      }
    }

    // Life milestones
    const birthYear = dob.getFullYear();
    const past = MILESTONES.slice().reverse().find(m => m <= age);
    const next = MILESTONES.find(m => m > age);
    if ($.msPastVal) {
      $.msPastVal.textContent = past != null ? `${past} years old` : '—';
      if ($.msPastDate && past != null) {
        const d = new Date(birthYear + past, dob.getMonth(), dob.getDate());
        $.msPastDate.textContent = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }
    }
    if ($.msNextVal && next != null) {
      $.msNextVal.textContent = `${next} years old`;
      const nd = new Date(birthYear + next, dob.getMonth(), dob.getDate());
      if (nd > asof) {
        const diffMs = nd - asof;
        const diffD = Math.floor(diffMs / 86400000);
        const diffH = Math.floor((diffMs % 86400000) / 3600000);
        $.msNextDate.textContent = `in ${diffD}d ${diffH}h \u00B7 ${nd.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
      } else {
        $.msNextDate.textContent = nd.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }
    } else if ($.msNextDate) {
      $.msNextDate.textContent = '';
    }

    document.body.dataset.ageTheme = age < 13 ? 'child' : age < 20 ? 'teen' : age < 60 ? 'adult' : 'senior';
  }

  function startLiveLoop() {
    stopLiveLoop();
    lastLiveMs = 0;
    const tick = (ts) => {
      if (!ageData) return;
      if (!document.hidden && (lastLiveMs === 0 || ts - lastLiveMs >= 50)) {
        refreshAge();
        lastLiveMs = ts;
      }
      liveFrameId = requestAnimationFrame(tick);
    };
    liveFrameId = requestAnimationFrame(tick);
  }

  function stopLiveLoop() {
    if (liveFrameId !== null) { cancelAnimationFrame(liveFrameId); liveFrameId = null; }
  }

  function refreshAge() {
    if (!ageData) return;
    const now = new Date();
    const diff = getCalendarDiff(ageData.dob, now);
    ageData.diff = diff;
    displayAge(ageData.dob, now, diff);
    updateCountdown(now);

    const secs = Math.floor((now - ageData.dob) / 1000);
    if ($.totalSeconds) {
      $.totalSeconds.textContent = secs.toLocaleString();
    }

    // Milestone celebrations (1M, 10M, 100M, 1B seconds)
    // Only fire during live session — never on initial load
    if (ageData._lastSecs === undefined) {
      ageData._lastSecs = secs;
    } else {
      const milestones = [1000000, 10000000, 100000000, 1000000000];
      for (const ms of milestones) {
        if (ageData._lastSecs < ms && secs >= ms) {
          toast(`\u{1F386} ${ms.toLocaleString()} seconds alive! \u{2728}`, 'success');
          burstConfetti(window.innerWidth / 2, window.innerHeight / 2);
          startFireworks();
          break;
        }
      }
      ageData._lastSecs = secs;
    }
  }

  function updateCountdown(now) {
    if (!ageData) return;
    const y = now.getFullYear();
    const next = new Date(y, ageData.dob.getMonth(), ageData.dob.getDate());
    if (next < now) next.setFullYear(y + 1);

    if (!$.cdMonths || !$.cdDays || !$.cdHours || !$.cdMinutes || !$.cdSeconds) return;
    const diff = next - now;
    if (diff <= 0) {
      $.cdMonths.textContent = '\u{1F389}';
      $.cdDays.textContent = 'Happy';
      $.cdHours.textContent = 'Birth';
      $.cdMinutes.textContent = 'Day!';
      $.cdSeconds.textContent = '\u{1F389}';
      return;
    }

    const sec = Math.floor(diff / 1000);
    $.cdMonths.textContent = Math.floor(sec / (30.44 * 86400));
    $.cdDays.textContent = Math.floor((sec % (30.44 * 86400)) / 86400);
    $.cdHours.textContent = Math.floor((diff % 86400000) / 3600000);
    $.cdMinutes.textContent = Math.floor((diff % 3600000) / 60000);
    $.cdSeconds.textContent = Math.floor((diff % 60000) / 1000);
  }

  function scrollToResult(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offset = window.pageYOffset + rect.top - 100;
    if (typeof gsap !== 'undefined') {
      gsap.to(window, { duration: .5, scrollTo: { y: offset }, ease: 'power2.out' });
    } else {
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  }

  /* ==============================================================
     9. Copy
     ============================================================== */

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast('Copied!', 'success')).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast('Copied!', 'success'); } catch { toast('Failed to copy', 'error'); }
    document.body.removeChild(ta);
  }

  /* ==============================================================
     10. GSAP Animations
     ============================================================== */

  function initMouseParallax() {
    const hero = document.querySelector('.hero');
    if (!hero || window.innerWidth < 768) return;
    const orbs = hero.querySelectorAll('.orb');
    let x = 0, y = 0, cx = 0, cy = 0;

    hero.addEventListener('mousemove', e => {
      const rect = hero.getBoundingClientRect();
      x = (e.clientX - rect.left) / rect.width - 0.5;
      y = (e.clientY - rect.top) / rect.height - 0.5;
    });

    function tick() {
      cx += (x - cx) * 0.05;
      cy += (y - cy) * 0.05;
      try {
        orbs.forEach((orb, i) => {
          const f = (i + 1) * 15;
          orb.style.transform = `translate(${cx * f}px, ${cy * f}px)`;
        });
      } catch (e) { /* safe */ }
      _prAF = requestAnimationFrame(tick);
    }
    _prAF = requestAnimationFrame(tick);

    const spotlight = document.createElement('div');
    spotlight.style.cssText = 'position:fixed;pointer-events:none;z-index:1;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(16,185,129,.04),transparent 70%);transition:left 0.3s,top 0.3s;mix-blend-mode:screen;';
    spotlight.style.left = '-300px';
    spotlight.style.top = '-300px';
    document.body.prepend(spotlight);

    document.addEventListener('mousemove', e => {
      spotlight.style.left = (e.clientX - 300) + 'px';
      spotlight.style.top = (e.clientY - 300) + 'px';
    });
  }

  function initHeartbeat() {
    if (typeof gsap === 'undefined') return;
    const el = document.getElementById('age-years');
    if (!el) return;
    const tl = gsap.timeline({ paused: true, repeat: -1, yoyo: true });
    const glow = 'drop-shadow(0 0 12px rgba(16,185,129,.3))';
    tl.to(el, { scale: 1.03, filter: glow, duration: .15, ease: 'power1.in' })
      .to(el, { scale: 1, filter: 'none', duration: .5, ease: 'power1.out' });
    el._heartbeat = tl;
  }

  function initGSAP() {
    if (typeof gsap === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger, TextPlugin, ScrollToPlugin);
    if (ScrollTrigger) {
      ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });
    }

    // ---- Premium scroll-triggered reveals ----

    gsap.utils.toArray('[data-anim]').forEach(el => {
      const type = el.dataset.anim || 'fade';
      const delay = parseFloat(el.style.getPropertyValue('--delay')) || 0;

      const cfg = { scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' } };

      if (type === 'fade') {
        gsap.fromTo(el, { opacity: 0, y: 40, scale: .98 }, { opacity: 1, y: 0, scale: 1, duration: .7, delay, ease: 'power3.out', scrollTrigger: cfg.scrollTrigger });
      } else if (type === 'slide') {
        gsap.fromTo(el, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: .8, delay, ease: 'power4.out', scrollTrigger: cfg.scrollTrigger });
      } else if (type === 'stagger') {
        gsap.fromTo(el.children, { opacity: 0, y: 24, scale: .95 }, { opacity: 1, y: 0, scale: 1, duration: .5, stagger: .07, delay, ease: 'back.out(1.4)', scrollTrigger: cfg.scrollTrigger });
      } else if (type === 'scale') {
        gsap.fromTo(el, { opacity: 0, scale: .85 }, { opacity: 1, scale: 1, duration: .6, delay, ease: 'back.out(1.7)', scrollTrigger: cfg.scrollTrigger });
      } else if (type === 'ring') {
        gsap.fromTo(el, { opacity: 0, scale: .75, rotate: -10 }, { opacity: 1, scale: 1, rotate: 0, duration: .7, delay, ease: 'back.out(1.7)', scrollTrigger: cfg.scrollTrigger });
      }
    });

    // ---- Hero entrance (with safe fallback) ----
    gsap.set('.hero-badge, .hero-title, .hero-desc, .hero-actions, .hero-card, .hero-scroll-indicator, .nav-link', { autoAlpha: 0 });

    const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTL
      .to('.hero-badge', { autoAlpha: 1, y: 0, duration: .5 }, 0.1)
      .to('.hero-title', { autoAlpha: 1, y: 0, duration: .7 }, 0.2)
      .to('.hero-desc', { autoAlpha: 1, y: 0, duration: .5 }, 0.35)
      .to('.hero-actions', { autoAlpha: 1, y: 0, duration: .4 }, 0.45)
      .to('.hero-card', { autoAlpha: 1, x: 0, duration: .7, ease: 'power4.out' }, 0.25)
      .to('.hero-scroll-indicator', { autoAlpha: 1, duration: .5 }, 0.7);

    // Safety fallback — ensure hero elements are always visible
    setTimeout(() => {
      document.querySelectorAll('.hero-badge, .hero-title, .hero-desc, .hero-actions, .hero-card, .hero-scroll-indicator, .nav-link').forEach(el => {
        el.style.opacity = '1';
        el.style.visibility = 'visible';
      });
    }, 2000);

    // Nav stagger
    gsap.to('.nav-link', { autoAlpha: 1, y: 0, duration: .3, stagger: .04, ease: 'power2.out', delay: 0.05 });

    // ---- Section headers with clip reveal ----
    gsap.utils.toArray('.sec-header').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 40, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' } });
    });
  }

  /* ==============================================================
     11. Events
     ============================================================== */

  function bindEvents() {
    if ($.themeToggle) $.themeToggle.addEventListener('click', toggleTheme);

    // Hero quick form
    if ($.quickForm) {
      $.quickForm.addEventListener('submit', e => {
        e.preventDefault();
        const dob = $.quickDob.value;
        if (!dob) { toast('Enter your date of birth', 'error'); return; }
        const diff = computeAge(new Date(dob), new Date());
        if (diff) {
          $.quickAge.textContent = diff.years;
          $.quickLabel.textContent = `${diff.years}y ${diff.months}m ${diff.days}d`;
          $.quickResult.hidden = false;
          if ($.quickDetails) $.quickDetails.dataset.dob = dob;
          if (typeof gsap !== 'undefined') {
            gsap.fromTo($.quickResult, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .4, ease: 'power2.out' });
          }
          toast('Quick age calculated!', 'success');
        }
      });
    }

    // Quick details button — flying number transfer
    if ($.quickDetails) {
      $.quickDetails.addEventListener('click', () => {
        const dob = $.quickDetails.dataset.dob;
        if (!dob) { toast('Calculate age first', 'error'); return; }
        if (!$.dob || !$.ageForm) return;

        $.dob.value = dob;

        if (typeof gsap === 'undefined' || !$.quickAge || !$.ageYears) {
          $.ageForm.dispatchEvent(new Event('submit'));
          scrollTo('#calculator');
          return;
        }

        const startRect = $.quickAge.getBoundingClientRect();
        const flyEl = document.createElement('div');
        const fs = window.getComputedStyle($.quickAge).fontSize;
        flyEl.textContent = $.quickAge.textContent;
        flyEl.style.cssText = `position:fixed;z-index:9999;left:${startRect.left}px;top:${startRect.top}px;width:${startRect.width}px;height:${startRect.height}px;display:flex;align-items:center;justify-content:center;font-family:var(--ff-display);font-size:${fs};font-weight:800;color:${window.getComputedStyle($.quickAge).color};pointer-events:none;`;
        document.body.appendChild(flyEl);

        const tl = gsap.timeline({
          onComplete: () => {
            flyEl.remove();
            $.ageForm.dispatchEvent(new Event('submit'));
          }
        });

        tl.to(window, { duration: .35, scrollTo: { y: '#calculator', offsetY: 80 }, ease: 'power2.out' })
          .to(flyEl, { duration: .45, scale: 2.2, opacity: 0, ease: 'back.in(2)' }, '-=0.1');
      });
    }

    // Smooth scroll links
    function scrollTo(selector) {
      const el = document.querySelector(selector);
      if (!el) return;
      if (typeof gsap !== 'undefined') {
        gsap.to(window, { duration: .5, scrollTo: selector, ease: 'power2.out' });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }

    $.navLinks.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) scrollTo(href);
      });
    });

    $.mobileNavLinks.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) scrollTo(href);
      });
    });

    // Age calculator
    if ($.ageForm) {
      $.ageForm.addEventListener('submit', e => {
        e.preventDefault();
        const dob = $.dob.value;
        const asof = $.asof.value;
        if (!dob) { toast('Enter your date of birth', 'error'); $.dob.focus(); return; }
        saveData();
        calculateAge(dob, asof || '');
      });
    }

    if ($.calcToday) {
      $.calcToday.addEventListener('click', () => {
        $.asof.value = new Date().toISOString().split('T')[0];
        toast('Reference date set to today', 'info');
      });
    }

    // Speak
    if ($.speakAge) {
      $.speakAge.addEventListener('click', () => {
        if (!ageData || !ageData.diff) { toast('Calculate your age first', 'error'); return; }
        speakAgeResult(ageData.diff);
      });
    }

    // Copy age
    if ($.copyAge) {
      $.copyAge.addEventListener('click', () => {
        if (!$.ageYears) return;
        const name = $.userName ? $.userName.value.trim() : '';
        const lines = [
          `${name ? name + ' — ' : ''}\u{1F4C5} ${$.ageYears.textContent}y ${$.ageMonths.textContent}m ${$.ageDays.textContent}d`,
          `\u{23F1} ${$.totalSeconds ? $.totalSeconds.textContent : '—'} seconds alive`,
          `\u{1F9CD} ${$.identityStage ? $.identityStage.textContent : '—'} \u00B7 \u{1F4C8} ${$.identityGeneration ? $.identityGeneration.textContent : '—'}`,
          `\u{1F90D} ${$.identityZodiac ? $.identityZodiac.textContent : '—'} \u00B7 ${$.identityChinese ? $.identityChinese.textContent : '—'}`,
          `\u{1F389} Next birthday: ${$.cdMonths ? $.cdMonths.textContent : '0'}m ${$.cdDays ? $.cdDays.textContent : '0'}d`,
        ];
        if ($.msNextVal && $.msNextVal.textContent !== '—') {
          lines.push(`\u{1F3AF} ${$.msNextVal.textContent} (${$.msNextDate ? $.msNextDate.textContent : '—'})`);
        }
        copy(lines.join('\n') + '\n\n\u2014 Mangaud Age Calculator');
      });
    }

    // Download card (opens interactive preview)
    if ($.downloadAge) {
      $.downloadAge.addEventListener('click', openCardModal);
    }

    // Easter egg hint button
    if ($.kbdHint) {
      $.kbdHint.addEventListener('click', showNextHint);
    }

    // Card modal events
    if ($.cardClose) $.cardClose.addEventListener('click', closeCardModal);
    if ($.cardModal) $.cardModal.addEventListener('click', e => { if (e.target === $.cardModal) closeCardModal(); });
    if ($.cardDownload) $.cardDownload.addEventListener('click', downloadCardPNG);

    if ($.cardMessage) {
      $.cardMessage.addEventListener('input', () => {
        if ($.cardMsgCount) $.cardMsgCount.textContent = `${$.cardMessage.value.length} / 80`;
        renderPreview();
      });
    }

    if ($.cardThemeOptions) {
      $.cardThemeOptions.addEventListener('click', e => {
        const btn = e.target.closest('.card-theme-btn');
        if (!btn) return;
        $.cardThemeOptions.querySelectorAll('.card-theme-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        _cardTheme = btn.dataset.theme;
        renderPreview();
      });
    }

    // Enter key on dob
    if ($.dob) {
      $.dob.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); $.ageForm.dispatchEvent(new Event('submit')); }
      });
    }

    // Keyboard shortcuts
    let _keyBuf = '';
    let _keyHandler = e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') { checkKonami(e.key); return; }
      checkKonami(e.key);

      // "party" keyword -> party mode
      if (e.key.length === 1) {
        _keyBuf += e.key.toLowerCase();
        if (_keyBuf.length > 10) _keyBuf = _keyBuf.slice(-10);
        if (_keyBuf.includes('party')) { _keyBuf = ''; triggerPartyMode(); }
      }

      const k = e.key.toLowerCase();
      if (k === 's' && $.speakAge) { e.preventDefault(); $.speakAge.click(); }
      else if (k === 'c' && $.copyAge) { e.preventDefault(); $.copyAge.click(); }
      else if (k === 'r' && $.calcToday) { e.preventDefault(); $.calcToday.click(); }
      else if (k === 'escape') {
        if ($.cardModal && !$.cardModal.hidden) { closeCardModal(); return; }
        if (!ageData) return;
        e.preventDefault();
        stopLiveLoop();
        ageData = null;
        $.ageResult.hidden = true;
        $.ageEmpty.hidden = false;
        if ($.dob) $.dob.value = '';
        if ($.userName) $.userName.value = '';
        if ($.asof) $.asof.value = '';
        toast('Cleared', 'info');
      }
    };
    document.addEventListener('keydown', _keyHandler);
  }

  /* ==============================================================
     12. Init
     ============================================================== */

  function init() {
    try {
      cacheDOM();
      initTheme();
      bindEvents();

      // UI setup (no animations)
      initMobileMenu();
      initLogoSprees();
      initMidnightMode();
      initClickTriggers();
      if ($.footerYear) $.footerYear.textContent = new Date().getFullYear();
      if ($.ageEmpty) $.ageEmpty.hidden = false;

      // Init GSAP and animations last (after DOM is stable)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          try {
            initHeartbeat();
            initMouseParallax();
            initGSAP();
          } catch (e) { /* gsafely */ }

          // Auto-load saved / shared data (well after hero entrance)
          try {
            const savedDob = loadData();
            if (savedDob && $.dob && $.dob.value) {
              setTimeout(() => {
                try { $.ageForm.dispatchEvent(new Event('submit')); } catch {}
              }, 1600);
            }
          } catch {}
        });
      });
    } catch (e) {
      // Fallback: ensure page is usable
      document.querySelectorAll('.hero-badge, .hero-title, .hero-desc, .hero-actions, .hero-card, .hero-scroll-indicator').forEach(el => {
        el.style.opacity = '1';
        el.style.visibility = 'visible';
        el.style.transform = 'none';
      });
    }
  }

  // Cleanup
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { stopLiveLoop(); stopMatrixRain(); } else if (ageData) { startLiveLoop(); }
  });

  window.addEventListener('beforeunload', () => {
    stopLiveLoop();
    stopMatrixRain();
    stopFireworks();
    if (_prAF) cancelAnimationFrame(_prAF);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  });

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
