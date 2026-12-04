/**
 * Contact form: GitHub Pages can't run PHP, so instead of posting to a server
 * this validates the fields and opens the visitor's email app with the
 * message already filled in (mailto link).
 */
(function() {
  "use strict";

  const form = document.getElementById('contact-form');
  if (!form) return;

  const errorBox = form.querySelector('.error-message');
  const sentBox = form.querySelector('.sent-message');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    errorBox.style.display = 'none';
    sentBox.style.display = 'none';

    const name = form.elements['name'].value.trim();
    const email = form.elements['email'].value.trim();
    const subject = form.elements['subject'].value.trim();
    const message = form.elements['message'].value.trim();

    if (!name || !email || !subject || !message) {
      errorBox.textContent = 'Please fill in all fields.';
      errorBox.style.display = 'block';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = 'Please enter a valid email address.';
      errorBox.style.display = 'block';
      return;
    }

    const body = message + '\n\n— ' + name + ' (' + email + ')';
    const mailto = 'mailto:' + form.dataset.email +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    window.location.href = mailto;
    sentBox.style.display = 'block';
    form.reset();
  });
})();
