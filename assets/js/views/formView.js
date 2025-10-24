import { tpl } from '../core/templates.js';
import { store } from '../core/store.js';
import { attachFormValidation } from '../validators/formValidator.js';

export function FormView() {
  const form = `
    <form id="contato">
      <div class="row">
        <div class="col">
          <label>Nome</label>
          <input name="nome" placeholder="Seu nome" />
          <div class="error" data-for="nome"></div>
        </div>
        <div class="col">
          <label>E-mail</label>
          <input name="email" placeholder="voce@exemplo.com" />
          <div class="error" data-for="email"></div>
        </div>
      </div>
      <label>Mensagem</label>
      <textarea name="mensagem" rows="4" placeholder="Escreva aqui..."></textarea>
      <div class="error" data-for="mensagem"></div>

      <div style="margin-top:12px;display:flex;gap:8px">
        <button class="btn primary" type="submit">Salvar</button>
        <button class="btn" type="button" id="limpar">Limpar tudo</button>
      </div>
    </form>
  `;

  const html = tpl.layout(`
    ${tpl.title('Formulário')}
    ${tpl.card('Contato', form)}
  `);

  return {
    html,
    onMounted() {
      const formEl = document.getElementById('contato');
      const { checkAll } = attachFormValidation(formEl);

      formEl.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!checkAll()) return;
        const data = Object.fromEntries(new FormData(formEl).entries());
        store.add(data);
        alert('Salvo com sucesso!');
        formEl.reset();
      });

      document.getElementById('limpar').addEventListener('click', () => {
        if (confirm('Tem certeza que deseja apagar tudo?')) {
          store.clear();
          alert('Tudo apagado.');
        }
      });
    }
  };
}
