// 1.1
/*
const prices = [10, 20, 5, 40];

const doubled = prices.map((p) => p * 2);

console.log(prices);
console.log(doubled);

// 1.2

const nums = [1, 2, 3];

console.log(nums.map((n) => n + 1));
console.log(nums.map((n) => n * n));
console.log(nums.map((n) => n % 2 === 0));
console.log(nums);

// 1.3
function formatName(name) {
  return name[0].toUpperCase() + name.slice(1).toLowerCase();
}
const names = ["ona", "Jonas", " rŪta"];

const tidy = names.map((n) => n.toUpperCase());
const list = names.map((n, i) => `${i + 1}. ${n} ...`);

console.log(tidy);
console.log(list);

// 2.1

const onlyAbove = [5, 12, 8, 20];

const above = onlyAbove.filter((p) => p > 10);
const below = onlyAbove.filter((p) => p < 10);

console.log(above);
console.log(below);

// 2.2

const ages = [15, 22, 17, 30, 12];

console.log(ages.filter((a) => a >= 18));
console.log(ages.filter((a) => a < 13));
console.log(ages.filter((a) => a > 40));
console.log(ages.filter((a) => a < 18).length);
console.log(ages);

// 2.3

function searchUsers(list, text) {
  const search = text.toLowerCase();

  return list.filter((name) => name.toLowerCase().includes(search));
}
const users = ["Ona", "Ruta", "Lina", "Jonas", "Tomas", "Antanas"];

console.log(searchUsers(users, "on"));
console.log(searchUsers(users, "as"));
console.log(searchUsers(users, "x"));

*/

// 3.1
/*
const marks = [7, 4, 9, 6, 10];

console.log(marks.find((m) => m >= 9));
console.log(marks.find((m) => m > 10));
console.log(marks.findIndex((m) => m < 5));
console.log(marks.some((m) => m === 10));
console.log(marks.every((m) => m >= 5));
*/

// 3.2
/*


const names = ["Ona", "Jonas", "Ruta", "Lina", "Tomas", "Jokubas"];

const letter = prompt("Iveskite raide:").toUpperCase();
const found = names.find((n) => n[0] === letter);

if (found !== undefined) {
  console.log("Rastas: " + found);
} else {
  console.log("Tokios raides nerasta");
}

*/

// 3.3

/*

function allPositive(numbers) {
  return numbers.every((n) => n > 0);
}

function hasNegative(numbers) {
  return numbers.some((n) => n <= 0);
}

console.log(allPositive([3, 8, 1]));
console.log(allPositive([3, -1]));
console.log(hasNegative([]));
console.log(hasNegative([3, -1]));

*/

// 4.1
/*

const marks = [8, 10, 7, 9, 6];

const allMarks = marks.reduce((sum, p) => sum + p);
const average = allMarks / marks.length;

console.log(`Suma: ${allMarks} / Vidurkis: ${average.toFixed(2)}`);

*/

// 4. 2

/*

const nums = [4, 7, 2];

const total = nums.reduce((sum, n) => sum + n, 10);

console.log(total);

*/

// 4.3

/*


let temps = [12, 18, 9, 21, 15, 7];
temps = [-5, -2, -9];
temps = [4];
const highest = temps.reduce((best, t) => (t > best ? t : best, temps[0]));

const lowest = temps.reduce((best, t) => (t < best ? t : best), temps[0]);

console.log(`Didziausias skaidcius; ${highest} / Maziausias skaicius: ${lowest}`);

*/

// 5.1

/*

const nums = [25, 100, 3, 40];

console.log(nums.slice().sort());
console.log(nums.slice().sort((a, b) => a - b));
console.log(nums.slice().sort((a, b) => b - a));
console.log(nums);

*/

// 5.2
/*

const prices = [1.2, 0.9, 4.5, 3.2, 2.8, 0.7];

const cheapFirst = prices.slice().sort((a, b) => a - b);
const top3 = prices
  .slice()
  .sort((a, b) => b - a)
  .slice(0, 3);

console.log(cheapFirst);
console.log(top3);
console.log(prices);
*/

// 5.3
/*

const names = ["Žaneta", "Ona", "Čepas", "Aušra", "Rūta"];

const compareLt = (a, b) => a.localeCompare(b, "lt");
const plain = names.slice().sort();

const lt = names.slice().sort(compareLt);
console.log(plain);
console.log(lt);
console.log(names);

*/

// 5.4
/*

const words = ["saulė", "dangus", " ir", "debesys", "lietus"];

const longestFirst = words.slice().sort((a, b) => b.length - a.length);

console.log(longestFirst);
*/
// 6.1

/*

const prices = [5, 12, 8, 20, 3, 15];

const cheaper = prices.filter((p) => p > 10).map((p) => p - 2);

const total = cheaper.reduce((sum, p) => sum + p);
console.log(cheaper);
console.log(`Viso: ${total}`);

*/

// 6.2

/*
const marks = [7, 3, 9, 5, 2, 8];

const passed = marks.filter((p) => p >= 5);

if (passed.length === 0) {
  console.log("Islaikiusiu nera");
} else {
  const sum = passed.reduce((acc, p) => acc + p, 0);
  const average = sum / passed.length;

  console.log(`Išlaikė: ${passed.length}`);
  console.log(`Vidurkis: ${average.toFixed(2)}`);
}

*/

// 6.3
/*

const word = prompt("Koks jusu butu sakinys siuo atveju ?")
  .split(" ")
  .filter((w) => w !== "");

const title = word.map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

console.log(`Zodziu: ${word.length}`);
console.log(title);

*/

// 6.4
/*

const prices = [1.2, 0.9, 4.5, 0.4];
const amounts = [2, 3, 1, 10];

const costs = prices.map((p, i) => p * amounts[i]);
const total = costs.reduce((sum, c) => sum + c, 0);

console.log(costs);
console.log(`I viso: ${total.toFixed(2)} eur`);

*/

// 7.1

/*
const prices = [100, 200, 300];

const withVat = prices.map((p) => p * 1.21);

console.log(withVat);
*/

// 7.2
/*

const scores = [100, 25, 5, 40];

scores.sort((a, b) => a - b);

console.log(scores);
*/

// 7.3

/* 

const names = ["Ona", "Jonas", "Rūta"];
const longName = names.find((n) => n.length > 6);
if (longName === undefined) {
  console.log("Tokio vardo nera!");
} else {
  console.log(longName.toUpperCase());
}

*/

//7.4

/*

const prices = [30, 10, 20];
const sorted = prices.slice().sort((a, b) => a - b);

console.log(`Originalas: ${prices.join(", ")}`);
console.log(`Išrikiuota: ${sorted.join(", ")}`);

*/
// 7.5
const prices = [5, 12, 8, 20, 3];

const higher = prices.filter((p) => p > 7);

console.log(higher);
