export default class Filters {
  constructor(categories, dataTable, remains, root, error) {
    this.categories = categories;
    this.dataTable = dataTable;
    this.remains = remains;
    this.root = root;
    this.error = error;
  }

  hydrateFilters = () => {
    // Get elements
    const resetButton = document.querySelector("#reset-filters");
    const filtersSelect = document.querySelector("#categories");
    const seacrhBar = document.querySelector("#search");

    // Hydrate reset button
    resetButton.addEventListener("click", () => {
      // Remove filters
      if (filtersSelect) {
        filtersSelect.value = "all";
      }
      seacrhBar.value = "";
      this.dataTable.setFilters(null);
      this.dataTable.resetSorting();
      // Update stats
      this.remains.calcStats(this.dataTable.products);
      // Rerender
      this.root.querySelector("#remains").replaceWith(this.remains.render());
      this.root
        .querySelector("#data-table")
        .replaceWith(this.dataTable.render());
    });

    if (filtersSelect) {
      // Hydrate category select
      filtersSelect.addEventListener("change", (e) => {
        // Apply filters
        this.dataTable.setFilters(
          e.currentTarget.value === "all"
            ? { ...this.dataTable.filters, CategoryName: null }
            : {
                ...this.dataTable.filters,
                CategoryName: e.currentTarget.value,
              },
        );
        // Update stats
        this.remains.calcStats(this.dataTable.filterProducts());
        // Rerender
        this.root.querySelector("#remains").replaceWith(this.remains.render());
        this.root
          .querySelector("#data-table")
          .replaceWith(this.dataTable.render());
      });
    }

    // Hydrate search
    seacrhBar.addEventListener("input", (e) => {
      // Apply filters
      this.dataTable.setFilters(
        e.currentTarget.value.trim() === ""
          ? { ...this.dataTable.filters, ProductName: null }
          : {
              ...this.dataTable.filters,
              ProductName: e.currentTarget.value.trim(),
            },
      );
      // Update stats
      this.remains.calcStats(this.dataTable.filterProducts());
      // Rerender
      this.root.querySelector("#remains").replaceWith(this.remains.render());
      this.root
        .querySelector("#data-table")
        .replaceWith(this.dataTable.render());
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
                name="search"
                id="search"
              />
            </div>
          </div>

          ${
            !this.error
              ? `
              <!-- Categories -->
              <div class="filters__item">
                <span class="filters__title">Категорія</span>
                <div class="filters__categories">
                  <select id="categories" class="select">
                    <option value="all">Усі категорії</option>
                    ${this.categories
                      .map(
                        (category) => `
                      <option value="${category.CategoryName}">${category.CategoryName}</option>
                    `,
                      )
                      .join("")}

                  </select>
                </div>
              </div>
            `
              : `
              <div class="filters__error">Не вдалось завантажити категорії</div>
            `
          }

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
