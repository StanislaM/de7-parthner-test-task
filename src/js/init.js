import { fetchData } from "./api.js";
import Loader from "./components/loader.js";

export default async function init() {

  const root = document.querySelector('#root');

  const loader = new Loader();
  root.insertAdjacentHTML('beforeend', loader.render())

  const [products, categories, suppliers] = await Promise.all([
    fetchData("Products"),
    fetchData("Categories"),
    fetchData("Suppliers"),
  ]);


  console.log(products)
}