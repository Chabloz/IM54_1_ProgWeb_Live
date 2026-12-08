import { loadJson, loadJsonUrls } from './utils/fetch';
import { postJson } from './utils/fetchPost';
import { cloneTemplate, getNode, delegateOn, getNodes } from './utils/dom';

const data = await postJson('https://poll.onivers.com/api/polls/1/vote', {
  clientId: "e2a94150-9fe5-4cae-a76b-ea93a0eb282f",
  optionId: 1
});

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

function makeDomPlanets(planets, movieDom) {
  const planetsDom = [];
  for (const planet of planets) {
    const tmpl = cloneTemplate('#planet-template');
    getNode('.planet-name', tmpl).textContent = planet.name;
    getNode('.planet-climate', tmpl).textContent = planet.climate;
    getNode('.planet-diameter', tmpl).textContent = planet.diameter;
    planetsDom.push(tmpl);
  }
  getNode('.planets', movieDom).replaceChildren(...planetsDom);
}

function togglePlanets(movieDom) {
  const planetsDom = getNode('.planets', movieDom);
  planetsDom.hidden = !planetsDom.hidden;
}

delegateOn('#movies', '.btn-planets', 'click', async (btn) => {
  const id = btn.dataset.id;
  const urls = planetsUrl[id];
  const movieDom = btn.closest('.movie');

  if (getNodes('.planet', movieDom).length > 0) {
    return togglePlanets(movieDom);
  }

  const planets = await loadJsonUrls(urls);

  makeDomPlanets(planets, movieDom);
});

const movies = await loadMovies();
hideLoader();
makeDomMovies(movies.results);


