import { fetchData } from "./api.js";
import Loader from "./components/loader.js";
import ErrorCard from "./components/error-card.js";

export default async function init() {
  // Get root element where all content will be rendered
  const root = document.querySelector("#root");
  // Clear root
  root.innerHTML = "";

  // Create loader
  const loader = new Loader().render();
  root.appendChild(loader);

  // Fetching data
  let err = null;
  const res = await fetchData().catch((e) => {
    // If smth went wrong
    err = e;
  });

  root.removeChild(loader);

  // Error displaying
  if (err) {
    root.appendChild(new ErrorCard(err).render());
    return console.log(err);
  }

  console.log(res);
}
