import "core-js/stable";
import "regenerator-runtime/runtime";

import "./style.css";
import ImageList from "./ImageList/ImageList";

// The mock backend is a module in the page, not a service worker: there is
// nothing to register, wait for or prime before the first fetch.
const init = async () => {
  const app = document.querySelector("#app");
  try {
    app.appendChild(await ImageList());
  } catch (error) {
    console.error("Could not render the image list", error);
    app.textContent = "Could not load the image dataset.";
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
