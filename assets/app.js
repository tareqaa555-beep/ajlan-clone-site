/* ============================================================
   سكربت مشترك للصفحات الداخلية — مستشفى د. عبدالوهاب عجلان
   ============================================================ */
var WA_NUMBER = '967777947999';

function toggleMenu() {
  var m = document.getElementById('mobileMenu');
  if (m) m.classList.toggle('open');
}
function closeMenu() {
  var m = document.getElementById('mobileMenu');
  if (m) m.classList.remove('open');
}
function waOpen(msg) {
  location.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg || 'مرحباً، أريد الاستفسار');
}
function book(t) {
  waOpen('أريد حجز: ' + (t || 'موعد'));
}
function escHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function setFormStatus(el, text, kind) {
  if (!el) return;
  el.className = 'form-status show ' + (kind || 'info');
  el.textContent = text;
}
function toggleAcc(btn) {
  var item = btn.closest ? btn.closest('.acc-item') : null;
  if (!item) return;
  item.classList.toggle('open');
  var open = item.classList.contains('open');
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
function closeNewsModal() {
  var m = document.getElementById('newsModal');
  if (m) m.classList.remove('show');
}

document.addEventListener('DOMContentLoaded', function () {
  /* إغلاق قائمة الجوال عند الضغط على أي رابط داخلها */
  var mm = document.getElementById('mobileMenu');
  if (mm) {
    mm.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  }
  /* السنة التلقائية */
  document.querySelectorAll('[data-year]').forEach(function (e) {
    e.textContent = new Date().getFullYear();
  });
  /* إغلاق النوافذ بالضغط على الخلفية */
  document.querySelectorAll('.news-modal, .cart-drawer').forEach(function (ov) {
    ov.addEventListener('click', function (e) {
      if (e.target === ov) ov.classList.remove('show');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.news-modal.show, .cart-drawer.show').forEach(function (o) { o.classList.remove('show'); });
    }
  });
  /* ظهور تدريجي خفيف للأقسام */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
});
