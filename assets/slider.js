/* سلايدر هيرو مستشفى الدكتور عبدالوهاب عجلان التخصصي — مبني على سلايدر نموذج طيبة */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var SLIDES = [
    {
      title: 'مستشفى الدكتور عبدالوهاب عجلان التخصصي',
      desc: 'يُعد من المستشفيات الرائدة في اليمن، يتميز بتجهيزات طبية حديثة وكوادر طبية ذات كفاءة عالية. يضم نخبة من أمهر الاستشاريين في أمراض القلب والجراحة العامة، ويحرص على تقديم رعاية صحية متميزة.',
      img: 'assets/hero-corridor.jpg',
      alt: 'ممر مستشفى الدكتور عبدالوهاب عجلان التخصصي',
      link: '#about'
    },
    {
      title: 'طوارئ 24 ساعة',
      desc: 'خدمة الطوارئ تعمل على مدار الساعة في المستشفى — الحصبة، شارع التلفزيون، جوار يمن موبايل، تقاطع شارع الثلاثين، صنعاء. للتواصل: 777947999.',
      img: 'assets/doctor-2.jpg',
      alt: 'طبيب في قسم الطوارئ — مستشفى الدكتور عبدالوهاب عجلان التخصصي',
      link: 'emergency.html'
    },
    {
      title: 'باقات الفحص والرعاية',
      desc: 'باقات صحية متكاملة بأسعار مناسبة: الباقة الأساسية 15,000 ريال، باقة المرأة 25,000 ريال، وباقة القلب 35,000 ريال — فحوصات واستشارة في مكان واحد.',
      img: 'assets/founder.jpg',
      alt: 'رعاية طبية متكاملة في مستشفى الدكتور عبدالوهاب عجلان التخصصي',
      link: 'packages.html'
    },
    {
      title: 'استشارة فيديو',
      desc: 'استشر طبيبك من مكانك عبر فيديو آمن وسريع دون عناء الحضور — خدمة الاستشارة المرئية متاحة عبر المنصة.',
      img: 'assets/telemedicine.jpg',
      alt: 'استشارة طبية مرئية في مستشفى الدكتور عبدالوهاب عجلان',
      link: 'telemedicine.html'
    },
    {
      title: 'مختبر وأشعة',
      desc: 'مختبر وأشعة حديثة: تحاليل دقيقة وأشعة مقطعية CT بصور واضحة وسرعة إنجاز، مع كوادر متخصصة.',
      img: 'assets/laboratory.jpg',
      alt: 'مختبر مستشفى الدكتور عبدالوهاب عجلان التخصصي',
      link: '#lab'
    }
  ];

  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var hIndex = 0, hTimer = null, hPaused = false;
  var heroEl = $('#heroSlider');
  var heroImg = $('#heroImg'), heroAmb = $('#heroAmbient'), heroTitle = $('#heroTitle'), heroDesc = $('#heroDesc'),
      heroMore = $('#heroMore'), heroCount = $('#heroCount'), heroCornerCur = $('#heroCornerCur'),
      heroDots = $$('#heroDots .th9-dot'), heroTimerBar = $('#heroTimer'), heroPlay = $('#heroPlay');
  var pauseSvg = '<svg aria-hidden="true" fill="none" height="15" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="15"><rect height="16" width="4" x="6" y="4"></rect><rect height="16" width="4" x="14" y="4"></rect></svg>';
  var playSvg = '<svg aria-hidden="true" fill="none" height="15" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="15"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>';

  function showHero(i) {
    if (!heroImg) return;
    hIndex = (i + SLIDES.length) % SLIDES.length;
    var s = SLIDES[hIndex];
    heroImg.src = s.img; heroImg.alt = s.alt;
    if (heroAmb) heroAmb.src = s.img;
    if (heroTitle) heroTitle.textContent = s.title;
    if (heroDesc) heroDesc.textContent = s.desc;
    if (heroMore) heroMore.setAttribute('href', s.link);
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

  if (heroImg && heroEl) {
    var heroNextBtn = $('#heroNext'), heroPrevBtn = $('#heroPrev');
    if (heroNextBtn) heroNextBtn.addEventListener('click', function () { heroNext(); startHero(); });
    if (heroPrevBtn) heroPrevBtn.addEventListener('click', function () { heroPrev(); startHero(); });
    heroDots.forEach(function (d, k) { d.addEventListener('click', function () { showHero(k); startHero(); }); });
    if (heroPlay) heroPlay.addEventListener('click', function () {
      hPaused = !hPaused;
      heroPlay.innerHTML = hPaused ? playSvg : pauseSvg;
      heroPlay.setAttribute('aria-label', hPaused ? 'تشغيل العرض التلقائي' : 'إيقاف العرض التلقائي');
      heroPlay.setAttribute('aria-pressed', hPaused ? 'true' : 'false');
      if (hPaused) { stopHero(); if (heroTimerBar) heroTimerBar.style.animation = 'none'; }
      else startHero();
    });
    heroEl.addEventListener('mouseenter', function () { if (!hPaused && heroTimerBar) heroTimerBar.style.animationPlayState = 'paused'; });
    heroEl.addEventListener('mouseleave', function () { if (!hPaused && heroTimerBar) heroTimerBar.style.animationPlayState = 'running'; });
    heroEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') heroNext();
      if (e.key === 'ArrowRight') heroPrev();
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stopHero(); else startHero(); });
    showHero(0); startHero();
  }
})();
