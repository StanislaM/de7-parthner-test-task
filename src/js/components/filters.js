export default class Filters {
  constructor(categories, dataTable, root) {
    this.categories = categories;
    this.dataTable = dataTable;
    this.root = root;
  }

  hydrateFilters = () => {
    const resetButton = document.querySelector("#reset-filters");
    const filtersSelect = document.querySelector("#categories");

    resetButton.addEventListener("click", () => {
      filtersSelect.value = "all";
      this.dataTable.setFilters(null);
      // Rerender
      this.root.removeChild(
        document.querySelector("#data-table").parentElement.parentElement,
      );
      this.root.appendChild(this.dataTable.render());
    });

    filtersSelect.addEventListener("change", (e) => {
      this.dataTable.setFilters(
        e.currentTarget.value === "all"
          ? null
          : { CategoryName: e.currentTarget.value },
      );
      // Rerender
      this.root.removeChild(
        document.querySelector("#data-table").parentElement.parentElement,
      );
      this.root.appendChild(this.dataTable.render());
    });
  };

  render = () => {
    const el = document.createElement("section");
    el.className = "section filters";
    el.innerHTML = `
      <div class="container">
        <div class="filters__wrapper">
          <!-- Seacrhbar -->
          <div class="filters__item">
            <span class="filters__title">Пошук за назвою</span>
            <div class="filters__searchbar">
              <img src="./src/assets/icons/search.svg" alt="search" />
              <input
                placeholder="Напр. chai або queso"
                class="input"
                type="text"
                name="seacrh"
                id="seacrh"
              />
            </div>
          </div>

          <!-- Categories -->
          <div class="filters__item">
            <span class="filters__title">Категорія</span>
            <div class="filters__categories">
              <select id="categories" class="select">
                <option value="all">Усі категорії</option>
                ${this.categories.map(
                  (category) => `
                  <option value="${category.CategoryName}">${category.CategoryName}</option>
                `,
                )}

              </select>
            </div>
          </div>

          <!-- Reset filters -->
          <button
            class="button button_outline filters__button"
            id="reset-filters"
          >
            Скинути
          </button>
        </div>
      </div>
    `;
    return el;
  };
}
