// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
nav.addEventListener('click', e => {
  if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
});

// Important dates: strike out past ones and flag the next one in each track.
// Dates are read from data-date and end at 23:59 Anywhere on Earth (UTC-12).
for (const track of document.querySelectorAll('.track')) {
  let found = false;
  for (const item of track.querySelectorAll('li[data-date]')) {
    const over = Date.now() > Date.parse(item.dataset.date + 'T23:59:59-12:00');
    if (over) item.classList.add('past');
    else if (!found) { item.classList.add('next'); found = true; }
  }
}
