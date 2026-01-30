/**
 * Validação de Formulários
 * Gerencia validação de inputs em login e cadastro
 */

class FormValidator {
  constructor(formSelector) {
    this.form = document.querySelector(formSelector);
    this.inputs = this.form?.querySelectorAll("input") || [];
    this.init();
  }

  init() {
    if (this.form) {
      this.attachEventListeners();
      this.attachSubmitListener();
    }
  }

  attachEventListeners() {
    this.inputs.forEach((input) => {
      input.addEventListener("blur", () => this.validateInput(input));
      input.addEventListener("input", () => this.clearError(input));
    });
  }

  attachSubmitListener() {
    this.form.addEventListener("submit", (e) => {
      if (!this.validateForm()) {
        e.preventDefault();
      }
    });
  }

  validateInput(input) {
    const value = input.value.trim();
    const type = input.type;

    // Validação básica
    if (!value && input.required) {
      this.showError(input, "Este campo é obrigatório");
      return false;
    }

    // Validação específica por tipo
    switch (type) {
      case "email":
        if (!this.isValidEmail(value)) {
          this.showError(input, "Email inválido");
          return false;
        }
        break;
      case "password":
        if (value.length < 6) {
          this.showError(input, "Senha deve ter no mínimo 6 caracteres");
          return false;
        }
        break;
      case "tel":
        if (!this.isValidPhone(value)) {
          this.showError(input, "Telefone inválido");
          return false;
        }
        break;
    }

    this.clearError(input);
    return true;
  }

  validateForm() {
    let isValid = true;
    this.inputs.forEach((input) => {
      if (!this.validateInput(input)) {
        isValid = false;
      }
    });
    return isValid;
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
  }

  showError(input, message) {
    this.clearError(input);
    input.classList.add("error");
    const errorElement = document.createElement("span");
    errorElement.className = "error-message";
    errorElement.textContent = message;
    input.parentElement.appendChild(errorElement);
  }

  clearError(input) {
    input.classList.remove("error");
    const errorMessage = input.parentElement.querySelector(".error-message");
    if (errorMessage) {
      errorMessage.remove();
    }
  }
}

// Inicializa validadores para formulários
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = new FormValidator("form");
  const cadastroForm = new FormValidator("form");
});
