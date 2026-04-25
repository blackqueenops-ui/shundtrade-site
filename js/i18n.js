(function () {
  function applyTranslations() {
    var t = window.I18N;
    if (!t) return;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] == null) return;
      var attr = el.getAttribute('data-i18n-attr');
      if (attr) {
        el.setAttribute(attr, t[key]);
      } else if (el.getAttribute('data-i18n-html') !== null) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    });
    // Set config-driven values
    var cfg = window.SITE_CONFIG || {};
    document.querySelectorAll('[data-cfg]').forEach(function (el) {
      var key = el.getAttribute('data-cfg');
      if (cfg[key] != null) el.textContent = cfg[key];
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTranslations);
  } else {
    applyTranslations();
  }
})();
