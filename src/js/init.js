import { fetchCategories, fetchProducts } from "./api.js";
import Loader from "./components/loader.js";
import ErrorCard from "./components/error-card.js";
import DataTable from "./components/data-table.js";
import Remains from "./components/remains.js";
import Filters from "./components/filters.js";

export default async function init() {
  // Get root element where all content will be rendered
  const root = document.querySelector("#root");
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
    return console.log(err);
  }

  // Fecth categories
  try {
    categories = await fetchCategories();
  } catch (err) {
    categoriesErr = err;
  }

  root.innerHTML = "";

  // Statistics calc
  const stats = products.reduce(
    (acc, product) => {
      return {
        reorderCount:
          acc.reorderCount +
          (product.UnitsInStock <= product.ReorderLevel && !product.Discontinued
            ? 1
            : 0),
        cost: acc.cost + product.UnitsInStock * product.UnitPrice,
      };
    },
    { reorderCount: 0, cost: 0 },
  );
  // Create remains statistics
  root.appendChild(
    new Remains(products.length, stats.reorderCount, stats.cost).render(),
  );

  // Create table
  const dataTable = new DataTable(products);

  if (!categoriesErr) {
    // Create filters
    const filters = new Filters(categories, dataTable, root);
    root.appendChild(filters.render());
    filters.hydrateFilters();
  }

  // Create table
  root.appendChild(dataTable.render());
}
