# StoreBooks – Loja online (azul + neutros escuros)

Página inicial da livraria fictícia **StoreBooks** com CSS Grid (áreas nomeadas), TailwindCSS (tema, utilitários e keyframes), Bootstrap (navbar, rodapé, offcanvas, modais, toasts) e JavaScript puro.

## Funcionalidades
- Catálogo com 12 livros reais e capas da Open Library (com capa SVG local de reserva)
- Busca ao vivo, filtro por categoria, ordenação e "carregar mais"
- Favoritos (salvos no navegador) e detalhes do livro em modal
- Carrinho com quantidade, remoção, cupom `BLUE10`, barra de frete grátis e total
- Checkout simulado com validação e número do pedido
- Newsletter, contato, páginas de trocas/entrega/FAQ, redes sociais e botão voltar ao topo

## Publicar no GitHub Pages
1. Envie **todo o conteúdo desta pasta** para um repositório (o `index.html` fica na raiz).
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Acesse `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Estrutura
- `index.html`, `tailwind.config.js` (tema e keyframes), `css/style.css`, `js/main.js`, `assets/covers/`

## Tailwind via CLI (opcional)
`npm install && npm run build:css` e troque o `<script>` do CDN por `<link href="css/output.css" rel="stylesheet">`.
