export default class ErrorCard {
  constructor(errorMessage) {
    this.errorMessage = errorMessage;
  }

  render = () => {
    const el = document.createElement("div");
    el.className = "error-card";
    el.innerHTML = `
      <div class="error-card__icon">
          <img src="./src/assets/icons/warning.svg" alt="error" />
      </div>

      <span class="error-card__title">Не вдалося завантажити дані</span>
      <p class="error-card__description">
        ${this.errorMessage}
      </p>

      <button class="button button_secondary error-card__button" id="reload-button">
        Спробувати знову
      </button>
    `;
    return el;
  };
}
