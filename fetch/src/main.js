import { loadJson } from './utils/fetch';
// fetch('https://chabloz.eu/sw/data.php?id=18')
//   // .then(response => { return response.json(); })
//   .then(response => response.json()) // shortcut
//   .then(clients => {
//     console.log(clients);
//   });
// console.log('test');

async function searchClient(id) {
  return loadJson('https://chabloz.eu/sw/data.php?id=' + id);
}

searchClient(17).then(client => console.log(client));
searchClient(18).then(client => console.log(client));
console.log('test');
