export default class DataTable {
  constructor(products) {
    this.products = products;
    this.filters = null;
    // direction: "asc" | "desc" | null
    this.sorting = { field: null, direction: null };
  }

  filterProducts = () => {
    return this.products.filter((product) => {
      // Filtering
      for (let filter in this.filters) {
        // Skip if filter set to null
        if (this.filters[filter] === null) {
          continue;
        }

        // If filtering by product name
        if (filter === "ProductName") {
          if (
            !product.productName
              .toLowerCase()
              .includes(this.filters.ProductName.toLowerCase())
          ) {
            return false;
          }
        }
        // If no product name
        if (
          // Skip product name field
          filter !== "ProductName" &&
          // Transform field to match class field with response field
          product[filter.at(0).toLowerCase() + filter.slice(1)] !==
            this.filters[filter]
        ) {
          return false;
        }
      }

      return true;
    });
  };

  setFilters = (filters) => {
    this.filters = filters;
  };

  // Cycle: new field -> asc, asc -> desc, desc -> no sorting
  setSorting = (field) => {
    if (this.sorting.field !== field) {
      this.sorting = { field, direction: "asc" };
    } else if (this.sorting.direction === "asc") {
      this.sorting = { field, direction: "desc" };
    } else {
      this.sorting = { field: null, direction: null };
    }
  };

  resetSorting = () => {
    this.sorting = { field: null, direction: null };
  };

  // Direction for the button's data-direction attribute ("" if column isn't sorted)
  getSortDirection = (field) => {
    return this.sorting.field === field ? this.sorting.direction : "";
  };

  // Comparator for toSorted(); 0 keeps the original order (sort is stable)
  compareProducts = (a, b) => {
    const { field, direction } = this.sorting;
    if (!field) return 0;

    const diff = a[field] - b[field];
    return direction === "asc" ? diff : -diff;
  };

  // Table is re-created on every render, so listeners are attached to the new element
  hydrateSorting = (el) => {
    const sortButtons = el.querySelectorAll("[data-sort-field]");

    sortButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.setSorting(button.dataset.sortField);
        // Swap this table section for a freshly rendered (sorted) one
        el.replaceWith(this.render());
      });
    });
  };

  render = () => {
    const filteredProducts = this.filterProducts();
    const el = document.createElement("section");
    el.className = "section";
    el.id = "data-table";
    el.innerHTML = `
      <div class="container">
        <div class="table__scroll">
        <table class="table">
          <thead class="table__head">
            <tr>
              <th class="table__th">Назва</th>
              <th class="table__th">Категорія</th>
              <th class="table__th">Постачальник</th>
              <th class="table__th table__th_numeric table__th_sortable">
                <button
                  type="button"
                  class="table__sort"
                  data-sort-field="unitPrice"
                  data-direction="${this.getSortDirection("unitPrice")}"
                >
                  Ціна
                </button>
              </th>
              <th class="table__th table__th_numeric table__th_sortable">
                <button
                  type="button"
                  class="table__sort"
                  data-sort-field="unitsInStock"
                  data-direction="${this.getSortDirection("unitsInStock")}"
                >
                  Залишок
                </button>
              </th>
              <th class="table__th">Статус</th>
            </tr>
          </thead>
          <tbody class="table__body" id="table-body">
            ${
              filteredProducts.length === 0
                ? `
              <tr class="table__row">
                <td class="table__td" colspan="6">Нічого не знайдено</td>
              </tr>
            `
                : filteredProducts
                    .toSorted(this.compareProducts)
                    .map(
                      (product) => `
                        <tr class="table__row ${
                          product.discontinued
                            ? "table__row_off"
                            : product.needsReorder()
                              ? "table__row_reorder"
                              : ""
                        }">
                          <td class="table__td table__name">${product.productName}</td>
                          <td class="table__td">${product.categoryName}</td>
                          <td class="table__td">
                            ${product.supplierName}
                            <span class="table__subtext">${product.country}</span>
                          </td>
                          <td class="table__td table__td_numeric">$${product.unitPrice.toFixed(2)}</td>
                          <td class="table__td table__td_numeric">
                            <span class="table__stock">${product.unitsInStock}</span>
                            <span class="table__subtext">мін. ${product.reorderLevel}</span>
                          </td>
                          <td class="table__td">
                            <span class="status-chip ${
                              product.discontinued
                                ? "status-chip_off"
                                : product.needsReorder()
                                  ? "status-chip_reorder"
                                  : "status-chip_ok"
                            }">
                              ${
                                product.discontinued
                                  ? "Знято з продажу"
                                  : product.needsReorder()
                                    ? "Потребує дозамовлення"
                                    : "У наявності"
                              }
                            </span>
                          </td>
                        </tr>
                      `,
                    )
                    .join("")
            }
            
          </tbody>
        </table>
        </div>
      </div>
    `;

    this.hydrateSorting(el);

    return el;
  };
}
