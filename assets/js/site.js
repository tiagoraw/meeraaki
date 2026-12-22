(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t,
    clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
    sm = (t) => t * t * (3 - 2 * t);

  /* ---------- idioma ---------- */
  const T = {
    pt: {
      nav_work: "projetos",
      nav_about: "sobre",
      nav_contact: "contato",
      h1: '<span class="ln rv" style="--d:.12s">Com a sua ideia e a nossa luz,</span><span class="ln rv soul" style="--d:.24s">daremos vida ao seu projeto.</span>',
      lead: "Produtora vertical em São Paulo. Comerciais, conteúdo de marca e cobertura de eventos com significado, história e emoção, do briefing à entrega.",
      reel_t: "showreel",
      reel_cta: "assistir · 1:02",
      dk_l: "pitch deck",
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
      copy: "copiar",
      c_send: "enviar e-mail",
      c_wa: "whatsapp",
      click: "clique aqui",
      copied: "copiado",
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
      dk_l: "pitch deck",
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
      copy: "copy",
      c_send: "send email",
      c_wa: "whatsapp",
      click: "click here",
      copied: "copied",
      foot: "© 2026 meeraaki · são paulo, brazil",
      clock: "são paulo",
    },
  };
  let lang = /^pt/i.test(navigator.language || "pt") ? "pt" : "en";
  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l === "pt" ? "pt-BR" : "en";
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
      $$(".hero .rv").forEach((e) => {
        e.style.opacity = "1";
        e.style.transform = "none";
      });
    }),
  );

  /* ---------- relógio de São Paulo ---------- */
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

  /* ---------- grão de filme ---------- */
  (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const x = c.getContext("2d"),
      d = x.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = Math.random() * 255;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = 255;
    }
    x.putImageData(d, 0, 0);
    document.documentElement.style.setProperty("--noise", "url(" + c.toDataURL() + ")");
  })();

  /* ---------- links de âncora ---------- */
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const t = $(a.getAttribute("href"));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }),
  );

  /* ---------- trabalhos (sanfona) ---------- */
  const AMBER = [246, 190, 122];
  let tintTarget = AMBER;
  $$(".pj").forEach((li) => {
    const tint = li.dataset.tint.split(",").map(Number);
    li.addEventListener("pointerenter", () => {
      tintTarget = tint;
    });
    li.addEventListener("pointerleave", () => {
      tintTarget = AMBER;
    });
  });
  /* revelação suave ao entrar na tela (sem JS ou sem IntersectionObserver o conteúdo já aparece) */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("rv");
    const rio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            rio.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    $$(".pj").forEach((p) => rio.observe(p));
  }

  /* ---------- fluxo de trabalho: os pontos acendem quando a seção aparece ---------- */
  (() => {
    const fl = document.querySelector(".flow");
    if (!fl) return;
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fl.classList.add("in");
      return;
    }
    const o = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          fl.classList.add("in");
          o.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    o.observe(fl);
  })();

  /* ---------- logo do menu fica mais claro ao rolar ---------- */
  (() => {
    const nv = document.querySelector(".nav");
    if (!nv) return;
    const ns = () => nv.classList.toggle("scrolled", scrollY > 40);
    addEventListener("scroll", ns, { passive: true });
    ns();
  })();

  /* ---------- showreel ---------- */
  const fr = $("#reelframe"),
    vid = $("#reelvid"),
    playBtn = $("#reelplay");
  /* capa estática (logo novo); um clique toca o vídeo com os controles nativos */
  const startReel = () => {
    if (fr.classList.contains("started")) return;
    fr.classList.add("started");
    vid.preload = "auto";
    vid.controls = true;
    vid.play().catch(() => {
      fr.classList.remove("started");
      vid.controls = false;
    });
  };
  playBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startReel();
  });
  fr.addEventListener("click", startReel);
  vid.addEventListener("ended", () => {
    fr.classList.remove("started");
    vid.controls = false;
    vid.load();
  });

  /* ---------- eventos: mostrar tudo / mostrar menos ---------- */
  (() => {
    const ev = document.getElementById("ev-more");
    if (!ev) return;
    const bs = $$(".showall");
    bs.forEach((b) =>
      b.addEventListener("click", () => {
        const open = !ev.classList.contains("open");
        ev.classList.toggle("open", open);
        const tp = document.querySelector(".fold.top");
        tp.hidden = open;
        bs.forEach((x) => {
          x.setAttribute("aria-expanded", String(open));
          const l = x.querySelector(".sl"),
            k = open ? "sl" : "sa";
          l.dataset.i18n = k;
          l.innerHTML = T[lang][k];
        });
        if (!open) {
          const t = document.querySelector(".fold.top");
          t && t.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      }),
    );
  })();
  /* ---------- vídeos dos projetos: só tocam enquanto estão visíveis ---------- */
  const lv = $$(".pj video");
  const vsync = (v) => {
    if (v._vis) {
      v.play().catch(() => {});
    } else if (!v.paused) {
      v.pause();
    }
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          e.target._vis = e.isIntersecting;
          vsync(e.target);
        }),
      { threshold: 0.25 },
    );
    lv.forEach((v) => io.observe(v));
  }

  /* ---------- copiar ---------- */
  $$(".copy").forEach((b) =>
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        b.textContent = T[lang].copied;
        setTimeout(() => {
          b.textContent = T[lang].copy;
        }, 1600);
      } catch (e) {}
    }),
  );

  /* ---------- o sol ---------- */
  const TL = 3000;
  let PH = 0,
    modeP = 1,
    armedP = false,
    boostP = 0,
    lastY = scrollY,
    lastEl = -1;
  addEventListener(
    "scroll",
    () => {
      const y = scrollY,
        dy = Math.abs(y - lastY);
      lastY = y;
      if (modeP > 0 && PH < 1) boostP += dy / (innerHeight * 1.1);
    },
    { passive: true },
  );
  function stepPhase(dt) {
    if (reduce) {
      PH = 1;
      return;
    }
    const y = scrollY,
      Z = H * 0.6;
    if (PH >= 1 && y > Z) armedP = true;
    if (armedP) {
      /* voltando ao topo: a abertura inteira (cores, sol, nome, frases) recua junto com a rolagem */
      if (y <= 2) {
        armedP = false;
        PH = 0;
      } else {
        PH = clamp(y / Z, 0, 1);
        boostP = 0;
        return;
      }
    }
    PH = Math.min(1, PH + dt / (TL / 1000) + Math.min(boostP, 0.25));
    boostP = 0; /* no topo, o amanhecer acontece de novo */
  }
  function heroApply(tm) {
    if (tm > 4000 && lastEl > 4000) return;
    lastEl = tm;
    const ew = 1 - Math.pow(1 - clamp((tm - 650) / 900, 0, 1), 3),
      wmI = $(".hero-wm");
    wmRev = ew;
    for (const e of document.querySelectorAll(".hero .rv")) {
      const d = parseFloat(e.style.getPropertyValue("--d")) || 0,
        t = clamp((tm - 1150 - d * 700) / 750, 0, 1),
        k = 1 - Math.pow(1 - t, 3);
      e.style.opacity = k.toFixed(3);
      e.style.transform = k >= 1 ? "none" : "translateY(" + ((1 - k) * 18).toFixed(1) + "px)";
      e.style.filter = k >= 1 ? "none" : "blur(" + ((1 - k) * 7).toFixed(2) + "px)";
    }
  }
  const V = 3,
    IN = { line: [0, 600], rise: [150, 1500], dawn: [0, 2600], wm: 1300, txt: 1850 };
  const cv = $("#sun"),
    ctx = cv.getContext("2d");
  let W = 0,
    H = 0,
    dpr = 1,
    R = 0,
    hy = 0,
    hz0 = 0.53,
    RH = 0,
    hzHero = 0.35,
    rsHero = 0.6,
    cmp = false,
    heroX = 0.5,
    heroInit = false,
    sprites = null,
    spriteKey = "";
  const hsh = (x, y, s) => {
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 2246822519);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  function makeSprites(Rpx) {
    const w = Rpx * 2,
      h = Rpx,
      cell = Math.max(1, Math.round(Rpx / 230));
    const gw = 36,
      gh = 18,
      grid = new Float32Array((gw + 1) * (gh + 1));
    for (let i = 0; i < grid.length; i++) grid[i] = hsh(i, 7, 3);
    const noise = (nx, ny) => {
      const fx = nx * gw,
        fy = ny * gh,
        ix = fx | 0,
        iy = fy | 0,
        tx = sm(fx - ix),
        ty = sm(fy - iy),
        r = gw + 1;
      return lerp(
        lerp(grid[iy * r + ix], grid[iy * r + ix + 1], tx),
        lerp(grid[(iy + 1) * r + ix], grid[(iy + 1) * r + ix + 1], tx),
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
        const x = (px - Rpx) / Rpx,
          rr = Math.hypot(x, y);
        if (rr > 1) continue;
        const u = 0.62 * x + 0.78 * y,
          n = noise(px / w, py / h);
        const e = 0.5 * rr + 0.62 * Math.max(0, u + 0.15) + 0.32 * (n - 0.5) - 0.1;
        const keep = 1 - sm(clamp((e - 0.55) / 0.57, 0, 1));
        if (keep <= 0) continue;
        if (keep < 0.995) {
          const cx = (px / cell) | 0,
            cy = (py / cell) | 0;
          if (hsh(cx, cy, 1) >= keep) continue;
          if (cell > 1) {
            const dx = (px % cell) - cell / 2 + 0.5,
              dy = (py % cell) - cell / 2 + 0.5;
            if (Math.hypot(dx, dy) > cell * 0.58 * (0.45 + hsh(cx, cy, 2) * 0.9)) continue;
          }
        }
        const i = (py * w + px) * 4;
        d[i] = d[i + 1] = d[i + 2] = 255;
        d[i + 3] = 255;
      }
    }
    mc.putImageData(img, 0, 0);
    return ["#F6F5EE", "#E9764A", "#12343B", "#EEF0B4", "#1F3D2C"].map((col) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d");
      x.drawImage(m, 0, 0);
      x.globalCompositeOperation = "source-in";
      x.fillStyle = col;
      x.fillRect(0, 0, w, h);
      return c;
    });
  }
  /* no celular a altura só muda se a largura mudar (girar a tela), não quando a barra do Safari encolhe */
  window.__VH = (() => {
    const T = matchMedia("(hover: none)").matches;
    let w = 0,
      h = 0;
    return () => {
      if (!T || innerWidth !== w || Math.abs(innerHeight - h) > 220) {
        w = innerWidth;
        h = innerHeight;
      }
      return h;
    };
  })();
  function resize(full = true) {
    const nw = document.documentElement.clientWidth || innerWidth,
      nh = __VH();
    dpr = Math.min(devicePixelRatio || 1, SAF ? 1.5 : 2);
    W = nw;
    H = nh;
    const cw = Math.round(W * dpr),
      ch = Math.round(H * dpr);
    if (cv.width !== cw || cv.height !== ch) {
      cv.width = cw;
      cv.height = ch;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const mob = W < 760;
    cmp = W < 1100; /* compacto: lua grande e discreta, centralizada atrás do texto */
    hz0 = cmp ? 0.56 : 0.53;
    R = mob ? W * 0.74 : cmp ? W * 0.5 : Math.min(W * 0.34, H * 0.45);
    /* hero: lua pequena + nome embaixo, como o logo, ocupando o mesmo espaço de antes */
    const g2 = Math.min(56, Math.max(30, H * 0.054)),
      T = (mob ? 100 : Math.max(104, H * 0.12)) + H * 0.15;
    RH = Math.max(60, mob ? W * 0.3 : Math.min(W * 0.34, H * 0.17));
    const hyH = T + 0.938 * RH,
      rs = document.documentElement.style;
    hzHero = hyH / H;
    rsHero = RH / R;
    heroX = 0.5; /* ícone no centro exato da página */
    rs.setProperty("--hy", hyH + "px");
    rs.setProperty("--rh", RH + "px");
    rs.setProperty(
      "--ht",
      hyH + RH * 0.5 + g2 * (cmp ? 1.5 : 0.8) + "px",
    ); /* espaço para o nome meeraaki logo abaixo do horizonte */ /* só o ícone: o texto começa logo abaixo do horizonte */
    if (!heroInit || scrollY < 10) {
      heroInit = true;
      cur.hz = hzHero;
      cur.rs = rsHero;
      cur.x = heroX;
    }
    const Rpx = Math.min(Math.round(R * dpr), 720),
      key = String(Rpx);
    if (!sprites || (full && key !== spriteKey)) {
      sprites = makeSprites(Rpx);
      spriteKey = key;
      buildGrains();
    }
    navSetup();
    measure();
    flySetup();
  }

  /* grãos que formam o sol e o nome (opção 2) */
  let grains = null,
    nameG = null;
  const g2 = (i, k) => hsh(i, k, 31);
  function buildGrains() {
    if (V !== 2 || !sprites) return;
    const sp = sprites[0],
      w = sp.width,
      h = sp.height,
      d = sp.getContext("2d").getImageData(0, 0, w, h).data,
      st = Math.max(2, Math.round(w / 150)),
      pts = [];
    for (let y = 0; y < h; y += st)
      for (let x = 0; x < w; x += st)
        if (d[(y * w + x) * 4 + 3] > 128) pts.push([(x / w) * 2 - 1, 1 - y / h]);
    grains = pts.map((p, i) => {
      const ang = -0.35 + g2(i, 1) * 1.2,
        dist = 0.9 + g2(i, 2) * 2.4;
      return {
        u: p[0],
        v: p[1],
        sx: p[0] + Math.cos(ang) * dist,
        sy: p[1] + Math.sin(ang) * dist * 0.7 + 0.2,
        dl: g2(i, 3) * 0.45 + (1 - p[1]) * 0.1,
        s: 1 + g2(i, 4) * 1.4,
      };
    });
  }
  function drawGrains(cx, base, Re, ap) {
    ctx.fillStyle = "rgb(18,52,59)";
    const unit = Math.max(1, Re / 170);
    for (const g of grains) {
      const t = clamp((ap - g.dl) / (1 - g.dl * 0.95), 0, 1),
        e = 1 - Math.pow(1 - t, 4);
      if (t <= 0) continue;
      ctx.globalAlpha = Math.min(1, t * 2.2) * (1 - 0.6 * sm(clamp((ap - 0.86) / 0.14, 0, 1)));
      const x = cx + lerp(g.sx, g.u, e) * Re,
        y = base - lerp(g.sy, g.v, e) * Re,
        sz = Math.max(1, Math.round(g.s * unit));
      ctx.fillRect(Math.round(x), Math.round(y), sz, sz);
    }
    ctx.globalAlpha = 1;
  }
  function buildName() {
    if (V !== 2) return;
    const im = $(".hero-wm");
    if (!im || !im.complete || !im.naturalWidth) return;
    const r = im.getBoundingClientRect();
    if (!r.width) return;
    const w = Math.round(r.width),
      h = Math.round(r.height),
      c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d");
    x.drawImage(im, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data,
      st = Math.max(2, Math.round(w / 170)),
      pts = [];
    for (let y = 0; y < h; y += st)
      for (let xx = 0; xx < w; xx += st)
        if (d[(y * w + xx) * 4 + 3] > 110) pts.push([r.left + xx, r.top + scrollY + y]);
    nameG = pts.map((p, i) => ({
      x: p[0],
      y: p[1],
      a: g2(i, 5) * Math.PI,
      r: 0.15 + g2(i, 6) * 0.8,
      dl: ((p[0] - r.left) / w) * 0.45 + g2(i, 7) * 0.15,
      s: 1 + g2(i, 8),
    }));
  }
  function drawName(el) {
    const p = clamp((el - IN.name[0]) / IN.name[1], 0, 1);
    if (p <= 0 || p >= 1.05) return;
    const Re = R * cur.rs,
      cx = cur.x * W,
      sunY = hy - Re * 0.35;
    ctx.fillStyle = "rgb(18,52,59)";
    for (const g of nameG) {
      const t = clamp((p - g.dl) / 0.45, 0, 1);
      if (t <= 0) continue;
      const e = 1 - Math.pow(1 - t, 3);
      const sx = cx + Math.cos(g.a) * g.r * Re,
        sy = sunY - Math.sin(g.a) * g.r * Re * 0.6,
        gx = g.x,
        gy = g.y - scrollY;
      const x = lerp(sx, gx, e),
        y = lerp(sy, gy, e) + Math.sin(e * Math.PI) * -18;
      ctx.globalAlpha = Math.min(1, t * 3) * (1 - sm(clamp((p - 0.85) / 0.15, 0, 1)));
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(g.s), Math.round(g.s));
    }
    ctx.globalAlpha = 1;
  }

  /* sol do logo do menu: nasce, solta poeira e muda de cor junto com o sol grande */
  const nc = $(".nsun"),
    nx = nc.getContext("2d"),
    nimg = $(".brand .nwm"),
    nbr = $(".brand");
  let NS = null;
  const ndust = Array.from({ length: 70 }, (_, i) => ({
    a: 0.04 + hsh(i, 11, 9) * 1.2,
    r: 0.6 + hsh(i, 12, 9) * 0.42,
    vx: 0.04 + hsh(i, 13, 9) * 0.14,
    vy: 0.004 + hsh(i, 14, 9) * 0.03,
    life: 5 + hsh(i, 15, 9) * 6,
    age: hsh(i, 16, 9) * 9,
    s: 0.6 + hsh(i, 17, 9) * 0.9,
    ox: 0,
    oy: 0,
  }));
  /* voo do logo: m=0 no centro da abertura, m=1 pousado no menu */
  const wmM = $(".wm-mask");
  let WN = null,
    FM = 0,
    FE = 0,
    NOP = 1,
    CK = 1;
  const CMP = (e) =>
    lerp(1, CK, e); /* o logo reduzido parece mais claro: compensação para chegar igual ao ícone */
  const wmImg = $(".hero-wm"),
    wmOff = document.createElement("canvas"),
    wmOx = wmOff.getContext("2d");
  let wmKey = "",
    wmRev = 0;
  function drawWM(hkA, col, clipTop) {
    if (!WN || !wmImg.complete || !wmImg.naturalWidth) return;
    const tr = nimg.getBoundingClientRect(),
      w0 = WN.w,
      h0 = (w0 * wmImg.naturalHeight) / wmImg.naturalWidth,
      x0 = WN.l,
      y0 = WN.t - scrollY;
    const w = lerp(w0, tr.width, FE),
      h = (w * h0) / w0,
      x = lerp(x0, tr.left, FE),
      y = lerp(y0, tr.top, FE);
    const ow = Math.max(1, Math.round(w0 * dpr)),
      oh = Math.max(1, Math.round(h0 * dpr)),
      key = ow + "|" + col;
    if (key !== wmKey) {
      wmKey = key;
      wmOff.width = ow;
      wmOff.height = oh;
      wmOx.clearRect(0, 0, ow, oh);
      wmOx.globalCompositeOperation = "source-over";
      wmOx.drawImage(wmImg, 0, 0, ow, oh);
      wmOx.globalCompositeOperation = "source-in";
      wmOx.fillStyle = "rgb(" + col + ")";
      wmOx.fillRect(0, 0, ow, oh);
    }
    if (hkA <= 0.004) return;
    ctx.save();
    ctx.globalAlpha = hkA;
    if (wmRev < 1) {
      ctx.beginPath();
      ctx.rect(0, y, W, h + 6);
      ctx.clip();
    } /* entrada: o nome desce de trás da linha */
    ctx.drawImage(wmOff, x, y - (1 - wmRev) * 1.04 * h, w, h);
    ctx.restore();
  }
  function flySetup() {
    if (!wmM) return;
    const t = wmM.style.transform;
    wmM.style.transform = "none";
    const r = wmM.getBoundingClientRect();
    WN = { l: r.left, t: r.top + scrollY, w: r.width };
    wmM.style.transform = t;
  }
  function flyStep() {
    FM = reduce ? (scrollY > H * 0.38 ? 1 : 0) : clamp(scrollY / (H * 0.38), 0, 1);
    FE = FM < 0.5 ? 4 * FM * FM * FM : 1 - Math.pow(-2 * FM + 2, 3) / 2;
    NOP = clamp((FM - 0.9) / 0.1, 0, 1); /* nos últimos 10% o logo do menu assume no lugar */
    const dim = 1 - 0.45 * FE,
      an = NOP * dim,
      hk =
        an < 1
          ? (dim - an) / (1 - an) / Math.max(dim, 1e-3)
          : 0; /* chega ao canto já na opacidade final (55%); a troca não perde opacidade */
    if (WN && wmM) {
      const tr = nimg.getBoundingClientRect(),
        nt = WN.t - scrollY,
        sc = lerp(1, tr.width / WN.w, FE);
      wmM.style.transform = "none";
      wmM.style.opacity = "0";
    }
    nc.style.opacity = nimg.style.opacity = an.toFixed(3);
    return Math.min(1, hk * dim * CMP(FE));
  }
  function navSetup() {
    const r = nbr.getBoundingClientRect();
    if (!r.width) return;
    const Rn = r.width / 2,
      top = 12,
      sh = (r.height * 358) / 517,
      cw = r.width * 2.3,
      ch = sh + top;
    nc.style.width = cw + "px";
    nc.style.height = ch + "px";
    nc.width = Math.round(cw * dpr);
    nc.height = Math.round(ch * dpr);
    if (!sprites) return;
    NS = NS || {};
    NS.sp = sprites[0];
    NS.Rn = Rn;
    NS.base = top + sh;
    NS.cw = cw;
    NS.ch = ch;
  }
  function navDraw(dt, rise, col) {
    if (!NS) return;
    const { Rn, base } = NS;
    nx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nx.globalCompositeOperation = "source-over";
    nx.clearRect(0, 0, NS.cw, NS.ch);
    nx.save();
    nx.beginPath();
    nx.rect(0, 0, NS.cw, base);
    nx.clip();
    const b = base + (1 - rise) * Rn * 1.03;
    nx.globalAlpha = 1;
    nx.drawImage(NS.sp, 0, b - Rn, Rn * 2, Rn);
    if (rise > 0.06) {
      const unit = Math.max(0.6, (Rn / 230) * 3),
        gust = 1 + 0.35 * Math.sin(performance.now() / 1700);
      for (const p of ndust) {
        if (!reduce) {
          p.age += dt;
          if (p.age > p.life) {
            p.age = 0;
            p.a = 0.04 + Math.random() * 1.2;
            p.r = 0.6 + Math.random() * 0.42;
            p.ox = 0;
            p.oy = 0;
          }
          const k0 = p.age / p.life;
          p.ox += p.vx * Rn * dt * gust * (0.4 + k0 * k0 * 3.8);
          p.oy += p.vy * Rn * dt * (0.5 + k0 * 1.6);
        }
        const kk = p.age / p.life,
          al = Math.sin(Math.PI * Math.pow(kk, 0.8)) * 0.85;
        if (al < 0.01) continue;
        const lx = Math.cos(p.a) * p.r * Rn + p.ox,
          ly = Math.sin(p.a) * p.r * Rn + p.oy,
          sz = Math.max(0.6, p.s * unit * (1 - 0.35 * kk));
        nx.globalAlpha = al;
        nx.fillStyle = "#fff";
        nx.fillRect(Rn + lx, b - ly, sz, sz);
      }
    }
    nx.restore();
    nx.globalAlpha = 1;
    nx.globalCompositeOperation = "source-in";
    nx.fillStyle = "rgb(" + col + ")";
    nx.fillRect(0, 0, NS.cw, NS.ch);
    nx.globalCompositeOperation = "source-over";
  }
  let anchors = [],
    docH = 0;
  const ids = ["top", "reel", "work", "about", "contact"];
  let JRN = [];
  function measure() {
    docH = document.documentElement.scrollHeight;
    {
      const T = (id) => {
        const e = $("#" + id);
        if (!e) return null;
        const r = e.getBoundingClientRect();
        return { t: r.top + scrollY, b: r.bottom + scrollY, c: r.top + scrollY + r.height / 2 };
      };
      const rl = T("reel"),
        wk = T("work"),
        cn = T("cinema"),
        ab = T("about"),
        ct = T("contact");
      if (rl && wk && cn && ab && ct) {
        const P = [...document.querySelectorAll("#work .pj")].map((e) => {
          const r = e.getBoundingClientRect();
          return { t: r.top + scrollY, b: r.bottom + scrollY, c: r.top + scrollY + r.height / 2 };
        });
        const a1 = P[0] || wk,
          a2 = P[1] || wk,
          a3 = P[2] || cn,
          c4 = P[3] || cn,
          ab5 = P[4] || ab;
        JRN = [
          [0, [220, 234, 230]],
          [rl.c, [220, 234, 230]] /* orvalho até o showreel */,
          [wk.t, [238, 240, 180]],
          [a1.c, [246, 190, 122]] /* pólen -> pequi */,
          [a2.t, [233, 118, 74]],
          [Math.max(a2.t + 1, a3.t - H * 0.4), [233, 118, 74]] /* urucum, com uma pausa */,
          [a3.t, [246, 190, 122]],
          [
            a3.t + H * 0.9,
            [214, 232, 200],
          ] /* BYD -> eventos: volta ao pequi na troca, depois entra no capim */,
          [Math.max(a3.t + H * 0.9 + 1, c4.t - H * 0.4), [110, 154, 114]],
          [c4.t, [87, 127, 94]],
          [Math.max(c4.t + 1, cn.c), [87, 127, 94]] /* eventos -> curta: erva-mate -> verde mata na troca */,
          [Math.max(c4.c + 1, ab5.t - H * 0.4), [87, 127, 94]],
          [ab5.t, [31, 61, 44]],
          [ct.t, [18, 52, 59]],
          [Math.max(ct.c, docH - H * 0.5), [18, 52, 59]],
        ];
      }
    } /* capim -> erva-mate -> copaíba -> igarapé */
    anchors = ids.map((id) => {
      const r = $("#" + id).getBoundingClientRect();
      return r.top + scrollY + r.height / 2;
    });
    anchors[0] = Math.min(anchors[0], H * 0.5);
    anchors[anchors.length - 1] = Math.max(anchors[anchors.length - 1], docH - H * 0.5);
  }
  const states = () => {
    const c = cmp,
      h = hz0;
    /* c = layout compacto */ return [
      { tone: 1, sky: 0, rise: 0.94, alpha: 1, warm: 0, cool: 0, x: heroX, hz: hzHero, rs: rsHero },
      { tone: 1, sky: 1, rise: 1, alpha: 0.3, warm: 0, cool: 0, x: 0.5, hz: hzHero, rs: (W * 0.5) / R },
      { tone: 1, sky: 1, rise: 1, alpha: 0.3, warm: 0, cool: 0, x: 0.5, hz: hzHero, rs: (W * 0.5) / R },
      {
        tone: 0,
        sky: 0,
        rise: 1,
        alpha: V === 3 ? 0 : 0.4,
        warm: 1,
        cool: 0,
        x: 0.5,
        hz: h,
        rs: c ? rsHero : Math.min(1, (W * 0.19) / R),
      },
      {
        tone: 0,
        sky: 0,
        rise: 1,
        alpha: V === 3 ? 0 : 0.32,
        warm: 0,
        cool: 1,
        x: 0.5,
        hz: c ? 0.42 : 0.46,
        rs: c ? rsHero : Math.min(1, (W * 0.19) / R),
      },
    ];
  };
  /* paleta do dia (brand kit): orvalho, pólen, pequi, urucum, copaíba, igarapé, espuma */
  const INK = [31, 61, 44],
    DAY = [220, 234, 230],
    SKY = [238, 240, 180],
    WARM = [246, 190, 122],
    NIGHT = [18, 52, 59],
    BLUE = [238, 240, 180],
    ORANGE = [233, 118, 74],
    PAPER = [246, 245, 238],
    FGL = [246, 245, 238],
    FGD = [18, 52, 59];
  const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
  const cur = {
    tone: 1,
    sky: 0,
    rise: 0.94,
    alpha: 1,
    warm: 0,
    cool: 0,
    x: 0.5,
    hz: 0.35,
    rs: 0.6,
    fg: FGD.slice(),
    tint: AMBER.slice(),
  };
  let ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 },
    lnK = 1;
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch" || matchMedia("(hover: none)").matches) return;
      ptr.tx = e.clientX / W;
      ptr.ty = e.clientY / H;
    },
    { passive: true },
  );
  const dust = Array.from({ length: 340 }, (_, i) => ({
    a: 0.04 + hsh(i, 1, 9) * 1.2,
    r: 0.6 + hsh(i, 2, 9) * 0.42,
    vx: 0.04 + hsh(i, 3, 9) * 0.14,
    vy: 0.004 + hsh(i, 4, 9) * 0.03,
    life: 5 + hsh(i, 5, 9) * 6,
    age: hsh(i, 6, 9) * 9,
    s: 1 + hsh(i, 7, 9) * 2.2,
    ox: 0,
    oy: 0,
  }));
  function target() {
    const st = states(),
      s = scrollY + H * 0.5;
    let i = 0;
    while (i < anchors.length - 2 && s >= anchors[i + 1]) i++;
    let t = sm(clamp(((s - anchors[i]) / Math.max(1, anchors[i + 1] - anchors[i]) - 0.2) / 0.6, 0, 1));
    const sy = scrollY;
    if (i === 0)
      t = Math.min(
        t,
        sm(clamp(sy / (H * 0.6), 0, 1)),
      ); /* no topo da página o início fica puro, em qualquer altura de janela */
    const a = st[i],
      b = st[i + 1],
      o = {};
    for (const k in a) o[k] = lerp(a[k], b[k], t);
    if (i === 0 && V !== 3) {
      /* ao primeiro scroll o sol esmaece e desliza para a direita, saindo de cena */
      const f = 1 - Math.pow(1 - clamp(sy / (H * 0.28), 0, 1), 2),
        g = sm(clamp(sy / (H * 0.75), 0, 1));
      o.alpha = lerp(a.alpha, b.alpha, Math.max(t, f));
      o.x = lerp(a.x, b.x, Math.max(t, g));
    }
    return o;
  }
  const rgb = (a) => a.map(Math.round).join(",");
  const SAF = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
  let lastVars = "",
    lastVT = 0,
    lastTC = 0,
    last = performance.now();
  let t0 = last,
    t0set = 0;
  const QUIET = matchMedia("(hover: none)").matches || SAF;
  let qClr = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const k = reduce ? 1 : 1 - Math.exp(-dt * 6),
      tg = target();
    const ss = (t) => t * t * t * (t * (6 * t - 15) + 10);
    if (!t0set) {
      t0set = 1;
      t0 = now;
    }
    const tm = reduce ? 9e3 : now - t0,
      el = tm; /* tm: entrada no escuro (logo e textos) */
    const dp =
      V === 3 && !reduce
        ? clamp(scrollY / (H * 0.24), 0, 1)
        : 1; /* a rolagem leva da noite (sol laranja) ao dia (sol verde) e volta */ /* amanhecer: 0 = noite, 1 = dia */
    const du = 1; /* pôr do sol rápido antes de amanhecer de novo */
    const dl = ss(dp);
    const ap =
      V === 2 && !reduce
        ? clamp((el - IN.sun[0]) / IN.sun[1], 0, 1)
        : 1; /* grãos: 0 espalhados, 1 sol formado */
    for (const key of ["tone", "sky", "rise", "alpha", "warm", "cool", "x", "hz", "rs"])
      cur[key] = lerp(cur[key], tg[key], k);
    hy = V === 3 ? H * hzHero : H * cur.hz;
    cur.tint = cur.tint.map((v, i) => lerp(v, tintTarget[i], reduce ? 1 : 1 - Math.exp(-dt * 4)));
    ptr.x = lerp(ptr.x, ptr.tx, 0.06);
    ptr.y = lerp(ptr.y, ptr.ty, 0.06);
    let bg = mix(mix(mix(INK, WARM, cur.warm), NIGHT, cur.cool * 0.9), mix(DAY, SKY, cur.sky), cur.tone);
    if (V === 3 && JRN.length) {
      const p = scrollY + H * 0.5;
      let i = 0;
      while (i < JRN.length - 2 && p > JRN[i + 1][0]) i++;
      const a = JRN[i],
        b = JRN[i + 1],
        t = sm(clamp((p - a[0]) / Math.max(1, b[0] - a[0]), 0, 1));
      bg = mix(a[1], b[1], t);
    }
    if (V === 3 && dp < 1) {
      bg = mix(NIGHT, bg, ss(dp));
    }
    const lum = (0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2]) / 255;
    cur.fg =
      V === 3 && el < 0
        ? mix(FGD, FGL, du)
        : V === 3 && dp < 1
          ? mix(FGL, FGD, ss(clamp((dp - 0.4) / 0.22, 0, 1)))
          : mix(cur.fg, lum > 0.5 ? FGD : FGL, reduce ? 1 : 1 - Math.exp(-dt * 14));
    const vars = rgb(bg) + "|" + rgb(cur.fg);
    const nowV = performance.now();
    if (vars !== lastVars && (!SAF || nowV - lastVT > 70 || dp < 1)) {
      lastVars = vars;
      lastVT = nowV;
      const r = document.documentElement.style,
        f = rgb(cur.fg);
      r.setProperty("--bg", "rgb(" + rgb(bg) + ")");
      r.backgroundColor = document.body.style.backgroundColor = "rgb(" + rgb(bg) + ")";
      r.setProperty("--fg", "rgb(" + f + ")");
      r.setProperty("--mute", "rgba(" + f + ",.62)");
      r.setProperty("--line", "rgba(" + f + ",.2)");
      r.setProperty("color-scheme", lum > 0.5 ? "light" : "dark");
      r.setProperty("--logo", lum > 0.5 ? "brightness(.08)" : "none");
      const fl = (0.2126 * cur.fg[0] + 0.7152 * cur.fg[1] + 0.0722 * cur.fg[2]) / 255;
      const lk = clamp((0.95 - fl) / 0.77, 0, 1);
      r.setProperty("--lk", lk.toFixed(3));
      if (!SAF || nowV - lastTC > 300) {
        lastTC = nowV;
        document.querySelector("meta[name=theme-color]").content = "rgb(" + rgb(bg) + ")";
      }
      r.setProperty("--soul", "rgb(" + rgb(mix([246, 190, 122], [181, 68, 43], lk)) + ")");
    }
    const ipN = reduce ? 1 : clamp((tm - 150) / 1100, 0, 1),
      introN = 1 - Math.pow(1 - ipN, 3);
    const ip = ipN,
      intro = 1 - Math.pow(1 - ip, 3),
      rise = cur.rise * lerp(1, lerp(0.02, 1, intro), du);
    if (QUIET && scrollY > H * 0.5 && dp >= 1) {
      if (!qClr) {
        ctx.clearRect(0, 0, W, H);
        qClr = 1;
      }
      flyStep();
      {
        const fl = (0.2126 * cur.fg[0] + 0.7152 * cur.fg[1] + 0.0722 * cur.fg[2]) / 255,
          lk = clamp((0.95 - fl) / 0.77, 0, 1);
        navDraw(dt, lerp(0.02, 1, introN), rgb(mix([246, 245, 238], [18, 52, 59], lk)));
      }
      return;
    }
    qClr = 0;
    ctx.clearRect(0, 0, W, H);
    let Re = R * cur.rs,
      cx = cur.x * W,
      base = hy + (1 - rise) * Re * 1.03,
      clipY = Math.round(hy * dpr) / dpr;
    const hk = V === 3 ? flyStep() : 1;
    if (V === 3 && NS) {
      const r0 = nbr.getBoundingClientRect(),
        Rn = r0.width / 2,
        cxN = r0.left + Rn,
        bN = r0.top + (r0.height * 358) / 517,
        R0 = R * rsHero,
        h0 = H * hzHero - scrollY,
        b0 = h0 + (1 - rise) * R0 * 1.03; /* parte de onde está, rolando junto com o nome */
      Re = lerp(R0, Rn, FE);
      cx = lerp(W * heroX, cxN, FE);
      base = lerp(b0, bN, FE);
      clipY = lerp(h0, bN, FE);
    }
    const tint = rgb(mix(mix(cur.tint, ORANGE, cur.warm * 0.6), BLUE, cur.cool * 0.9));
    if (V === 3 && dp < 1) {
      const gy = V === 3 ? clipY : hy,
        gr = ctx.createRadialGradient(
          cx,
          gy,
          0,
          cx,
          gy,
          Math.min(Math.max(W, H) * 0.75, Math.max(gy - 88, 60) / 0.7),
        ),
        ga = 0.34 * rise * (1 - ss(dp));
      gr.addColorStop(0, "rgba(246,190,122," + ga + ")");
      gr.addColorStop(0.3, "rgba(233,118,74," + ga * 0.25 + ")");
      gr.addColorStop(0.7, "rgba(18,52,59,0)");
      gr.addColorStop(1, "rgba(18,52,59,0)");
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, W, H);
    }
    /* luz do cursor */
    const pg = ctx.createRadialGradient(ptr.x * W, ptr.y * H, 0, ptr.x * W, ptr.y * H, Math.min(W, H) * 0.5);
    const pa = 0.085 * (1 - 0.4 * cur.tone) * (1 - (window.__pk || 0));
    pg.addColorStop(0, "rgba(" + tint + "," + pa + ")");
    pg.addColorStop(1, "rgba(" + tint + ",0)");
    ctx.fillStyle = pg;
    ctx.fillRect(0, 0, W, H);
    const hyR = Math.round(hy * dpr) / dpr; /* lua e horizonte no mesmo pixel: a lua assenta rente à linha */
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, V === 3 ? clipY : hyR);
    ctx.clip();
    /* halo do sol */
    const hy2 = V === 3 ? clipY : hy,
      hg = ctx.createRadialGradient(cx, hy2, 0, cx, hy2, Math.min(Re * 2, Math.max(hy2 - 88, Re * 1.2))),
      ha =
        (0.22 * rise * (1 - 0.6 * cur.tone) + (V === 3 ? 0.55 * rise * (1 - dp) : 0)) *
        Math.max(0.3, cur.alpha) *
        hk;
    const hz = ha * 0.6;
    hg.addColorStop(0, "rgba(" + tint + "," + hz + ")");
    hg.addColorStop(0.35, "rgba(" + tint + "," + hz * 0.55 + ")");
    hg.addColorStop(0.7, "rgba(" + tint + "," + hz * 0.15 + ")");
    hg.addColorStop(1, "rgba(" + tint + ",0)");
    ctx.fillStyle = hg;
    ctx.fillRect(0, 0, W, Math.max(hy, hy2));
    /* disco granulado */
    const aL = (1 - cur.tone) * cur.alpha,
      draw = (img, al) => {
        al *= hk;
        if (al > 0.004) {
          ctx.globalAlpha = al;
          ctx.drawImage(img, cx - Re, base - Re, Re * 2, Re);
        }
      };
    const dk = V === 2 ? sm(clamp((ap - 0.78) / 0.22, 0, 1)) : 1;
    draw(sprites[0], aL * Math.max(0, 1 - cur.warm - cur.cool));
    draw(sprites[1], aL * cur.warm + (V === 3 ? (dl < 1 ? cur.tone : 0) : 0));
    draw(sprites[3], aL * cur.cool);
    draw(sprites[2], V === 3 ? dk * dl : cur.tone * (1 - cur.sky) * cur.alpha * dk * dl);
    draw(sprites[4], V === 3 ? 0 : cur.tone * cur.sky * cur.alpha);
    if (V === 2 && ap < 1 && grains) drawGrains(cx, base, Re, ap);
    /* poeira que se solta do disco */
    if (rise > 0.06 && (V !== 2 || ap > 0.9)) {
      /* a poeira tem sempre a mesma cor do disco e muda junto com ele */
      const dcA = mix(
        mix(mix([246, 245, 238], [233, 118, 74], cur.warm), [238, 240, 180], cur.cool),
        mix([18, 52, 59], [31, 61, 44], V === 3 ? 0 : cur.sky),
        V === 3 ? 1 : cur.tone,
      );
      const dc = rgb(V === 3 && dl < 1 ? mix([233, 118, 74], dcA, dl) : dcA);
      const u0 = Re / 230,
        unit = u0 >= 1 ? u0 : 0.3 + 0.7 * u0,
        gust = 1 + 0.35 * Math.sin(now / 1700);
      for (const p of dust) {
        if (!reduce) {
          p.age += dt;
          if (p.age > p.life) {
            p.age = 0;
            p.a = 0.04 + Math.random() * 1.2;
            p.r = 0.6 + Math.random() * 0.42;
            p.ox = 0;
            p.oy = 0;
          }
          const kk0 =
            p.age / p.life; /* o vento aumenta: o grão se solta devagar e depois é levado para a direita */
          p.ox += p.vx * dt * gust * (0.4 + kk0 * kk0 * 3.8);
          p.oy += p.vy * dt * (0.5 + kk0 * 1.6);
        }
        const kk = p.age / p.life,
          al = Math.sin(Math.PI * Math.pow(kk, 0.8)) * 0.85 * (V === 3 ? 1 : cur.alpha) * hk;
        if (al < 0.01) continue;
        const lx = (Math.cos(p.a) * p.r + p.ox) * Re,
          ly = (Math.sin(p.a) * p.r + p.oy) * Re,
          sz0 = p.s * unit * (1 - 0.35 * kk),
          sz = sz0 >= 1.5 ? Math.round(sz0) : sz0;
        ctx.globalAlpha = al;
        ctx.fillStyle = "rgb(" + dc + ")";
        if (sz >= 1.5) ctx.fillRect(Math.round(cx + lx), Math.round(base - ly), sz, sz);
        else ctx.fillRect(cx + lx, base - ly, sz, sz);
      }
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    {
      const fl = (0.2126 * cur.fg[0] + 0.7152 * cur.fg[1] + 0.0722 * cur.fg[2]) / 255,
        lk = clamp((0.95 - fl) / 0.77, 0, 1),
        lc = mix([246, 245, 238], [18, 52, 59], lk);
      navDraw(dt, lerp(0.02, 1, introN), rgb(V === 3 && dl < 1 ? mix([233, 118, 74], lc, dl) : lc));
    }
    heroApply(tm);
    if (V === 3)
      drawWM(
        hk,
        rgb(
          mix(
            [246, 245, 238],
            [18, 52, 59],
            clamp((0.95 - (0.2126 * cur.fg[0] + 0.7152 * cur.fg[1] + 0.0722 * cur.fg[2]) / 255) / 0.77, 0, 1),
          ),
        ),
        0,
      );
    /* horizonte: só no topo; some junto com o sol ao primeiro scroll e não volta */
    lnK = lerp(
      lnK,
      V === 3 ? clamp(1 - scrollY / (H * 0.07), 0, 1) : clamp(1 - scrollY / (H * 0.16), 0, 1),
      reduce ? 1 : 1 - Math.exp(-dt * 9),
    );
    if (lnK > 0.01) {
      const lg = ctx.createLinearGradient(0, 0, W, 0),
        f = rgb(cur.fg),
        la = (0.3 * lnK).toFixed(3);
      lg.addColorStop(0, "rgba(" + f + ",0)");
      lg.addColorStop(0.12, "rgba(" + f + "," + la + ")");
      lg.addColorStop(0.88, "rgba(" + f + "," + la + ")");
      lg.addColorStop(1, "rgba(" + f + ",0)");
      const lw = reduce ? 1 : 1 - Math.pow(1 - clamp(tm / 600, 0, 1), 3);
      ctx.fillStyle = lg;
      ctx.fillRect((W / 2) * (1 - lw), V === 3 ? Math.round(clipY * dpr) / dpr : hyR, W * lw, 2);
    }
    if (V === 2 && !reduce && nameG) drawName(el);
  }
  let rt;
  addEventListener("resize", () => {
    resize(false);
    clearTimeout(rt);
    rt = setTimeout(resize, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);
  addEventListener("load", measure);
  applyLang(lang);
  resize();
  requestAnimationFrame(frame);
  if (!nimg.complete) nimg.addEventListener("load", navSetup);
  /* abertura: o sol sobe e, logo em seguida, entram são paulo + frase */
  (() => {
    const root = document.documentElement;
    if (!root.classList.contains("boot")) return;
    const nm = () => {
      if (V === 2) buildName();
    };
    const im = $(".hero-wm");
    if (im.complete) nm();
    else im.addEventListener("load", nm);
  })();
  /* rolagem: a abertura sai e o showreel cresce ao entrar */
  (() => {
    if (reduce) return;
    const rs = document.documentElement.style,
      hero = $("#top"),
      rf = $("#reel .frame");
    let q = 0;
    const up = () => {
      q = 0;
      const x = clamp(scrollY / (innerHeight * 0.55), 0, 1);
      rs.setProperty("--x", x.toFixed(3));
      const r = rf.getBoundingClientRect(),
        p = clamp((innerHeight - r.top) / (innerHeight * 0.6), 0, 1);
      rs.setProperty("--r", sm(p).toFixed(3));
    };
    addEventListener(
      "scroll",
      () => {
        if (!q) {
          q = 1;
          requestAnimationFrame(up);
        }
      },
      { passive: true },
    );
    addEventListener("resize", up);
    up();
  })();
})();

(function () {
  const d = document.querySelector("[data-deck]");
  if (!d) return;
  const im = [...d.querySelectorAll(".dk-i")],
    pv = d.querySelector(".dk-p"),
    nx = d.querySelector(".dk-n"),
    cx = d.querySelector(".dk-x b");
  let k = 0;
  const ld = (i) => {
    const e = im[i];
    if (e && e.dataset.src) {
      e.src = e.dataset.src;
      delete e.dataset.src;
    }
  };
  const go = (i) => {
    i = Math.max(0, Math.min(im.length - 1, i));
    k = i;
    im.forEach((e, j) => e.classList.toggle("on", j === i));
    ld(i);
    ld(i + 1);
    ld(i - 1);
    cx.textContent = String(i + 1).padStart(2, "0");
    pv.disabled = i === 0;
    nx.disabled = i === im.length - 1;
  };
  pv.addEventListener("click", () => go(k - 1));
  nx.addEventListener("click", () => go(k + 1));
  d.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      go(k + 1);
      e.preventDefault();
    } else if (e.key === "ArrowLeft") {
      go(k - 1);
      e.preventDefault();
    }
  });
  let x0 = null,
    y0 = 0;
  d.addEventListener(
    "touchstart",
    (e) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    },
    { passive: true },
  );
  d.addEventListener(
    "touchend",
    (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0,
        dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) go(k + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
  d.addEventListener("click", (e) => {
    if (e.target.closest(".dk-b")) return;
    const r = d.getBoundingClientRect();
    go(k + (e.clientX - r.left > r.width / 2 ? 1 : -1));
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (es, o) => {
        if (es[0].isIntersecting) {
          ld(1);
          o.disconnect();
        }
      },
      { rootMargin: "300px" },
    ).observe(d);
  } else {
    ld(1);
  }
  go(0);
})();

(() => {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const work = $("#work"),
    works = $(".works", work),
    cards = $$(":scope>.pj", works),
    cine = $("#cinema"),
    about = $("#about");

  /* o curta e o "sobre" entram na lista como mais duas seções */
  if (cine) works.appendChild(cine);
  if (about) works.appendChild(about);
  const arts = cards.concat(cine ? [cine] : [], about ? [about] : []);

  /* cada seção dentro do seu trilho */
  const HW = arts.map((a) => {
    const w = document.createElement("div");
    w.className = "hw";
    a.before(w);
    w.appendChild(a);
    return w;
  });

  /* marcadores invisíveis com a posição de cada trilho: as cores do fundo do site seguem as seções */
  const slots = document.createElement("div");
  slots.style.cssText = "position:absolute;left:0;top:0;width:1px;pointer-events:none;visibility:hidden";
  slots.innerHTML = arts
    .map(
      (a) =>
        '<div class="pj pj-slot" data-tint="' +
        a.dataset.tint +
        '" style="position:absolute;left:0;width:1px;padding:0;border:0;margin:0;display:block"></div>',
    )
    .join("");
  work.style.position = "relative";
  works.before(slots);
  const sl = $$(".pj-slot", slots);

  /* medidas guardadas: o quadro a quadro só faz contas com a rolagem, sem pedir layout ao navegador */
  const SAF = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
  const BLK =
    ":scope .pj-t,:scope .pj-v>*,:scope .more>*,:scope .cn-h,:scope .cine-in>*,:scope .sec-head,:scope .about-t,:scope .about-s,:scope .flow-k,:scope .flow-l>li";
  const B = arts.map(() => []); /* Safari: blocos de cada seção, com a posição dentro da seção */
  const FT = [],
    HT = [],
    CH = [];
  let WK = [0, 0],
    NH = 84;
  const navH = () => {
    const n = $(".nav");
    return n ? n.offsetTop + n.offsetHeight : 84;
  };
  function layout() {
    works.style.setProperty(
      "--hold",
      Math.round(Math.min(__VH() * 0.5, 480)) + "px",
    ); /* parada de meia tela */
    NH = navH();
    works.style.setProperty("--nh", Math.round(NH) + "px");
    let top = works.getBoundingClientRect().top + scrollY,
      off = works.offsetTop;
    arts.forEach((a, i) => {
      FT[i] = top;
      HT[i] = HW[i].offsetHeight;
      CH[i] = a.offsetHeight;
      top += HT[i];
      sl[i].style.top = off + "px";
      sl[i].style.height = HT[i] + "px";
      off += HT[i];
    });
    WK = [work.getBoundingClientRect().top + scrollY, work.offsetHeight];
    if (SAF)
      arts.forEach((a, i) => {
        const r0 = a.getBoundingClientRect().top;
        B[i] = $$(BLK, a)
          .filter((e) => e.offsetHeight > 0)
          .map((e) => {
            const r = e.getBoundingClientRect();
            return { e, y: r.bottom - r0 - Math.min(r.height * 0.4, 140), o: -1 };
          });
      });
  }
  addEventListener("resize", (e) => {
    if (e.isTrusted) requestAnimationFrame(layout);
  });
  addEventListener("load", () => requestAnimationFrame(layout));
  /* "mostrar tudo" muda a altura de eventos: mede de novo e avisa o site para recalcular as cores */
  $$(".showall").forEach((b) =>
    b.addEventListener("click", () =>
      requestAnimationFrame(() => {
        layout();
        dispatchEvent(new Event("resize"));
      }),
    ),
  );
  layout();

  /* desfoque da Dynamic Island */
  {
    /* céu, granulado e menu acompanham a rolagem sem position:fixed (ver CSS) */
    const sk = document.getElementById("sun"),
      gr = document.querySelector(".grain"),
      nv = document.querySelector(".nav");
    const wrap = (el, c) => {
      if (!el) return null;
      const w = document.createElement("div");
      w.className = "fx-clip " + c;
      if (c !== "fx-nav") w.setAttribute("aria-hidden", "true");
      el.parentNode.insertBefore(w, el);
      w.appendChild(el);
      return w;
    };
    wrap(sk, "fx-sky");
    let gm = null,
      gw = null,
      gT = null,
      gB = null,
      gk = "";
    if (gr) {
      gm = document.createElement("div");
      gm.className = "fx-mv";
      gr.parentNode.insertBefore(gm, gr);
      gm.appendChild(gr);
      gw = wrap(gm, "fx-grain");
      for (const k of ["fx-gt", "fx-gb"]) {
        const e = document.createElement("div");
        e.className = k;
        e.setAttribute("aria-hidden", "true");
        e.appendChild(gr.cloneNode(false));
        gw.after(e);
        if (k === "fx-gt") gT = e;
        else gB = e;
      }
    }
    wrap(nv, "fx-nav");
    const fsz = () => {
      const h = __VH();
      sk.style.height = h + "px";
      if (!gm) return;
      const cs = document.documentElement.style,
        hy = parseFloat(cs.getPropertyValue("--hy")) || h * 0.35,
        rh = parseFloat(cs.getPropertyValue("--rh")) || h * 0.15,
        row = document.querySelector("#contact .crow"),
        P = document.body.offsetHeight;
      const t0 = Math.round(Math.max(0, (hy - rh) * 0.5)),
        t1 = Math.round(hy - rh * 0.5),
        b0 = row ? Math.round(row.getBoundingClientRect().top + scrollY) : P - 400,
        b1 = P - 40,
        key = [h, t0, t1, b0, b1].join();
      if (key === gk) return;
      gk = key;
      gT.style.top = t0 + "px";
      gT.style.height = t1 - t0 + "px";
      gB.style.top = b0 + "px";
      gB.style.height = b1 - b0 + "px";
      gw.style.top = t1 + "px";
      gw.style.bottom = "auto";
      gw.style.height = b0 - t1 + "px";
      /* sobra de 160px em cima e 200px embaixo: a borda nunca aparece atrás das barras do Safari */
      gm.style.top = -160 - t1 + "px";
      gm.style.height = h + 360 + "px";
    };
    const fmv = () => {
      const t = "translate3d(0," + scrollY + "px,0)";
      sk.style.transform = t;
      if (gm) gm.style.transform = t;
      if (nv) nv.style.transform = t;
    };
    const SDA = !!(window.CSS && CSS.supports("animation-timeline: scroll()"));
    const fmax = () =>
      document.documentElement.style.setProperty(
        "--fxmax",
        Math.max(0, document.documentElement.scrollHeight - innerHeight) + "px",
      );
    const fhold = () => {
      if (!SDA) return;
      const n = document.querySelector(".nav"),
        nh = n ? n.offsetTop + n.offsetHeight : 84;
      document.querySelectorAll("#work .works .hw").forEach((r) => {
        const c = r.firstElementChild;
        if (!c) return;
        const top = r.getBoundingClientRect().top + scrollY,
          d = Math.max(0, r.offsetHeight - c.offsetHeight),
          s = Math.max(0, top - nh);
        c.style.setProperty("--hs", s + "px");
        c.style.setProperty("--he", s + Math.max(d, 1) + "px");
        c.style.setProperty("--hd", d + "px");
      });
    };
    fsz();
    fmax();
    fhold();
    addEventListener("resize", () => {
      fsz();
      fmax();
      fhold();
    });
    setInterval(() => {
      fsz();
      fmax();
      fhold();
    }, 500);
    if (!SDA) {
      const flp = () => {
        fmv();
        requestAnimationFrame(flp);
      };
      addEventListener("scroll", fmv, { passive: true });
      flp();
    }
  }

  const mk = arts.map(() => "");
  let last = performance.now(),
    landed = null;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
    last = now;
    const H = innerHeight,
      y = scrollY;
    /* depois que o logo pousa no menu */
    const ld = y > H * 0.4;
    if (ld !== landed) {
      landed = ld;
      document.documentElement.classList.toggle("landed", ld);
    }
    /* a luz do cursor (desenhada atrás das seções) se apaga suave nos projetos */
    {
      const on = WK[0] - y < H * 0.6 && WK[0] + WK[1] - y > H * 0.4 ? 1 : 0;
      window.__pk = (window.__pk || 0) + (on - (window.__pk || 0)) * (1 - Math.exp(-dt * 5));
    }
    if (WK[0] + WK[1] - y < -50 || WK[0] - y > H + 50) return; /* fora dos projetos: nada a fazer */
    const q = (v) => Math.round(v / 4) * 4;
    arts.forEach((a, i) => {
      /* onde a seção está na tela: grudada no topo durante a parada, depois subindo */
      const top = FT[i] - y,
        vt = Math.min(Math.max(top, NH), top + HT[i] - CH[i]);
      /* parada: degradê curto (conteúdo nítido); ao seguir subindo, o degradê cresce e a seção some suave */
      const z = 80 + (Math.min(240, H * 0.26) - 80) * cl((NH - vt) / 150),
        t0 = q(NH * 0.2 - vt),
        t1 = q(NH + z - vt);
      if (SAF) {
        const s0 = NH * 0.1 - vt,
          s1 = NH + 40 - vt;
        for (const b of B[i]) {
          const o = Math.round(cl((b.y - s0) / (s1 - s0)) * 50) / 50;
          if (b.o !== o) {
            b.o = o;
            b.e.style.opacity = o < 1 ? o : "";
            b.e.style.transition = o < 1 ? "none" : "";
          }
        }
        return;
      }
      const m =
        t1 > 0 && vt + CH[i] > 0
          ? "linear-gradient(to bottom,transparent " + t0 + "px,#000 " + t1 + "px)"
          : "";
      if (mk[i] !== m) {
        mk[i] = m;
        a.style.webkitMaskImage = m;
        a.style.maskImage = m;
      }
    });
  }
  requestAnimationFrame(frame);
})();
