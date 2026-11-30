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
