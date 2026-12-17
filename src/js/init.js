import { fetchProducts } from "./api.js";
import Loader from "./components/loader.js";
import ErrorCard from "./components/error-card.js";
import DataTable from "./components/data-table.js";
import Remains from "./components/remains.js";

export default async function init() {
  // Get root element where all content will be rendered
  const root = document.querySelector("#root");
  // Clear root
  root.innerHTML = "";

  // Create loader
  root.appendChild(new Loader().render());

  // Fetching data
  let err = null;
  let res = null;
  try {
    res = await fetchProducts();
  } catch (err) {
    // Error displaying
    root.innerHTML = "";
    root.appendChild(new ErrorCard(err).render());
    return console.log(err);
  }

  root.innerHTML = "";

  // Statistics calc
  const stats = res.reduce(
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
    new Remains(res.length, stats.reorderCount, stats.cost).render(),
  );

  // Create table
  root.appendChild(new DataTable(res).render());

  console.log(res);
}
