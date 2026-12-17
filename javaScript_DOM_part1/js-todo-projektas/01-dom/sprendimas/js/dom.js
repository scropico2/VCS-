// dom.js – PAGALBINĖ FUNKCIJA el()
// Sukuria vieną HTML elementą: el("a", { href: "#", textContent: "Nuoroda" })
// Panašiai veikia React.createElement(tipas, savybės, ...vaikai).

function el(tag, props = {}, ...children) {
  const element = document.createElement(tag);

  for (const key in props) {
    const value = props[key];

    if (key.startsWith("on")) {
      // onClick → "click", onSubmit → "submit"
      element.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      // className, href, type, textContent, placeholder, disabled ...
      element[key] = value;
    }
  }

  element.append(...children); // vaikai: kiti elementai arba tekstas
  return element;
}
