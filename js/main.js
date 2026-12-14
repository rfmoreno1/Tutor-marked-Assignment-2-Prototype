'use strict';
const cards = [...document.querySelectorAll('.evidence details')];
const progress = document.querySelector('#progress');
const compare = document.querySelector('#compare');
const comparison = document.querySelector('#comparison');
const reset = document.querySelector('#reset');
const examined = new Set();
function updateProgress() {
  progress.textContent = `Evidence opened: ${examined.size} of ${cards.length}`;
}
cards.forEach((card, index) => card.addEventListener('toggle', () => {
  if (card.open) examined.add(index);
  updateProgress();
}));
compare.addEventListener('click', () => {
  comparison.hidden = !comparison.hidden;
  compare.setAttribute('aria-expanded', String(!comparison.hidden));
});
reset.addEventListener('click', () => {
  cards.forEach(card => { card.open = false; });
  examined.clear();
  comparison.hidden = true;
  compare.setAttribute('aria-expanded', 'false');
  updateProgress();
});
