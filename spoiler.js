document.addEventListener('DOMContentLoaded', () => {
  const gate = document.getElementById('spoiler-gate');
  const content = document.getElementById('spoiler-content');
  const enter = document.getElementById('spoiler-enter');
  if (!gate || !content || !enter) return;
  enter.addEventListener('click', () => {
    gate.hidden = true;
    content.hidden = false;
    content.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  });
});
