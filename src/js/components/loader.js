export default class Loader {
  render = () => {
    const el = document.createElement("div");
    el.className = "loader";
    el.innerHTML = `
      <div class="loader__status">
        <img src="src/assets/icons/loader.svg" alt="loading" class="animate-spin">
        <span>Завантажуємо товари з Northwind…</span>
      </div>

      <div class="loader__skeletons">
        <div class="skeleton"></div>
        <div class="skeleton skeleton_xl"></div>
        <div class="skeleton"></div>
        <div class="skeleton skeleton_xl"></div>
        <div class="skeleton"></div>
        <div class="skeleton skeleton_sm"></div>
        <div class="skeleton"></div>
        <div class="skeleton"></div>
        <div class="skeleton skeleton_xl"></div>
        <div class="skeleton"></div>
        <div class="skeleton skeleton_xl"></div>
        <div class="skeleton"></div>
        <div class="skeleton skeleton_sm"></div>
        <div class="skeleton"></div>
        <div class="skeleton"></div>
        <div class="skeleton skeleton_xl"></div>
        <div class="skeleton"></div>
        <div class="skeleton skeleton_xl"></div>
        <div class="skeleton"></div>
        <div class="skeleton skeleton_sm"></div>
        <div class="skeleton"></div>
      </div>
    `;
    return el;
  };
}
