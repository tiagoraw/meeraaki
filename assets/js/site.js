/* ============================================================================
   MEERAAKI · meeraaki.com · comportamento do site
   JavaScript puro: não depende de nenhuma biblioteca nem de compilação.

   Índice
     1. Ajudantes            8. Vídeos dos projetos
     2. Textos (pt e en)     9. O sol: medidas e desenho
     3. Troca de idioma     10. O sol: cores ao longo da página
     4. Relógio e grão      11. O sol: quadro a quadro
     5. Links e entradas    12. Pitch deck do (Re) Connected
     6. Showreel            13. Seções: trilhos e parada no topo
     7. Mostrar tudo        14. Camadas que acompanham a rolagem

   Onde mexer
     · Textos do site .......... parte 2 (sempre nos dois idiomas)
     · Cores do fundo .......... parte 10 (lista JOURNEY)
     · Tempo parado no topo .... parte 13 (HOLD)
     · Força do granulado ...... site.css, parte 4 (.grain)

   Ao mudar este arquivo, troque também o número depois de "?v=" na linha dele
   no index.html. Sem isso, quem já visitou o site continua vendo a versão
   antiga guardada no navegador.
   ============================================================================ */
(() => {
  /* ==========================================================================
     1. AJUDANTES
     ========================================================================== */
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const lerp = (a, b, t) => a + (b - a) * t, // ponto entre a e b (t de 0 a 1)
    clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    smooth = (t) => t * t * (3 - 2 * t), // começa e termina devagar
    smoother = (t) => t * t * t * (t * (6 * t - 15) + 10),
    mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)), // mistura duas cores [r, g, b]
    rgb = (c) => c.map(Math.round).join(","),
    luminance = (c) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;

  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches, // a pessoa pediu menos movimento
    TOUCH = matchMedia("(hover: none)").matches, // celular e tablet
    SAFARI = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent),
    CAN_OBSERVE = "IntersectionObserver" in window;

  /* Altura da tela. No celular ela só muda ao girar o aparelho, e não quando a
     barra do Safari abre ou fecha: assim nada se redesenha no meio da rolagem. */
  const viewportH = (() => {
    let w = 0,
      h = 0;
    return () => {
      if (!TOUCH || innerWidth !== w || Math.abs(innerHeight - h) > 220) {
        w = innerWidth;
        h = innerHeight;
      }
      return h;
    };
  })();

  /* Grava uma variável do CSS no <html> só quando o valor muda. Gravar sem
     necessidade faz o navegador recalcular a página inteira e trava a rolagem. */
  const saved = {};
  const setVar = (name, value) => {
    if (saved[name] === value) return;
    saved[name] = value;
    root.style.setProperty(name, value);
  };

  /* ==========================================================================
     2. TEXTOS
     Cada chave corresponde a um data-i18n="chave" no index.html. Ao mudar um
     texto, mude em pt e em en. O português também está escrito no index.html
     (é o que o Google lê), então altere lá também.
     ========================================================================== */
  const T = {
    pt: {
      nav_work: "projetos",
      nav_about: "sobre",
      nav_contact: "contato",
      h1: '<span class="ln rv" style="--d:.12s">Com a sua ideia e a nossa luz,</span><span class="ln rv soul" style="--d:.24s">daremos vida ao seu projeto.</span>',
      lead: "Produtora vertical em São Paulo. Comerciais, conteúdo de marca e cobertura de eventos com significado, história e emoção, do briefing à entrega.",
      reel_t: "showreel",
      reel_cta: "assistir · 1:02",
      reel_play: "Reproduzir showreel",
      fl_k: "como a gente trabalha",
      f1: "Ideia",
      f1d: "A gente escuta a sua ideia e o que a marca quer alcançar.",
      f2: "Conversa",
      f2d: "Reunião de briefing: público, prazo e valor combinados desde o início.",
      f3: "Criação",
      f3d: "Roteiro, referências e o plano de cada cena.",
      f4: "Captação",
      f4d: "Filmagem e fotografia com luz natural e equipe enxuta.",
      f5: "Edição",
      f5d: "Montagem, cor e som. Você revisa e a gente ajusta.",
      f6: "Entrega",
      f6d: "Arquivos finais prontos para cada canal.",
      cn_k: "cinema · o nosso começo",
      cn_s: 'O nosso primeiro curta-metragem.<br><span class="soul">É assim que a gente entra no cinema.</span>',
      work_t: "projetos",
      w1n: "Marcas",
      w1m: "Aldeia Rizoma",
      w1d: "Campanha audiovisual de lançamento das acomodações do Aldeia Rizoma, resort em Paraty.",
      w2n: "Comerciais",
      w2m: "BYD",
      w2d: "Comercial para a BYD a partir do Kaizen, a filosofia japonesa da melhoria contínua.",
      cnh_n: "Cinema",
      cnh_m: "longa-metragem e curta-metragem",
      w3c: "curta-metragem",
      w3m: "em desenvolvimento",
      w3d: "Curta autoral, contemplativo e intergeracional, sobre presença e reconexão com a natureza. Luz natural, amanhecer e hora dourada.",
      w4n: "Conteúdo Audiovisual e Cobertura de Eventos",
      w4d: "Cobertura de eventos, feiras de negócio e conteúdo audiovisual.",
      g1: "Júlio Okubo",
      g1t: "100 anos",
      g2: "LW São Paulo",
      g3: "Coquetéis e eventos de marcas de bebidas",
      g4: "Conteúdo de hospitalidade, lazer e viagens",
      g5: "Eventos de moda",
      g6: "Cobertura de eventos",
      c_fr: "Freedom · imagens de drone",
      c_hs: "HSBC · 10 anos",
      c_os: "Casa Osten · showroom",
      sa: "mostrar tudo",
      sl: "mostrar menos",
      about_t: "sobre",
      about_p:
        "A Meeraaki é uma produtora vertical: comerciais publicitários, conteúdo de marca e cobertura de eventos, tudo em um só lugar, para que a sua marca cresça e alcance cada objetivo que traçou.",
      about_s:
        "Do briefing à entrega, a mesma equipe cuida da criação, da captação e da edição, com prazos e valores combinados desde o início. Você sabe o que vai receber, quando e por quanto, e cada imagem existe para trabalhar a favor do seu negócio.",

      contact_h: 'Sua ideia, nossa luz.<br><span class="soul">Vamos dar vida a ela.</span>',
      c_mail: "e-mail",
      c_tel: "telefone",
      c_proj: "Projetos",
      c_send: "enviar e-mail",
      c_wa: "whatsapp",
      click: "clique aqui",
      foot: "© 2026 meeraaki · são paulo, brasil",
      clock: "são paulo",
    },
    en: {
      nav_work: "projects",
      nav_about: "about",
      nav_contact: "contact",
      h1: '<span class="ln rv" style="--d:.12s">With your idea and our light,</span><span class="ln rv soul" style="--d:.24s">we bring your project to life.</span>',
      lead: "Vertical production company in São Paulo. Commercials, branded content and event coverage with meaning, story and emotion, from briefing to delivery.",
      reel_t: "showreel",
      reel_cta: "watch · 1:02",
      reel_play: "Play showreel",
      fl_k: "how we work",
      f1: "Idea",
      f1d: "We listen to your idea and what your brand wants to achieve.",
      f2: "Conversation",
      f2d: "Briefing meeting: audience, timeline and budget agreed up front.",
      f3: "Creation",
      f3d: "Script, references and a plan for every scene.",
      f4: "Filming",
      f4d: "Film and photography with natural light and a lean crew.",
      f5: "Editing",
      f5d: "Edit, color and sound. You review, we refine.",
      f6: "Delivery",
      f6d: "Final files ready for every channel.",
      cn_k: "cinema · where we begin",
      cn_s: 'Our first short film.<br><span class="soul">This is how we step into cinema.</span>',
      work_t: "projects",
      w1n: "Brands",
      w1m: "Aldeia Rizoma",
      w1d: "Audiovisual launch campaign for the accommodations at Aldeia Rizoma, a resort in Paraty.",
      w2n: "Commercials",
      w2m: "BYD",
      w2d: "A commercial for BYD built on Kaizen, the Japanese philosophy of continuous improvement.",
      cnh_n: "Cinema",
      cnh_m: "feature films and short films",
      w3c: "short film",
      w3m: "in development",
      w3d: "A personal, contemplative, intergenerational short about presence and reconnecting with nature. Natural light, dawn and golden hour.",
      w4n: "Audiovisual Content and Event Coverage",
      w4d: "Event coverage, trade shows and audiovisual content.",
      g1: "Júlio Okubo",
      g1t: "100 years",
      g2: "LW São Paulo",
      g3: "Cocktails and drinks-brand events",
      g4: "Hospitality, leisure and travel content",
      g5: "Fashion events",
      g6: "Event coverage",
      c_fr: "Freedom · Drone Shots",
      c_hs: "HSBC · 10 years",
      c_os: "Casa Osten · showroom",
      sa: "show all",
      sl: "show less",
      about_t: "about",
      about_p:
        "Meeraaki is a vertical production company: advertising commercials, branded content and event coverage, all under one roof, so your brand can grow and reach every goal it has set.",
      about_s:
        "From briefing to delivery, the same team handles creative, shooting and editing, with timelines and prices agreed up front. You know what you will get, when, and for how much, and every image is made to work for your business.",

      contact_h: 'Your idea, our light.<br><span class="soul">Let’s bring it to life.</span>',
      c_mail: "email",
      c_tel: "phone",
      c_proj: "Projects",
      c_send: "send email",
      c_wa: "whatsapp",
      click: "click here",
      foot: "© 2026 meeraaki · são paulo, brazil",
      clock: "são paulo",
    },
  };
  /* ==========================================================================
     3. TROCA DE IDIOMA
     Abre em português para navegadores em português e em inglês para os demais.
     ========================================================================== */
  let lang = /^pt/i.test(navigator.language || "pt") ? "pt" : "en";

  function applyLang(l) {
    lang = l;
    root.lang = l === "pt" ? "pt-BR" : "en";
    $$("[data-i18n]").forEach((e) => {
      const v = T[l][e.dataset.i18n];
      if (v != null) e.innerHTML = v;
    });
    $$("[data-i18n-aria]").forEach((e) => e.setAttribute("aria-label", T[l][e.dataset.i18nAria]));
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    tick();
  }
  $$(".lang button").forEach((b) =>
    b.addEventListener("click", () => {
      applyLang(b.dataset.lang);
      /* o título foi trocado depois da animação de entrada: já aparece pronto */
      $$(".hero .rv").forEach((e) => {
        e.style.opacity = "1";
        e.style.transform = "none";
      });
    }),
  );

  /* ==========================================================================
     4. RELÓGIO DE SÃO PAULO E GRÃO DE FILME
     ========================================================================== */
  const clockEl = $("#clock");
  function tick() {
    let t = "";
    try {
      t = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
    } catch (e) {}
    clockEl.textContent = T[lang].clock + (t ? " · " + t : "");
  }
  setInterval(tick, 30000);

  /* imagem de ruído de 160 x 160 px, repetida pelo CSS na página toda (.grain) */
  (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const x = c.getContext("2d"),
      d = x.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
      d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255;
      d.data[i + 3] = 255;
    }
    x.putImageData(d, 0, 0);
    setVar("--noise", "url(" + c.toDataURL() + ")");
  })();

  /* ==========================================================================
     5. LINKS DO MENU E ENTRADAS SUAVES
     ========================================================================== */
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const t = $(a.getAttribute("href"));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
    }),
  );

  /* no computador, a luz do cursor assume a cor do projeto sob o mouse (data-tint) */
  const AMBER = [246, 190, 122];
  let tintTarget = AMBER;
  $$(".pj").forEach((p) => {
    const tint = p.dataset.tint.split(",").map(Number);
    p.addEventListener("pointerenter", () => (tintTarget = tint));
    p.addEventListener("pointerleave", () => (tintTarget = AMBER));
  });

  /* os projetos entram com .in ao aparecer na tela (sem suporte, já ficam visíveis) */
  if (CAN_OBSERVE && !REDUCED) {
    root.classList.add("rv");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    $$(".pj").forEach((p) => io.observe(p));
  }

  /* "como a gente trabalha": os pontos acendem quando a lista aparece */
  (() => {
    const flow = $(".flow");
    if (!CAN_OBSERVE || REDUCED) return flow.classList.add("in");
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        flow.classList.add("in");
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(flow);
  })();

  /* ==========================================================================
     6. SHOWREEL
     Mostra a capa; um clique toca o vídeo com os controles do navegador.
     ========================================================================== */
  (() => {
    const frame = $("#reelframe"),
      video = $("#reelvid");
    const stop = () => {
      frame.classList.remove("started");
      video.controls = false;
    };
    const start = () => {
      if (frame.classList.contains("started")) return;
      frame.classList.add("started");
      video.preload = "auto";
      video.controls = true;
      video.play().catch(stop);
    };
    $("#reelplay").addEventListener("click", (e) => {
      e.stopPropagation();
      start();
    });
    frame.addEventListener("click", start);
    /* a capa é o fundo do quadro; o vídeo só aparece enquanto toca (ver .frame no CSS) */
    frame.style.backgroundImage = 'url("' + video.poster + '")';
    video.addEventListener("ended", stop);
    /* saiu da tela cheia com o vídeo pausado: volta para a capa e, ao clicar, continua de onde parou */
    const leave = () => setTimeout(() => !document.fullscreenElement && video.paused && stop(), 350);
    video.addEventListener("webkitendfullscreen", leave);
    document.addEventListener("fullscreenchange", leave);

    /* o quadro cresce ao entrar na tela (--r de 0 a 1, usado no CSS) */
    if (REDUCED) return;
    const section = $("#reel");
    let queued = false,
      lastR = "";
    const grow = () => {
      queued = false;
      const top = frame.getBoundingClientRect().top;
      const r = smooth(clamp((innerHeight - top) / (innerHeight * 0.6))).toFixed(3);
      if (r === lastR) return;
      lastR = r;
      section.style.setProperty("--r", r); // só na seção: na página toda, pesaria na rolagem
    };
    addEventListener(
      "scroll",
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(grow);
      },
      { passive: true },
    );
    addEventListener("resize", grow);
    if (document.fonts) document.fonts.ready.then(grow); // a fonte muda a altura da abertura
    grow();
  })();

  /* ==========================================================================
     7. EVENTOS: MOSTRAR TUDO / MOSTRAR MENOS
     ========================================================================== */
  (() => {
    const more = $("#ev-more"),
      foldTop = $(".fold.top"),
      buttons = $$(".showall");
    buttons.forEach((b) =>
      b.addEventListener("click", () => {
        const open = !more.classList.contains("open"),
          key = open ? "sl" : "sa";
        more.classList.toggle("open", open);
        foldTop.hidden = open;
        buttons.forEach((x) => {
          const label = $(".sl", x);
          x.setAttribute("aria-expanded", String(open));
          label.dataset.i18n = key;
          label.innerHTML = T[lang][key];
        });
        if (!open) foldTop.scrollIntoView({ block: "center", behavior: "smooth" });
      }),
    );
  })();

  /* ==========================================================================
     8. VÍDEOS DOS PROJETOS: só tocam enquanto estão visíveis
     ========================================================================== */
  if (CAN_OBSERVE) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(({ target: v, isIntersecting }) => {
          if (isIntersecting) v.play().catch(() => {});
          else if (!v.paused) v.pause();
        }),
      { threshold: 0.25 },
    );
    $$(".pj video").forEach((v) => io.observe(v));

    /* a capa também vai no fundo da moldura, uma tela e meia antes de aparecer:
       sem isso, o Safari mostra um bloco vazio até o vídeo começar */
    const covers = new IntersectionObserver(
      (es) =>
        es.forEach(({ target: v, isIntersecting }) => {
          if (!isIntersecting) return;
          v.parentNode.style.backgroundImage = 'url("' + v.poster + '")';
          covers.unobserve(v);
        }),
      { rootMargin: "150% 0px" },
    );
    $$(".pj video").forEach((v) => covers.observe(v));
  }

  /* ==========================================================================
     9. O SOL: MEDIDAS E DESENHO
     O sol é desenhado em <canvas id="sun">, atrás de todo o conteúdo. No começo
     ele está grande sobre o horizonte; ao rolar, sol e nome voam até o canto e
     viram o logo do menu (canvas .nsun + imagem .nwm).
     ========================================================================== */

  /* paleta do brand kit */
  const NIGHT = [18, 52, 59], // igarapé: noite e texto escuro
    PAPER = [246, 245, 238], // espuma: texto claro
    ORANGE = [233, 118, 74], // urucum: o sol à noite
    POLLEN = [238, 240, 180], // pólen
    EMBER = [181, 68, 43]; // urucum escuro: frase de destaque sobre fundo claro

  const cv = $("#sun"),
    ctx = cv.getContext("2d");
  let W = 0, // largura e altura da tela
    H = 0,
    dpr = 1, // densidade de pixels usada no desenho
    horizonY = 0, // altura do horizonte na abertura
    sunR = 0, // raio do sol na abertura
    sprites = null,
    spriteKey = "";

  /* sorteio com resultado fixo: o granulado do sol sai sempre igual */
  const hash = (x, y, s) => {
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 2246822519);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };

  /* desenha o meio-sol que se desfaz em grãos para a direita, uma vez por cor */
  function makeSprites(r) {
    const w = r * 2,
      h = r,
      cell = Math.max(1, Math.round(r / 230)); // tamanho do grão
    const gw = 36,
      gh = 18,
      grid = new Float32Array((gw + 1) * (gh + 1));
    for (let i = 0; i < grid.length; i++) grid[i] = hash(i, 7, 3);
    const noise = (nx, ny) => {
      const fx = nx * gw,
        fy = ny * gh,
        ix = fx | 0,
        iy = fy | 0,
        tx = smooth(fx - ix),
        ty = smooth(fy - iy),
        row = gw + 1;
      return lerp(
        lerp(grid[iy * row + ix], grid[iy * row + ix + 1], tx),
        lerp(grid[(iy + 1) * row + ix], grid[(iy + 1) * row + ix + 1], tx),
        ty,
      );
    };
    const m = document.createElement("canvas");
    m.width = w;
    m.height = h;
    const mc = m.getContext("2d"),
      img = mc.createImageData(w, h),
      d = img.data;
    for (let py = 0; py < h; py++) {
      const y = (h - py) / h;
      for (let px = 0; px < w; px++) {
        const x = (px - r) / r,
          dist = Math.hypot(x, y);
        if (dist > 1) continue;
        /* erosion cresce para a borda de cima à direita: ali o disco se desfaz */
        const u = 0.62 * x + 0.78 * y,
          n = noise(px / w, py / h),
          erosion = 0.5 * dist + 0.62 * Math.max(0, u + 0.15) + 0.32 * (n - 0.5) - 0.1,
          keep = 1 - smooth(clamp((erosion - 0.55) / 0.57));
        if (keep <= 0) continue;
        if (keep < 0.995) {
          const cx = (px / cell) | 0,
            cy = (py / cell) | 0;
          if (hash(cx, cy, 1) >= keep) continue;
          if (cell > 1) {
            const dx = (px % cell) - cell / 2 + 0.5,
              dy = (py % cell) - cell / 2 + 0.5;
            if (Math.hypot(dx, dy) > cell * 0.58 * (0.45 + hash(cx, cy, 2) * 0.9)) continue;
          }
        }
        d.fill(255, (py * w + px) * 4, (py * w + px) * 4 + 4);
      }
    }
    mc.putImageData(img, 0, 0);
    const paint = (color) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d");
      x.drawImage(m, 0, 0);
      x.globalCompositeOperation = "source-in";
      x.fillStyle = "rgb(" + rgb(color) + ")";
      x.fillRect(0, 0, w, h);
      return c;
    };
    return { paper: paint(PAPER), orange: paint(ORANGE), night: paint(NIGHT), pollen: paint(POLLEN) };
  }

  /* poeira que se solta do sol: nasce na borda e o vento leva para a direita */
  const makeDust = (n, seed, size, sizeVar) =>
    Array.from({ length: n }, (_, i) => ({
      a: 0.04 + hash(i, seed + 1, 9) * 1.2, // ângulo na borda
      r: 0.6 + hash(i, seed + 2, 9) * 0.42, // distância do centro
      vx: 0.04 + hash(i, seed + 3, 9) * 0.14,
      vy: 0.004 + hash(i, seed + 4, 9) * 0.03,
      life: 5 + hash(i, seed + 5, 9) * 6, // segundos de vida
      age: hash(i, seed + 6, 9) * 9,
      s: size + hash(i, seed + 7, 9) * sizeVar,
      ox: 0, // quanto já voou
      oy: 0,
    }));
  const sunDust = makeDust(340, 0, 1, 2.2),
    navDust = makeDust(70, 10, 0.6, 0.9);

  /* avança um grão no tempo e devolve a sua transparência (0 a 1) */
  function moveDust(p, dt, gust) {
    if (!REDUCED) {
      p.age += dt;
      if (p.age > p.life) {
        p.age = 0;
        p.a = 0.04 + Math.random() * 1.2;
        p.r = 0.6 + Math.random() * 0.42;
        p.ox = p.oy = 0;
      }
      const k = p.age / p.life;
      p.ox += p.vx * dt * gust * (0.4 + k * k * 3.8);
      p.oy += p.vy * dt * (0.5 + k * 1.6);
    }
    return Math.sin(Math.PI * Math.pow(p.age / p.life, 0.8)) * 0.85;
  }

  /* ---------- logo do menu ---------- */
  const brand = $(".brand"),
    navWord = $(".brand .nwm"),
    navSun = $(".nsun"),
    nctx = navSun.getContext("2d"),
    HORIZON = 358 / 517; // altura do horizonte dentro do logo
  /* medidas do logo do menu: r (raio do sol), base, w, h; cx e line dizem onde o sol
     pousa, e word onde o nome pousa. Ficam guardadas: perguntar ao navegador a cada
     quadro travava o voo no iPhone. */
  let logo = null;

  function measureLogo() {
    const r = brand.getBoundingClientRect();
    if (!r.width) return;
    const above = 12, // folga acima do sol, para a poeira
      sunH = r.height * HORIZON;
    const wr = navWord.getBoundingClientRect(),
      bar = brand.closest(".nav"),
      dy = bar.offsetTop - bar.getBoundingClientRect().top; // posição na tela, sem depender da rolagem
    logo = {
      r: r.width / 2,
      base: above + sunH,
      w: r.width * 2.3,
      h: sunH + above,
      cx: r.left + r.width / 2,
      line: r.top + dy + sunH,
      word: { l: wr.left, t: wr.top + dy, w: wr.width },
    };
    navSun.style.width = logo.w + "px";
    navSun.style.height = logo.h + "px";
    navSun.width = Math.round(logo.w * dpr);
    navSun.height = Math.round(logo.h * dpr);
  }

  function drawLogo(dt, rise, color) {
    if (!logo) return;
    const { r, base, w, h } = logo,
      b = base + (1 - rise) * r * 1.03;
    nctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nctx.clearRect(0, 0, w, h);
    nctx.save();
    nctx.beginPath();
    nctx.rect(0, 0, w, base);
    nctx.clip();
    nctx.drawImage(sprites.paper, 0, b - r, r * 2, r);
    if (rise > 0.06) {
      const unit = Math.max(0.6, (r / 230) * 3),
        gust = 1 + 0.35 * Math.sin(performance.now() / 1700);
      nctx.fillStyle = "#fff";
      for (const p of navDust) {
        const al = moveDust(p, dt, gust);
        if (al < 0.01) continue;
        const sz = Math.max(0.6, p.s * unit * (1 - (0.35 * p.age) / p.life));
        nctx.globalAlpha = al;
        nctx.fillRect(r + (Math.cos(p.a) * p.r + p.ox) * r, b - (Math.sin(p.a) * p.r + p.oy) * r, sz, sz);
      }
    }
    nctx.restore();
    /* pinta tudo o que foi desenhado com a cor do momento */
    nctx.globalCompositeOperation = "source-in";
    nctx.fillStyle = "rgb(" + color + ")";
    nctx.fillRect(0, 0, w, h);
    nctx.globalCompositeOperation = "source-over";
  }

  /* ---------- voo do nome "meeraaki" até o menu ---------- */
  const wordBox = $(".wm-mask"),
    wordImg = $(".hero-wm"),
    wordCv = document.createElement("canvas"),
    wctx = wordCv.getContext("2d");
  let word = null, // onde o nome começa: l, t, w
    wordKey = "",
    wordIn = 0, // entrada do nome, de 0 a 1
    fly = 0, // 0 = na abertura, 1 = pousado no menu
    flyY = scrollY, // rolagem suavizada, usada só no voo
    navAlpha = -1; // transparência do logo do menu

  function measureWord() {
    const r = wordBox.getBoundingClientRect();
    word = { l: r.left, t: r.top + scrollY, w: r.width };
  }

  function drawWord(alpha, color) {
    if (!word || !logo || !wordImg.complete || !wordImg.naturalWidth) return;
    const to = logo.word,
      h0 = (word.w * wordImg.naturalHeight) / wordImg.naturalWidth,
      w = lerp(word.w, to.w, fly),
      h = (w * h0) / word.w,
      x = lerp(word.l, to.l, fly),
      y = lerp(word.t - flyY, to.t, fly);
    /* cópia do nome já colorida, refeita só quando a cor ou o tamanho mudam */
    const cw = Math.max(1, Math.round(word.w * dpr)),
      ch = Math.max(1, Math.round(h0 * dpr)),
      key = cw + "|" + color;
    if (key !== wordKey) {
      wordKey = key;
      wordCv.width = cw;
      wordCv.height = ch;
      wctx.drawImage(wordImg, 0, 0, cw, ch);
      wctx.globalCompositeOperation = "source-in";
      wctx.fillStyle = "rgb(" + color + ")";
      wctx.fillRect(0, 0, cw, ch);
    }
    if (alpha <= 0.004) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (wordIn < 1) {
      /* entrada: o nome desce de trás da linha do horizonte */
      ctx.beginPath();
      ctx.rect(0, y, W, h + 6);
      ctx.clip();
    }
    ctx.drawImage(wordCv, x, y - (1 - wordIn) * 1.04 * h, w, h);
    ctx.restore();
  }

  /* avança o voo conforme a rolagem e devolve a força do sol e do nome grandes.
     Nos últimos 10% do caminho, o logo do menu assume o lugar deles. */
  function stepFly(dt) {
    /* segue a rolagem com uma folga de até 36 px: um toque rápido não faz o logo pular */
    const y = Math.max(0, scrollY);
    flyY = REDUCED ? y : clamp(lerp(flyY, y, 1 - Math.exp(-dt * 16)), y - 36, y + 36);
    if (Math.abs(flyY - y) < 0.3) flyY = y;
    const m = REDUCED ? (y > H * 0.38 ? 1 : 0) : clamp(flyY / (H * 0.38));
    fly = smooth(m);
    const dim = 1 - 0.45 * fly, // chega ao menu com 55% de opacidade
      nav = clamp((m - 0.9) / 0.1) * dim;
    if (nav !== navAlpha) {
      navAlpha = nav;
      navSun.style.opacity = navWord.style.opacity = nav.toFixed(3);
    }
    return nav < 1 ? Math.min(1, (dim - nav) / (1 - nav)) : 0;
  }

  /* ---------- tamanho da tela ---------- */
  function resize(full = true) {
    W = root.clientWidth || innerWidth;
    H = viewportH();
    dpr = Math.min(devicePixelRatio || 1, SAFARI ? 1.5 : 2);
    const cw = Math.round(W * dpr),
      ch = Math.round(H * dpr);
    if (cv.width !== cw || cv.height !== ch) {
      cv.width = cw;
      cv.height = ch;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    /* posição do sol, do nome e do texto da abertura */
    const phone = W < 760,
      compact = W < 1100;
    sunR = Math.max(60, phone ? W * 0.3 : Math.min(W * 0.34, H * 0.17));
    horizonY = (phone ? 100 : Math.max(104, H * 0.12)) + H * 0.15 + 0.938 * sunR;
    const gap = Math.min(56, Math.max(30, H * 0.054)) * (compact ? 1.5 : 0.8);
    setVar("--hy", horizonY + "px");
    setVar("--rh", sunR + "px");
    setVar("--ht", horizonY + sunR * 0.5 + gap + "px");

    /* full = false durante o arraste da janela: não refaz o desenho do sol a cada passo */
    const maxR = phone ? W * 0.74 : compact ? W * 0.5 : Math.min(W * 0.34, H * 0.45),
      px = Math.min(Math.round(maxR * dpr), 720);
    if (!sprites || (full && String(px) !== spriteKey)) {
      sprites = makeSprites(px);
      spriteKey = String(px);
    }
    measureLogo();
    measure();
    measureWord();
  }

  /* ==========================================================================
     10. O SOL: CORES AO LONGO DA PÁGINA
     ========================================================================== */
  const SECTIONS = ["top", "reel", "work", "about", "contact"];
  let anchors = [], // meio de cada seção
    journey = []; // [posição na página, cor do fundo]

  function measure() {
    const box = (e) => {
      const r = e.getBoundingClientRect(),
        t = r.top + scrollY;
      return { t, c: t + r.height / 2 };
    };
    const docH = root.scrollHeight,
      reel = box($("#reel")),
      work = box($("#work")),
      cinema = box($("#cinema")),
      about = box($("#about")),
      contact = box($("#contact"));
    /* posição dos cinco trilhos (parte 13), na ordem em que aparecem */
    const p = $$("#work .pj").map(box),
      brands = p[0],
      ads = p[1],
      events = p[2],
      film = p[3] || cinema,
      us = p[4] || about;

    /* JOURNEY: a cor do fundo muda aos poucos de uma linha para a outra.
       Duas linhas seguidas com a mesma cor seguram a cor naquele trecho. */
    journey = [
      [0, [220, 234, 230]], // orvalho: abertura até o showreel
      [reel.c, [220, 234, 230]],
      [work.t, [238, 240, 180]], // pólen: título "projetos"
      [brands.c, [246, 190, 122]], // pequi: Marcas
      [ads.t, [233, 118, 74]], // urucum: Comerciais
      [Math.max(ads.t + 1, events.t - H * 0.4), [233, 118, 74]],
      [events.t, [246, 190, 122]], // pequi: troca para eventos
      [events.t + H * 0.9, [214, 232, 200]], // capim: Conteúdo Audiovisual e Eventos
      [Math.max(events.t + H * 0.9 + 1, film.t - H * 0.4), [110, 154, 114]], // erva-mate
      [film.t, [87, 127, 94]], // verde mata: Cinema
      [Math.max(film.t + 1, cinema.c), [87, 127, 94]],
      [Math.max(film.c + 1, us.t - H * 0.4), [87, 127, 94]],
      [us.t, [31, 61, 44]], // copaíba: Sobre
      [contact.t, [18, 52, 59]], // igarapé: Contato
      [Math.max(contact.c, docH - H * 0.5), [18, 52, 59]],
    ];

    anchors = SECTIONS.map((id) => box($("#" + id)).c);
    anchors[0] = Math.min(anchors[0], H * 0.5);
    anchors[4] = Math.max(anchors[4], docH - H * 0.5);
  }

  /* cor do fundo na posição atual da rolagem */
  function journeyColor() {
    const p = scrollY + H * 0.5;
    let i = 0;
    while (i < journey.length - 2 && p > journey[i + 1][0]) i++;
    const a = journey[i],
      b = journey[i + 1];
    return mix(a[1], b[1], smooth(clamp((p - a[0]) / Math.max(1, b[0] - a[0]))));
  }

  /* aparência do sol em cada seção: day (dia ou noite), rise (altura),
     alpha (força), warm (tom quente) e cool (tom frio) */
  const STATES = [
    { day: 1, rise: 0.94, alpha: 1, warm: 0, cool: 0 }, // abertura
    { day: 1, rise: 1, alpha: 0.3, warm: 0, cool: 0 }, // showreel
    { day: 1, rise: 1, alpha: 0.3, warm: 0, cool: 0 }, // projetos
    { day: 0, rise: 1, alpha: 0, warm: 1, cool: 0 }, // sobre
    { day: 0, rise: 1, alpha: 0, warm: 0, cool: 1 }, // contato
  ];
  function targetState() {
    const s = scrollY + H * 0.5;
    let i = 0;
    while (i < anchors.length - 2 && s >= anchors[i + 1]) i++;
    let t = smooth(clamp(((s - anchors[i]) / Math.max(1, anchors[i + 1] - anchors[i]) - 0.2) / 0.6));
    if (i === 0) t = Math.min(t, smooth(clamp(scrollY / (H * 0.6)))); // no topo, a abertura fica pura
    const out = {};
    for (const k in STATES[i]) out[k] = lerp(STATES[i][k], STATES[i + 1][k], t);
    return out;
  }

  /* leva a cor do fundo e do texto para a página */
  let lastColors = "",
    lastPaint = 0,
    lastTheme = 0,
    lastBg = "";
  function paintPage(bg, fg, dawn) {
    const now = performance.now(),
      key = rgb(bg) + "|" + rgb(fg);
    /* no Safari, no máximo uma troca a cada 70 ms: mantém a rolagem leve */
    if (key === lastColors || (SAFARI && now - lastPaint <= 70 && dawn >= 1)) return;
    lastColors = key;
    lastPaint = now;

    /* o fundo vai direto nos três elementos que o usam, sem passar por variável do CSS */
    const color = "rgb(" + rgb(bg) + ")";
    if (color !== lastBg) {
      lastBg = color;
      root.style.backgroundColor = document.body.style.backgroundColor = color;
      cv.parentNode.style.backgroundColor = color;
    }
    const ink = inkAmount(fg),
      f = rgb(fg);
    setVar("--fg", "rgb(" + f + ")");
    setVar("--mute", "rgba(" + f + ",.62)");
    setVar("--line", "rgba(" + f + ",.2)");
    setVar("--lk", ink.toFixed(3));
    setVar("--soul", "rgb(" + rgb(mix(AMBER, EMBER, ink)) + ")");
    setVar("color-scheme", luminance(bg) > 0.5 ? "light" : "dark");
    if (!SAFARI || now - lastTheme > 300) {
      lastTheme = now;
      $("meta[name=theme-color]").content = color;
    }
  }
  /* 0 = texto claro (noite), 1 = texto escuro (dia) */
  const inkAmount = (fg) => clamp((0.95 - luminance(fg)) / 0.77);

  /* ==========================================================================
     11. O SOL: QUADRO A QUADRO
     ========================================================================== */
  const cur = { ...STATES[0], fg: NIGHT.slice(), tint: AMBER.slice() }; // valores atuais, sempre suavizados
  const ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }; // cursor
  let cursorDim = 0, // apaga a luz do cursor atrás dos projetos (parte 13)
    lineAlpha = 1, // linha do horizonte
    startTime = 0,
    lastFrame = performance.now(),
    skyCleared = false,
    entranceDone = false;
  const LIGHT = TOUCH || SAFARI; // nestes, o céu para de ser desenhado depois da abertura

  if (!TOUCH)
    addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        ptr.tx = e.clientX / W;
        ptr.ty = e.clientY / H;
      },
      { passive: true },
    );

  /* entrada dos textos da abertura; --d no index.html é o atraso de cada um */
  function stepEntrance(time) {
    if (entranceDone) return;
    entranceDone = time > 2400;
    const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
    wordIn = easeOut((time - 650) / 900);
    $$(".hero .rv").forEach((e) => {
      const delay = parseFloat(e.style.getPropertyValue("--d")) || 0,
        k = easeOut((time - 1150 - delay * 700) / 750);
      e.style.opacity = k.toFixed(3);
      e.style.transform = k >= 1 ? "none" : "translateY(" + ((1 - k) * 18).toFixed(1) + "px)";
      e.style.filter = k >= 1 ? "none" : "blur(" + ((1 - k) * 7).toFixed(2) + "px)";
    });
  }

  const glow = (x, y, r, stops) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    stops.forEach(([at, color, alpha]) => g.addColorStop(at, "rgba(" + color + "," + alpha + ")"));
    ctx.fillStyle = g;
  };

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    startTime = startTime || now;
    const time = REDUCED ? 9000 : now - startTime, // desde que a página abriu
      ease = (speed) => (REDUCED ? 1 : 1 - Math.exp(-dt * speed));

    /* dawn: a rolagem leva da noite (0, sol laranja) ao dia (1) e volta */
    const dawn = REDUCED ? 1 : clamp(scrollY / (H * 0.24)),
      dawnS = smoother(dawn);

    const target = targetState();
    for (const k in target) cur[k] = lerp(cur[k], target[k], ease(6));
    cur.tint = mix(cur.tint, tintTarget, ease(4));
    ptr.x = lerp(ptr.x, ptr.tx, 0.06);
    ptr.y = lerp(ptr.y, ptr.ty, 0.06);

    /* cores da página */
    let bg = journeyColor();
    if (dawn < 1) bg = mix(NIGHT, bg, dawnS);
    cur.fg =
      dawn < 1
        ? mix(PAPER, NIGHT, smoother(clamp((dawn - 0.4) / 0.22)))
        : mix(cur.fg, luminance(bg) > 0.5 ? NIGHT : PAPER, ease(14));
    paintPage(bg, cur.fg, dawn);

    const appear = REDUCED ? 1 : 1 - Math.pow(1 - clamp((time - 150) / 1100), 3), // o sol nasce ao abrir
      logoRise = lerp(0.02, 1, appear),
      rise = cur.rise * logoRise,
      ink = mix(PAPER, NIGHT, inkAmount(cur.fg)); // cor do logo

    /* depois da abertura, no celular e no Safari, só o logo do menu continua vivo */
    if (LIGHT && scrollY > H * 0.5 && dawn >= 1) {
      if (!skyCleared) {
        ctx.clearRect(0, 0, W, H);
        stepFly(1);
        skyCleared = true;
      }
      drawLogo(dt, logoRise, rgb(ink));
      return;
    }
    skyCleared = false;
    ctx.clearRect(0, 0, W, H);

    /* onde o sol está: entre a abertura e o logo do menu */
    const strength = stepFly(dt);
    let r = sunR,
      cx = W / 2,
      line = horizonY - flyY, // horizonte: o sol só aparece acima dele
      base = line + (1 - rise) * sunR * 1.03;
    if (logo) {
      r = lerp(r, logo.r, fly);
      cx = lerp(cx, logo.cx, fly);
      line = lerp(line, logo.line, fly);
      base = lerp(base, logo.line, fly);
    }
    const tint = rgb(mix(mix(cur.tint, ORANGE, cur.warm * 0.6), POLLEN, cur.cool * 0.9));

    /* luz do sol espalhada no céu; se apaga antes de chegar ao menu (88 px) */
    if (dawn < 1) {
      const a = 0.34 * rise * (1 - dawnS);
      glow(cx, line, Math.min(Math.max(W, H) * 0.75, Math.max(line - 88, 60) / 0.7), [
        [0, rgb(AMBER), a],
        [0.3, rgb(ORANGE), a * 0.25],
        [0.7, rgb(NIGHT), 0],
        [1, rgb(NIGHT), 0],
      ]);
      ctx.fillRect(0, 0, W, H);
    }
    /* luz do cursor */
    glow(ptr.x * W, ptr.y * H, Math.min(W, H) * 0.5, [
      [0, tint, 0.085 * (1 - 0.4 * cur.day) * (1 - cursorDim)],
      [1, tint, 0],
    ]);
    ctx.fillRect(0, 0, W, H);

    /* daqui em diante, só acima do horizonte */
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, line);
    ctx.clip();

    /* halo em volta do sol */
    const halo =
      0.6 * (0.22 * rise * (1 - 0.6 * cur.day) + 0.55 * rise * (1 - dawn)) * Math.max(0.3, cur.alpha) * strength;
    glow(cx, line, Math.min(r * 2, Math.max(line - 88, r * 1.2)), [
      [0, tint, halo],
      [0.35, tint, halo * 0.55],
      [0.7, tint, halo * 0.15],
      [1, tint, 0],
    ]);
    ctx.fillRect(0, 0, W, Math.max(horizonY, line));

    /* disco: laranja à noite, escuro de dia */
    const disc = (img, alpha) => {
      alpha *= strength;
      if (alpha <= 0.004) return;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, cx - r, base - r, r * 2, r);
    };
    const nightAlpha = (1 - cur.day) * cur.alpha;
    disc(sprites.paper, nightAlpha * Math.max(0, 1 - cur.warm - cur.cool));
    disc(sprites.orange, nightAlpha * cur.warm + (dawnS < 1 ? cur.day : 0));
    disc(sprites.pollen, nightAlpha * cur.cool);
    disc(sprites.night, dawnS);

    /* poeira, na mesma cor do disco */
    if (rise > 0.06) {
      const u = r / 230,
        unit = u >= 1 ? u : 0.3 + 0.7 * u,
        gust = 1 + 0.35 * Math.sin(now / 1700);
      ctx.fillStyle = "rgb(" + rgb(mix(ORANGE, NIGHT, dawnS)) + ")";
      for (const p of sunDust) {
        const al = moveDust(p, dt, gust) * strength;
        if (al < 0.01) continue;
        const x = cx + (Math.cos(p.a) * p.r + p.ox) * r,
          y = base - (Math.sin(p.a) * p.r + p.oy) * r,
          s = p.s * unit * (1 - (0.35 * p.age) / p.life);
        ctx.globalAlpha = al;
        /* grãos grandes ficam presos ao pixel, para não borrar */
        if (s >= 1.5) ctx.fillRect(Math.round(x), Math.round(y), Math.round(s), Math.round(s));
        else ctx.fillRect(x, y, s, s);
      }
    }
    ctx.restore();

    if (navAlpha > 0) drawLogo(dt, logoRise, rgb(mix(ORANGE, ink, dawnS))); // invisível durante o voo
    stepEntrance(time);
    drawWord(strength, rgb(ink));

    /* linha do horizonte: sobe com o sol e some logo no começo da rolagem */
    lineAlpha = lerp(lineAlpha, clamp(1 - scrollY / (H * 0.07)), ease(9));
    if (lineAlpha > 0.01) {
      const g = ctx.createLinearGradient(0, 0, W, 0),
        f = rgb(cur.fg),
        a = (0.3 * lineAlpha).toFixed(3),
        open = REDUCED ? 1 : 1 - Math.pow(1 - clamp(time / 600), 3); // abre do centro para os lados
      g.addColorStop(0, "rgba(" + f + ",0)");
      g.addColorStop(0.12, "rgba(" + f + "," + a + ")");
      g.addColorStop(0.88, "rgba(" + f + "," + a + ")");
      g.addColorStop(1, "rgba(" + f + ",0)");
      ctx.fillStyle = g;
      ctx.fillRect((W / 2) * (1 - open), Math.round(line * dpr) / dpr, W * open, 2);
    }
  }

  let resizeTimer;
  addEventListener("resize", () => {
    /* mesmo tamanho (a barra do Safari mudou ou uma seção abriu): só mede de novo */
    if ((root.clientWidth || innerWidth) === W && viewportH() === H) return measure();
    resize(false);
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => resize());
  addEventListener("load", measure);
  if (!navWord.complete) navWord.addEventListener("load", measureLogo);

  applyLang(lang);
  resize();
  requestAnimationFrame(frame);

  /* ==========================================================================
     12. PITCH DECK DO (RE) CONNECTED
     Setas, teclado, arraste no celular e clique nas metades da imagem. Cada
     slide só é baixado quando está perto de aparecer (data-src no index.html).
     ========================================================================== */
  (() => {
    const deck = $("[data-deck]"),
      slides = $$(".dk-i", deck),
      prev = $(".dk-p", deck),
      next = $(".dk-n", deck);
    let current = 0;
    const load = (i) => {
      const s = slides[i];
      if (!s || !s.dataset.src) return;
      s.src = s.dataset.src;
      delete s.dataset.src;
    };
    const go = (i) => {
      current = clamp(i, 0, slides.length - 1);
      slides.forEach((s, j) => s.classList.toggle("on", j === current));
      load(current);
      load(current + 1);
      load(current - 1);
      prev.disabled = current === 0;
      next.disabled = current === slides.length - 1;
    };
    prev.addEventListener("click", () => go(current - 1));
    next.addEventListener("click", () => go(current + 1));
    deck.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      go(current + step);
      e.preventDefault();
    });
    let from = null;
    deck.addEventListener("touchstart", (e) => (from = e.touches[0]), { passive: true });
    deck.addEventListener(
      "touchend",
      (e) => {
        if (!from) return;
        const dx = e.changedTouches[0].clientX - from.clientX,
          dy = e.changedTouches[0].clientY - from.clientY;
        from = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) go(current + (dx < 0 ? 1 : -1));
      },
      { passive: true },
    );
    deck.addEventListener("click", (e) => {
      if (e.target.closest(".dk-b")) return;
      const r = deck.getBoundingClientRect();
      go(current + (e.clientX - r.left > r.width / 2 ? 1 : -1));
    });
    go(0);
  })();

  /* ==========================================================================
     13. SEÇÕES: TRILHOS E PARADA NO TOPO
     Cada seção chega ao topo, fica parada um tempo e some aos poucos enquanto a
     próxima sobe. Aqui se montam os trilhos (.hw) e o sumiço; a parada em si é
     uma animação do CSS (hold-section), com os valores gravados na parte 14.
     ========================================================================== */
  const HOLD = () => Math.min(viewportH() * 0.5, 480); // tempo parado, em pixels de rolagem

  const nav = $(".nav"),
    navBottom = () => nav.offsetTop + nav.offsetHeight,
    works = $(".works"),
    workSec = $("#work");

  /* Cinema e Sobre entram na mesma lista dos projetos */
  const cards = [...$$(":scope > .pj", works), $("#cinema"), $("#about")];
  const rails = cards.map((card) => {
    const rail = document.createElement("div");
    rail.className = "hw";
    works.append(rail);
    rail.append(card);
    return rail;
  });

  /* marcadores invisíveis, um por trilho: a parte 10 usa a posição deles para as
     cores, porque a seção em si se desloca durante a parada */
  const markers = document.createElement("div");
  markers.style.cssText = "position:absolute;left:0;top:0;width:1px;pointer-events:none;visibility:hidden";
  const marks = cards.map(() => {
    const m = document.createElement("div");
    m.className = "pj";
    m.style.cssText = "position:absolute;left:0;width:1px;padding:0;display:block";
    markers.append(m);
    return m;
  });
  workSec.style.position = "relative";
  works.before(markers);

  /* medidas guardadas: a cada quadro só se fazem contas com a rolagem */
  const BLOCKS =
    ":scope .pj-t>*,:scope .pj-v>*,:scope .more>*,:scope .cn-h>*,:scope .cine-in>*,:scope .sec-head,:scope .about-t,:scope .about-s,:scope .flow-k,:scope .flow-l>li";
  const ownOpacity = new WeakMap(); // transparência que cada texto já tem no CSS
  const size = cards.map(() => ({ top: 0, rail: 0, card: 0, blocks: [], mask: "" }));
  let workTop = 0,
    workH = 0,
    navH = 84;

  function layout() {
    works.style.setProperty("--hold", Math.round(HOLD()) + "px");
    navH = navBottom();
    works.style.setProperty("--nh", Math.round(navH) + "px");
    let top = works.getBoundingClientRect().top + scrollY,
      offset = works.offsetTop;
    cards.forEach((card, i) => {
      const s = size[i];
      s.top = top;
      s.rail = rails[i].offsetHeight;
      s.card = card.offsetHeight;
      marks[i].style.top = offset + "px";
      marks[i].style.height = s.rail + "px";
      top += s.rail;
      offset += s.rail;
      if (!SAFARI) return;
      const cardTop = card.getBoundingClientRect().top;
      s.blocks = $$(BLOCKS, card)
        .filter((e) => e.getBoundingClientRect().height > 0)
        .map((e) => {
          const r = e.getBoundingClientRect();
          if (!ownOpacity.has(e)) ownOpacity.set(e, +getComputedStyle(e).opacity);
          return {
            e,
            y: r.bottom - cardTop - Math.min(r.height * 0.4, 140),
            start: r.height < 120 ? 0.5 : 0.1, // textos somem antes de encostar no logo
            own: ownOpacity.get(e),
            alpha: -1,
          };
        });
    });
    workTop = workSec.getBoundingClientRect().top + scrollY;
    workH = workSec.offsetHeight;
  }
  addEventListener("resize", (e) => e.isTrusted && requestAnimationFrame(layout));
  addEventListener("load", () => requestAnimationFrame(layout));
  /* "mostrar tudo" muda a altura da página: mede de novo e avisa as outras partes */
  $$(".showall").forEach((b) =>
    b.addEventListener("click", () =>
      requestAnimationFrame(() => {
        layout();
        dispatchEvent(new Event("resize"));
      }),
    ),
  );
  layout();

  /* o conteúdo some ao passar pelo menu. No Chrome é um degradê contínuo; no
     Safari, que trava com máscaras grandes, cada bloco se apaga por inteiro */
  let lastFade = performance.now();
  function fadeSections(now) {
    requestAnimationFrame(fadeSections);
    const dt = Math.min(0.05, (now - lastFade) / 1000) || 0.016,
      h = innerHeight,
      y = scrollY;
    lastFade = now;

    const inWork = workTop - y < h * 0.6 && workTop + workH - y > h * 0.4 ? 1 : 0;
    cursorDim += (inWork - cursorDim) * (1 - Math.exp(-dt * 5));

    if (workTop + workH - y < -50 || workTop - y > h + 50) return; // longe dos projetos

    cards.forEach((card, i) => {
      const s = size[i],
        railTop = s.top - y,
        top = Math.min(Math.max(railTop, navH), railTop + s.rail - s.card); // onde a seção está na tela
      if (SAFARI) {
        const to = navH + 40 - top;
        for (const b of s.blocks) {
          const from = navH * b.start - top,
            a = Math.round(clamp((b.y - from) / (to - from)) * 50) / 50;
          if (b.alpha === a) continue;
          b.alpha = a;
          b.e.style.opacity = a < 1 ? a * b.own : "";
          b.e.style.transition = a < 1 ? "none" : "";
        }
        return;
      }
      /* parada: degradê curto; ao seguir subindo, ele cresce */
      const zone = 80 + (Math.min(240, h * 0.26) - 80) * clamp((navH - top) / 150),
        step = (v) => Math.round(v / 4) * 4,
        from = step(navH * 0.2 - top),
        to = step(navH + zone - top),
        mask =
          to > 0 && top + s.card > 0 ? "linear-gradient(to bottom,transparent " + from + "px,#000 " + to + "px)" : "";
      if (s.mask === mask) return;
      s.mask = mask;
      card.style.webkitMaskImage = card.style.maskImage = mask;
    });
  }
  requestAnimationFrame(fadeSections);

  /* ==========================================================================
     14. CAMADAS QUE ACOMPANHAM A ROLAGEM: céu, granulado e menu
     Nada aqui pode ser position: fixed: no iPhone isso cria faixas sólidas atrás
     do relógio e da barra do Safari (ver o aviso na parte 4 do site.css).
     ========================================================================== */
  const wrap = (el, name) => {
    const box = document.createElement("div");
    box.className = "fx-clip " + name;
    if (name !== "fx-nav") box.setAttribute("aria-hidden", "true");
    el.before(box);
    box.append(el);
    return box;
  };
  const grain = $(".grain"),
    grainMover = document.createElement("div");
  grainMover.className = "fx-mv";
  grain.before(grainMover);
  grainMover.append(grain);
  wrap(cv, "fx-sky");
  const grainBox = wrap(grainMover, "fx-grain");
  wrap(nav, "fx-nav");
  const [grainEnd, grainStart] = ["fx-gb", "fx-gt"].map((name) => {
    const e = document.createElement("div");
    e.className = name;
    e.setAttribute("aria-hidden", "true");
    e.append(grain.cloneNode());
    grainBox.after(e);
    return e;
  });
  const place = (e, top, height) => {
    e.style.top = top + "px";
    e.style.height = height + "px";
  };

  /* o granulado nasce em cima do sol, cobre o site e some do campo de e-mail até o fim */
  let layersKey = "";
  function placeLayers() {
    const h = viewportH(),
      pageH = document.body.offsetHeight,
      fadeIn = Math.round(Math.max(0, (horizonY - sunR) * 0.5)),
      full = Math.round(horizonY - sunR * 0.5),
      fadeOut = Math.round($("#contact .crow").getBoundingClientRect().top + scrollY),
      end = pageH - 40,
      key = [h, fadeIn, full, fadeOut, end].join();
    if (key === layersKey) return;
    layersKey = key;
    cv.style.height = h + "px";
    place(grainStart, fadeIn, full - fadeIn);
    place(grainBox, full, fadeOut - full);
    grainBox.style.bottom = "auto";
    place(grainEnd, fadeOut, end - fadeOut);
    /* sobra de 160 px em cima e 200 px embaixo: a borda nunca aparece atrás das barras do Safari */
    place(grainMover, -160 - full, h + 360);
  }

  /* começo (--hs), fim (--he) e distância (--hd) da parada de cada seção */
  const SCROLL_ANIMATION = !REDUCED && !!window.CSS && CSS.supports("animation-timeline: scroll()");
  const holds = cards.map(() => [-9, -9]);
  function placeHolds() {
    if (!SCROLL_ANIMATION) return;
    cards.forEach((card, i) => {
      const start = Math.round(Math.max(0, rails[i].getBoundingClientRect().top + scrollY - navBottom())),
        dist = Math.max(0, rails[i].offsetHeight - card.offsetHeight),
        [oldStart, oldDist] = holds[i];
      /* só grava se mudou: regravar no meio da rolagem reinicia a parada e faz o menu tremer */
      if (Math.abs(oldStart - start) < 2 && oldDist === dist) return;
      holds[i] = [start, dist];
      card.style.setProperty("--hs", start + "px");
      card.style.setProperty("--he", start + Math.max(dist, 1) + "px");
      card.style.setProperty("--hd", dist + "px");
    });
  }

  const placeAll = () => {
    placeLayers();
    placeHolds();
  };
  placeAll();
  addEventListener("resize", placeAll);
  addEventListener("load", placeAll);
  /* a página mudou de altura (fontes, fotos, "mostrar tudo") */
  if (window.ResizeObserver) {
    let queued = false;
    new ResizeObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        layout();
        placeAll();
      });
    }).observe(document.body);
  }

  /* navegadores sem animação por rolagem: as camadas são movidas por aqui */
  if (!SCROLL_ANIMATION) {
    const follow = () => {
      const t = "translate3d(0," + scrollY + "px,0)";
      cv.style.transform = grainMover.style.transform = nav.style.transform = t;
    };
    const loop = () => {
      follow();
      requestAnimationFrame(loop);
    };
    addEventListener("scroll", follow, { passive: true });
    loop();
  }
})();
