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
              })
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
                      : product.unitsInStock <= product.reorderLevel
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
              )}
            
          </tbody>
        </table>
      </div>
    `;

    return el;
  };
}
