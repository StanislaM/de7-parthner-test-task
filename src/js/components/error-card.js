export default class ErrorCard {
  render = () => {
    const el = document.createElement("div");
    el.className = "error-card";
    el.innerHTML = `
      <div class="error-card__icon">
          <img src="./src/assets/icons/warning.svg" alt="error" />
      </div>

      <span class="error-card__title">Не вдалося завантажити дані</span>
      <p class="error-card__description">
        Сервіс Northwind не відповів. Перевірте підключення до інтернету й
        спробуйте ще раз.
      </p>

      <button class="button button_secondary error-card__button">
        Спробувати знову
      </button>
    `;
    return el;
  };
}
