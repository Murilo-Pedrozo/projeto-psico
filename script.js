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

    const numeroWhatsApp = "5519999440911";
    let texto =`Olá, Julia! Gostaria de saber mais sobre a psicoterapia.
      *Nome:* ${nome}
      *WhatsApp:* ${telefone}`;

    if (email) {
      texto += `*E-mail:* ${email}`;
    }
    if (modalidade) {
      texto += `*Modalidade:* ${modalidade}`;
    }

    if (horario) {
      texto += `*Melhor período para contato:* ${horario}`;
    }

    if (mensagem) {
      texto += `*Mensagem:*${mensagem}`;
    }

    const textoCodificado = encodeURIComponent(texto);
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
      value = value.replace(/^(\d{2})(\d)/g,"($1) $2");

      value =value.replace(/(\d{4})(\d)/,"$1-$2");

    } else {
      value =value.replace(/^(\d{2})(\d)/g,"($1) $2");

      value =value.replace(/(\d{5})(\d)/,"$1-$2");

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
  const currentYear =new Date().getFullYear();
  footerYear.innerHTML = `© ${currentYear} Julia Bomfim. Todos os direitos reservados.`;

}