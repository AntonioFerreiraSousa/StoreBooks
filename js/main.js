/* StoreBooks – lógica da loja (catálogo, filtros, carrinho, favoritos, checkout) */
const BOOKS = [
  { id: 1, title: '1984', author: 'George Orwell', cat: 'Ficção', price: 39.9, isbn: '9780451524935', pages: 328, year: 1949, rating: 4.8, desc: 'Em um futuro dominado pelo Grande Irmão, Winston Smith tenta preservar a própria memória e a liberdade de pensar. Um clássico sobre vigilância e manipulação da verdade.' },
  { id: 2, title: 'O Hobbit', author: 'J.R.R. Tolkien', cat: 'Aventura', price: 54.9, isbn: '9780547928227', pages: 300, year: 1937, rating: 4.7, desc: 'Bilbo Bolseiro deixa o conforto de casa para ajudar treze anões a recuperar um tesouro guardado por um dragão.' },
  { id: 3, title: 'Código Limpo', author: 'Robert C. Martin', cat: 'Tecnologia', price: 89.9, isbn: '9780132350884', pages: 464, year: 2008, rating: 4.6, desc: 'Princípios e práticas para escrever código legível, simples de manter e fácil de testar.' },
  { id: 4, title: 'Sapiens', author: 'Yuval Noah Harari', cat: 'História', price: 64.9, isbn: '9780062316097', pages: 464, year: 2011, rating: 4.6, desc: 'Uma breve história da humanidade, da Revolução Cognitiva até os desafios do mundo moderno.' },
  { id: 5, title: 'Duna', author: 'Frank Herbert', cat: 'Ficção', price: 74.9, isbn: '9780441172719', pages: 688, year: 1965, rating: 4.7, desc: 'No deserto do planeta Arrakis, o jovem Paul Atreides herda uma disputa política e religiosa pelo controle da especiaria mais valiosa do universo. Uma das maiores obras da ficção científica.' },
  { id: 6, title: 'Orgulho e Preconceito', author: 'Jane Austen', cat: 'Romance', price: 34.9, isbn: '9780141439518', pages: 480, year: 1813, rating: 4.7, desc: 'Elizabeth Bennet e o orgulhoso Sr. Darcy precisam superar seus preconceitos na Inglaterra do século XIX.' },
  { id: 7, title: 'O Pequeno Príncipe', author: 'Antoine de Saint-Exupéry', cat: 'Ficção', price: 29.9, isbn: '9780156012195', pages: 96, year: 1943, rating: 4.8, desc: 'Um piloto perdido no deserto conhece um pequeno príncipe vindo de outro planeta. Uma fábula sobre amizade e o que é essencial.' },
  { id: 8, title: 'O Programador Pragmático', author: 'Andrew Hunt e David Thomas', cat: 'Tecnologia', price: 99.9, isbn: '9780135957059', pages: 352, year: 2019, rating: 4.7, desc: 'Dicas práticas para evoluir como desenvolvedor, da automação do dia a dia às decisões de arquitetura.' },
  { id: 9, title: 'Uma Breve História do Tempo', author: 'Stephen Hawking', cat: 'Ciência', price: 49.9, isbn: '9780553380163', pages: 212, year: 1988, rating: 4.5, desc: 'Do Big Bang aos buracos negros: os grandes conceitos da cosmologia explicados para leitores curiosos.' },
  { id: 10, title: 'Harry Potter e a Pedra Filosofal', author: 'J.K. Rowling', cat: 'Aventura', price: 44.9, isbn: '9780590353427', pages: 309, year: 1997, rating: 4.8, desc: 'Aos onze anos, Harry descobre que é bruxo e começa a estudar em Hogwarts, onde enfrenta o mistério da Pedra Filosofal.' },
  { id: 11, title: 'Hábitos Atômicos', author: 'James Clear', cat: 'Ciência', price: 59.9, isbn: '9780735211292', pages: 320, year: 2018, rating: 4.7, desc: 'Um método baseado em ciência comportamental para criar bons hábitos e abandonar os ruins com pequenas mudanças.' },
  { id: 12, title: 'Jane Eyre', author: 'Charlotte Brontë', cat: 'Romance', price: 36.9, isbn: '9780141441146', pages: 532, year: 1847, rating: 4.5, desc: 'Órfã e independente, Jane se torna governanta em Thornfield Hall e se envolve com o enigmático Sr. Rochester.' },
];
const CATS = [
  { n: 'Ficção', i: 'moon-stars', d: 'Distopias, ficção científica e fábulas.' },
  { n: 'Aventura', i: 'compass', d: 'Jornadas, magia e mundos por descobrir.' },
  { n: 'Romance', i: 'heart', d: 'Clássicos sobre amor, escolhas e sociedade.' },
  { n: 'Tecnologia', i: 'cpu', d: 'Programação, boas práticas e carreira.' },
  { n: 'História', i: 'hourglass-split', d: 'Fatos e ideias que moldaram o presente.' },
  { n: 'Ciência', i: 'rocket-takeoff', d: 'Universo, mente e comportamento.' },
];
const FREE_SHIP_AT = 150, SHIP_FEE = 19.9, PAGE = 8;
const COUPONS = { BLUE10: 0.1 };

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignora */ } };
const byId = (id) => BOOKS.find((b) => b.id === id);
const stars = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const BTN = 'rounded-lg bg-azul-600 px-6 py-3 font-semibold text-white transition duration-150 hover:bg-azul-500 active:scale-95';

const state = {
  q: '', cat: 'Todos', sort: 'rel', favOnly: false, shown: PAGE,
  cart: load('sb_cart', {}), favs: load('sb_favs', []), coupon: load('sb_coupon', ''),
};

/* Imagens reais (Open Library) com capa local de reserva */
const cover = (b, cls = '', eager = false) =>
  `<img src="https://covers.openlibrary.org/b/isbn/${b.isbn}-L.jpg?default=false" data-fallback="assets/covers/livro${b.id}.svg" alt="Capa do livro ${b.title}" class="${cls}" ${eager ? '' : 'loading="lazy"'} referrerpolicy="no-referrer">`;
document.addEventListener('error', (e) => {
  const t = e.target;
  if (t.tagName !== 'IMG') return;
  if (t.hasAttribute('data-hide')) return t.remove();
  if (t.dataset.fallback && !t.dataset.fb) { t.dataset.fb = '1'; t.src = t.dataset.fallback; }
}, true);
// Open Library às vezes devolve uma imagem de 1x1 px: trata como falha
document.addEventListener('load', (e) => {
  const t = e.target;
  if (t.tagName === 'IMG' && t.dataset.fallback && !t.dataset.fb && t.naturalWidth <= 1) { t.dataset.fb = '1'; t.src = t.dataset.fallback; }
}, true);

/* ---------- toasts ---------- */
function toast(msg, icon = 'check-circle') {
  const el = document.createElement('div');
  el.className = 'toast align-items-center border';
  el.setAttribute('role', 'status');
  el.innerHTML = `<div class="d-flex"><div class="toast-body"><i class="bi bi-${icon} me-2 text-azul-400"></i>${msg}</div><button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Fechar"></button></div>`;
  $('#toasts').append(el);
  const t = new bootstrap.Toast(el, { delay: 2800 });
  el.addEventListener('hidden.bs.toast', () => el.remove());
  t.show();
}

/* ---------- catálogo ---------- */
function filtered() {
  const q = norm(state.q.trim());
  let list = BOOKS.filter((b) =>
    (state.cat === 'Todos' || b.cat === state.cat) &&
    (!state.favOnly || state.favs.includes(b.id)) &&
    (!q || norm(`${b.title} ${b.author} ${b.cat}`).includes(q)));
  const s = {
    asc: (a, b) => a.price - b.price, desc: (a, b) => b.price - a.price,
    az: (a, b) => a.title.localeCompare(b.title, 'pt-BR'), rating: (a, b) => b.rating - a.rating,
  }[state.sort];
  if (s) list = [...list].sort(s);
  return list;
}

function cardHTML(b) {
  const fav = state.favs.includes(b.id);
  return `
  <article class="group relative flex flex-col overflow-hidden rounded-xl border border-night-600 bg-night-800 shadow-book transition duration-300 ease-out hover:scale-105 hover:shadow-2xl hover:animate-shadowPulse">
    <button type="button" data-action="view" data-id="${b.id}" class="relative block bg-night-700" aria-label="Ver detalhes de ${b.title}">
      ${cover(b, 'aspect-[2/3] w-full object-cover')}
    </button>
    <button type="button" data-action="fav" data-id="${b.id}" aria-pressed="${fav}" aria-label="Favoritar ${b.title}" class="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-night-950/80 text-lg transition duration-150 hover:bg-night-900 active:scale-90 ${fav ? 'text-azul-400' : 'text-white'}"><i class="bi bi-heart${fav ? '-fill' : ''}"></i></button>
    <div class="flex flex-1 flex-col gap-1 p-3 sm:p-4">
      <span class="text-xs font-medium text-azul-400">${b.cat}</span>
      <h3 class="font-display text-base font-semibold leading-snug text-white sm:text-lg">${b.title}</h3>
      <p class="text-sm text-night-300">${b.author}</p>
      <p class="text-xs text-azul-300" aria-label="Nota ${b.rating}">${stars(b.rating)} <span class="text-night-300">${b.rating}</span></p>
      <div class="mt-auto flex items-center justify-between gap-2 pt-3">
        <strong class="text-white">${money(b.price)}</strong>
        <button type="button" data-action="add" data-id="${b.id}" aria-label="Adicionar ${b.title} ao carrinho" class="rounded-lg bg-azul-600 px-3 py-1.5 text-sm text-white transition duration-150 hover:bg-azul-500 active:scale-95"><i class="bi bi-bag-plus me-1"></i>Comprar</button>
      </div>
    </div>
  </article>`;
}

function renderChips() {
  $('#chips').innerHTML = ['Todos', ...CATS.map((c) => c.n)].map((n) => {
    const on = state.cat === n;
    return `<button type="button" data-action="cat" data-cat="${n}" aria-pressed="${on}" class="rounded-full border px-4 py-1.5 text-sm font-medium transition duration-150 active:scale-95 ${on ? 'border-azul-500 bg-azul-600 text-white' : 'border-night-500 text-night-100 hover:border-azul-400 hover:text-azul-300'}">${n}</button>`;
  }).join('');
}

function renderCatalog() {
  const list = filtered();
  const part = list.slice(0, state.shown);
  const grid = $('#grid');
  grid.innerHTML = part.map(cardHTML).join('');
  $('#empty').classList.toggle('hidden', list.length > 0);
  $('#more').parentElement.classList.toggle('hidden', list.length <= state.shown);
  const filters = [];
  if (state.q.trim()) filters.push(`busca "${state.q.trim()}"`);
  if (state.cat !== 'Todos') filters.push(state.cat);
  if (state.favOnly) filters.push('favoritos');
  $('#result-info').textContent = `${list.length} ${list.length === 1 ? 'livro' : 'livros'}${filters.length ? ' · ' + filters.join(' · ') : ''}`;
  const f = $('#fav-toggle');
  f.setAttribute('aria-pressed', state.favOnly);
  f.classList.toggle('border-azul-500', state.favOnly);
  f.classList.toggle('text-azul-300', state.favOnly);
  renderChips();
}

/* ---------- destaque (CSS Grid com áreas) ---------- */
function renderFeatured() {
  const b = byId(5), fav = state.favs.includes(b.id);
  $('#destaque-box').innerHTML = `
  <div class="destaque-grid rounded-2xl border border-night-600 bg-night-800 p-5 shadow-book sm:p-8">
    <div class="area-imagem">${cover(b, 'mx-auto w-48 rounded-lg shadow-glow transition duration-500 ease-out hover:scale-105 hover:shadow-2xl sm:w-60 md:w-full', true)}</div>
    <div class="area-titulo">
      <p class="text-sm font-medium text-azul-400">${b.cat} · ${b.author}</p>
      <h3 class="mt-1 font-display text-3xl font-bold text-white lg:text-5xl">${b.title}</h3>
    </div>
    <div class="area-descricao">
      <p class="max-w-2xl text-night-100 sm:text-lg">${b.desc}</p>
      <ul class="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-night-300">
        <li><i class="bi bi-journal-text me-1 text-azul-400"></i>${b.pages} páginas</li>
        <li><i class="bi bi-calendar3 me-1 text-azul-400"></i>${b.year}</li>
        <li><i class="bi bi-truck me-1 text-azul-400"></i>Entrega em até 5 dias úteis</li>
      </ul>
      <div class="mt-6 flex flex-wrap items-center gap-3">
        <strong class="me-2 font-display text-3xl text-white">${money(b.price)}</strong>
        <button type="button" data-action="add" data-id="${b.id}" class="${BTN}">Adicionar ao carrinho</button>
        <button type="button" data-action="view" data-id="${b.id}" class="rounded-lg border border-night-500 px-5 py-3 font-semibold text-night-100 transition duration-150 hover:border-azul-400 hover:text-azul-300 active:scale-95">Ver detalhes</button>
        <button type="button" data-action="fav" data-id="${b.id}" aria-pressed="${fav}" aria-label="Favoritar" class="grid h-12 w-12 place-items-center rounded-lg border border-night-500 text-lg transition duration-150 hover:border-azul-400 active:scale-95 ${fav ? 'text-azul-400' : 'text-night-100'}"><i class="bi bi-heart${fav ? '-fill' : ''}"></i></button>
      </div>
    </div>
  </div>`;
}

function renderHero() {
  const pick = [byId(10), byId(5), byId(2)];
  const pos = ['absolute left-0 top-10 w-36 -rotate-6 sm:w-44', 'absolute left-1/2 top-0 w-40 -translate-x-1/2 sm:w-52', 'absolute right-0 top-14 w-36 rotate-6 sm:w-44'];
  $('#hero-covers').innerHTML = pick.map((b, i) =>
    `<button type="button" data-action="view" data-id="${b.id}" class="${pos[i]} animate-float" style="animation-delay:${i * 0.6}s" aria-label="Ver ${b.title}">${cover(b, 'w-full rounded-md shadow-glow', true)}</button>`).join('');
}

/* ---------- categorias ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add(el.dataset.anim === 'right' ? 'animate-slideInRight' : 'animate-slideIn');
    observer.unobserve(el);
  });
}, { threshold: 0.2 });

function renderCats() {
  $('#cats').innerHTML = CATS.map((c, i) => {
    const n = BOOKS.filter((b) => b.cat === c.n).length;
    return `<div class="js-reveal" data-anim="${i % 2 ? 'right' : 'left'}" style="animation-delay:${(i % 3) * 120}ms">
      <button type="button" data-action="cat-go" data-cat="${c.n}" class="flex h-full w-full items-start gap-4 rounded-xl border border-night-600 bg-night-800 p-5 text-left transition duration-300 ease-out hover:scale-105 hover:border-azul-500 hover:shadow-2xl active:scale-95">
        <span class="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-azul-600 text-xl text-white"><i class="bi bi-${c.i}"></i></span>
        <span><span class="block font-display text-xl font-semibold text-white">${c.n}</span><span class="mt-1 block text-sm text-night-300">${c.d}</span><span class="mt-2 block text-xs font-medium text-azul-400">${n} ${n === 1 ? 'livro' : 'livros'}</span></span>
      </button></div>`;
  }).join('');
  $$('.js-reveal').forEach((el) => observer.observe(el));
}

/* ---------- carrinho ---------- */
const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
function totals() {
  const sub = Object.entries(state.cart).reduce((s, [id, q]) => s + byId(+id).price * q, 0);
  const disc = sub * (COUPONS[state.coupon] || 0);
  const ship = sub === 0 || sub - disc >= FREE_SHIP_AT ? 0 : SHIP_FEE;
  return { sub, disc, ship, total: sub - disc + ship };
}
function renderCart() {
  const ids = Object.keys(state.cart);
  const n = cartCount();
  $$('.cart-count').forEach((c) => (c.textContent = n));
  $('#cart-items').innerHTML = ids.length ? ids.map((id) => {
    const b = byId(+id), q = state.cart[id];
    return `<div class="mb-3 flex gap-3 rounded-lg border border-night-600 bg-night-900 p-2">
      ${cover(b, 'h-24 w-16 rounded object-cover')}
      <div class="flex flex-1 flex-col">
        <div class="flex justify-between gap-2"><strong class="text-sm leading-snug text-white">${b.title}</strong>
          <button type="button" data-action="remove" data-id="${id}" aria-label="Remover ${b.title}" class="text-night-300 transition hover:text-red-400 active:scale-90"><i class="bi bi-trash"></i></button></div>
        <span class="text-xs text-night-300">${b.author}</span>
        <div class="mt-auto flex items-center justify-between">
          <div class="flex items-center gap-1 rounded-lg border border-night-500">
            <button type="button" data-action="dec" data-id="${id}" aria-label="Diminuir" class="px-2 py-0.5 transition hover:text-azul-300 active:scale-90"><i class="bi bi-dash"></i></button>
            <span class="min-w-[1.5rem] text-center text-sm" aria-live="polite">${q}</span>
            <button type="button" data-action="inc" data-id="${id}" aria-label="Aumentar" class="px-2 py-0.5 transition hover:text-azul-300 active:scale-90"><i class="bi bi-plus"></i></button>
          </div>
          <strong class="text-sm text-white">${money(b.price * q)}</strong>
        </div></div></div>`;
  }).join('') : `<div class="py-16 text-center text-night-300"><i class="bi bi-bag text-5xl"></i><p class="mt-3">Seu carrinho está vazio.</p><a href="#catalogo" data-bs-dismiss="offcanvas" class="mt-3 inline-block ${BTN}">Explorar livros</a></div>`;
  const t = totals();
  $('#t-sub').textContent = money(t.sub);
  $('#t-disc').textContent = t.disc ? '− ' + money(t.disc) : '—';
  $('#t-ship').textContent = t.sub === 0 ? '—' : t.ship ? money(t.ship) : 'Grátis';
  $('#t-total').textContent = money(t.total);
  const remain = FREE_SHIP_AT - (t.sub - t.disc);
  $('#ship-msg').textContent = t.sub === 0 ? `Frete grátis acima de ${money(FREE_SHIP_AT)}` : remain > 0 ? `Faltam ${money(remain)} para frete grátis` : 'Você ganhou frete grátis!';
  $('#ship-bar').style.width = Math.min(100, Math.max(0, ((t.sub - t.disc) / FREE_SHIP_AT) * 100)) + '%';
  $('#checkout-btn').disabled = !ids.length;
  $('#coupon').value = state.coupon;
  save('sb_cart', state.cart); save('sb_coupon', state.coupon);
}
function addToCart(id, qty = 1) {
  state.cart[id] = (state.cart[id] || 0) + qty;
  renderCart();
  $$('.cart-count').forEach((c) => { c.classList.remove('animate-pulseSocial'); void c.offsetWidth; c.classList.add('animate-pulseSocial'); setTimeout(() => c.classList.remove('animate-pulseSocial'), 1400); });
  toast(`<strong>${byId(id).title}</strong> adicionado ao carrinho.`, 'bag-check');
}

/* ---------- favoritos ---------- */
function toggleFav(id) {
  const i = state.favs.indexOf(id);
  if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id);
  save('sb_favs', state.favs);
  toast(i >= 0 ? 'Removido dos favoritos.' : 'Adicionado aos favoritos.', 'heart');
  renderFavCount(); renderCatalog(); renderFeatured();
  if ($('#qv').classList.contains('show')) openQuick(id, true);
}
function renderFavCount() {
  const c = $('#fav-count');
  c.textContent = state.favs.length;
  c.classList.toggle('hidden', !state.favs.length);
  c.classList.toggle('grid', !!state.favs.length);
}

/* ---------- modais ---------- */
const modal = (id) => bootstrap.Modal.getOrCreateInstance($(id));
function openQuick(id, keepOpen) {
  const b = byId(id), fav = state.favs.includes(id);
  $('#qv-title').textContent = b.title;
  $('#qv-body').innerHTML = `<div class="row g-4"><div class="col-sm-5">${cover(b, 'w-full rounded-lg shadow-book', true)}</div>
    <div class="col-sm-7"><p class="m-0 text-sm text-azul-400">${b.cat} · ${b.author}</p>
    <p class="my-1 text-azul-300">${stars(b.rating)} <span class="text-night-300">${b.rating}</span></p>
    <p class="text-night-100">${b.desc}</p>
    <ul class="list-unstyled text-sm text-night-300"><li>${b.pages} páginas</li><li>Publicado em ${b.year}</li><li>ISBN ${b.isbn}</li></ul>
    <p class="font-display text-3xl font-bold text-white">${money(b.price)}</p>
    <div class="flex flex-wrap gap-2"><button type="button" data-action="add" data-id="${id}" class="${BTN}">Adicionar ao carrinho</button>
    <button type="button" data-action="fav" data-id="${id}" class="rounded-lg border border-night-500 px-4 py-3 transition hover:border-azul-400 active:scale-95 ${fav ? 'text-azul-400' : ''}"><i class="bi bi-heart${fav ? '-fill' : ''} me-1"></i>${fav ? 'Favorito' : 'Favoritar'}</button></div></div></div>`;
  if (!keepOpen) modal('#qv').show();
}

const INFO = {
  trocas: ['Trocas e devoluções', '<p>Você pode solicitar a troca ou a devolução em até <strong>7 dias</strong> após o recebimento, com o livro sem uso e na embalagem original.</p><p>O reembolso é feito na mesma forma de pagamento em até 10 dias úteis.</p>'],
  entrega: ['Prazos de entrega', `<p>Capitais: 2 a 5 dias úteis. Demais regiões: 5 a 10 dias úteis.</p><p>Frete de ${money(SHIP_FEE)} ou <strong>grátis</strong> em compras a partir de ${money(FREE_SHIP_AT)}.</p>`],
  faq: ['Perguntas frequentes', '<p><strong>Como uso um cupom?</strong><br>Informe o código no carrinho. Experimente <code>BLUE10</code>.</p><p><strong>Posso alterar o pedido?</strong><br>Sim, antes do envio, falando com o atendimento.</p><p><strong>A loja é real?</strong><br>Não, é um projeto acadêmico e nenhuma compra é cobrada.</p>'],
  contato: ['Contato', '<form id="contact-form" class="space-y-3" novalidate><div><label for="ct-name" class="mb-1 block text-sm text-night-300">Nome</label><input id="ct-name" class="field" required></div><div><label for="ct-email" class="mb-1 block text-sm text-night-300">E-mail</label><input id="ct-email" type="email" class="field" required></div><div><label for="ct-msg" class="mb-1 block text-sm text-night-300">Mensagem</label><textarea id="ct-msg" rows="4" class="field" required></textarea></div><button type="submit" class="w-full ' + BTN + '">Enviar mensagem</button></form>'],
};
function openInfo(key) {
  $('#info-title').textContent = INFO[key][0];
  $('#info-body').innerHTML = INFO[key][1];
  modal('#info').show();
}

function openCheckout() {
  bootstrap.Offcanvas.getOrCreateInstance($('#cart')).hide();
  if ($('#checkout-done')) $('#checkout-body').innerHTML = checkoutFormHTML;
  $('#checkout-form').reset();
  $('#c-error').classList.add('hidden');
  $('#c-total').textContent = money(totals().total);
  modal('#checkout').show();
}

/* ---------- ações (delegação de eventos) ---------- */
function goCatalog() { $('#catalogo').scrollIntoView({ behavior: 'smooth' }); }
document.addEventListener('click', (e) => {
  const info = e.target.closest('[data-info]');
  if (info) { e.preventDefault(); return openInfo(info.dataset.info); }
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const a = el.dataset.action, id = +el.dataset.id;
  switch (a) {
    case 'add': addToCart(id); break;
    case 'fav': toggleFav(id); break;
    case 'view': openQuick(id); break;
    case 'inc': state.cart[id]++; renderCart(); break;
    case 'dec': if (--state.cart[id] <= 0) delete state.cart[id]; renderCart(); break;
    case 'remove': delete state.cart[id]; renderCart(); toast('Item removido.', 'trash'); break;
    case 'clear-cart': state.cart = {}; state.coupon = ''; renderCart(); break;
    case 'cat': state.cat = el.dataset.cat; state.shown = PAGE; renderCatalog(); break;
    case 'cat-go': state.cat = el.dataset.cat; state.shown = PAGE; renderCatalog(); goCatalog(); break;
    case 'more': state.shown += PAGE; renderCatalog(); break;
    case 'favs-only': state.favOnly = !state.favOnly; state.shown = PAGE; renderCatalog(); goCatalog();
      if (state.favOnly && !state.favs.length) toast('Você ainda não tem favoritos. Toque no coração de um livro.', 'info-circle'); break;
    case 'clear-filters': Object.assign(state, { q: '', cat: 'Todos', favOnly: false, shown: PAGE }); $('#busca').value = ''; renderCatalog(); break;
    case 'checkout': if (cartCount()) openCheckout(); break;
    case 'top': window.scrollTo({ top: 0, behavior: 'smooth' }); break;
  }
  if (el.closest('#menu')) bootstrap.Collapse.getInstance($('#menu'))?.hide();
});
// fecha o menu mobile ao clicar em um link
$$('#menu a').forEach((l) => l.addEventListener('click', () => bootstrap.Collapse.getInstance($('#menu'))?.hide()));

/* ---------- busca, ordenação ---------- */
$('#busca').addEventListener('input', (e) => { state.q = e.target.value; state.shown = PAGE; renderCatalog(); });
$('#search-form').addEventListener('submit', (e) => { e.preventDefault(); goCatalog(); });
$('#sort').addEventListener('change', (e) => { state.sort = e.target.value; renderCatalog(); });

/* ---------- cupom ---------- */
$('#coupon-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const code = $('#coupon').value.trim().toUpperCase();
  if (!code) { state.coupon = ''; renderCart(); return; }
  if (COUPONS[code]) { state.coupon = code; renderCart(); toast(`Cupom ${code} aplicado: ${COUPONS[code] * 100}% de desconto.`, 'ticket-perforated'); }
  else toast('Cupom inválido.', 'x-circle');
});

/* ---------- checkout ---------- */
const checkoutFormHTML = $('#checkout-body').innerHTML;
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'checkout-form') return;
  e.preventDefault();
  const form = e.target;
  if (!form.checkValidity()) { $('#c-error').classList.remove('hidden'); form.reportValidity(); return; }
  const order = 'SB-' + Date.now().toString().slice(-6);
  const total = totals().total, email = $('#c-email').value, name = $('#c-name').value.trim().split(' ')[0];
  state.cart = {}; state.coupon = ''; renderCart();
  $('#checkout-body').innerHTML = `<div id="checkout-done" class="py-6 text-center"><i class="bi bi-check-circle-fill text-6xl text-azul-400"></i>
    <h3 class="mt-3 font-display text-2xl font-bold text-white">Pedido confirmado!</h3>
    <p class="mt-2 text-night-100">Obrigado, ${name}. O pedido <strong>${order}</strong> no valor de <strong>${money(total)}</strong> foi registrado. Enviaremos os detalhes para ${email}.</p>
    <p class="text-xs text-night-300">Compra simulada: nenhum valor foi cobrado.</p>
    <button type="button" class="${BTN} mt-2" data-bs-dismiss="modal">Continuar comprando</button></div>`;
});
document.addEventListener('input', (e) => {
  if (e.target.id !== 'c-cep') return;
  const d = e.target.value.replace(/\D/g, '').slice(0, 8);
  e.target.value = d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
});
$('#checkout').addEventListener('hidden.bs.modal', () => {
  if ($('#checkout-done')) $('#checkout-body').innerHTML = checkoutFormHTML;
});

/* ---------- contato e newsletter ---------- */
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'contact-form') return;
  e.preventDefault();
  if (!e.target.checkValidity()) return e.target.reportValidity();
  modal('#info').hide();
  toast('Mensagem enviada! Responderemos em até 2 dias úteis.', 'envelope-check');
});
$('#news-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#email'), msg = $('#news-msg');
  if (!input.checkValidity() || !input.value) { msg.textContent = 'Digite um e-mail válido.'; input.focus(); return; }
  save('sb_news', input.value);
  msg.textContent = 'Inscrição confirmada! Use o cupom BLUE10 no carrinho.';
  toast('Inscrição na newsletter confirmada.', 'envelope-check');
  e.target.reset();
});

/* ---------- voltar ao topo ---------- */
const toTop = $('#to-top');
addEventListener('scroll', () => {
  const on = scrollY > 600;
  toTop.classList.toggle('opacity-100', on); toTop.classList.toggle('pointer-events-auto', on);
  toTop.classList.toggle('opacity-0', !on); toTop.classList.toggle('pointer-events-none', !on);
}, { passive: true });

/* ---------- inicialização ---------- */
renderHero(); renderFeatured(); renderCatalog(); renderCats(); renderCart(); renderFavCount();
