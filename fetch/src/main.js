import { loadJson } from './utils/fetch';
import { cloneTemplate, getNode, delegateOn } from './utils/dom';

const planetsUrl = {};

function hideLoader() {
  document.querySelector('#fetch-loader').setAttribute('hidden', true);
}

function loadMovies() {
   return loadJson('https://swapi.dev/api/films/');
}

function makeDomMovies(movies) {
  // toSorted ...
  for (const movie of movies) {
    const tmplMovie = cloneTemplate('#movie-template');
    const title = movie.title;
    planetsUrl[movie.episode_id] = movie.planets;
    getNode('.movie-name', tmplMovie).textContent = title;
    getNode('.btn-planets', tmplMovie).dataset.id = movie.episode_id;
    getNode('#movies').append(tmplMovie);
  }
}

// fetch('https://chabloz.eu/sw/data.php?id=18')
//   // .then(response => { return response.json(); })
//   .then(response => response.json()) // shortcut
//   .then(clients => {
//     console.log(clients);
//   });
// console.log('test');

// async function searchClient(id) {
//   return loadJson('https://chabloz.eu/sw/data.php?id=' + id);
// }

// searchClient(17).then(client => console.log(client));
// searchClient(18).then(client => console.log(client));
// console.log('test');

const movies = await loadMovies();
hideLoader();
makeDomMovies(movies.results);

delegateOn('#movies', '.btn-planets', 'click', (btn) => {
  console.log(btn.dataset.id);
  console.log(planetsUrl);
});
