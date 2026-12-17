import { fetchProducts } from "./api.js";
import Loader from "./components/loader.js";
import ErrorCard from "./components/error-card.js";
import DataTable from "./components/data-table.js";

export default async function init() {
  // Get root element where all content will be rendered
  const root = document.querySelector("#root");
  // Clear root
  root.innerHTML = "";

  // Create loader
  root.appendChild(new Loader().render());

  // Fetching data
  let err = null;
  const res = await fetchProducts();

  root.innerHTML = "";

  // Error displaying
  if (err) {
    root.appendChild(new ErrorCard(err).render());
    return console.log(err);
  }

  // Create table
  root.appendChild(new DataTable(res).render());

  console.log(res);
}
