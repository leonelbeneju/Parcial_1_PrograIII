let paginaActual = 0;

document.addEventListener('DOMContentLoaded', () => {
  cargarSeries();

  document.getElementById('siguiente').addEventListener('click', paginaSiguiente);
  document.getElementById('anterior').addEventListener('click', paginaAnterior);
});

async function cargarSeries() {
  const contenedor = document.getElementById('series');
  contenedor.innerHTML = '';

  const baseUrl = 'https://api.tvmaze.com/shows';

  const promises = [];
  for (let i = 1; i <= 6; i++) {
    const id = paginaActual * 6 + i;
    promises.push(fetch(`${baseUrl}/${id}`).then(res => res.json()));
  }

  Promise.all(promises).then(data => {
    data.forEach(serieData => {
      const serie = new Serie(
        serieData.id,
        serieData.url,
        serieData.name,
        serieData.language,
        serieData.generes,
        serieData.image
      );
      const serieEl = serie.createHtmlElement();
      contenedor.appendChild(serieEl);
    });
  });
}

function paginaSiguiente() {
  paginaActual++;
  cargarSeries();
}

function paginaAnterior() {
  if (paginaActual > 0) {
    paginaActual--;
    cargarSeries();
  }
}
