/* Google Analytics 4 with consent.
   Nothing loads from Google and no cookies are set until the visitor accepts.
   Any element with data-cookie-settings reopens the choice (see Footer.tsx). */
(function () {
  'use strict';

  var ID = 'G-Y40CNB3C9N';
  var KEY = 'recapex-consent';
  var MAX_AGE = 180 * 24 * 60 * 60 * 1000; // ask again after six months
  var started = false;
  var memory = null;
  var box = null;

  function read() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && Date.now() - saved.time < MAX_AGE) return saved.choice;
    } catch (e) { /* storage unavailable */ }
    return memory;
  }

  function save(choice) {
    memory = choice;
    try {
      localStorage.setItem(KEY, JSON.stringify({ choice: choice, time: Date.now() }));
    } catch (e) { /* storage unavailable */ }
  }

  function start() {
    window['ga-disable-' + ID] = false;
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function stop() {
    window['ga-disable-' + ID] = true;
    var parts = location.hostname.split('.');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      var gone = name + '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      document.cookie = gone;
      for (var i = 0; i < parts.length - 1; i++) {
        document.cookie = gone + '; domain=.' + parts.slice(i).join('.');
      }
    });
  }

  function choose(choice) {
    save(choice);
    if (choice === 'yes') start(); else stop();
    if (box) { box.remove(); box = null; }
  }

  function ask(focus) {
    if (!box) {
      box = document.createElement('section');
      box.className = 'rx-consent';
      box.setAttribute('aria-label', 'Cookies');
      box.innerHTML =
        '<p>May we use Google Analytics cookies to see how this site is used? ' +
        'You can change your mind at any time via the Cookies link at the bottom of the page.</p>' +
        '<div><button type="button" data-val="no">Decline</button>' +
        '<button type="button" data-val="yes">Accept</button></div>';
      box.addEventListener('click', function (e) {
        var val = e.target.getAttribute('data-val');
        if (val) choose(val);
      });
      document.body.appendChild(box);
    }
    if (focus) box.querySelector('button').focus();
  }

  function init() {
    var css = document.createElement('style');
    css.textContent =
      '.rx-consent{position:fixed;z-index:9999;left:20px;right:20px;bottom:20px;max-width:440px;' +
      'box-sizing:border-box;padding:24px;background:#fff;border:1px solid #dfdfdf;' +
      'box-shadow:0 2px 6px rgba(18,18,23,.05),0 16px 40px rgba(18,18,23,.1)}' +
      '.rx-consent p{margin:0 0 18px;color:#717177}' +
      '.rx-consent div{display:flex;gap:12px}' +
      '.rx-consent button{flex:1;padding:13px 16px;font:500 15px/20px var(--font-roboto),sans-serif;' +
      'cursor:pointer;background:#292931;color:#fff;border:1px solid #292931;' +
      'transition:background-color .2s}' +
      '.rx-consent button:hover{background:#414147}' +
      '.rx-consent button:active{background:#121217}' +
      '.rx-consent button:focus-visible{outline:2px solid #121217;outline-offset:2px}';
    document.head.appendChild(css);

    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-cookie-settings]')) ask(true);
    });

    var choice = read();
    if (choice === 'yes') start();
    else if (choice !== 'no') ask(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
