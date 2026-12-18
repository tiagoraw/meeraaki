/* =====================================================================
   Meeraaki · site.js
   1. utilidades e paleta     5. showreel, projetos e eventos
   2. textos PT/EN e relógio  6. pitch deck do (Re) Connected
   3. grão de filme           7. o sol (canvas #sun): abertura, voo do
   4. navegação e revelação      logo até o menu e cores da página
   ===================================================================== */
(() => {
'use strict';

/* ---------- 1. utilidades e paleta ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = t => t * t * (3 - 2 * t);
const smoother = t => t * t * t * (t * (6 * t - 15) + 10);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const rgb = a => a.map(Math.round).join(',');
const luma = c => (.2126 * c[0] + .7152 * c[1] + .0722 * c[2]) / 255;

/* cores do brand kit (RGB) */
const C = {
  orvalho: [220, 234, 230], polen: [238, 240, 180], pequi: [246, 190, 122],
  urucum: [233, 118, 74], urucumForte: [181, 68, 43], capim: [214, 232, 200],
  ervaMate: [110, 154, 114], verdeMata: [87, 127, 94], copaiba: [31, 61, 44],
  igarape: [18, 52, 59], espuma: [246, 245, 238]
};

/* ---------- 2. textos PT/EN e relógio ---------- */
const T = {
  pt: {
    title: 'Meeraaki · produtora audiovisual em São Paulo',
    nav_work: 'projetos', nav_about: 'sobre', nav_contact: 'contato',
    h1s: 'Meeraaki, produtora audiovisual em São Paulo. ',
    h1a: 'Com a sua ideia e a nossa luz,', h1b: 'daremos vida ao seu projeto.',
    lead: 'Produtora vertical em São Paulo. Comerciais, conteúdo de marca e cobertura de eventos com significado, história e emoção, do briefing à entrega.',
    reel_t: 'showreel', reel_cta: 'assistir · 1:02', reel_play: 'Reproduzir showreel',
    work_t: 'projetos',
    w1c: 'campanha de lançamento', w1m: 'paraty, brasil', w1d: 'Campanha audiovisual de lançamento das acomodações do Aldeia Rizoma, resort em Paraty.',
    w2c: 'comercial', w2m: 'melhoria contínua', w2d: 'Comercial para a BYD a partir do Kaizen, a filosofia japonesa da melhoria contínua.',
    w4c: 'cobertura e conteúdo', w4n: 'Eventos e conteúdos de marca', w4m: 'brasil e exterior', w4d: 'Cobertura de eventos e conteúdo audiovisual de marca no Brasil e no exterior.',
    g1: 'Júlio Okubo', g1t: '100 anos', g2: 'LW São Paulo', g3: 'Coquetéis e eventos de marcas de bebidas', g4: 'Conteúdo de hospitalidade, lazer e viagens', g5: 'Eventos de moda', g6: 'Cobertura de eventos',
    c_fr: 'Freedom · imagens de drone', c_hs: 'HSBC · 10 anos', c_os: 'Casa Osten · showroom',
    sa: 'mostrar tudo', sl: 'mostrar menos',
    cn_k: 'cinema · o nosso começo', cn_s: 'O nosso primeiro curta-metragem.<br><span class="soul">É assim que a gente entra no cinema.</span>',
    w3c: 'curta-metragem', w3m: 'em desenvolvimento', w3d: 'Curta autoral, contemplativo e intergeracional, sobre presença e reconexão com a natureza. Luz natural, amanhecer e hora dourada.',
    dk_prev: 'Slide anterior', dk_next: 'Próximo slide',
    about_t: 'sobre',
    about_p: 'A Meeraaki é uma produtora vertical: comerciais publicitários, conteúdo de marca e cobertura de eventos, tudo em um só lugar, para que a sua marca cresça e alcance cada objetivo que traçou.',
    about_s: 'Do briefing à entrega, a mesma equipe cuida da criação, da captação e da edição, com prazos e valores combinados desde o início. Você sabe o que vai receber, quando e por quanto, e cada imagem existe para trabalhar a favor do seu negócio.',
    fl_k: 'como a gente trabalha',
    f1: 'Ideia', f1d: 'A gente escuta a sua ideia e o que a marca quer alcançar.',
    f2: 'Conversa', f2d: 'Reunião de briefing: público, prazo e valor combinados desde o início.',
    f3: 'Criação', f3d: 'Roteiro, referências e o plano de cada cena.',
    f4: 'Captação', f4d: 'Filmagem e fotografia com luz natural e equipe enxuta.',
    f5: 'Edição', f5d: 'Montagem, cor e som. Você revisa e a gente ajusta.',
    f6: 'Entrega', f6d: 'Arquivos finais prontos para cada canal.',
    s1: 'Fotografia', s2: 'Vídeo', s3: 'Direção de fotografia', s4: 'Eventos e conteúdo de marca', s5: 'clientes no brasil e no exterior',
    contact_h: 'Sua ideia, nossa luz.<br><span class="soul">Vamos dar vida a ela.</span>',
    c_mail: 'e-mail', c_tel: 'telefone', c_proj: 'Projetos', c_send: 'enviar e-mail', c_wa: 'whatsapp', click: 'clique aqui',
    foot: '© 2026 meeraaki · são paulo, brasil', clock: 'são paulo'
  },
  en: {
    title: 'Meeraaki · audiovisual production company in São Paulo',
    nav_work: 'projects', nav_about: 'about', nav_contact: 'contact',
    h1s: 'Meeraaki, audiovisual production company in São Paulo. ',
    h1a: 'With your idea and our light,', h1b: 'we bring your project to life.',
    lead: 'Vertical production company in São Paulo. Commercials, branded content and event coverage with meaning, story and emotion, from briefing to delivery.',
    reel_t: 'showreel', reel_cta: 'watch · 1:02', reel_play: 'Play showreel',
    work_t: 'projects',
    w1c: 'launch campaign', w1m: 'paraty, brazil', w1d: 'Audiovisual launch campaign for the accommodations at Aldeia Rizoma, a resort in Paraty.',
    w2c: 'commercial', w2m: 'continuous improvement', w2d: 'A commercial for BYD built on Kaizen, the Japanese philosophy of continuous improvement.',
    w4c: 'coverage and content', w4n: 'Events and branded content', w4m: 'brazil and abroad', w4d: 'Event coverage and branded audiovisual content in Brazil and abroad.',
    g1: 'Júlio Okubo', g1t: '100 years', g2: 'LW São Paulo', g3: 'Cocktails and drinks-brand events', g4: 'Hospitality, leisure and travel content', g5: 'Fashion events', g6: 'Event coverage',
    c_fr: 'Freedom · Drone Shots', c_hs: 'HSBC · 10 years', c_os: 'Casa Osten · showroom',
    sa: 'show all', sl: 'show less',
    cn_k: 'cinema · where we begin', cn_s: 'Our first short film.<br><span class="soul">This is how we step into cinema.</span>',
    w3c: 'short film', w3m: 'in development', w3d: 'A personal, contemplative, intergenerational short about presence and reconnecting with nature. Natural light, dawn and golden hour.',
    dk_prev: 'Previous slide', dk_next: 'Next slide',
    about_t: 'about',
    about_p: 'Meeraaki is a vertical production company: advertising commercials, branded content and event coverage, all under one roof, so your brand can grow and reach every goal it has set.',
    about_s: 'From briefing to delivery, the same team handles creative, shooting and editing, with timelines and prices agreed up front. You know what you will get, when, and for how much, and every image is made to work for your business.',
    fl_k: 'how we work',
    f1: 'Idea', f1d: 'We listen to your idea and what your brand wants to achieve.',
    f2: 'Conversation', f2d: 'Briefing meeting: audience, timeline and budget agreed up front.',
    f3: 'Creation', f3d: 'Script, references and a plan for every scene.',
    f4: 'Filming', f4d: 'Film and photography with natural light and a lean crew.',
    f5: 'Editing', f5d: 'Edit, color and sound. You review, we refine.',
    f6: 'Delivery', f6d: 'Final files ready for every channel.',
    s1: 'Photography', s2: 'Film', s3: 'Cinematography', s4: 'Events and branded content', s5: 'clients in brazil and abroad',
    contact_h: 'Your idea, our light.<br><span class="soul">Let’s bring it to life.</span>',
    c_mail: 'email', c_tel: 'phone', c_proj: 'Projects', c_send: 'send email', c_wa: 'whatsapp', click: 'click here',
    foot: '© 2026 meeraaki · são paulo, brazil', clock: 'são paulo'
  }
};
let lang = /^pt/i.test(navigator.language || 'pt') ? 'pt' : 'en';

function applyLang(l) {
  lang = l;
  root.lang = l === 'pt' ? 'pt-BR' : 'en';
  document.title = T[l].title;
  $$('[data-i18n]').forEach(e => { const v = T[l][e.dataset.i18n]; if (v != null) e.innerHTML = v; });
  $$('[data-i18n-aria]').forEach(e => e.setAttribute('aria-label', T[l][e.dataset.i18nAria]));
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  tick();
}
$$('.lang button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

const clockEl = $('#clock');
function tick() {
  let t = '';
  try { t = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }).format(new Date()); } catch (e) {}
  clockEl.textContent = T[lang].clock + (t ? ' · ' + t : '');
}
setInterval(tick, 30000);

/* ---------- 3. grão de filme (textura gerada uma vez) ---------- */
{
  const c = document.createElement('canvas'); c.width = c.height = 160;
  const x = c.getContext('2d'), d = x.createImageData(160, 160);
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  x.putImageData(d, 0, 0);
  root.style.setProperty('--noise', 'url(' + c.toDataURL() + ')');
}

/* ---------- 4. navegação e revelação ---------- */
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = $(a.getAttribute('href')); if (!t) return;
  e.preventDefault();
  t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}));

/* projetos aparecem suavemente ao entrar na tela (sem JS o conteúdo já aparece) */
if ('IntersectionObserver' in window && !reduce) {
  root.classList.add('rv');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.pj').forEach(p => io.observe(p));
}

/* "como a gente trabalha": a linha corre e os pontos acendem */
{
  const fl = $('.flow');
  if (fl) {
    if (!('IntersectionObserver' in window) || reduce) fl.classList.add('in');
    else { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { fl.classList.add('in'); o.disconnect(); } }, { threshold: .35 }); o.observe(fl); }
  }
}

/* rolagem: o showreel cresce ao entrar (--r) */
if (!reduce) {
  const rf = $('#reel .frame'); let queued = false;
  const update = () => { queued = false; const r = rf.getBoundingClientRect(); root.style.setProperty('--r', smooth(clamp((innerHeight - r.top) / (innerHeight * .6))).toFixed(3)); };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
}

/* ---------- 5. showreel, projetos e eventos ---------- */
{
  const frame = $('#reelframe'), vid = $('#reelvid');
  /* capa estática; o clique toca o vídeo com os controles nativos */
  const start = () => {
    if (frame.classList.contains('started')) return;
    frame.classList.add('started'); vid.preload = 'auto'; vid.controls = true;
    vid.play().catch(() => { frame.classList.remove('started'); vid.controls = false; });
  };
  $('#reelplay').addEventListener('click', e => { e.stopPropagation(); start(); });
  frame.addEventListener('click', start);
  vid.addEventListener('ended', () => { frame.classList.remove('started'); vid.controls = false; vid.load(); });
}

/* vídeos dos projetos só tocam enquanto estão visíveis */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) v.play().catch(() => {}); else if (!v.paused) v.pause();
  }), { threshold: .25 });
  $$('.pj video').forEach(v => io.observe(v));
}

/* eventos: mostrar tudo / mostrar menos */
{
  const more = $('#ev-more'), top = $('.fold.top'), buttons = $$('.showall');
  buttons.forEach(b => b.addEventListener('click', () => {
    const open = !more.classList.contains('open');
    more.classList.toggle('open', open);
    top.hidden = open;
    buttons.forEach(x => {
      x.setAttribute('aria-expanded', String(open));
      const l = x.querySelector('.sl'); l.dataset.i18n = open ? 'sl' : 'sa'; l.innerHTML = T[lang][l.dataset.i18n];
    });
    if (!open) top.scrollIntoView({ block: 'center', behavior: 'smooth' });
    measure();
  }));
}

/* ---------- 6. pitch deck do (Re) Connected ---------- */
{
  const deck = $('[data-deck]');
  const imgs = $$('.dk-i', deck), prev = $('.dk-p', deck), next = $('.dk-n', deck);
  let k = 0;
  const load = i => { const e = imgs[i]; if (e && e.dataset.src) { e.src = e.dataset.src; delete e.dataset.src; } };
  const go = i => {
    k = clamp(i, 0, imgs.length - 1);
    imgs.forEach((e, j) => e.classList.toggle('on', j === k));
    load(k); load(k + 1); load(k - 1);
    prev.disabled = k === 0; next.disabled = k === imgs.length - 1;
  };
  prev.addEventListener('click', () => go(k - 1));
  next.addEventListener('click', () => go(k + 1));
  deck.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { go(k + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { go(k - 1); e.preventDefault(); }
  });
  let x0 = null, y0 = 0;
  deck.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  deck.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) go(k + (dx < 0 ? 1 : -1));
  }, { passive: true });
  deck.addEventListener('click', e => {
    if (e.target.closest('.dk-b')) return;
    const r = deck.getBoundingClientRect(); go(k + (e.clientX - r.left > r.width / 2 ? 1 : -1));
  });
  if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { load(1); o.disconnect(); } }, { rootMargin: '300px' }).observe(deck);
  else load(1);
  go(0);
}

/* =====================================================================
   7. o sol
   Abertura: a página começa de noite (igarapé), com o sol em urucum e o
   nome "meeraaki" embaixo; frases entram pelo tempo. Ao rolar, o fundo vai
   para o orvalho e o sol para igarapé, e sol + nome voam juntos até o logo
   do menu (o logo do menu assume nos últimos 10%). Depois disso, só o fundo
   muda de cor pela página (JOURNEY). Tudo volta ao subir.
   ===================================================================== */
const cv = $('#sun'), ctx = cv.getContext('2d');
let W = 0, H = 0, dpr = 1;
let R = 0;          /* raio de referência do sprite do sol */
let RH = 0;         /* raio do sol na abertura */
let hzHero = .35;   /* altura do horizonte da abertura (fração da tela) */
let sprites = null, spriteKey = '';

/* ruído determinístico */
const hsh = (x, y, s) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

/* meio-sol granulado: uma máscara, pintada em cada cor usada */
const SPRITE_COLORS = ['#F6F5EE', '#E9764A', '#12343B', '#EEF0B4']; /* espuma, urucum, igarapé, pólen */
function makeSprites(Rpx) {
  const w = Rpx * 2, h = Rpx, cell = Math.max(1, Math.round(Rpx / 230));
  const gw = 36, gh = 18, grid = new Float32Array((gw + 1) * (gh + 1));
  for (let i = 0; i < grid.length; i++) grid[i] = hsh(i, 7, 3);
  const noise = (nx, ny) => {
    const fx = nx * gw, fy = ny * gh, ix = fx | 0, iy = fy | 0, tx = smooth(fx - ix), ty = smooth(fy - iy), r = gw + 1;
    return lerp(lerp(grid[iy * r + ix], grid[iy * r + ix + 1], tx), lerp(grid[(iy + 1) * r + ix], grid[(iy + 1) * r + ix + 1], tx), ty);
  };
  const m = document.createElement('canvas'); m.width = w; m.height = h;
  const mc = m.getContext('2d'), img = mc.createImageData(w, h), d = img.data;
  for (let py = 0; py < h; py++) {
    const y = (h - py) / h;
    for (let px = 0; px < w; px++) {
      const x = (px - Rpx) / Rpx, rr = Math.hypot(x, y);
      if (rr > 1) continue;
      const u = .62 * x + .78 * y, n = noise(px / w, py / h);
      const e = .5 * rr + .62 * Math.max(0, u + .15) + .32 * (n - .5) - .1;
      const keep = 1 - smooth(clamp((e - .55) / .57));
      if (keep <= 0) continue;
      if (keep < .995) {
        const cx = (px / cell) | 0, cy = (py / cell) | 0;
        if (hsh(cx, cy, 1) >= keep) continue;
        if (cell > 1) {
          const dx = px % cell - cell / 2 + .5, dy = py % cell - cell / 2 + .5;
          if (Math.hypot(dx, dy) > cell * .58 * (.45 + hsh(cx, cy, 2) * .9)) continue;
        }
      }
      const i = (py * w + px) * 4; d[i] = d[i + 1] = d[i + 2] = d[i + 3] = 255;
    }
  }
  mc.putImageData(img, 0, 0);
  return SPRITE_COLORS.map(col => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.drawImage(m, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, w, h);
    return c;
  });
}

/* poeira que se solta do disco */
const makeDust = (n, seed, size) => Array.from({ length: n }, (_, i) => ({
  a: .04 + hsh(i, seed, 9) * 1.2, r: .6 + hsh(i, seed + 1, 9) * .42,
  vx: .04 + hsh(i, seed + 2, 9) * .14, vy: .004 + hsh(i, seed + 3, 9) * .03,
  life: 5 + hsh(i, seed + 4, 9) * 6, age: hsh(i, seed + 5, 9) * 9,
  s: size[0] + hsh(i, seed + 6, 9) * size[1], ox: 0, oy: 0
}));
const dust = makeDust(340, 1, [1, 2.2]);
const navDust = makeDust(70, 11, [.6, .9]);
/* avança um grão: o vento aumenta, ele se solta devagar e é levado para a direita */
function stepGrain(p, dt, gust, scale) {
  p.age += dt;
  if (p.age > p.life) { p.age = 0; p.a = .04 + Math.random() * 1.2; p.r = .6 + Math.random() * .42; p.ox = 0; p.oy = 0; }
  const k = p.age / p.life;
  p.ox += p.vx * scale * dt * gust * (.4 + k * k * 3.8);
  p.oy += p.vy * scale * dt * (.5 + k * 1.6);
}
const grainAlpha = p => Math.sin(Math.PI * Math.pow(p.age / p.life, .8)) * .85;

/* logo do menu: o mesmo sol, reduzido, com poeira e na cor do texto */
const navCanvas = $('.nsun'), nx = navCanvas.getContext('2d'), navName = $('.brand .nwm'), brand = $('.brand');
let NS = null;
function navSetup() {
  const r = brand.getBoundingClientRect(); if (!r.width || !sprites) return;
  const Rn = r.width / 2, top = 12, sh = r.height * 358 / 517, cw = r.width * 2.3, ch = sh + top;
  navCanvas.style.width = cw + 'px'; navCanvas.style.height = ch + 'px';
  navCanvas.width = Math.round(cw * dpr); navCanvas.height = Math.round(ch * dpr);
  NS = { sp: sprites[0], Rn, base: top + sh, cw, ch };
}
function navDraw(dt, rise, col) {
  if (!NS) return;
  const { Rn, base } = NS;
  nx.setTransform(dpr, 0, 0, dpr, 0, 0); nx.globalCompositeOperation = 'source-over'; nx.clearRect(0, 0, NS.cw, NS.ch);
  nx.save(); nx.beginPath(); nx.rect(0, 0, NS.cw, base); nx.clip();
  const b = base + (1 - rise) * Rn * 1.03;
  nx.globalAlpha = 1; nx.drawImage(NS.sp, 0, b - Rn, Rn * 2, Rn);
  if (rise > .06) {
    const unit = Math.max(.6, Rn / 230 * 3), gust = 1 + .35 * Math.sin(performance.now() / 1700);
    nx.fillStyle = '#fff';
    for (const p of navDust) {
      if (!reduce) stepGrain(p, dt, gust, Rn);
      const k = p.age / p.life, al = grainAlpha(p); if (al < .01) continue;
      const lx = Math.cos(p.a) * p.r * Rn + p.ox, ly = Math.sin(p.a) * p.r * Rn + p.oy, sz = Math.max(.6, p.s * unit * (1 - .35 * k));
      nx.globalAlpha = al; nx.fillRect(Rn + lx, b - ly, sz, sz);
    }
  }
  nx.restore(); nx.globalAlpha = 1;
  nx.globalCompositeOperation = 'source-in'; nx.fillStyle = 'rgb(' + col + ')'; nx.fillRect(0, 0, NS.cw, NS.ch);
  nx.globalCompositeOperation = 'source-over';
}

/* voo do logo: FE = 0 na abertura, 1 pousado no menu */
const wmBox = $('.wm-mask'), wmImg = $('.wm-mask img'), wmOff = document.createElement('canvas'), wmOx = wmOff.getContext('2d');
let WN = null, FE = 0, wmKey = '', wmReveal = 0;
function flySetup() { const r = wmBox.getBoundingClientRect(); WN = { l: r.left, t: r.top + scrollY, w: r.width }; }
function flyStep() {
  const m = reduce ? (scrollY > H * .38 ? 1 : 0) : clamp(scrollY / (H * .38));
  FE = m < .5 ? 4 * m * m * m : 1 - Math.pow(-2 * m + 2, 3) / 2;
  /* chega ao canto já na opacidade final (55%); nos últimos 10% o logo do menu assume sem perder opacidade */
  const handoff = clamp((m - .9) / .1), dim = 1 - .45 * FE, an = handoff * dim;
  const hk = an < 1 ? (dim - an) / (1 - an) / Math.max(dim, 1e-3) : 0;
  navCanvas.style.opacity = navName.style.opacity = an.toFixed(3);
  return Math.min(1, hk * dim);
}
/* nome "meeraaki" desenhado no canvas, na mesma conta do sol: os dois andam juntos */
function drawName(alpha, col) {
  if (!WN || !wmImg.complete || !wmImg.naturalWidth) return;
  const tr = navName.getBoundingClientRect(), w0 = WN.w, h0 = w0 * wmImg.naturalHeight / wmImg.naturalWidth;
  const w = lerp(w0, tr.width, FE), h = w * h0 / w0, x = lerp(WN.l, tr.left, FE), y = lerp(WN.t - scrollY, tr.top, FE);
  const ow = Math.max(1, Math.round(w0 * dpr)), oh = Math.max(1, Math.round(h0 * dpr)), key = ow + '|' + col;
  if (key !== wmKey) {
    wmKey = key; wmOff.width = ow; wmOff.height = oh;
    wmOx.globalCompositeOperation = 'source-over'; wmOx.drawImage(wmImg, 0, 0, ow, oh);
    wmOx.globalCompositeOperation = 'source-in'; wmOx.fillStyle = 'rgb(' + col + ')'; wmOx.fillRect(0, 0, ow, oh);
  }
  if (alpha <= .004) return;
  ctx.save(); ctx.globalAlpha = alpha;
  if (wmReveal < 1) { ctx.beginPath(); ctx.rect(0, y, W, h + 6); ctx.clip(); } /* entrada: o nome desce de trás da linha */
  ctx.drawImage(wmOff, x, y - (1 - wmReveal) * 1.04 * h, w, h);
  ctx.restore();
}

/* entrada da abertura pelo tempo: nome, depois são paulo e as frases */
const heroLines = $$('.hero .rv');
let lastTm = -1;
function heroApply(tm) {
  if (tm > 4000 && lastTm > 4000) return;
  lastTm = tm;
  wmReveal = easeOut(clamp((tm - 650) / 900));
  for (const e of heroLines) {
    const d = parseFloat(e.style.getPropertyValue('--d')) || 0, k = easeOut(clamp((tm - 1150 - d * 700) / 750));
    e.style.opacity = k.toFixed(3);
    e.style.transform = k >= 1 ? 'none' : 'translateY(' + ((1 - k) * 18).toFixed(1) + 'px)';
    e.style.filter = k >= 1 ? 'none' : 'blur(' + ((1 - k) * 7).toFixed(2) + 'px)';
  }
}

/* cor do fundo ao longo da página: só cores do brand kit; termina no igarapé do começo */
let JOURNEY = [], anchors = [];
const box = el => { const r = el.getBoundingClientRect(); return { t: r.top + scrollY, b: r.bottom + scrollY, c: r.top + scrollY + r.height / 2 }; };
function measure() {
  const docH = root.scrollHeight;
  const reel = box($('#reel')), work = box($('#work')), cine = box($('#cinema')), about = box($('#about')), contact = box($('#contact'));
  const [a1, a2, a3] = $$('#work .pj').map(box);
  JOURNEY = [
    [0, C.orvalho], [reel.c, C.orvalho],                           /* orvalho até o showreel */
    [work.t, C.polen], [a1.c, C.pequi],                             /* pólen -> pequi */
    [a2.t, C.urucum], [Math.max(a2.t + 1, a2.b - H * .25), C.urucum], /* urucum, com uma pausa */
    [a3.t - H * .05, C.pequi], [a3.t + H * .3, C.capim],            /* volta ao pequi e entra no capim em eventos */
    [a3.b, C.ervaMate], [cine.c, C.verdeMata],                      /* erva-mate -> verde mata */
    [about.t + H * .2, C.copaiba], [contact.t, C.igarape],          /* copaíba -> igarapé */
    [Math.max(contact.c, docH - H * .5), C.igarape]
  ];
  anchors = ['top', 'reel', 'work', 'about', 'contact'].map(id => box($('#' + id)).c);
  anchors[0] = Math.min(anchors[0], H * .5);
  anchors[4] = Math.max(anchors[4], docH - H * .5);
}
const journeyColor = p => {
  let i = 0; while (i < JOURNEY.length - 2 && p > JOURNEY[i + 1][0]) i++;
  const a = JOURNEY[i], b = JOURNEY[i + 1];
  return mix(a[1], b[1], smooth(clamp((p - a[0]) / Math.max(1, b[0] - a[0]))));
};

/* estados do sol por seção: tom (1 dia), subida, opacidade, calor (pôr do sol) e frio (noite) */
const STATES = [
  { tone: 1, rise: .94, alpha: 1, warm: 0, cool: 0 },  /* abertura */
  { tone: 1, rise: 1, alpha: .3, warm: 0, cool: 0 },   /* showreel */
  { tone: 1, rise: 1, alpha: .3, warm: 0, cool: 0 },   /* projetos */
  { tone: 0, rise: 1, alpha: 0, warm: 1, cool: 0 },    /* sobre */
  { tone: 0, rise: 1, alpha: 0, warm: 0, cool: 1 }     /* contato */
];
function target() {
  const s = scrollY + H * .5; let i = 0;
  while (i < anchors.length - 2 && s >= anchors[i + 1]) i++;
  let t = smooth(clamp(((s - anchors[i]) / Math.max(1, anchors[i + 1] - anchors[i]) - .2) / .6));
  if (i === 0) t = Math.min(t, smooth(clamp(scrollY / (H * .6)))); /* no topo o início fica puro em qualquer altura de janela */
  const a = STATES[i], b = STATES[i + 1], o = {};
  for (const k in a) o[k] = lerp(a[k], b[k], t);
  return o;
}

/* luz do cursor, com a cor do projeto sob o mouse */
let tintTarget = C.pequi;
$$('.pj').forEach(p => {
  const tint = p.dataset.tint.split(',').map(Number);
  p.addEventListener('pointerenter', () => { tintTarget = tint; });
  p.addEventListener('pointerleave', () => { tintTarget = C.pequi; });
});
const ptr = { x: .5, y: .5, tx: .5, ty: .5 };
addEventListener('pointermove', e => { ptr.tx = e.clientX / W; ptr.ty = e.clientY / H; }, { passive: true });

const cur = { tone: 1, rise: .94, alpha: 1, warm: 0, cool: 0, fg: C.igarape.slice(), tint: C.pequi.slice() };

function resize(full = true) {
  W = root.clientWidth || innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const mobile = W < 760, compact = W < 1100;
  R = mobile ? W * .74 : compact ? W * .5 : Math.min(W * .34, H * .45);
  /* abertura: sol pequeno centralizado, com o nome logo abaixo do horizonte */
  const gap = Math.min(56, Math.max(30, H * .054)), top = (mobile ? 100 : Math.max(104, H * .12)) + H * .15;
  RH = Math.max(60, mobile ? W * .30 : Math.min(W * .34, H * .17));
  const hy = top + .938 * RH;
  hzHero = hy / H;
  root.style.setProperty('--hy', hy + 'px');
  root.style.setProperty('--rh', RH + 'px');
  root.style.setProperty('--ht', (hy + RH * .5 + gap * (compact ? 1.5 : .8)) + 'px');
  const Rpx = Math.min(Math.round(R * dpr), 720), key = String(Rpx);
  if (!sprites || (full && key !== spriteKey)) { sprites = makeSprites(Rpx); spriteKey = key; }
  navSetup(); measure(); flySetup();
}

let lastVars = '', last = performance.now(), lineK = 1;
const t0 = last;
function frame(now) {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  const tm = reduce ? 9e3 : now - t0;                              /* tempo desde a abertura */
  const dawn = reduce ? 1 : clamp(scrollY / (H * .24)), day = smoother(dawn); /* 0 noite (sol urucum), 1 dia */
  const tg = target(), k = reduce ? 1 : 1 - Math.exp(-dt * 6);
  for (const key in tg) cur[key] = lerp(cur[key], tg[key], k);
  cur.tint = mix(cur.tint, tintTarget, reduce ? 1 : 1 - Math.exp(-dt * 4));
  ptr.x = lerp(ptr.x, ptr.tx, .06); ptr.y = lerp(ptr.y, ptr.ty, .06);
  const hy = H * hzHero;

  /* cores da página */
  let bg = JOURNEY.length ? journeyColor(scrollY + H * .5) : C.orvalho;
  if (dawn < 1) bg = mix(C.igarape, bg, day);
  const lum = luma(bg);
  cur.fg = dawn < 1 ? mix(C.espuma, C.igarape, smoother(clamp((dawn - .4) / .22)))
                    : mix(cur.fg, lum > .5 ? C.igarape : C.espuma, reduce ? 1 : 1 - Math.exp(-dt * 14));
  const lk = clamp((.95 - luma(cur.fg)) / .77);                    /* 0 texto claro, 1 texto escuro */
  const vars = rgb(bg) + '|' + rgb(cur.fg);
  if (vars !== lastVars) {
    lastVars = vars;
    const s = root.style, f = rgb(cur.fg);
    s.setProperty('--bg', 'rgb(' + rgb(bg) + ')'); s.setProperty('--fg', 'rgb(' + f + ')');
    s.setProperty('--mute', 'rgba(' + f + ',.62)'); s.setProperty('--line', 'rgba(' + f + ',.2)');
    s.setProperty('color-scheme', lum > .5 ? 'light' : 'dark');
    s.setProperty('--lk', lk.toFixed(3));
    s.setProperty('--soul', 'rgb(' + rgb(mix(C.pequi, C.urucumForte, lk)) + ')');
  }

  /* sol: sobe na entrada e voa até o menu com a rolagem */
  const intro = reduce ? 1 : easeOut(clamp((tm - 150) / 1100));
  const rise = cur.rise * lerp(.02, 1, intro);
  const hk = flyStep();
  let Re = RH, cx = W * .5, base = hy + (1 - rise) * Re * 1.03, clipY = Math.round(hy * dpr) / dpr;
  if (NS) {
    const r = brand.getBoundingClientRect(), Rn = r.width / 2, h0 = hy - scrollY;
    Re = lerp(RH, Rn, FE); cx = lerp(W * .5, r.left + Rn, FE);
    base = lerp(h0 + (1 - rise) * RH * 1.03, r.top + r.height * 358 / 517, FE);
    clipY = lerp(h0, r.top + r.height * 358 / 517, FE);
  }
  ctx.clearRect(0, 0, W, H);
  const tint = rgb(mix(mix(cur.tint, C.urucum, cur.warm * .6), C.polen, cur.cool * .9));
  if (dawn < 1) { /* brilho da noite em volta do sol */
    const g = ctx.createRadialGradient(cx, hy, 0, cx, hy, Math.max(W, H) * .75), ga = .62 * rise * (1 - day);
    g.addColorStop(0, 'rgba(246,190,122,' + ga + ')'); g.addColorStop(.35, 'rgba(233,118,74,' + (ga * .35) + ')'); g.addColorStop(1, 'rgba(18,52,59,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  { /* luz do cursor */
    const g = ctx.createRadialGradient(ptr.x * W, ptr.y * H, 0, ptr.x * W, ptr.y * H, Math.min(W, H) * .5), a = .085 * (1 - .4 * cur.tone);
    g.addColorStop(0, 'rgba(' + tint + ',' + a + ')'); g.addColorStop(1, 'rgba(' + tint + ',0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, clipY); ctx.clip();
  { /* halo */
    const g = ctx.createRadialGradient(cx, hy, 0, cx, hy, Re * 1.45);
    const a = (.22 * rise * (1 - .6 * cur.tone) + .55 * rise * (1 - dawn)) * Math.max(.3, cur.alpha) * hk;
    g.addColorStop(0, 'rgba(' + tint + ',' + a + ')'); g.addColorStop(1, 'rgba(' + tint + ',0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, hy);
  }
  /* disco: urucum na noite, igarapé no dia (os outros tons valem para o sol que não voa) */
  const draw = (img, al) => { al *= hk; if (al > .004) { ctx.globalAlpha = al; ctx.drawImage(img, cx - Re, base - Re, Re * 2, Re); } };
  const aL = (1 - cur.tone) * cur.alpha;
  draw(sprites[0], aL * Math.max(0, 1 - cur.warm - cur.cool));
  draw(sprites[1], aL * cur.warm + (day < 1 ? cur.tone : 0));
  draw(sprites[3], aL * cur.cool);
  draw(sprites[2], day);
  /* poeira, sempre na cor do disco */
  if (rise > .06) {
    const dc = rgb(day < 1 ? mix(C.urucum, C.igarape, day) : C.igarape);
    const u0 = Re / 230, unit = u0 >= 1 ? u0 : .3 + .7 * u0, gust = 1 + .35 * Math.sin(now / 1700);
    ctx.fillStyle = 'rgb(' + dc + ')';
    for (const p of dust) {
      if (!reduce) stepGrain(p, dt, gust, 1);
      const kk = p.age / p.life, al = grainAlpha(p) * hk; if (al < .01) continue;
      const lx = (Math.cos(p.a) * p.r + p.ox) * Re, ly = (Math.sin(p.a) * p.r + p.oy) * Re, s0 = p.s * unit * (1 - .35 * kk);
      ctx.globalAlpha = al;
      if (s0 >= 1.5) { const s = Math.round(s0); ctx.fillRect(Math.round(cx + lx), Math.round(base - ly), s, s); }
      else ctx.fillRect(cx + lx, base - ly, s0, s0);
    }
  }
  ctx.restore(); ctx.globalAlpha = 1;

  /* logo do menu e nome "meeraaki", na cor do texto (urucum de noite) */
  const textCol = mix(C.espuma, C.igarape, lk);
  navDraw(dt, lerp(.02, 1, intro), rgb(day < 1 ? mix(C.urucum, textCol, day) : textCol));
  heroApply(tm);
  drawName(hk, rgb(textCol));

  /* horizonte: só no topo; some ao primeiro scroll */
  lineK = lerp(lineK, clamp(1 - scrollY / (H * .07)), reduce ? 1 : 1 - Math.exp(-dt * 9));
  if (lineK > .01) {
    const g = ctx.createLinearGradient(0, 0, W, 0), f = rgb(cur.fg), la = (.3 * lineK).toFixed(3);
    g.addColorStop(0, 'rgba(' + f + ',0)'); g.addColorStop(.12, 'rgba(' + f + ',' + la + ')'); g.addColorStop(.88, 'rgba(' + f + ',' + la + ')'); g.addColorStop(1, 'rgba(' + f + ',0)');
    const lw = reduce ? 1 : easeOut(clamp(tm / 600));
    ctx.fillStyle = g; ctx.fillRect(W / 2 * (1 - lw), Math.round(hy * dpr) / dpr, W * lw, 2);
  }
}

/* ---------- início ---------- */
let resizeTimer;
addEventListener('resize', () => { resize(false); clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => resize());
addEventListener('load', measure);
if (!navName.complete) navName.addEventListener('load', navSetup);
applyLang(lang);
resize();
requestAnimationFrame(frame);
})();
