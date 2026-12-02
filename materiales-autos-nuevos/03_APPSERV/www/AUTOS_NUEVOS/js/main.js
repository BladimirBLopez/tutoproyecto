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

const form = document.getElementById('practica-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const out = document.getElementById('form-resultado');
    const nombre = document.getElementById('nombre').value.trim();
    const marca = document.getElementById('marca').value;
    out.textContent = 'Gracias ' + nombre + ': elegiste ' + marca + '. Es una demostración, no se guarda nada.';
  });
}
