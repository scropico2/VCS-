// 1.1

/*

const product = { name: "pienas", price: 0.9, amount: 2 };

const { name, price, amount } = product;

console.log(`Prekė: ${name}`);
console.log(`Viso: ${price * amount} €`);

// 1.2

const user = { name: "Ona", age: 25 };

const { name: userName, age: userAge, city = "Unknown city!" } = user;

console.log(userName, userAge, city);

// 1.3

const settings = { volume: 0, theme: null, lang: undefined };
const { volume = 50, theme = "šviesi", lang = "lt", size = 14 } = settings;

console.log(volume);
console.log(theme);
console.log(lang);
console.log(size);

*/

// 2.1
/*

const colors = ["raudona", "žalia", "mėlyna", "geltona"];

const [first, third] = colors;
console.log(first, third);

let a = 1;
let b = 2;

[a, b] = [b, a];
console.log(a, b);

let c = "idomus";
let d = "neidomus";
[c, d] = [d, c];
console.log(c, d);

// 2.2

const prices = { duona: 1.2, pienas: 0.9, sūris: 4.5 };

for (const [name, price] of Object.entries(prices)) {
  console.log(`${name}: ${price.toFixed(2)} eur.`);
}
const lineGroup = Object.entries(prices).map(([name, price]) => `${name}: ${price} eur.`);

console.log(lineGroup);
console.log(`Prekių: ${Object.keys(prices).length}`);

*/

// 2.3
/*

const newPrices = { duona: 1.2, pienas: 0.9, sūris: 4.5 };
const cheapEntries = Object.entries(newPrices).filter(([name, price]) => price < 2);
const cheap = cheapEntries.map(([name, price]) => name);
const labels = Object.entries(newPrices).map(([name, price]) => `${name} - ${price}`);

console.log(cheap);
console.log(labels);

*/

// 3.1
/*

const a = [1, 2, 3];
const b = [4, 5];

const all = [...a, ...b];
const copyA = [...a];
copyA.push(99);

console.log(all);
console.log(copyA);
console.log(a);
console.log(Math.max(...all));

*/
//  3.2

/*


const defaults = { theme: "šviesi", size: 14, lang: "lt" };
const user = { size: 18 };

const settings = { ...defaults, ...user };
const swapped = { ...user, ...defaults };

console.log(settings);
console.log(swapped);
console.log(defaults);

// 3.3

const a = { name: "Ona", address: { city: "Vilnius" } };
const b = { ...a };

b.name = "Jonas";
b.address.city = "Kaunas";

console.log(a.name);
console.log(a.address.city);
console.log(a === b);
console.log(a.address === b.address);

*/

// 3.4

/*


const cart = [
  { id: 1, name: "duona", amount: 1 },
  { id: 2, name: "pienas", amount: 2 },
];

function addItem(list, item) {
  return [...list, item];
}

function removeItem(list, id) {
  return list.filter((x) => x.id !== id);
}

function setAmount(list, id, amount) {
  return list.map((item) => (item.id === id ? { ...item, amount } : item));
}

console.log(addItem(cart, { id: 3, name: "sūris", amount: 1 }).length);

console.log(cart.length);
console.log(removeItem(cart, 1).map((item) => item.name));
console.log(setAmount(cart, 2, 5)[1].amount);
console.log(cart[1].amount);
console.log(cart);

*/

// 4.1

/*

function greet(name = "svete", mark = "!") {
  return `Labas, ${name}${mark}`;
}

console.log(greet());
console.log(greet("Ona"));
console.log(greet("Jonas", "?"));
console.log(greet(undefined, "..."));

*/

// 4.2

function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

function average(...numbers) {
  if (numbers.length === 0) return 0;
  return sum(...numbers) / numbers.length;
}

console.log(sum(1, 2, 3));
console.log(sum());
console.log(average(4, 6));
console.log(average());
console.log(average(...[2, 4, 9]));

// 4.3

const user = { name: "Ona", password: "slaptas", city: "Vilnius" };
const list = [10, 20, 30, 40];

const { password, ...safeUser } = user;
const [first, ...others] = list;

console.log(safeUser);
console.log(first, others);
