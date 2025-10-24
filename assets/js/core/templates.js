// Sistema de templates por função (template literals)
export const tpl = {
  layout: (content) => `
    <section class="container">
      ${content}
    </section>
  `,
  title: (text, rightHtml='') => `
    <div class="row" style="align-items:center;justify-content:space-between">
      <h2 style="margin:0">${text}</h2>
      <div>${rightHtml}</div>
    </div>
  `,
  card: (title, body) => `
    <article class="card">
      <h3 style="margin-top:0">${title}</h3>
      <div>${body}</div>
    </article>
  `,
  // Listagem com fallback vazio
  list: (items, mapItem) => {
    if (!items?.length) return `<p class="empty">Nenhum item salvo ainda.</p>`;
    return items.map(mapItem).join('');
  }
};
