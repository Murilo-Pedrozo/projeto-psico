// 1. FUNCIONALIDADE DO ACCORDION (FAQ)
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const faqItem = button.parentElement;
    const answer = faqItem.querySelector('.faq-answer');

    // Se já está aberto, fecha
    if (faqItem.classList.contains('active')) {
      faqItem.classList.remove('active');
      answer.style.maxHeight = null;
    } else {
      // Fecha todos os outros antes de abrir o novo
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Abre o item clicado
      faqItem.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// 2. ENVIO DO FORMULÁRIO DE CONTATO DIRETO PARA O WHATSAPP
document.getElementById('whatsappForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const telefone = document.getElementById('telefone').value;
  const email = document.getElementById('email').value;
  const modalidade = document.getElementById('modalidade').value;
  const mensagem = document.getElementById('mensagem').value;

  const texto = `Olá, Julia! Vim através do seu site.\n\n` +
    `*Nome:* ${nome}\n` +
    `*Celular:* ${telefone}\n` +
    `*E-mail:* ${email || 'Não informado'}\n` +
    `*Modalidade:* ${modalidade}\n` +
    `*Mensagem:* ${mensagem || 'Gostaria de agendar uma consulta.'}`;

  // Número de destino (seu WhatsApp)
  const numeroWhatsApp = '5519981131713';

  // Abre o WhatsApp
  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
});