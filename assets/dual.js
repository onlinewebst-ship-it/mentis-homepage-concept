/* Dyslexia-friendly view switch.
   Sets html.dys (see assets/dual.css), remembers the choice in localStorage,
   and honours ?dys=1 / ?dys=0 for sharing a link straight into either view. */
(function () {
  var KEY = 'mentis-read-mode';
  var root = document.documentElement;

  function read() {
    try {
      var q = new URLSearchParams(location.search).get('dys');
      if (q === '1') return true;
      if (q === '0') return false;
      return localStorage.getItem(KEY) === '1';
    } catch (e) { return false; }
  }

  function apply(on) {
    root.classList.toggle('dys', on);
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
    var b = document.querySelector('.dys-toggle');
    if (b) {
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('title', on ? 'Turn off the dyslexia-friendly view' : 'Turn on the dyslexia-friendly view');
      var st = b.querySelector('.dys-state');
      if (st) st.textContent = on ? 'on' : 'off';
    }
    var live = document.getElementById('dys-live');
    if (live) live.textContent = on ? 'Dyslexia-friendly view on' : 'Dyslexia-friendly view off';
  }

  function inject() {
    if (document.querySelector('.dys-toggle')) return;
    var host = document.querySelector('.head-actions') || document.querySelector('.site-head .wrap');
    if (!host) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'dys-toggle';
    b.setAttribute('aria-pressed', root.classList.contains('dys') ? 'true' : 'false');
    b.innerHTML = '<span class="dys-ico" aria-hidden="true">Aa</span>' +
                  '<span class="dys-txt">Dyslexia-friendly</span> ' +
                  '<span class="dys-state">off</span>';
    b.addEventListener('click', function () { apply(!root.classList.contains('dys')); });
    if (host.className.indexOf('head-actions') > -1) host.insertBefore(b, host.firstChild);
    else host.appendChild(b);

    var live = document.createElement('span');
    live.id = 'dys-live';
    live.setAttribute('aria-live', 'polite');
    live.className = 'sr-only';
    live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
    document.body.appendChild(live);
    apply(root.classList.contains('dys'));
  }

  apply(read());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
  apply(read());
})();
