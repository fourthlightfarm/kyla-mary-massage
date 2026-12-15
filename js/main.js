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

// QR code — currently points at the booking section of this page.
// Update QR_TARGET_URL once the site has a real domain / booking link.
const QR_TARGET_URL = window.location.href.split('#')[0] + '#booking';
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

// Booking fallback button also scrolls to the embed area
const bookingLink = document.getElementById('booking-fallback-link');
if (bookingLink) {
  bookingLink.addEventListener('click', (e) => {
    const embed = document.querySelector('.booking-embed');
    if (embed) {
      e.preventDefault();
      embed.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}
