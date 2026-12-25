'use strict';
const characters = {
  'baek-inha': { name: '백인하', description: '교사 · 38세', pdf: 'pdfs/baek-inha.pdf' },
  'baek-seolhui': { name: '백설희', description: '학생 · 18세', pdf: 'pdfs/baek-seolhui.pdf' },
  'jeon-hayeon': { name: '전하연', description: '학생 · 18세', pdf: 'pdfs/jeon-hayeon.pdf' },
  'kwon-yunha': { name: '권윤하', description: '학생 · 18세', pdf: 'pdfs/kwon-yunha.pdf' },
  'han-nara': { name: '한나라', description: '학생 · 18세', pdf: 'pdfs/han-nara.pdf' }
};
const story = document.getElementById('story');
const cast = document.getElementById('cast');
const reader = document.getElementById('reader');
const dialog = document.getElementById('character-confirm');
const pdfViewer = document.getElementById('pdf-viewer');
let pendingCharacter = null;
function showSection(element) {
  element.hidden = false;
  element.classList.remove('is-hidden');
  requestAnimationFrame(() => element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
}
function openCharacter(key) {
  const selected = characters[key];
  if (!selected) return;
  document.getElementById('reader-title').textContent = `${selected.name} 설정서`;
  document.getElementById('reader-subtitle').textContent = selected.description;
  const pdfPath = selected.pdf;
  pdfViewer.src = `${pdfPath}#toolbar=0&navpanes=0&view=FitH`;
  // 이전 버전과 새 버전의 index.html 모두에서 오류 없이 동작하도록 처리.
  for (const id of ['open-pdf', 'download-pdf', 'open-pdf-fallback']) {
    const link = document.getElementById(id);
    if (link) link.href = pdfPath;
  }
  showSection(reader);
}
document.getElementById('open-story').addEventListener('click', () => showSection(story));
document.getElementById('open-cast').addEventListener('click', () => showSection(cast));
document.querySelectorAll('[data-character]').forEach(button => {
  button.addEventListener('click', () => {
    pendingCharacter = button.dataset.character;
    const selected = characters[pendingCharacter];
    if (!selected) return;
    document.getElementById('confirm-copy').textContent = `${selected.name} 담당 플레이어가 맞습니까?`;
    dialog.showModal();
  });
});
document.getElementById('cancel-confirm').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.getElementById('confirm-open').addEventListener('click', () => {
  const key = pendingCharacter;
  dialog.close();
  openCharacter(key);
});
document.getElementById('back-to-cast').addEventListener('click', () => {
  pdfViewer.removeAttribute('src');
  reader.hidden = true;
  reader.classList.add('is-hidden');
  cast.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
