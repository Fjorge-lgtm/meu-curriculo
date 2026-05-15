/* ============================================================
   SWISS DESIGN RESUME — main.js
   Funcionalidades: fade-in, animação de barras, imprimir PDF
   ============================================================ */

/* --- 1. FADE-IN AO CARREGAR -------------------------------- */
document.addEventListener('DOMContentLoaded', () => {

  // Aguarda 1 frame para garantir que o CSS já foi aplicado
  requestAnimationFrame(() => {
    const wrapper = document.querySelector('.resume-wrapper');
    if (wrapper) {
      // Pequeno delay para a animação ser perceptível
      setTimeout(() => wrapper.classList.add('visible'), 80);
    }
  });

  /* --- 2. ANIMAÇÃO DAS BARRAS DE SKILL (Intersection Observer) */
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Pequeno delay escalonado por índice
            const index = [...skillBars].indexOf(entry.target);
            setTimeout(() => {
              entry.target.classList.add('animated');
            }, index * 80);
            observer.unobserve(entry.target); // anima apenas uma vez
          }
        });
      },
      { threshold: 0.2 }
    );

    skillBars.forEach((bar) => observer.observe(bar));

  } else {
    // Fallback: navegadores antigos — anima de imediato
    skillBars.forEach((bar) => bar.classList.add('animated'));
  }

  /* --- 3. BOTÃO IMPRIMIR / SALVAR PDF ---------------------- */
  const printBtn = document.getElementById('btnPrint');

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      // Garante que as barras apareçam preenchidas no PDF
      skillBars.forEach((bar) => bar.classList.add('animated'));

      // Aguarda a transição concluir antes de abrir o diálogo de impressão
      setTimeout(() => {
        window.print();
      }, 300);
    });
  }

  /* --- 4. UPLOAD DE FOTO DE PERFIL ----------------------------- */
  const photoInput     = document.getElementById('photoInput');
  const photoImg       = document.getElementById('profilePhoto');
  const photoHolder    = document.getElementById('photoPlaceholder');
  const photoWrap      = document.getElementById('photoWrap');
  const photoLabel     = document.getElementById('photoLabel');
  const photoRemoveBtn = document.getElementById('photoRemoveBtn');

  // Clique no círculo ou Enter/Space (acessibilidade) abre o seletor
  if (photoWrap) {
    photoWrap.addEventListener('click', () => photoInput?.click());
    photoWrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        photoInput?.click();
      }
    });
  }

  // Ao selecionar um arquivo do dispositivo
  if (photoInput) {
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file || !file.type.startsWith('image/')) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        // Exibe a imagem
        photoImg.src = ev.target.result;
        photoImg.style.display = 'block';

        // Oculta placeholder, atualiza estados
        photoHolder.style.display   = 'none';
        photoWrap.classList.add('has-photo');

        // Atualiza label e mostra botão remover
        if (photoLabel)     photoLabel.textContent   = 'Clique para trocar';
        if (photoRemoveBtn) photoRemoveBtn.style.display = 'inline';
      };
      reader.readAsDataURL(file);
    });
  }

  // Botão remover foto
  if (photoRemoveBtn) {
    photoRemoveBtn.addEventListener('click', () => {
      photoImg.src           = '';
      photoImg.style.display = 'none';
      photoHolder.style.display = '';
      photoWrap.classList.remove('has-photo');
      if (photoLabel)  photoLabel.textContent      = 'Clique para enviar';
      photoRemoveBtn.style.display = 'none';
      if (photoInput)  photoInput.value            = ''; // limpa seleção
    });
  }

});