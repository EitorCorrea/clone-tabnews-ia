\\\\# clone-tabnews-ia

Este projeto do [curso.dev](https://curso.dev) tem como objetivo implementar uma versão do [TabNews](https://tabnews.com.br), uma comunidade em que pessoas possam publicar conteúdo sobre tecnologia e participar de discussões.

## Estrutura do projeto

- O projeto usa Next.js com App Router e JavaScript. As rotas ficam em `app/`, e `app/layout.js` define o layout raiz e o idioma `pt-BR`.
- Os estilos globais ficam em `app/globals.css`, importado pelo layout raiz.

## Desenvolvimento local

- Consulte o `package.json` para ver as versões das dependências e os scripts disponíveis para desenvolvimento, build e execução.
- Instale as dependências com `npm ci` para usar as versões registradas no `package-lock.json`.
- Inicie o servidor de desenvolvimento com `npm run dev`.
- Gere o build de produção com `npm run build`.
- Execute o build de produção com `npm start`.
