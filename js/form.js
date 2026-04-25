(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var submitBtn = form.querySelector('button[type="submit"]');
  var t = window.I18N || {};

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (form._gotcha && form._gotcha.value) return;
    if (!validate(form)) return;

    submitBtn.disabled = true;
    var originalLabel = submitBtn.textContent;
    setLoading(submitBtn, true);

    try {
      var formData = new FormData(form);
      var data = {};
      formData.forEach(function (value, key) { data[key] = value; });
      delete data._gotcha;
      delete data.consent;

      var res = await fetch(window.SITE_CONFIG.FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        showSuccess(form, status);
        form.reset();
      } else {
        showError(status);
        submitBtn.disabled = false;
        setLoading(submitBtn, false, originalLabel);
      }
    } catch (err) {
      showError(status);
      submitBtn.disabled = false;
      setLoading(submitBtn, false, originalLabel);
    }
  });

  // Clear errors on input
  form.addEventListener('input', function (e) {
    var field = e.target.closest('.field');
    if (field) {
      e.target.classList.remove('field-error');
      var msg = field.querySelector('.error-msg');
      if (msg) msg.classList.remove('visible');
    }
  });

  // Handle select change for floating label
  var selectField = form.querySelector('select');
  if (selectField) {
    selectField.addEventListener('change', function () {
      var field = this.closest('.field');
      if (field) {
        if (this.value) {
          field.classList.add('has-value');
        } else {
          field.classList.remove('has-value');
        }
        this.classList.remove('field-error');
        var msg = field.querySelector('.error-msg');
        if (msg) msg.classList.remove('visible');
      }
    });
  }

  function validate(f) {
    var valid = true;
    var checks = [
      { name: 'name', min: 2, msg: t['validation.min2'] || 'Please enter at least 2 characters.' },
      { name: 'company', min: 2, msg: t['validation.min2'] || 'Please enter at least 2 characters.' },
      { name: 'country', min: 2, msg: t['validation.min2'] || 'Please enter at least 2 characters.' },
      { name: 'email', type: 'email', msg: t['validation.email'] || 'Please enter a valid email address.' },
      { name: 'subject', type: 'select', msg: t['validation.subject'] || 'Please select a subject.' },
      { name: 'message', min: 20, msg: t['validation.min20'] || 'Please enter at least 20 characters.' },
    ];
    checks.forEach(function (c) {
      var el = f.elements[c.name];
      if (!el) return;
      var val = el.value.trim();
      var isInvalid = false;
      if (c.type === 'email') {
        isInvalid = !val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      } else if (c.type === 'select') {
        isInvalid = !val;
      } else if (c.min) {
        isInvalid = val.length < c.min;
      }
      if (isInvalid) {
        valid = false;
        showFieldError(el, c.msg);
      }
    });
    // Check message max length
    var msgEl = f.elements['message'];
    if (msgEl && msgEl.value.length > 4000) {
      valid = false;
      showFieldError(msgEl, t['validation.max4000'] || 'Maximum 4000 characters.');
    }
    // Check consent
    var consent = f.elements['consent'];
    if (consent && !consent.checked) {
      valid = false;
      var consentField = consent.closest('.consent-field');
      if (consentField) {
        var msg = consentField.querySelector('.error-msg');
        if (msg) {
          msg.textContent = t['validation.consent'] || 'You must consent to data processing.';
          msg.classList.add('visible');
        }
      }
    }
    return valid;
  }

  function showFieldError(el, message) {
    el.classList.add('field-error');
    var field = el.closest('.field');
    if (field) {
      var msg = field.querySelector('.error-msg');
      if (msg) {
        msg.textContent = message;
        msg.classList.add('visible');
      }
    }
  }

  function setLoading(btn, isLoading, originalLabel) {
    if (isLoading) {
      btn.innerHTML = '<span class="spinner"></span> ' + (t['contact.sending'] || 'Sending\u2026');
    } else {
      btn.textContent = originalLabel || t['contact.submit'] || 'Send message';
    }
  }

  function showSuccess(form, el) {
    form.style.display = 'none';
    el.innerHTML = '<div class="form-success" data-reveal>' +
      '<svg width="48" height="48" viewBox="0 0 48 48" fill="none" class="mx-auto mb-6"><circle cx="24" cy="24" r="24" fill="#2E6DA4" opacity="0.15"/><path d="M15 24l6 6 12-12" stroke="#5B9FD0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<h3 class="text-2xl font-light text-ink-50 mb-3">' + (t['contact.success.heading'] || 'Thank you.') + '</h3>' +
      '<p class="text-ink-200">' + (t['contact.success.body'] || 'We will respond within 1\u20132 business days.') + '</p>' +
      '</div>';
    el.querySelector('[data-reveal]').classList.add('is-visible');
  }

  function showError(el) {
    var cfg = window.SITE_CONFIG || {};
    var existingError = el.querySelector('.form-error-block');
    if (existingError) existingError.remove();
    var div = document.createElement('div');
    div.className = 'form-error-block';
    div.textContent = 'Something went wrong. Please email us directly at ' + (cfg.RECIPIENT_DISPLAY || 'info@shundtrade.com') + '.';
    el.prepend(div);
  }
})();
