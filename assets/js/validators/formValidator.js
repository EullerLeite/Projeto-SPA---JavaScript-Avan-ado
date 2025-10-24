// Regras simples e mensagens
const rules = {
  nome:  v => v.trim().length >= 3 || 'Nome deve ter ao menos 3 letras.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'E-mail inválido.',
  mensagem: v => v.trim().length >= 10 || 'Mensagem deve ter ao menos 10 caracteres.'
};

export function attachFormValidation(formEl) {
  const inputs = ['nome','email','mensagem'].map(n => formEl.querySelector(`[name="${n}"]`));

  function checkField(input) {
    const rule = rules[input.name];
    const result = rule ? rule(input.value) : true;
    const msgEl = formEl.querySelector(`.error[data-for="${input.name}"]`);
    if (result !== true) {
      input.classList.add('invalid');
      if (msgEl) msgEl.textContent = result;
      return false;
    }
    input.classList.remove('invalid');
    if (msgEl) msgEl.textContent = '';
    return true;
  }

  inputs.forEach(i => i.addEventListener('input', () => checkField(i)));

  formEl.addEventListener('submit', (e) => {
    const ok = inputs.map(checkField).every(Boolean);
    if (!ok) {
      e.preventDefault();
      alert('Verifique os campos destacados.');
    }
  });

  return { checkAll: () => inputs.map(checkField).every(Boolean) };
}
