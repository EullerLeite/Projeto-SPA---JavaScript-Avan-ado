// Helpers simples de DOM e render
export const $ = (sel, scope=document) => scope.querySelector(sel);
export const $$ = (sel, scope=document) => [...scope.querySelectorAll(sel)];

export function render(root, html) {
  if (typeof root === 'string') root = $(root);
  root.innerHTML = html;
}
