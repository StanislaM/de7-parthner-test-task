export default class Filters {

  render = () => {
    return `
      <!-- Searching and filters -->
        <section class="section filters">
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
                    <option value="in-stock">У наявності</option>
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
        </section>
    `
  }
}