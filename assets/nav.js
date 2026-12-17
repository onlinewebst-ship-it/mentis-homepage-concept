/* Mobile menu: the header nav collapses below 1080px.
   Toggling sets .nav-open on .site-head; CSS drops the nav panel under the header. */
(function () {
  var head = document.querySelector('.site-head');
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!head || !btn || !nav) return;

  function set(open) {
    head.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  btn.addEventListener('click', function () {
    set(!head.classList.contains('nav-open'));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && head.classList.contains('nav-open')) {
      set(false);
      btn.focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (head.classList.contains('nav-open') && !head.contains(e.target)) set(false);
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) set(false);
  });
})();
