import init from "./js/init.js";

document.addEventListener("DOMContentLoaded", async () => {
  // Get update button
  const updateButton = document.querySelector("#update-button");
  // Set disabled before loading
  updateButton.disabled = true;

  // Initializing
  await init();

  updateButton.addEventListener("click", async () => {
    updateButton.disabled = true;
    await init();
    updateButton.disabled = false;
  });
  updateButton.disabled = false;
});
