// //Then Chaining!

// function wait(ms) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve();
//     }, ms);
//   });
// }

// wait(1000)
//   .then(() => {
//     console.log("This is the very first happening");
//     return wait(1000);
//   })
//   .then(() => {
//     console.log("This is the second happening");
//     return wait(1000);
//   })
//   .then(() => {
//     console.log("This is the third!");
//     return wait(1000);
//   });

// function makeGreet(name, callback) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(`Hello, there, ${name}!`);
//     }, 1000);
//   });
// }

// function makeNumber(number, callback) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(`Bzzzz this is your number..:  ${number}!`);
//     });
//   }, 500);
// }

// function getBornDate() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("1999-01-27");
//     });
//   }, 2000);
// }

// makeGreet("Simas")
//   .then((text) => {
//     console.log(text);
//     return makeNumber(100);
//   })
//   .then((text) => {
//     console.log(text);
//     return getBornDate();
//   })
//   .then((date) => {
//     console.log(`My born date is ${date}`);
//   });

Promise.resolve(5)
  .then((number) => {
    return number * 2;
  })
  .then((number) => {
    return number + 10;
  })
  .then((result) => {
    console.log(result);
  });
