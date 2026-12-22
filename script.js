const header = document.querySelector('#header');
const menu = header.querySelector('.menu');
const nav = header.querySelector('nav');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menu.hidden = false;
menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:850px)').addEventListener('change', () => setMenu(false));

function updateNavigation() {
  header.classList.toggle('solid', window.scrollY > 24);
  const marker = header.offsetHeight + 20;
  sections.forEach((section, index) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= marker && rect.bottom > marker) {
      links[index].setAttribute('aria-current', 'location');
    } else {
      links[index].removeAttribute('aria-current');
    }
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

// The thumbnail remains a direct image link if the browser lacks dialog support.
const preview = document.querySelector('.mockup');
const dialog = document.querySelector('dialog');
const viewer = dialog.querySelector('.viewer');
const zoom = dialog.querySelector('.zoom');
function setZoom(large) {
  viewer.classList.toggle('large', large);
  zoom.textContent = large ? 'Fit image' : 'Zoom in';
  viewer.scrollLeft = (viewer.scrollWidth - viewer.clientWidth) / 2;
  viewer.scrollTop = (viewer.scrollHeight - viewer.clientHeight) / 2;
}
preview.addEventListener('click', event => {
  if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  viewer.querySelector('img').src = preview.href;
  dialog.showModal();
  setZoom(false);
});
zoom.addEventListener('click', () => setZoom(!viewer.classList.contains('large')));
viewer.addEventListener('click', () => setZoom(false));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
