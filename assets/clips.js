'use strict';

// Play each silent clip while it is on screen. A click pauses or resumes it.
// Visitors who ask for reduced motion see stills until they click.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = matchMedia('(max-width: 640px)').matches;
const watch = new IntersectionObserver(entries => entries.forEach(({target: clip, isIntersecting}) => {
  if (!isIntersecting) clip.pause();
  else if (clip.dataset.stopped !== 'true') clip.play().catch(() => {});
}), {threshold: .25});

for (const clip of document.querySelectorAll('.clips video')) {
  clip.dataset.stopped = still;
  clip.tabIndex = 0;
  if (narrow && clip.dataset.tall) clip.poster = clip.dataset.tall;
  const toggle = () => {
    clip.dataset.stopped = !clip.paused;
    if (clip.paused) clip.play().catch(() => {});
    else clip.pause();
  };
  clip.addEventListener('click', toggle);
  clip.addEventListener('keydown', e => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    e.preventDefault();
    toggle();
  });
  watch.observe(clip);
}
