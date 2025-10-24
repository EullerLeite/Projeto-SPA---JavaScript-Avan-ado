import { tpl } from '../core/templates.js';
import { store } from '../core/store.js';

export function HomeView() {
  const right = `<span class="badge">Itens salvos: <strong id="badge-count">${store.count()}</strong></span>`;
  const list = tpl.list(store.all(), item => tpl.card(
    item.nome,
    `<p><strong>E-mail:</strong> ${item.email}</p>
     <p>${item.mensagem}</p>
     <button class="btn" data-del="${item.id}">Excluir</button>`
  ));

  // Widget Vue 3 (integração com framework)
  const vueWidget = `
    <div id="vue-widget" class="card">
      <h3 style="margin-top:0">Widget (Vue 3)</h3>
      <div>{{ texto }} <strong>{{ contador }}</strong></div>
      <button class="btn primary" @click="incrementar">Incrementar</button>
    </div>
  `;

  const html = tpl.layout(`
    ${tpl.title('Home', right)}
    ${vueWidget}
    ${tpl.card('Itens salvos', list)}
  `);

  return {
    html,
    onMounted() {
      // Lógica de exclusão
      document.querySelectorAll('[data-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          store.remove(btn.dataset.del);
          location.hash = '#/'; // recarrega rota
        });
      });

      // Monta Vue 3 em #vue-widget
      const { createApp } = window.Vue;
      createApp({
        data: () => ({ contador: store.count(), texto: 'Total de itens:' }),
        methods: { incrementar(){ this.contador++; } }
      }).mount('#vue-widget');
    }
  };
}
