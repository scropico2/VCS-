// 1.1
/*


const pet = { name: "Murka", type: "kate", age: 3 };
console.log(pet.name);
console.log(pet.age);
console.log(pet);

// 1.2

const movie = { title: "Matrica", year: 1999, rating: 8 };

movie.rating = 9;
movie.ability = "seen";
delete movie.year;

console.log(movie);
console.log("year" in movie);
console.log("ability" in movie);

// 1.3

const a = { name: "duona", price: 1.2 };
const b = a;
const c = { name: "duona", price: 1.2 };

b.price = 9;

console.log(a.price);
console.log(a === b);
console.log(a === c);
console.log(c.price);

*/

// 2.1

/*

const rect = {
  width: 4,
  height: 3,
  area: function () {
    return this.width * this.height;
  },
  perimeter: function () {
    return 2 * (this.width + this.height);
  },
};

console.log(`Plotas: ${rect.area()}`);
console.log(`Perimetras: ${rect.perimeter()}`);

rect.width = 10;
console.log(`Plotas: ${rect.area()}`);

// 2.2

const cart = {
  price: 2,
  amount: 3,
  total: function () {
    return this.price * this.amount;
  },
};

const gift = { price: 10, amount: 2, total: cart.total };

console.log(cart.total());
console.log(gift.total());
console.log(typeof cart.total);
console.log(typeof cart.total());

// 2.3

const game = {
  player: "Simas has scored",
  points: 0,
  addPoints: function (n) {
    this.points += n;
  },
  reset: function () {
    this.points = 0;
  },
  show: function () {
    return `${this.player}: ${this.points} tsk! `;
  },
};

game.addPoints(5);
game.addPoints(5);

console.log(game.show());

*/

// 3.1

/*

const student = {
  name: "Simas",
  grades: [8, 7, 10, 9],
  adress: { city: "Vilnius" },
};

console.log(`Pirmas studento pazimys: ${student.grades[0]}`);
console.log(`Paskutinis pazimus kuri gavo: ${student.grades[student.grades.length - 1]}`);
console.log(`Studento adresas: ${student.adress.city}`);

// 3.2

const prices = { duona: 1.2, pienas: 0.9, sūris: 4.5 };
const keys = Object.keys(prices);
const values = Object.values(prices);
const total = values.reduce((sum, p) => sum + p, 0);

console.log(keys.length);
console.log(keys[1]);
console.log(prices[keys[0]]);
console.log(total);

// 3.3

const newPrices = { duona: 1.2, pienas: 0.9, suris: 4.5, kiausiniai: 3.2 };

console.log(Object.keys(newPrices));

for (const name in newPrices) {
  console.log(`${name}: ${newPrices[name]} eur`);
}
const newTotal = Object.values(newPrices).reduce((sum, p) => sum + p, 0);
const count = Object.keys(newPrices).length;

console.log(`Viso prekiu ${newTotal.toFixed(2)}`);
console.log(`Is viso prekiu situo metu: ${count}`);

*/

// 4.1

function createProduct(id, name, price) {
  return { id: id, name: name, price: price };
}

const products = [
  createProduct(1, "GTA", 80),
  createProduct(2, "Batai", 24),
  createProduct(3, "Nintendo", 100),
  createProduct(4, "Vanduo", 2),
];

console.log(products[0].price);
console.log(products[1]);
console.log(products[3].name);
console.log(products[2].id);

// 4.2

/*

const newProducts = [
  { id: 1, name: "duona", price: 1.2 },
  { id: 2, name: "pienas", price: 0.9 },
  { id: 3, name: "sūris", price: 4.5 },
  { id: 4, name: "kiaušiniai", price: 3.2 },
];

newProducts.push({ id: 5, name: "sviestas", price: 2.8 }); // 4.3

const names = newProducts.map((p) => p.name);
const cheap = newProducts.filter((p) => p.price < 2);
const cheese = newProducts.find((p) => p.name === "sūris");
const missing = newProducts.find((p) => p.name === "ryziai");

console.log(names);
console.log(cheap.map((p) => p.name));
console.log(cheese.price);
console.log(missing);

const milk = newProducts.find((p) => p.id === 2);
milk.price = 1;

const left = newProducts.filter((p) => p.name !== "duona");

console.log(newProducts.length);
console.log(newProducts[1].price);
console.log(left.map((p) => p.name));

*/

// 5.1
/*

const cart = [
  { name: "duona", price: 1.2, amount: 2 },
  { name: "pienas", price: 0.9, amount: 3 },
  { name: "sūris", price: 4.5, amount: 1 },
  { name: "kiaušiniai", price: 0.4, amount: 10 },
];
const byPrice = cart.slice().sort((a, b) => a.price - b.price); // 5.2
const byCost = cart.slice().sort((a, b) => b.price * b.amount - a.price * a.amount); // 5.2
const byName = cart.slice().sort((a, b) => a.name.localeCompare(b.name, "lt")); // 5.2
const total = cart.reduce((sum, p) => sum + p.price, 0);
const count = cart.reduce((sum, p) => sum + p.amount, 0);

console.log(`Viso: ${total.toFixed(2)} €`);
console.log(`Daiktų: ${count}`);
console.log(byPrice.map((p) => p.name)); // 5.2
console.log(byCost.map((p) => p.name)); // 5.2
console.log(byName.map((p) => p.name)); // 5.2
console.log(cart.map((p) => p.name)); // 5.2

*/

// 5.3
/*

const items = [
  { name: "A", price: 5 },
  { name: "B", price: 2 },
  { name: "C", price: 9 },
];

const sorted = items.sort((a, b) => a.price - b.price);

console.log(sorted[0].name);
console.log(sorted === items);
console.log(items[0].name);
console.log(items.map((i) => i.price));

*/

//6.1
/*

const user = { name: "Ona", age: 30 };
const text = JSON.stringify(user);
const back = JSON.parse(text);

console.log(text);
console.log(typeof text);
console.log(text.age);
console.log(back.age + 1);
console.log(back === user);

*/

// 6.2
/*

const text = '{"name":"Ona","grades":[8,9,10]}';
const student = JSON.parse(text);

student.average = student.grades.reduce((sum, g) => sum + g, 0) / student.grades.length;
student.passed = student.average >= 5;

console.log(student.name);
console.log(student);
console.log(JSON.stringify(student));
*/

// 7.1
/*

const product = { name: "duona", price: 1.2, amount: 3 };
const field = prompt("Kurią savybę rodyti?");

console.log(`${field}: ${product[field]}`);

*/

// 7.2

/*

const student = { name: "Ona", grades: [8, 9, 10] };
const sum = student.grades.reduce((total, g) => total + g, 0);
const average = sum / student.grades.length;

console.log(`Studentas: ${student.name}, vidurkis: ${average}`);
*/
// 7.3

/*

const students = [
  { name: "Ona", address: { city: "Vilnius" } },
  { name: "Jonas" },
  { name: "Rūta", address: { city: "Kaunas" } },
];

for (const s of students) {
  if (s.address === undefined) {
    console.log(`${s.name}: miestas nezinomas`);
  } else {
    console.log(`${s.name}: ${s.address.city}`);
  }
}
 */

//7.4

const cart = {
  price: 2,
  amount: 3,
  total: function () {
    return this.price * this.amount;
  },
};

console.log(cart.total());

// 7.5

const text = '{"name": "Ona", "age": 30}';
const user = JSON.parse(text);

console.log(user.name);
