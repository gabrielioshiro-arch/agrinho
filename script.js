document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================
  // 1. EFEITO SCROLL REVEAL (Aparecer ao rolar)
  // ==========================================
  const revealElements = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      // Se o elemento estiver visível na tela, ativa a classe CSS
      if (elementTop < windowHeight - 50) {
        element.classList.add("active");
        
        // Se for um contador dentro do elemento ativo, inicia a contagem
        if(element.querySelector('.counter')) {
          animateCounter(element.querySelector('.counter'));
        }
      }
    });
  };

  // ==========================================
  // 2. CONTADOR ANIMADO (Efeito de números subindo)
  // ==========================================
  const animateCounter = (counter) => {
    if (counter.classList.contains('counted')) return; // Evita repetir a animação
    counter.classList.add('counted');

    const target = +counter.getAttribute("data-target");
    const speed = 40; // Quanto menor, mais rápido
    const increment = target / speed;

    const updateCount = () => {
      const current = +counter.innerText;
      if (current < target) {
        counter.innerText = Math.ceil(current + increment);
        setTimeout(updateCount, 25);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  };

  // ==========================================
  // 3. ALTERNADOR DE TEMA (Dark / Light Mode)
  // ==========================================
  const themeToggle = document.getElementById("theme-toggle");
  
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    
    // Altera o emoji do botão dinamicamente
    if (document.body.classList.contains("dark-mode")) {
      themeToggle.innerText = "☀️";
    } else {
      themeToggle.innerText = "🌙";
    }
  });

  // Inicializa as funções ao carregar a página e ao rolar
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Executa uma vez para mostrar o que já está no topo (Hero)
});