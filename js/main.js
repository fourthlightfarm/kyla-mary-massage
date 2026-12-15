// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// QR code — points directly to the live Google Calendar booking page.
const QR_TARGET_URL = 'https://calendar.app.google/jj2oP2Ufa4Q8FgFU6';
const qrEl = document.getElementById('qrcode');
if (qrEl && window.QRCode) {
  new QRCode(qrEl, {
    text: QR_TARGET_URL,
    width: 140,
    height: 140,
    colorDark: '#2f4538',
    colorLight: '#ffffff',
  });
}
