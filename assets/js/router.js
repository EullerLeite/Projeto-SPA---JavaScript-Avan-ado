import { render } from './core/dom.js';
import { HomeView } from './views/homeView.js';
import { FormView } from './views/formView.js';
import { NotFoundView } from './views/notFoundView.js';

const routes = {
  '/': HomeView,
  '/form': FormView
};

function parseLocation() {
  const path = location.hash.slice(1) || '/';
  return path;
}

export function startRouter(rootSel = '#app') {
  async function handle() {
    const path = parseLocation();
    const View = routes[path] || NotFoundView;
    const view = View();
    render(rootSel, view.html);
    view.onMounted?.();
  }
  window.addEventListener('hashchange', handle);
  handle(); // primeira carga
}
