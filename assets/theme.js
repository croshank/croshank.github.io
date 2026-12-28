// Set the saved choice before the stylesheet paints. Storage is optional.
try {
  const saved = localStorage.getItem('appearance');
  if (saved === 'dark' || saved === 'light') document.documentElement.dataset.theme = saved;
} catch { /* Follow the system setting when storage is disabled. */ }

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('#theme');
  const root = document.documentElement;
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    root.dataset.theme = getComputedStyle(root).colorScheme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('appearance', root.dataset.theme); } catch { /* Local only. */ }
  });

  const sections = Array.from(document.querySelectorAll('main > section[id]'));
  if (!sections.length) return;
  const links = sections.map(s => document.querySelector('nav a[href="#' + s.id + '"]'));
  function highlight() {
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 135) current = i;
    });
    if (scrollY > 0 && scrollY + innerHeight >= root.scrollHeight - 2) current = sections.length - 1;
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  highlight();
  addEventListener('scroll', highlight, {passive: true});
  addEventListener('resize', highlight);
});
