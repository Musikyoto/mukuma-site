/* Mukuma shared script: language and theme switches.
   The first-paint part runs inline in each page's <head>; this file wires up the buttons.
   Storage keys match the Support and Privacy pages, so a choice made on one page holds on all. */
(function () {
  var root = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  function applyTitle(lang) {
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
  }

  function setLang(lang) {
    root.setAttribute('lang', lang);
    store('mukuma-lang', lang);
    applyTitle(lang);
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-set-lang') === lang ? 'true' : 'false');
    }
  }

  document.addEventListener('click', function (event) {
    var langButton = event.target.closest('[data-set-lang]');
    if (langButton) {
      setLang(langButton.getAttribute('data-set-lang'));
      return;
    }
    if (event.target.closest('.theme-toggle')) {
      var dark = !root.classList.contains('dark');
      root.classList.toggle('dark', dark);
      store('mukuma-theme', dark ? 'dark' : 'light');
    }
  });

  setLang(root.getAttribute('lang') === 'en' ? 'en' : 'ja');

  /* Today's date on the phone drawing, in the app's own format: 12月29日（火） */
  var dateEl = document.querySelector('[data-today]');
  if (dateEl) {
    var now = new Date();
    var days = ['日', '月', '火', '水', '木', '金', '土'];
    dateEl.textContent = (now.getMonth() + 1) + '月' + now.getDate() + '日（' + days[now.getDay()] + '）';
  }
})();
