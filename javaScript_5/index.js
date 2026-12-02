// 1.1

const fruits = ["obuolys", "kriause", "slyva"];

console.log(fruits);
console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);
console.log(fruits.length);

// 1.2

/* const colors = ["raudona", "žalia", "mėlyna", "geltona"];
 
console.log(colors[0]); raudona
console.log(colors[colors.length - 1]); geltona
console.log(colors[4]);object
console.log(typeof colors);array/string
console.log(colors[-1]);undefined
console.log(Array.isArray(colors));true

*/

//1.3

const marks = [7, 8, 6, 5];
console.log(marks);
marks[2] = 10;
console.log(marks);
marks[3] = marks[3] + 1;
console.log(marks);

// 2.1
const fieldUsers = ["Ona", "Jonas"];
console.log(fieldUsers.push("Ruta"));
console.log(fieldUsers);
console.log(fieldUsers.unshift("Lina"));
console.log(fieldUsers);
console.log(fieldUsers.pop());
console.log(fieldUsers.shift());
console.log(fieldUsers);

// 2.2

const a = [1, 2, 3];

console.log(a.shift());
console.log(a.push(5));
console.log(a.pop());
console.log(a.unshift(9));
console.log(a);

//2.3

const queue = ["Ona", "Ruta", "Jonas"];
const served = [];

while (queue.length > 0) {
  const person = queue.shift();
  console.log("Aptarnauju:" + person);
  served.push(person);
}
console.log(queue);
console.log(served);

// 3.1

/* 
for..of

const newFruits = ["Bananas", "Kriause", "Morka"];
for (const fruit of newFruits) {
  console.log(fruit);
}

*/
// for su indeksu
const newFruits = ["Bananas", "Kriause", "Morka"];

for (let i = 0; i < newFruits.length - 1; i++) {
  console.log(`${i}: ${newFruits[i]} `);
}

// 3.2

const grades = [5, 5, 4];
let sum = 0;

for (const n of grades) {
  sum += n;
}
const average = sum / grades.length;

console.log("Suma: " + sum + " / Vidurkis: " + average.toFixed(2));

//3.3

const temps = [12, 18, 9, 21, 15, 7];
let max = temps[0];
let min = temps[0];

for (const t of temps) {
  if (t > max) {
    max = t;
  }
  if (t < min) {
    min = t;
  }
}

console.log("Didziausia yra: " + max + " / o maziausia yra: " + min);

// 3.4

const prices = [10, 20, 5, 40];

for (let i = 0; i < prices.length; i++) {
  prices[i] = prices[i] * 2;
}

console.log(prices);

// 4.1. //4.2
/*
const newNames = ["Ona", "Jonas", "Rūta", "Lina"];

const name = prompt("Koks jūsų vardas?");
const index = newNames.indexOf(name);

if (index > -1) {
  console.log("Yra sarase, jo indeksas:" + index);
} else {
  console.log("Sarase nera");
}

console.log(newNames.includes("Rūta"));
console.log(newNames.includes("ruta"));
console.log(newNames.indexOf("Lina"));
console.log(newNames.indexOf("Tomas"));
*/

// 4.3

const thoseNumbers = [10, 20, 30, 40, 50];
console.log(thoseNumbers.slice(1, 3));
console.log(thoseNumbers.slice(2));
console.log(thoseNumbers.slice(-2));
console.log(thoseNumbers.slice(0, 1));
console.log(thoseNumbers);

// 4.4

const freshFruits = ["obuolys", "kriause", "slyva", "citrina"];
const index = freshFruits.indexOf("kriause");
freshFruits.splice(index, 1);
console.log(freshFruits);
console.log(freshFruits.indexOf("kriause"));
freshFruits.splice(1, 0, "persikas");
console.log(freshFruits);

//5.1

const currentUsers = ["Simas", "Ema", "Migle"];

console.log(currentUsers.join(", "));
console.log(currentUsers.join(" | "));
console.log(currentUsers.join(""));
console.log(currentUsers.join());

//5.2
console.log("raudona,zalia,melyna".split(","));
console.log("Labas rytas".split(" "));
console.log("ona".split(""));
console.log("2026-11-18".split("-"));

//5.3
/*
const sentence = prompt("Irasykite savo geidziama teksta:");
let words = sentence.split(" ");

console.log("Zodziu: " + words.length + " / Paskutinis:  " + words[words.length - 1]);
*/
// 5.4
/*
const sameWord = prompt("Iveskite zodi:");
const lower = sameWord.toLowerCase();
const reversed = lower.split("").reverse().join("");

if (lower === reversed) {
  console.log("Taip");
} else {
  console.log("Ne");
}
*/
// 6.1

function sumOf(numbers) {
  let sum = 0;

  for (const num of numbers) {
    sum += num;
  }
  return sum;
}

function maxOf(numbers) {
  let max = numbers[0];

  for (const num of numbers) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

console.log(sumOf([1, 2, 3]));
console.log(sumOf([10, -4, 7]));
console.log(sumOf([]));
console.log(maxOf([(3, 9, 2)]));
console.log(maxOf([(-5, -3, -9)]));
console.log(maxOf([]));

// 6.2

function onlyAbove(numbers, limit) {
  const result = [];

  for (const n of numbers) {
    if (n > limit) {
      result.push(n);
    }
  }

  return result;
}

console.log(onlyAbove([5, 12, 8, 20], 10));
console.log(onlyAbove([30, 25, 9, 8], 10));
console.log(onlyAbove([1, 2, 4, 5], 10));
console.log(onlyAbove([3, 9, 4, 11, 7], 5));

//6.3

/*

function addHundred(list) {
  list.push(100);
}

const c = [1, 2];
addHundred(c);
console.log(c);
*/

function addHundred(list) {
  const copy = list.slice();
  copy.push(100);
  return copy;
}

const c = [1, 2];
const d = addHundred(c);

console.log(c);
console.log(d);

// 7.1
// had to change the <=
const greatFruits = ["obuolys", "kriaušė", "slyva"];

for (let i = 0; i < greatFruits.length; i++) {
  console.log(greatFruits[i]);
}

// 7.2
const names = ["Ona", "Jonas", "Rūta"];

console.log(`Vardų skaičius: ${names.length}`);

// 7.3

const original = ["Ona", "Jonas"];

const withRuta = original.concat("Rūta");
const withLina = withRuta.concat("Lina");

console.log(withRuta);
console.log(withLina); // ["Ona", "Jonas", "Rūta", "Lina"]
console.log(original); // ["Ona", "Jonas"] (unchanged)

// 7.4
