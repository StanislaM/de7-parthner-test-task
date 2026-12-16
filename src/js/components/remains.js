export default class Remains {

  render = () => {
    return `
      <!-- Remains -->
        <section class="section remains">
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
                <span class="remains__value" id="remains-total"> 14 </span>
              </div>

              <!-- Remains reorder -->
              <div class="remains__item remains__item_reorder">
                <span class="remains__title"> Потребують дозамовлення </span>
                <span class="remains__value" id="remains-reorder"> 8 </span>
              </div>

              <!-- Remains cost -->
              <div class="remains__item">
                <span class="remains__title"> Вартість залишків </span>
                <span class="remains__value" id="remains-cost">
                  10 807,50
                </span>
              </div>
            </div>
          </div>
        </section>
    `
  }
}