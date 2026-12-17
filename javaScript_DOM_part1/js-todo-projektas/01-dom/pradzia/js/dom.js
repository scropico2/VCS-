// dom.js – PAGALBINĖ FUNKCIJA el()
// Šia funkcija kursite VISUS puslapio elementus (kaip React.createElement).
//

// Naudojimo pavyzdžiai:
//   el("h1", { className: "text-3xl font-bold", textContent: "Labas" })
//   el("a", { href: "index.html", textContent: "Pradžia" })
//   el("button", { type: "button", textContent: "Spausk", onClick: () => console.log("paspausta") })
//   el("div", { className: "flex gap-3" }, vaikas1, vaikas2, "tekstas")

// ===== 1 UŽDUOTIS: el(tag, props, ...children) =====
// 1.1 Sukurkite elementą: document.createElement(tag)

// 1.2 Perbėkite props raktus (for (const key in props)):
//     - jei raktas prasideda "on" (key.startsWith("on")) – tai įvykis:
//       onClick → addEventListener("click", value)   (key.slice(2).toLowerCase())
//     - kitaip – tiesiog savybė: element[key] = value  (className, href, textContent, type ...)
// 1.3 Įdėkite vaikus: element.append(...children)
// 1.4 Grąžinkite elementą (return)

function el(tag, props = {}, ...children) {
  const element = document.createElement(tag);

  for (const key in props) {
    const value = props[key];
    if (key.startsWith("on")) {
      element.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      element[key] = value;
    }
  }
  element.append(...children);
  return element;
}

// Pasitikrinkite konsolėje (F12 → Console):
//   document.body.append(el("h1", { textContent: "Veikia!" }))
document.body.append(el("h1", { textContent: "Trying out to write into HTML from Java!" }));
