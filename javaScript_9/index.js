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

function splitDate(text) {
  const [year, month, day] = text.split("-").map(Number);
  return { year, month, day };
}

console.log(splitDate("2026-12-10"));
console.log(splitDate("1999-01-05").month);
console.log(splitDate("2000-02-29").day);
