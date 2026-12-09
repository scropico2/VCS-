// // // 1.1

// // // const word = "Vilnius";

// // // console.log(word.length);
// // // console.log(word[0]);
// // // console.log(word.at(-1));
// // // console.log(word.indexOf("n"));
// // // console.log(word.includes("nius"));
// // // console.log(word.startsWith("vil"));
// // // console.log(word[10]);

// // // // 1.2

// // // const email = "ona.petrauskaite@gmail.com";

// // // console.log(`Ilgis: ${email.length}`);
// // // console.log(`Yra @ : ${email.includes("@")}`);
// // // console.log(`Pirma raidė: ${email.startsWith("o")}`);
// // // console.log(`Pirma raidė: ${email[0]}`);
// // // console.log(`Paskutinė raidė būtų: ${email.at(-1)}`);

// // // 1.3

// // // function has(text, word) {
// // //   return text.toLowerCase().includes(word.toLowerCase());
// // // }

// // // console.log(has("Labas Vilniau", "vilniau"));
// // // console.log(has("Labas Vilniau", "Kaunas"));
// // // console.log(has("ABC", "b"));
// // // console.log(has("", "a"));

// // // 1.4

// // function countChar(text, ch) {
// //   let count = 0;
// //   for (const char of text) {
// //     if (char === ch) {
// //       count++;
// //     }
// //   }
// //   return count;
// // }

// // console.log(countChar("Bannna", "a"));
// // console.log(countChar("Zebzrzzzzzas", "z"));
// // console.log(countChar("", "A"));

// //

// // 2.1

// function initial(name) {
//   return name
//     .split(" ")
//     .map((word) => word[0])
//     .join("");
// }

// console.log(initial("Simas Cicėnas"));
// console.log(initial("Remigijus"));
// console.log(initial("Viln Code Schoo"));

// 2.2

// function fileExt(filename) {
//   const dot = filename.lastIndexOf(".");
//   if (dot === -1) {
//     return "not found!";
//   }
//   return filename.slice(dot + 1);
// }

// console.log(fileExt("foto.jpg"));
// console.log(fileExt("README"));
// console.log(fileExt("archyvas.tar.gz"));
// console.log(fileExt("ataskaita.pdf"));

// // 2.3

// function shorten(text, max) {
//   if (text.length <= max) {
//     return text;
//   }
//   return text.slice(0, max - 3) + "...";
// }

// console.log(shorten("Vilniaus Coding SchOOOOOl!", 10));
// console.log(shorten("Vilniaus Coding SchOOOOOl!", 16));

// 2.4

// function splitDate(text) {
//   const [year, month, day] = text.split("-").map(Number);
//   return { year, month, day };
// }

// console.log(splitDate("2026-12-10"));
// console.log(splitDate("1999-01-05").month);
// console.log(splitDate("2000-02-29").day);

// 3.1

// function isEmail(raw) {
//   const parts = raw.trim().toLowerCase().split("@");
//   return parts.length === 2 && parts[0] !== "" && parts[1].includes(".");
// }

// console.log(isEmail("simas@gmail.com"));
// console.log(isEmail("s@@@mail.lt"));
// console.log(isEmail("    JONAS@MAIL.lt"));

// 3.2

// function capitalize(word) {
//   return word.slice(0, 1).toUpperCase() + word.slice(1).toLowerCase();
// }

// function titleCase(text) {
//   return text.trim().split(" ").map(capitalize).join(" ");
// }

// console.log(titleCase("ona petrauskaite"));

// console.log(titleCase("JONAS JONAITIS"));
// console.log(titleCase("Ąžuolas Šimkus"));

// // 3.3

// function formatTime(hours, minutes) {
//   const h = String(hours).padStart(2, "0");
//   const m = String(minutes).padStart(2, "0");
//   return `${h}:${m}`;
// }

// console.log(formatTime(9, 5));
// console.log(formatTime(18, 30));
// console.log(formatTime(0, 0));
// console.log(formatTime(7, 45));

// 3.4

// const items = [
//   ["Duona", 1.2],
//   ["Pienas", 0.9],
//   ["Sūris", 4.5],
// ];

// const line = "=".repeat(18);
// let sum = 0;

// console.log(line);

// for (const [name, price] of items) {
//   console.log(`${name.padEnd(10, ".")} ${price.toFixed(2).padStart(6)}eur`);
//   sum += price;
// }
// console.log(line);
// console.log(`${"Viso:".padEnd(10, ".")} ${sum.toFixed(2).padStart(6)} eur`);

// 4.1

// console.log(Number("42px"));
// console.log(parseInt("42px"));
// console.log(Number("  7  "));
// console.log(Number(""));
// console.log(Number("3,5"));
// console.log("5" + 3);
// console.log("5" - 3);
// console.log(0.1 + 0.2 === 0.3);
// console.log(Math.round(2.5), Math.round(-2.5));

// 4.2

// function parsePrice(text) {
//   const clean = text.replace("€", "").replace(",", ".").trim();
//   if (clean === "" || Number.isNaN(Number(clean))) {
//     return null;
//   }
//   return Number(clean);
// }

// console.log(parsePrice("12,50€"));
// console.log(parsePrice("abc"));
// console.log(parsePrice(" 3 €  "));

// 4.3

// function roundTo(value, digits) {
//   return Number(value.toFixed(digits));
// }

// console.log(roundTo(3.14159, 2));
// console.log(roundTo(0.1 + 0.2, 1));
// console.log(roundTo(1234.5678, 1));
// console.log(roundTo(7, 2));

// // 4.4

// function formatPrice(value) {
//   return value.toLocaleString("lt-LT", { style: "currency", currency: "EUR" });
// }

// console.log(formatPrice(12.5));
// console.log(formatPrice(1234567.891));
// console.log(formatPrice(0));
// console.log(formatPrice(0.5));

//5.1
const d = new Date(2026, 11, 10);

console.log(d.getFullYear());
console.log(d.getMonth());
console.log(d.getDate());
console.log(d.getDay());
console.log(new Date(2026, 0, 31).getMonth() + 1);
console.log(new Date(2026, 12, 1).getFullYear());
console.log(new Date("labas").getTime());
console.log(d < new Date(2026, 11, 11));
