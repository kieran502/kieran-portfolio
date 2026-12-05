const viewer = document.querySelector('#viewer');
const loading = document.querySelector('#loading');
const failure = document.querySelector('#load-error');
const timeout = setTimeout(() => {
  if (!viewer.loaded) {
    loading.hidden = true;
    failure.hidden = false;
  }
}, 45000);
viewer.addEventListener('load', () => {
  clearTimeout(timeout);
  loading.hidden = true;
  failure.hidden = true;
  document.body.dataset.modelLoaded = 'true';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) viewer.pause();
});
viewer.addEventListener('error', () => {
  clearTimeout(timeout);
  loading.hidden = true;
  failure.hidden = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && module.style.display !== 'none') closeAndReset();
});
