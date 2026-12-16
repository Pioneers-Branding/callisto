/* ==========================================================================
   Dr. Manish Jain · Callisto — Consultation Form Validation & Handler
   ========================================================================== */
(function () {
  'use strict';

  const form = document.getElementById('consult-form');
  if (!form) return;

  const statusEl = form.querySelector('.c-form__status');
  const submitBtn = form.querySelector('[type="submit"]');
  const submitSpan = submitBtn ? submitBtn.querySelector('span') : null;
  const waBtn = document.getElementById('consult-wa-btn');

  const CLINIC_PHONE = '+91 86963 43777';
  const CLINIC_TEL = 'tel:+918696343777';
  const WA_BASE = 'https://api.whatsapp.com/send?phone=918696343777&text=';

  const rules = {
    name: (val) => {
      if (!val) return 'Please enter your full name.';
      if (val.length < 2) return 'Please enter at least two characters.';
      return '';
    },
    phone: (val) => {
      if (!val) return 'Please enter a phone number so the clinic can reach you.';
      const digits = val.replace(/\D/g, '');
      if (!/^[+\d][\d\s\-()]*$/.test(val) || digits.length < 10 || digits.length > 15) {
        return 'Please enter a valid 10-to-15-digit phone number (e.g. +91 98765 43210).';
      }
      return '';
    },
    email: (val) => {
      if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        return 'Please enter a valid email address, or leave this field blank.';
      }
      return '';
    },
    interest: (val) => (!val ? 'Please select a procedure category.' : ''),
    consent: (_, el) => (!el.checked ? 'Please confirm consent so our clinic team may contact you.' : ''),
  };

  const validateField = (el) => {
    const rule = rules[el.name];
    if (!rule) return true;
    const msg = rule(el.value.trim(), el);
    const wrap = el.closest('.field');
    const err = wrap ? wrap.querySelector('.field__error') : null;
    if (wrap) wrap.classList.toggle('has-error', Boolean(msg));
    el.setAttribute('aria-invalid', String(Boolean(msg)));
    if (err) err.textContent = msg;
    return !msg;
  };

  const fields = Array.from(form.elements).filter((el) => rules[el.name]);
  fields.forEach((el) => {
    el.addEventListener('blur', () => validateField(el));
    const evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, () => {
      const wrap = el.closest('.field');
      if (wrap && wrap.classList.contains('has-error')) validateField(el);
    });
  });

  const setStatus = (kind, html) => {
    if (!statusEl) return;
    statusEl.className = 'c-form__status' + (kind ? ` is-${kind}` : '');
    statusEl.innerHTML = html;
  };

  const buildWhatsappHref = () => {
    const name = form.elements.name.value.trim() || 'Patient';
    const phone = form.elements.phone.value.trim();
    const interest = form.elements.interest.value || 'General Consultation';
    const message = (form.elements.message && form.elements.message.value.trim()) || '';
    const text = [
      `Hello Callisto / Dr. Manish Jain's team, I would like to request a consultation.`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : '',
      `Procedure Interest: ${interest}`,
      message ? `Notes: ${message}` : '',
    ].filter(Boolean).join('\n');
    return WA_BASE + encodeURIComponent(text);
  };

  if (waBtn) {
    waBtn.addEventListener('click', (e) => {
      const invalid = fields.filter((el) => !validateField(el));
      if (invalid.length) {
        e.preventDefault();
        setStatus('error', 'Please complete the highlighted fields before opening WhatsApp.');
        invalid[0].focus();
        return;
      }
      waBtn.href = buildWhatsappHref();
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('', '');

    const invalid = fields.filter((el) => !validateField(el));
    if (invalid.length) {
      setStatus(
        'error',
        `Please review ${invalid.length === 1 ? 'the highlighted field' : `the ${invalid.length} highlighted fields`} and try again.`
      );
      invalid[0].focus();
      return;
    }

    if (form.elements.company && form.elements.company.value.trim()) return;

    const endpoint = (form.dataset.endpoint || '').trim();
    if (!endpoint) {
      const waHref = buildWhatsappHref();
      setStatus(
        'notice',
        `Online form submission is not yet connected to a server, so this enquiry has <strong>not been sent</strong> automatically. Please call <a href="${CLINIC_TEL}">${CLINIC_PHONE}</a> or <a href="${waHref}" target="_blank" rel="noopener noreferrer">send your details via WhatsApp</a>.`
      );
      return;
    }

    const payload = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      interest: form.elements.interest.value,
      message: form.elements.message ? form.elements.message.value.trim() : '',
      consent: true,
      pageUrl: window.location.href,
      submittedAt: new Date().toISOString(),
    };

    const originalLabel = submitSpan ? submitSpan.textContent : 'Request Consultation';
    if (submitBtn) submitBtn.disabled = true;
    if (submitSpan) submitSpan.textContent = 'Sending Request…';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      fields.forEach((el) => el.setAttribute('aria-invalid', 'false'));
      setStatus(
        'success',
        'Thank you. Your consultation enquiry has been received and our clinic team will contact you shortly.'
      );
    } catch (err) {
      setStatus(
        'error',
        `We could not transmit your enquiry right now. Please call <a href="${CLINIC_TEL}">${CLINIC_PHONE}</a> directly.`
      );
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitSpan) submitSpan.textContent = originalLabel;
    }
  });
})();
