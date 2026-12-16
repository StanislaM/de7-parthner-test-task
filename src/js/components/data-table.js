export default class DataTable {

  render = () => {
    return `
      <!-- Data table -->
        <section class="section data-table">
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
                <!-- Hardcoded rows for design, will be rendered from JS -->
                <!-- In stock -->
                <tr class="table__row">
                  <td class="table__td table__name">Chai</td>
                  <td class="table__td">Beverages</td>
                  <td class="table__td">
                    Exotic Liquids
                    <span class="table__subtext">UK</span>
                  </td>
                  <td class="table__td table__td_numeric">$18,00</td>
                  <td class="table__td table__td_numeric">
                    <span class="table__stock">39</span>
                    <span class="table__subtext">мін. 10</span>
                  </td>
                  <td class="table__td">
                    <span class="status-chip status-chip_ok">У наявності</span>
                  </td>
                </tr>

                <!-- Needs reorder -->
                <tr class="table__row table__row_reorder">
                  <td class="table__td table__name">Chang</td>
                  <td class="table__td">Beverages</td>
                  <td class="table__td">
                    Exotic Liquids
                    <span class="table__subtext">UK</span>
                  </td>
                  <td class="table__td table__td_numeric">$19,00</td>
                  <td class="table__td table__td_numeric">
                    <span class="table__stock">17</span>
                    <span class="table__subtext">мін. 25</span>
                  </td>
                  <td class="table__td">
                    <span class="status-chip status-chip_reorder"
                      >Потребує дозамовлення</span
                    >
                  </td>
                </tr>

                <!-- Discontinued -->
                <tr class="table__row table__row_off">
                  <td class="table__td table__name">Chef Anton's Gumbo Mix</td>
                  <td class="table__td">Condiments</td>
                  <td class="table__td">
                    New Orleans Cajun Delights
                    <span class="table__subtext">USA</span>
                  </td>
                  <td class="table__td table__td_numeric">$21,35</td>
                  <td class="table__td table__td_numeric">
                    <span class="table__stock">0</span>
                    <span class="table__subtext">мін. 0</span>
                  </td>
                  <td class="table__td">
                    <span class="status-chip status-chip_off"
                      >Знято з продажу</span
                    >
                  </td>
                </tr>

                <!-- Needs reorder, long supplier name -->
                <tr class="table__row table__row_reorder">
                  <td class="table__td table__name">Queso Cabrales</td>
                  <td class="table__td">Dairy Products</td>
                  <td class="table__td">
                    Cooperativa de Quesos 'Las Cabras'
                    <span class="table__subtext">Spain</span>
                  </td>
                  <td class="table__td table__td_numeric">$21,00</td>
                  <td class="table__td table__td_numeric">
                    <span class="table__stock">22</span>
                    <span class="table__subtext">мін. 30</span>
                  </td>
                  <td class="table__td">
                    <span class="status-chip status-chip_reorder"
                      >Потребує дозамовлення</span
                    >
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
    `
  }
}