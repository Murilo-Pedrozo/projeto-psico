document.documentElement.classList.add("js");

/* =========================================================
   MENU MOBILE
========================================================= */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    if (navMenu.classList.contains("active")) {
      icon.classList.remove("ri-menu-line");
      icon.classList.add("ri-close-line");
    } else {
      icon.classList.remove("ri-close-line");
      icon.classList.add("ri-menu-line");
    }
  });

  const navLinks = navMenu.querySelectorAll("a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      const icon = menuToggle.querySelector("i");
      icon.classList.remove("ri-close-line");
      icon.classList.add("ri-menu-line");
    });
  });
}


/* =========================================================
   HEADER AO ROLAR
========================================================= */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


/* =========================================================
   FAQ ACCORDION
========================================================= */

const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");
    faqItems.forEach(otherItem => {
      otherItem.classList.remove("active");
      const otherAnswer =
        otherItem.querySelector(".faq-answer");
      otherAnswer.style.maxHeight = null;
    });

    if (!isActive) {
      item.classList.add("active");
      answer.style.maxHeight =
        answer.scrollHeight + "px";

    }
  });
});

/* =========================================================
   ANIMAÇÃO AO ENTRAR NA TELA
========================================================= */

const revealElements =
  document.querySelectorAll(".reveal");

const observer =
  new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

revealElements.forEach(element => {
  observer.observe(element);
});


/* =========================================================
   FORMULÁRIO → WHATSAPP
========================================================= */

const whatsappForm = document.getElementById("whatsappForm");

if (whatsappForm) {

  whatsappForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const email = document.getElementById("email").value.trim();
    const modalidade = document.getElementById("modalidade").value;
    const horario = document.getElementById("horario").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !telefone) {
      alert("Por favor, preencha seu nome e WhatsApp.");
      return;
    }

    const numeroWhatsApp = "5519986102330"; // CONFIRMAR o número correto

    const linhas = [
      "Olá, Julia! Gostaria de saber mais sobre a psicoterapia.",
      "",
      `*Nome:* ${nome}`,
      `*WhatsApp:* ${telefone}`
    ];
    if (email) linhas.push(`*E-mail:* ${email}`);
    if (modalidade) linhas.push(`*Modalidade:* ${modalidade}`);
    if (horario) linhas.push(`*Melhor período para contato:* ${horario}`);
    if (mensagem) linhas.push("", `*Mensagem:* ${mensagem}`);

    const textoCodificado = encodeURIComponent(linhas.join("\n"));
    const url = `https://wa.me/${numeroWhatsApp}?text=${textoCodificado}`;
    window.open(url, "_blank");
    whatsappForm.reset();
  });
}


/* =========================================================
   MÁSCARA DE TELEFONE
======================================================== */
const telefoneInput =
  document.getElementById("telefone");

if (telefoneInput) {
  telefoneInput.addEventListener("input", function () {
    let value = this.value.replace(/\D/g, "");

    if (value.length > 11) {
      value = value.substring(0, 11);
    }

    if (value.length <= 10) {
      value = value.replace(/^(\d{2})(\d)/g, "($1) $2");

      value = value.replace(/(\d{4})(\d)/, "$1-$2");

    } else {
      value = value.replace(/^(\d{2})(\d)/g, "($1) $2");

      value = value.replace(/(\d{5})(\d)/, "$1-$2");

    }

    this.value = value;

  });

}


/* =========================================================
   ANO AUTOMÁTICO NO FOOTER
========================================================= */

const footerYear =
  document.querySelector(".footer-bottom p");

if (footerYear) {
  const currentYear = new Date().getFullYear();
  footerYear.innerHTML = `© ${currentYear} Julia Bomfim. Todos os direitos reservados.`;

}

/* =========================================================
   CLIMA: "Como você está chegando hoje?"
========================================================= */
(function () {
  const painel = document.getElementById("climaPainel");
  if (!painel) return;

  const dados = {
    ansiedade: {
      titulo: "Quando a mente não desacelera",
      texto: "Pensamentos acelerados e preocupação constante podem deixar o corpo em alerta o tempo todo. Na TCC, olhamos juntos para esses pensamentos e construímos formas práticas de lidar com eles.",
      itens: ["Entender o que dispara a preocupação", "Treinar novas respostas aos pensamentos", "Recuperar a sensação de pausa"],
      msg: "Tenho sentido ansiedade, com pensamentos acelerados. Gostaria de conversar sobre isso."
    },
    esgotamento: {
      titulo: "Quando o cansaço vai além do corpo",
      texto: "A sobrecarga emocional costuma aparecer aos poucos. A terapia ajuda a reconhecer os sinais, rever exigências e reconstruir uma rotina que sustente você.",
      itens: ["Identificar os sinais de sobrecarga", "Rever o que está pesando demais", "Construir pausas possíveis no seu dia"],
      msg: "Estou me sentindo esgotado(a) emocionalmente. Gostaria de conversar sobre isso."
    },
    rotina: {
      titulo: "Quando os dias escapam do seu controle",
      texto: "Organizar hábitos e prioridades pode ser difícil quando a cabeça está cheia. Trabalhamos mudanças pequenas, realistas e que cabem na sua vida.",
      itens: ["Mapear o que consome sua energia", "Definir prioridades claras", "Criar hábitos sustentáveis"],
      msg: "Estou com dificuldade para organizar minha rotina e meus hábitos. Gostaria de conversar sobre isso."
    },
    autoestima: {
      titulo: "Quando a cobrança fala mais alto",
      texto: "A autocrítica excessiva e a insegurança podem esconder o seu valor. Na terapia, você aprende a reconhecer essas vozes e a construir uma relação mais gentil consigo.",
      itens: ["Identificar pensamentos de autocrítica", "Questionar exigências irreais", "Fortalecer a confiança em si"],
      msg: "Tenho me cobrado demais e me sentido inseguro(a). Gostaria de conversar sobre isso."
    },
    limites: {
      titulo: "Quando dizer não parece difícil",
      texto: "Colocar as próprias necessidades em primeiro plano é uma habilidade que se aprende. Praticamos formas de comunicar limites sem culpa e sem romper vínculos.",
      itens: ["Entender de onde vem a dificuldade", "Treinar formas de dizer não", "Lidar com a culpa que aparece depois"],
      msg: "Tenho dificuldade em dizer não e colocar limites. Gostaria de conversar sobre isso."
    },
    autoconhecimento: {
      titulo: "Quando você quer se entender melhor",
      texto: "Nem toda procura por terapia começa com uma crise. Muita gente chega só querendo compreender melhor os próprios sentimentos, pensamentos e comportamentos.",
      itens: ["Observar seus padrões com curiosidade", "Dar nome ao que você sente", "Direcionar suas escolhas com mais clareza"],
      msg: "Quero me entender melhor e iniciar um processo de autoconhecimento. Gostaria de conversar."
    }
  };

  const chips = document.querySelectorAll(".clima-chip");
  const conteudo = document.getElementById("climaConteudo");
  const titulo = document.getElementById("climaTitulo");
  const texto = document.getElementById("climaTexto");
  const lista = document.getElementById("climaLista");
  const cta = document.getElementById("climaCta");
  let atual = null;

  function mostrar(estado) {
    atual = estado;
    chips.forEach((c) => c.setAttribute("aria-pressed", c.dataset.estado === estado));
    conteudo.classList.add("troca");
    setTimeout(() => {
      const d = dados[estado];
      painel.dataset.estado = estado;
      titulo.textContent = d.titulo;
      texto.textContent = d.texto;
      lista.innerHTML = d.itens.map((i) => "<li>" + i + "</li>").join("");
      cta.hidden = false;
      conteudo.classList.remove("troca");
    }, 220);
  }

  chips.forEach((c) => c.addEventListener("click", () => mostrar(c.dataset.estado)));

  // Leva o que a pessoa escolheu para o formulário de contato
  cta.addEventListener("click", () => {
    const campo = document.getElementById("mensagem");
    if (campo && atual && !campo.value.trim()) campo.value = dados[atual].msg;
  });
})();


/* =========================================================
   TRILHA: linha que preenche conforme a rolagem
========================================================= */
(function () {
  const trilha = document.getElementById("trilha");
  if (!trilha) return;
  const passos = trilha.querySelectorAll(".trilha-passo");
  let ticking = false;

  function atualizar() {
    const r = trilha.getBoundingClientRect();
    const meio = window.innerHeight * 0.55;
    const p = Math.min(1, Math.max(0, (meio - r.top) / r.height));
    trilha.style.setProperty("--p", p.toFixed(3));
    passos.forEach((s) => {
      const no = s.querySelector(".trilha-no").getBoundingClientRect();
      s.classList.toggle("ativo", no.top + no.height / 2 < meio);
    });
    ticking = false;
  }
  function pedir() { if (!ticking) { ticking = true; requestAnimationFrame(atualizar); } }

  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  atualizar();
})();


/* =========================================================
   CHAT: FAQ em formato de conversa
========================================================= */
(function () {
  const msgs = document.getElementById("chatMsgs");
  const opcoes = document.getElementById("chatOpcoes");
  const respostas = document.getElementById("chatRespostas");
  if (!msgs || !opcoes || !respostas) return;

  let restantes = opcoes.querySelectorAll(".chat-opcao").length;

  function bolha(classe, html) {
    const el = document.createElement("div");
    el.className = "bolha " + classe;
    el.innerHTML = html;
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
    return el;
  }

  opcoes.querySelectorAll(".chat-opcao").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = btn.dataset.i;
      const resposta = respostas.querySelector('[data-i="' + i + '"]').textContent;
      btn.hidden = true;
      restantes--;
      bolha("bolha-voce", btn.textContent);

      const digitando = bolha("bolha-julia bolha-digitando", "<i></i><i></i><i></i>");
      setTimeout(() => {
        digitando.remove();
        const b = bolha("bolha-julia", "");
        b.textContent = resposta;
        if (restantes === 0) {
          const fim = bolha("bolha-julia", "Ficou com mais alguma dúvida? Vamos conversar.<br>");
          fim.insertAdjacentHTML("beforeend", '<a href="#contatos" class="btn btn-primary chat-cta">FALAR COM A JULIA</a>');
          msgs.scrollTop = msgs.scrollHeight;
        }
      }, 900);
    });
  });
})();

/* =========================================================
   LENTE: revelação com o mouse / toque  (cole no FINAL do script.js)
   A luz acompanha o mouse com suavidade, fica um tempo onde o mouse
   parou e só depois volta a passear sozinha, deslizando devagar.
========================================================= */
(function () {
  const painel = document.getElementById("lentePainel");
  if (!painel) return;

  const pares = Array.from(painel.querySelectorAll(".par"));
  const botao = document.getElementById("lenteTudo");
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ESPERA = 3200; // ms que a luz fica parada depois que o mouse sai
  let visivel = false, mouse = false, raf = 0;
  let ultimo = 0;                       // última vez que houve mouse/toque
  let px = null, py = null;             // posição atual da luz (suavizada)
  let alvoX = 0, alvoY = 0;             // para onde ela está indo
  const t0 = performance.now();

  function posicionar(x, y) {
    const pr = painel.getBoundingClientRect();
    pares.forEach((par) => {
      const r = par.getBoundingClientRect();
      par.style.setProperty("--mx", x + pr.left - r.left + "px");
      par.style.setProperty("--my", y + pr.top - r.top + "px");
    });
    painel.style.setProperty("--ax", x + "px");
    painel.style.setProperty("--ay", y + "px");
  }

  function doEvento(e) {
    const pr = painel.getBoundingClientRect();
    mouse = true;
    ultimo = performance.now();
    alvoX = e.clientX - pr.left;
    alvoY = e.clientY - pr.top;
    if (px === null) { px = alvoX; py = alvoY; }
    painel.classList.add("ativo");
    if (!raf && visivel) raf = requestAnimationFrame(loop);
  }

  function soltar() {
    mouse = false;
    ultimo = performance.now();
  }

  painel.addEventListener("pointerenter", doEvento);
  painel.addEventListener("pointermove", doEvento);
  painel.addEventListener("pointerdown", doEvento);
  painel.addEventListener("pointerleave", soltar);
  painel.addEventListener("pointerup", soltar);
  painel.addEventListener("pointercancel", soltar);

  function loop(agora) {
    if (!visivel) { raf = 0; return; }

    const w = painel.clientWidth, h = painel.clientHeight;
    const parado = agora - ultimo > ESPERA;
    const tudo = painel.classList.contains("tudo");

    if (!mouse && parado && !tudo) {
      if (reduz) {
        painel.classList.remove("ativo");        // some devagar (transição do CSS)
      } else {
        const t = agora - t0;                    // volta a passear
        alvoX = w * (0.5 + 0.36 * Math.sin(t / 1700));
        alvoY = h * (0.5 + 0.38 * Math.sin(t / 1100 + 1));
        painel.classList.add("ativo");
      }
    }

    if (px === null) { px = w * 0.5; py = h * 0.5; alvoX = px; alvoY = py; }

    // com o mouse a luz segue de perto; sozinha, ela desliza devagar
    const k = mouse ? 0.16 : 0.045;
    px += (alvoX - px) * k;
    py += (alvoY - py) * k;
    posicionar(px, py);

    raf = requestAnimationFrame(loop);
  }

  new IntersectionObserver((entradas) => {
    visivel = entradas[0].isIntersecting;
    if (visivel && !raf) raf = requestAnimationFrame(loop);
    if (!visivel) painel.classList.remove("ativo");
  }, { threshold: 0.2 }).observe(painel);

  if (botao) {
    botao.addEventListener("click", () => {
      const on = painel.classList.toggle("tudo");
      botao.setAttribute("aria-pressed", on);
      botao.querySelector("span").textContent = on
        ? "Voltar a esconder"
        : "Revelar todos os outros olhares";
    });
  }
})();


/* =========================================================
   CARDS 3D: inclinam e brilham com o mouse (só com mouse)
========================================================= */
(function () {
  if (!window.matchMedia("(hover: hover)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll(".modalidade-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;   // 0..1
      const y = (e.clientY - r.top) / r.height;   // 0..1
      card.style.transform =
        "perspective(900px) rotateX(" + ((0.5 - y) * 10) + "deg) rotateY(" + ((x - 0.5) * 12) + "deg) translateY(-8px)";
      card.style.setProperty("--gx", x * 100 + "%");
      card.style.setProperty("--gy", y * 100 + "%");
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
})();


/* =========================================================
   HERO: parallax suave + luz que segue o mouse
========================================================= */
(function () {
  const hero = document.querySelector(".hero");
  if (!hero || !window.matchMedia("(hover: hover)").matches) return;

  hero.insertAdjacentHTML("beforeend", '<div class="hero-luz" aria-hidden="true"></div>');

  let alvoX = 0, alvoY = 0, x = 0, y = 0, rodando = false;

  function passo() {
    x += (alvoX - x) * 0.08;
    y += (alvoY - y) * 0.08;
    hero.style.setProperty("--px", x.toFixed(3));
    hero.style.setProperty("--py", y.toFixed(3));
    if (Math.abs(alvoX - x) > 0.001 || Math.abs(alvoY - y) > 0.001) requestAnimationFrame(passo);
    else rodando = false;
  }
  function iniciar() { if (!rodando) { rodando = true; requestAnimationFrame(passo); } }

  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    alvoX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    alvoY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    hero.style.setProperty("--lx", e.clientX - r.left + "px");
    hero.style.setProperty("--ly", e.clientY - r.top + "px");
    iniciar();
  });
  hero.addEventListener("pointerleave", () => { alvoX = 0; alvoY = 0; iniciar(); });
})();

/* =========================================================
   JORNADA: seção fixa com o cérebro que floresce (cole no FINAL do script.js)
========================================================= */
(function () {
  const jornada = document.getElementById("jornada");
  const arte = document.getElementById("jornadaArte");
  const heroSvg = document.querySelector(".hero-brain");
  if (!jornada || !arte || !heroSvg) return;

  const passos = Array.from(jornada.querySelectorAll(".jornada-passo"));
  const pontos = Array.from(jornada.querySelectorAll(".jornada-pontos button"));
  const num = document.getElementById("jNum");

  /* 1) Copia o desenho do hero e prepara para ser desenhado pela rolagem */
  const svg = heroSvg.cloneNode(true);
  svg.classList.remove("hero-brain");
  svg.removeAttribute("style");
  svg.querySelectorAll("[class]").forEach((el) => {
    el.setAttribute("class", el.getAttribute("class").replace(/\bcb-/g, "jb-"));
  });
  svg.querySelectorAll(".jb-pulsos").forEach((g) => g.remove());

  const grupos = [
    { el: svg.querySelector(".jb-cerebro"), v: "--gb" }
  ];
  svg.querySelectorAll(".jb-flor").forEach((el, i) => grupos.push({ el: el, v: "--g" + (i + 1) }));

  grupos.forEach((g) => {
    if (!g.el) return;
    g.el.style.cssText = "--g: var(" + g.v + ")";
    const paths = Array.from(g.el.querySelectorAll(".jb-linhas path"));
    const ds = paths.map((p) => parseFloat((p.getAttribute("style") || "").replace(/[^\d.]/g, "")) || 0);
    const min = Math.min.apply(null, ds), max = Math.max.apply(null, ds);
    paths.forEach((p, i) => {
      p.setAttribute("style", "--dn:" + ((ds[i] - min) / (max - min || 1)).toFixed(3));
    });
  });
  arte.appendChild(svg);

  /* 2) Rolagem -> progresso (0 a 1) */
  const total = passos.length;
  let atual = -1, ticking = false;
  const clamp = (v) => Math.min(1, Math.max(0, v));

  function ir(i) {
    if (i === atual) return;
    atual = i;
    passos.forEach((p, k) => p.classList.toggle("ativo", k === i));
    pontos.forEach((b, k) => b.classList.toggle("ativo", k === i));
    if (num) num.textContent = "0" + (i + 1);
  }

  function atualizar() {
    ticking = false;
    const r = jornada.getBoundingClientRect();
    const alcance = r.height - window.innerHeight;
    const p = alcance > 0 ? clamp(-r.top / alcance) : 0;

    jornada.style.setProperty("--p", p.toFixed(3));
    svg.style.setProperty("--gb", clamp(p / 0.32).toFixed(3));
    svg.style.setProperty("--g1", clamp((p - 0.26) / 0.22).toFixed(3));
    svg.style.setProperty("--g2", clamp((p - 0.46) / 0.22).toFixed(3));
    svg.style.setProperty("--g3", clamp((p - 0.66) / 0.22).toFixed(3));
    arte.style.setProperty("--p", p.toFixed(3));

    ir(Math.min(total - 1, Math.floor(p * total)));
  }

  function pedir() { if (!ticking) { ticking = true; requestAnimationFrame(atualizar); } }
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  atualizar();

  /* 3) Clicar numa bolinha rola até aquela etapa */
  pontos.forEach((b) => {
    b.addEventListener("click", () => {
      const i = Number(b.dataset.i);
      const topo = jornada.getBoundingClientRect().top + window.scrollY;
      const alcance = jornada.offsetHeight - window.innerHeight;
      window.scrollTo({ top: topo + alcance * ((i + 0.5) / total), behavior: "smooth" });
    });
  });
})();
