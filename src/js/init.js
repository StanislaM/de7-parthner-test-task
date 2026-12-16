import { fetchData } from "./api.js";
import Loader from "./components/loader.js";

export default async function init() {
  const root = document.querySelector("#root");

  const loader = new Loader();
  root.appendChild(loader.render());

  let err = null;
  const res = await Promise.all([
    fetchData("Products"),
    fetchData("Categories"),
    fetchData("Suppliers"),
  ]).catch((e) => {
    err = e;
  });

  if (err) {
    return console.log(err);
  }

  const [products, categories, suppliers] = res;
}
