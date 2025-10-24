# Projeto SPA - JavaScript Avançado

Este projeto consiste em uma aplicação web dinâmica construída com JavaScript Modular, utilizando conceitos de SPA (Single Page Application), manipulação do DOM, validação de formulários e armazenamento local.

## Funcionalidades
- Navegação SPA por hash (`#/` e `#/form`)
- Templates JavaScript para renderização de telas
- Validação de formulário com mensagens de erro ao usuário
- Armazenamento dos dados no **LocalStorage**
- Exclusão de itens salvos
- Integração simples com o framework **Vue.js** (contador dinâmico na Home)

## Tecnologias Utilizadas
- HTML5
- CSS3
- JavaScript (ES Modules)
- LocalStorage
- Vue 3 (via CDN)

## Como executar
1. Abra o projeto no **VS Code**
2. Instale a extensão **Live Server**
3. Clique com o botão direito no arquivo `index.html` → **Open with Live Server**
4. Acesse no navegador:
   - Home: `#/`
   - Formulário: `#/form`

## Estrutura de Pastas
projeto-spa/
├─ index.html
├─ assets/
│ ├─ css/
│ │ └─ base.css
│ └─ js/
│ ├─ main.js
│ ├─ router.js
│ ├─ core/
│ │ ├─ dom.js
│ │ ├─ store.js
│ │ └─ templates.js
│ ├─ validators/
│ │ └─ formValidator.js
│ └─ views/
│ ├─ homeView.js
│ ├─ formView.js
│ └─ notFoundView.js

* Projeto desenvolvido como entrega da disciplina de Desenvolvimento Web.
