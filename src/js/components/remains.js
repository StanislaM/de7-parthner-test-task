export default class Remains {
  constructor(count, reorderCount, cost) {
    this.count = count;
    this.reorderCount = reorderCount;
    this.cost = cost;
  }

  updateRemains = (count, reorderCount, cost) => {
    this.count = count;
    this.reorderCount = reorderCount;
    this.cost = cost;
  };

  calcStats = (products) => {
    const stats = products.reduce(
      (acc, product) => {
        return {
          reorderCount: acc.reorderCount + (product.needsReorder() ? 1 : 0),
          cost: acc.cost + product.stockValue,
        };
      },
      { reorderCount: 0, cost: 0 },
    );
    this.updateRemains(products.length, stats.reorderCount, stats.cost);
  };

  render = () => {
    const el = document.createElement("section");
    el.className = "section remains";
    el.id = "remains";
    el.innerHTML = `
      <div class="container">
        <!-- Heading -->
        <h1 class="remains__header">Залишки товарів</h1>
        <p class="remains__description">
          Товари, що не зняті з продажу і мають залишок ≤ рівня
          дозамовлення, виділено.
        </p>

        <!-- Items -->
        <div class="remains__wrapper">
          <!-- Total count -->
          <div class="remains__item">
            <span class="remains__title"> Товарів у таблиці </span>
            <span class="remains__value" id="remains-total"> ${this.count} </span>
          </div>

          <!-- Remains reorder -->
          <div class="remains__item remains__item_reorder">
            <span class="remains__title"> Потребують дозамовлення </span>
            <span class="remains__value" id="remains-reorder"> ${this.reorderCount} </span>
          </div>

          <!-- Remains cost -->
          <div class="remains__item">
            <span class="remains__title"> Вартість залишків </span>
            <span class="remains__value" id="remains-cost">
              ${this.cost.toFixed(2)}$
            </span>
          </div>
        </div>
      </div>
    `;
    return el;
  };
}
