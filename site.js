const grid = document.querySelector('.grid');
const cards = [...grid.children];
const dialog = document.querySelector('dialog');
const image = dialog.querySelector('img');

// Keep the entire collection accessible when JavaScript is disabled.
if (cards.length > 10 && document.querySelector('.hero')) {
  const more = document.createElement('button');
  more.className = 'pill secondary more';
  grid.after(more);
  let shown = 0;
  function showNext() {
    shown += 10;
    cards.forEach((card, index) => card.hidden = index >= shown);
    if (shown >= cards.length) more.remove();
    more.textContent = 'Show more wallpapers';
  }
  more.onclick = () => {
    const next = cards[shown];
    showNext();
    next.querySelector('a').focus({preventScroll:true});
  };
  showNext();
}

if (dialog.showModal) {
  document.querySelectorAll('.preview, .phone').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const title = link.querySelector('img').alt || link.getAttribute('aria-label').slice(8);
      image.src = link.href;
      image.alt = title;
      dialog.querySelector('strong').textContent = title;
      dialog.querySelector('a').href = link.href;
      dialog.showModal();
    });
  });
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
}

document.querySelectorAll('.videos img').forEach(thumb => {
  thumb.onerror = () => thumb.remove();
  if (thumb.complete && !thumb.naturalWidth) thumb.remove();
});
