/**
 * Scroll Suave e Animações
 * Gerencia animações ao rolar a página
 */

class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };
    this.init();
  }

  init() {
    this.createObserver();
    this.handleSmoothScroll();
  }

  createObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in");
          observer.unobserve(entry.target);
        }
      });
    }, this.observerOptions);

    // Observa todos os elementos com classe "fade-in-on-scroll"
    document.querySelectorAll(".fade-in-on-scroll").forEach((element) => {
      observer.observe(element);
    });
  }

  handleSmoothScroll() {
    // Navegadores modernos já têm scroll-behavior: smooth no CSS
    // Este método é para fallback em navegadores antigos
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (href !== "#") {
          // Deixa o navegador fazer o scroll suave natively
          // Se precisar de suporte a navegadores antigos, use polyfill
        }
      });
    });
  }
}

// Inicializa quando o DOM está carregado
document.addEventListener("DOMContentLoaded", () => {
  new ScrollAnimations();
});
