import { startApp } from './app.js';

startApp(document);

// version.json is created by the build, so it only exists on the built site.
fetch('/version.json')
  .then((response) => response.json())
  .then(({ commit }) => {
    document.querySelector('#version').textContent = commit.slice(0, 7);
  })
  .catch(() => {});
