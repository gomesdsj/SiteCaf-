/**
 * Main.js - Arquivo Principal
 * Importa e inicializa todos os módulos
 */

// Importar módulos (em produção, considere usar módulos ES6)
// import { MobileNavigation } from './navigation.js';
// import { ScrollAnimations } from './animations.js';
// import { FormValidator } from './form-validator.js';

/**
 * Inicialização Global
 * Executa quando o documento está pronto
 */
document.addEventListener("DOMContentLoaded", () => {
  console.log("Aplicação iniciada com sucesso!");

  // Iniciar navegação mobile
  if (document.getElementById("menu-toggle")) {
    console.log("Menu mobile detectado");
  }

  // Detectar formulários
  const forms = document.querySelectorAll("form");
  if (forms.length > 0) {
    console.log(`${forms.length} formulário(s) detectado(s)`);
  }

  // Iniciar animações de scroll
  observeScrollElements();
});

/**
 * Observer para elementos que aparecem ao scroll
 */
function observeScrollElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll(".fade-in-on-scroll").forEach((el) => {
    observer.observe(el);
  });
}

/**
 * Função para log de erros global
 */
window.addEventListener("error", (event) => {
  console.error("Erro capturado:", event.error);
});

/**
 * Função para promises rejeitadas não capturadas
 */
window.addEventListener("unhandledrejection", (event) => {
  console.error("Promise rejeitada:", event.reason);
});
