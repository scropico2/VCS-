// delay function

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readCollection(name) {
  const json = localStorage.getItem(name);
  if (json === null) {
    return [];
  }
  return JSON.parse(json);
}
function writeCollection(name, items) {
  localStorage.setItem(name, JSON.stringify(items));
}
