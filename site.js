const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('main-nav');
const mobileMenu = window.matchMedia('(max-width: 49rem)');

function setMenuOpen(isOpen) {
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

mobileMenu.addEventListener('change', () => setMenuOpen(false));
menuToggle.hidden = false;

const form = document.getElementById('event-form');
const eventType = document.getElementById('event-type');
const message = document.getElementById('whatsapp-message');

for (const link of document.querySelectorAll('[data-event]')) {
  link.addEventListener('click', () => {
    eventType.value = link.dataset.event;
  });
}

form.addEventListener('submit', () => {
  const details = [
    ['Occasion', eventType.value],
    ['Event date', document.getElementById('event-date').value],
    ['Approximate guests', document.getElementById('guests').value],
    ['Venue or locality', document.getElementById('venue').value.trim()],
    ['Serving preference', document.getElementById('preference').value],
  ];

  message.value = [
    'Hello Vijay Catering Services, I’d like to enquire about catering for my event.',
    '',
    ...details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
  ].join('\n');
});

form.hidden = false;

if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const section of document.querySelectorAll('[data-reveal]')) observer.observe(section);
}
