/**
 * Navegação Mobile
 * Gerencia o menu hamburger e navegação responsiva
 */

class MobileNavigation {
  constructor() {
    this.menuToggle = document.getElementById("menu-toggle");
    this.navbar = document.querySelector(".navbar");
    this.navLinks = document.querySelectorAll(".navbar a");
    this.init();
  }

  init() {
    if (this.menuToggle && this.navbar) {
      this.attachEventListeners();
    }
  }

  attachEventListeners() {
    // Abre/fecha o menu
    this.menuToggle.addEventListener("click", () => this.toggleMenu());

    // Fecha o menu ao clicar em um link
    this.navLinks.forEach((link) => {
      link.addEventListener("click", () => this.closeMenu());
    });

    // Fecha o menu ao clicar fora
    document.addEventListener("click", (e) => {
      if (
        !this.navbar.contains(e.target) &&
        !this.menuToggle.contains(e.target)
      ) {
        this.closeMenu();
      }
    });
  }

  toggleMenu() {
    this.navbar.classList.toggle("active");
    this.updateMenuState();
  }

  closeMenu() {
    this.navbar.classList.remove("active");
    this.updateMenuState();
  }

  updateMenuState() {
    const isOpen = this.navbar.classList.contains("active");
    this.menuToggle.setAttribute("aria-expanded", isOpen);
  }
}

// Inicializa quando o DOM está carregado
document.addEventListener("DOMContentLoaded", () => {
  new MobileNavigation();
});
