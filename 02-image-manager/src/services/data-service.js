// In-browser mock backend: the dataset and its edits live in this module.
// The demo used to intercept fetch() from a service worker; a worker's memory
// is not durable (the browser can stop it at any time) and blocked or failed
// registrations left the page empty. A plain module is deterministic: the
// records load once from the static JSON and every edit mutates them in place
// for as long as the page is open.

const DATA_URL = "images_data.json";

let images = null;

const loadImages = async () => {
  if (images) return images;
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`Could not load ${DATA_URL} (${response.status})`);
  }
  images = await response.json();
  return images;
};

const getImages = () => loadImages();

const updateImage = async (element) => {
  const data = await loadImages();
  const index = data.findIndex((image) => image.id === element.id);
  if (index === -1) return false;
  data[index] = { ...data[index], ...element };
  return true;
};

export { getImages, updateImage };
