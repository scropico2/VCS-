// // 1.1

// const hello = (name) => "Labas, " + name;
// const shout = (text) => text.toUpperCase();
// const handlers = [hello, shout];
// const tools = { hello, shout };

// console.log(typeof hello);
// console.log(handlers.length);
// console.log(handlers[0]("Ona"));
// console.log(tools.shout("ona"));
// console.log(tools["hello"]("Jonas"));
// console.log(typeof hello("Ona"));

// //

// // 1.2

// const ops = {
//   "+": (a, b) => a + b,
//   "-": (a, b) => a - b,
//   "*": (a, b) => a * b,
//   "/": (a, b) => a / b,
// };

// function calc(a, sign, b) {
//   const fn = ops[sign];
//   if (!fn) {
//     return null;
//   }
//   return fn(a, b);
// }

// console.log(calc(6, "*", 7));
// console.log(calc(10, "-", 4));
// console.log(calc(9, "/", 2));
// console.log(calc(1, "%", 2));
// console.log(calc(2, "+", 3));
