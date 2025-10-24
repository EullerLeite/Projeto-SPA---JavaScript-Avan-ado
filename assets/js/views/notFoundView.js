import { tpl } from '../core/templates.js';

export function NotFoundView() {
  return {
    html: tpl.layout(tpl.card('404', '<p>Rota não encontrada.</p>')),
    onMounted() {}
  };
}
