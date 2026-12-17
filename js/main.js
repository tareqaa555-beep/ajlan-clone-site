/* Ajlan hospital clone — local interactivity (works offline) */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Mobile drawer ---------- */
  var drawer = $('#mobileDrawer'), overlay = $('#drawerOverlay');
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open'); overlay.classList.add('is-open');
    drawer.style.transform = 'translateX(0)'; overlay.style.opacity = '1'; overlay.style.pointerEvents = 'auto';
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open'); overlay.classList.remove('is-open');
    drawer.style.transform = ''; overlay.style.opacity = ''; overlay.style.pointerEvents = '';
    document.body.style.overflow = '';
  }
  if ($('#menuOpen')) $('#menuOpen').addEventListener('click', openDrawer);
  if ($('#menuClose')) $('#menuClose').addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);
  $$('#mobileDrawer a').forEach(function (a) { a.addEventListener('click', closeDrawer); });

  /* ---------- Dark mode ---------- */
  var moonSvg = '<svg aria-hidden="true" class="w-5 h-5" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  var sunSvg = '<svg aria-hidden="true" class="w-5 h-5" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  var darkBtns = [$('#darkToggle'), $('#darkToggleMobile')].filter(Boolean);
  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    darkBtns.forEach(function (b) {
      b.innerHTML = dark ? sunSvg : moonSvg;
      b.setAttribute('aria-pressed', dark ? 'true' : 'false');
      b.setAttribute('aria-label', dark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي');
    });
  }
  var saved = null;
  try { saved = localStorage.getItem('ajlan-theme'); } catch (e) {}
  applyTheme(saved === 'dark');
  darkBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var dark = !document.documentElement.classList.contains('dark');
      applyTheme(dark);
      try { localStorage.setItem('ajlan-theme', dark ? 'dark' : 'light'); } catch (e) {}
    });
  });

  /* ---------- Header shadow on scroll ---------- */
  var nav = $('#siteNav');
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 12) nav.classList.add('shadow-lg'); else nav.classList.remove('shadow-lg');
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Hero slider ---------- */
  var SLIDES = [
    { title: 'مستشفى الدكتور عبدالوهاب عجلان التخصصي',
      desc: 'يُعد من المستشفيات الرائدة في اليمن، يتميز بتجهيزات طبية حديثة وكوادر طبية ذات كفاءة عالية. يضم نخبة من أمهر الاستشاريين في أمراض القلب والجراحة العامة، ويحرص على تقديم رعاية صحية متميزة.',
      img: 'assets/hero-corridor.jpg', alt: 'ممر مستشفى الدكتور عبدالوهاب عجلان التخصصي', link: '#about' },
    { title: 'عروض العمليات — خصومات تصل إلى 50%',
      desc: 'خصومات على العمليات: البواسير 100 ألف ر.ي، الفتق 100 ألف ر.ي، المرارة 150 ألف ر.ي. الأسعار لا تشمل الأدوية.',
      img: 'assets/surgery-offers.jpg', alt: 'عروض العمليات في مستشفى الدكتور عبدالوهاب عجلان التخصصي', link: '#offers' },
    { title: 'عروض الأطفال والحضانة',
      desc: 'من 1 ديسمبر 2026 إلى 1 يناير 2027: معاينة مجانية، خصم 20% على الفحوصات والأشعة، وخصم 30% على الحضانة والرقود.',
      img: 'assets/pediatrics-offers.jpg', alt: 'عروض الأطفال والحضانة في مستشفى الدكتور عبدالوهاب عجلان التخصصي', link: '#offers' },
    { title: '12 قسمًا تخصصيًا ورعاية متكاملة',
      desc: 'الطوارئ، الباطنية والقلب والأوعية الدموية، النساء والولادة، المسالك البولية والمناظير، الأطفال وحديثي الولادة والحضانة، العناية المركزة، الرقود، العظام والمفاصل، الجراحة العامة والمناظير، المختبرات، الأشعة التشخيصية، والأشعة المقطعية.',
      img: 'assets/departments.jpg', alt: 'أقسام مستشفى الدكتور عبدالوهاب عجلان التخصصي', link: '#departments' },
    { title: 'الأشعة المقطعية والمختبرات',
      desc: 'فحوصات مقطعية لمختلف أجزاء الجسم بصور واضحة ودقيقة وسرعة إنجاز وكوادر متخصصة، وخدمات مخبرية متكاملة بنتائج دقيقة وتقنيات حديثة.',
      img: 'assets/ct-scan.jpg', alt: 'الأشعة المقطعية في مستشفى الدكتور عبدالوهاب عجلان التخصصي', link: '#services' }
  ];
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var hIndex = 0, hTimer = null, hPaused = false;
  var heroImg = $('#heroImg'), heroAmb = $('#heroAmbient'), heroTitle = $('#heroTitle'), heroDesc = $('#heroDesc'),
      heroMore = $('#heroMore'), heroCount = $('#heroCount'), heroCornerCur = $('#heroCornerCur'),
      heroDots = $$('#heroDots .th9-dot'), heroTimerBar = $('#heroTimer'), heroPlay = $('#heroPlay');
  var pauseSvg = '<svg aria-hidden="true" class="w-[15px] h-[15px]" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24"><rect height="16" width="4" x="6" y="4"/><rect height="16" width="4" x="14" y="4"/></svg>';
  var playSvg = '<svg aria-hidden="true" class="w-[15px] h-[15px]" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24"><polygon points="6 3 20 12 6 21 6 3"/></svg>';

  function showHero(i) {
    if (!heroImg) return;
    hIndex = (i + SLIDES.length) % SLIDES.length;
    var s = SLIDES[hIndex];
    heroImg.src = s.img; heroImg.alt = s.alt;
    if (heroAmb) heroAmb.src = s.img;
    heroTitle.textContent = s.title;
    heroDesc.textContent = s.desc;
    heroMore.setAttribute('href', s.link);
    if (heroCount) heroCount.textContent = pad(hIndex + 1);
    if (heroCornerCur) heroCornerCur.textContent = pad(hIndex + 1);
    heroDots.forEach(function (d, k) {
      d.classList.toggle('is-current', k === hIndex);
      if (k === hIndex) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
    if (heroTimerBar) {
      heroTimerBar.style.animation = 'none';
      void heroTimerBar.offsetWidth;
      heroTimerBar.style.animation = hPaused ? 'none' : 'th9-timer 6s linear forwards';
    }
  }
  function heroNext() { showHero(hIndex + 1); }
  function heroPrev() { showHero(hIndex - 1); }
  function startHero() {
    stopHero();
    if (hPaused) return;
    hTimer = setInterval(heroNext, 6000);
  }
  function stopHero() { if (hTimer) { clearInterval(hTimer); hTimer = null; } }
  if (heroImg) {
    $('#heroNext').addEventListener('click', function () { heroNext(); startHero(); });
    $('#heroPrev').addEventListener('click', function () { heroPrev(); startHero(); });
    heroDots.forEach(function (d, k) { d.addEventListener('click', function () { showHero(k); startHero(); }); });
    if (heroPlay) heroPlay.addEventListener('click', function () {
      hPaused = !hPaused;
      heroPlay.innerHTML = hPaused ? playSvg : pauseSvg;
      heroPlay.setAttribute('aria-label', hPaused ? 'تشغيل العرض التلقائي' : 'إيقاف العرض التلقائي');
      heroPlay.setAttribute('aria-pressed', hPaused ? 'true' : 'false');
      if (hPaused) { stopHero(); if (heroTimerBar) heroTimerBar.style.animation = 'none'; }
      else startHero();
    });
    var heroEl = $('#heroSlider');
    heroEl.addEventListener('mouseenter', function () { if (!hPaused && heroTimerBar) heroTimerBar.style.animationPlayState = 'paused'; });
    heroEl.addEventListener('mouseleave', function () { if (!hPaused && heroTimerBar) heroTimerBar.style.animationPlayState = 'running'; });
    heroEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') heroNext();
      if (e.key === 'ArrowRight') heroPrev();
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stopHero(); else startHero(); });
    showHero(0); startHero();
  }

  /* ---------- Generic carousel (departments + tech) ---------- */
  function makeCarousel(trackSel, dotsSel, prevSel, nextSel, counterSel, progressSel, slideSel, dotClass) {
    var track = $(trackSel); if (!track) return;
    var slides = $$(slideSel, track), dotsBox = $(dotsSel), prev = $(prevSel), next = $(nextSel), counter = $(counterSel), prog = $(progressSel);
    var page = 0, timer = null;
    function perView() { return window.innerWidth >= 1024 ? 3 : (window.innerWidth >= 640 ? 2 : 1); }
    function pages() { return Math.max(1, Math.ceil(slides.length / perView())); }
    function buildDots() {
      if (!dotsBox) return;
      dotsBox.innerHTML = '';
      for (var i = 0; i < pages(); i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'الصفحة ' + (i + 1));
        b.className = (dotClass === 'dept' ? 'dept-dot' : 'h-1.5 rounded-full transition-all duration-300 ' + (i === 0 ? 'w-8 bg-[#0a488f]' : 'w-2 bg-slate-300 dark:bg-slate-700')) + (dotClass === 'dept' && i === 0 ? ' is-active' : '');
        (function (idx) { b.addEventListener('click', function () { go(idx, true); }); })(i);
        dotsBox.appendChild(b);
      }
    }
    function go(p, manual) {
      var total = pages();
      page = (p + total) % total;
      track.style.transform = 'translateX(' + (page * 100) + '%)';
      if (counter) counter.textContent = (page + 1) + ' / ' + total;
      if (prog) prog.style.width = ((page + 1) / total * 100) + '%';
      if (dotsBox) {
        $$('button', dotsBox).forEach(function (d, i) {
          if (dotClass === 'dept') d.classList.toggle('is-active', i === page);
          else d.className = 'h-1.5 rounded-full transition-all duration-300 ' + (i === page ? 'w-8 bg-[#0a488f]' : 'w-2 bg-slate-300 dark:bg-slate-700');
        });
      }
      if (dotClass === 'tech') { var c = $('#techCur'); if (c) c.textContent = page + 1; }
      if (manual) restart();
    }
    function restart() { if (timer) clearInterval(timer); timer = setInterval(function () { go(page + 1); }, 6500); }
    if (prev) prev.addEventListener('click', function () { go(page - 1, true); });
    if (next) next.addEventListener('click', function () { go(page + 1, true); });
    window.addEventListener('resize', function () { buildDots(); go(Math.min(page, pages() - 1)); });
    buildDots(); go(0); restart();
    var host = track.closest('section');
    if (host) host.addEventListener('mouseenter', function () { if (timer) clearInterval(timer); });
    if (host) host.addEventListener('mouseleave', restart);
    return { go: go };
  }
  makeCarousel('#deptTrack', '#deptDots', '#deptPrev', '#deptNext', '#deptCounter', '#deptProgress', '.dept-slide', 'dept');
  makeCarousel('#techTrack', '#techDots', null, null, null, null, '.tech-slide', 'tech');

  /* ---------- Doctors search & filter ---------- */
  var docSearch = $('#docSearch'), docChips = $$('.tc-find__chip'), docCards = $$('#docCards .tc-card'), docCount = $('#docCount'), docEmpty = $('#docEmpty');
  var activeCat = 'all';
  function filterDocs() {
    var q = (docSearch ? docSearch.value : '').trim();
    var shown = 0;
    docCards.forEach(function (c) {
      var okCat = activeCat === 'all' || c.getAttribute('data-cat') === activeCat;
      var okQ = !q || (c.getAttribute('data-search') || '').indexOf(q) !== -1;
      var show = okCat && okQ;
      c.classList.toggle('is-hidden', !show);
      if (show) shown++;
    });
    if (docCount) docCount.textContent = shown + (shown === 1 ? ' طبيب' : ' أطباء');
    if (docEmpty) docEmpty.classList.toggle('hidden', shown !== 0);
  }
  if (docSearch) docSearch.addEventListener('input', filterDocs);
  docChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      activeCat = chip.getAttribute('data-filter') || 'all';
      docChips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('tc-find__chip--active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      filterDocs();
    });
  });

  /* ---------- FAQ accordion ---------- */
  $$('.faq-item').forEach(function (item) {
    var btn = $('.faq-btn', item), panel = $('.faq-panel', item), ic = $('.faq-icon', item);
    function set(open) {
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.style.maxHeight = open ? (panel.scrollHeight + 40) + 'px' : '0px';
      if (ic) ic.innerHTML = open
        ? '<svg aria-hidden="true" class="w-4 h-4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14"/></svg>'
        : '<svg aria-hidden="true" class="w-4 h-4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
    }
    set(item.classList.contains('is-open') || btn.getAttribute('aria-expanded') === 'true');
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      $$('.faq-item').forEach(function (other) {
        if (other === item) return;
        var ob = $('.faq-btn', other), op = $('.faq-panel', other), oi = $('.faq-icon', other);
        other.classList.remove('is-open'); ob.setAttribute('aria-expanded', 'false'); op.style.maxHeight = '0px';
        if (oi) oi.innerHTML = '<svg aria-hidden="true" class="w-4 h-4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
      });
      set(!isOpen);
      if (!isOpen) { panel.style.maxHeight = (panel.scrollHeight + 60) + 'px'; }
    });
  });

  /* ---------- Gallery lightbox ---------- */
  var gItems = $$('.gallery-item'), lb = $('#lightbox'), lbImg = $('#lightboxImg'), lbCap = $('#lightboxCap'), gIdx = 0;
  function showLb(i) {
    if (!lb || !gItems.length) return;
    gIdx = (i + gItems.length) % gItems.length;
    var btn = gItems[gIdx], img = $('img', btn), title = $('h3', btn);
    lbImg.src = img.getAttribute('src'); lbImg.alt = img.getAttribute('alt') || '';
    lbCap.textContent = title ? title.textContent : '';
  }
  function openLb(i) { showLb(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeLb() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  gItems.forEach(function (btn, i) { btn.addEventListener('click', function () { openLb(i); }); });
  if (lb) {
    $('#lightboxClose').addEventListener('click', closeLb);
    $('#lightboxPrev').addEventListener('click', function () { showLb(gIdx - 1); });
    $('#lightboxNext').addEventListener('click', function () { showLb(gIdx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') showLb(gIdx + 1);
      if (e.key === 'ArrowRight') showLb(gIdx - 1);
    });
  }

  /* ---------- Back to top ---------- */
  var btt = $('#backToTop');
  if (btt) btt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  filterDocs();
})();
