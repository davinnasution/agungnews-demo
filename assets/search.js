const q = new URLSearchParams(location.search).get('q') || '';
const input = document.querySelector('.search input');
if (input) input.value = q;
if (q) {
  const cards = [...document.querySelectorAll('.news-grid .news-card')];
  cards.forEach(card => card.hidden = !card.textContent.toLowerCase().includes(q.toLowerCase()));
  if (cards.length && cards.every(card => card.hidden)) {
    const message = document.createElement('p'); message.textContent = 'Tidak ada berita ditemukan.';
    document.querySelector('.news-grid').append(message);
  }
}