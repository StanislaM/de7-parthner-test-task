import { fetchData } from "./api.js";
import Loader from "./components/loader.js";
import ErrorCard from "./components/error-card.js";

export default async function init() {
  const root = document.querySelector("#root");
  root.innerHTML = "";

  const loader = new Loader().render();
  root.appendChild(loader);

  let err = null;
  const res = await Promise.all([
    fetchData("Products"),
    fetchData("Categories"),
    fetchData("Suppliers"),
  ]).catch((e) => {
    err = e;
  });

  root.removeChild(loader);

  if (err) {
    root.appendChild(new ErrorCard(err).render());
    return console.log(err);
  }

  const [products, categories, suppliers] = res;
}
