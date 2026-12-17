export default class DataTable {
  constructor(products) {
    this.products = products;
    this.filters = null;
  }

  setFilters = (filters) => {
    this.filters = filters;
  };

  render = () => {
    const el = document.createElement("section");
    el.className = "section";
    el.innerHTML = `
      <div class="container">
        <table class="table" id="data-table">
          <thead class="table__head">
            <tr>
              <th class="table__th">Назва</th>
              <th class="table__th">Категорія</th>
              <th class="table__th">Постачальник</th>
              <th class="table__th table__th_numeric table__th_sortable">
                Ціна
              </th>
              <th class="table__th table__th_numeric table__th_sortable">
                Залишок
              </th>
              <th class="table__th">Статус</th>
            </tr>
          </thead>
          <tbody class="table__body" id="table-body">
            ${this.products
              .filter((product) => {
                for (let filter in this.filters) {
                  if (this.filters[filter] === null) {
                    continue;
                  }
                  if (filter === "ProductName") {
                    return product.ProductName.toLowerCase().includes(
                      this.filters.ProductName.toLowerCase(),
                    );
                  } else if (product[filter] !== this.filters[filter]) {
                    return false;
                  }
                }

                return true;
              })
              .map(
                (product) => `
              <tr class="table__row ${
                product.Discontinued
                  ? "table__row_off"
                  : product.UnitsInStock <= product.ReorderLevel
                    ? "table__row_reorder"
                    : ""
              }">
                <td class="table__td table__name">${product.ProductName}</td>
                <td class="table__td">${product.CategoryName}</td>
                <td class="table__td">
                  ${product.SupplierName}
                  <span class="table__subtext">${product.Country}</span>
                </td>
                <td class="table__td table__td_numeric">$${product.UnitPrice.toFixed(2)}</td>
                <td class="table__td table__td_numeric">
                  <span class="table__stock">${product.UnitsInStock}</span>
                  <span class="table__subtext">мін. ${product.ReorderLevel}</span>
                </td>
                <td class="table__td">
                  <span class="status-chip ${
                    product.Discontinued
                      ? "status-chip_off"
                      : product.UnitsInStock <= product.ReorderLevel
                        ? "status-chip_reorder"
                        : "status-chip_ok"
                  }">
                    ${
                      product.Discontinued
                        ? "Знято з продажу"
                        : product.UnitsInStock <= product.ReorderLevel
                          ? "Потребує дозамовлення"
                          : "У наявності"
                    }
                  </span>
                </td>
              </tr>
            `,
              )}
            
          </tbody>
        </table>
      </div>
    `;

    return el;
  };
}
