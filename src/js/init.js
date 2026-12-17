import { fetchCategories, fetchProducts } from "./api.js";
import Loader from "./components/loader.js";
import ErrorCard from "./components/error-card.js";
import DataTable from "./components/data-table.js";
import Remains from "./components/remains.js";
import Filters from "./components/filters.js";

export default async function init() {
  // Get root element where all content will be rendered
  const root = document.querySelector("#root");
  // Get update button
  const updateButton = document.querySelector("#update-button");
  // Set disabled before loading
  updateButton.disabled = true;

  // Clear root
  root.innerHTML = "";

  // Create loader
  root.appendChild(new Loader().render());

  // Fetching data
  let categoriesErr = null;
  let products = null;
  let categories = null;

  // Fetch products
  try {
    products = await fetchProducts();
  } catch (err) {
    // Error displaying
    root.innerHTML = "";
    root.appendChild(new ErrorCard(err).render());
    // Add event listener for reloading
    const reloadButton = document.querySelector("#reload-button");
    if (reloadButton) {
      reloadButton.addEventListener("click", async () => {
        await init();
      });
    }
    return console.log(err);
  }

  // Get update at span
  const updateAt = document.querySelector("#updated-at");
  // Get current time
  updateAt.textContent = `Оновлено о  ${new Date().toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" })}`;

  // Fecth categories
  try {
    categories = await fetchCategories();
  } catch (err) {
    categoriesErr = err;
  }

  root.innerHTML = "";

  // Create remains statistics
  const remains = new Remains();
  // Statistics calc
  remains.calcStats(products);
  root.appendChild(remains.render());

  // Create table
  const dataTable = new DataTable(products);

  // Create filters
  const filters = new Filters(
    categories,
    dataTable,
    remains,
    root,
    categoriesErr,
  );
  root.appendChild(filters.render());
  filters.hydrateFilters();

  // Create table
  root.appendChild(dataTable.render());

  updateButton.addEventListener("click", async () => {
    await init();
  });
  updateButton.disabled = false;
}
