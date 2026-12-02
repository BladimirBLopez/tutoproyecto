const search = document.getElementById('brand-search');
const cards = document.querySelectorAll('.brand-card');
const noResults = document.getElementById('no-results');

search.addEventListener('input', function () {
  const query = this.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach(function (card) {
    const brand = card.dataset.brand;
    const matches = brand.includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });

  noResults.hidden = visible !== 0;
});
