// // // //

// // // // 1.2

// // // // function getPrice(product) {
// // // //   return product.price.toFixed(2);
// // // // }
// // // // function showPrice(product) {
// // // //   return product.name + ": " + getPrice(product) + " €";
// // // // }
// // // // const products = [{ name: "Pienas", price: 1.2 }, { name: "Duona" }];
// // // // console.log(showPrice(products[0]));
// // // // console.log(showPrice(products[1]));

// // // // 1.3

// // // const student = { name: "Ona", grades: [8, 9, 10, 7] };
// // // function average(list) {
// // //   let sum = 0;
// // //   for (const grade of list) {
// // //     sum += grade;
// // //   }
// // //   return sum / list.length;
// // // }
// // // console.log("Vardas: " + student.name);
// // // console.log("Vidurkis: " + average(student.grades));
// // // console.log("Geriausias: " + Math.max(...student.grades));

// // // 2.1

// // function test(value) {
// //   try {
// //     console.log("try pradžia");
// //     console.log(value.toUpperCase());
// //     console.log("try pabaiga");
// //   } catch (error) {
// //     console.log("catch: " + error.name);
// //   } finally {
// //     console.log("finally");
// //   }

// //   console.log("po try");
// // }

// // test("ona");
// // test(null);

// // // 2.2

// // const products = [
// //   { name: "Pienas", price: 1.2 },
// //   null,
// //   { name: "Duona", price: 0.99 },
// //   { name: "Sūris" },
// //   { name: "Kava", price: 5 },
// // ];

// // for (let i = 0; i < products.length; i++) {
// //   try {
// //     const product = products[i];

// //     console.log(`${product.name}: ${product.price.toFixed(2)} €`);
// //   } catch (error) {
// //     console.log(`Praleista ${i + 1} : ${error.message} `);
// //   }
// // }

// // // 2.3
// // let loading = false;

// // function parseUser(text) {
// //   loading = true;
// //   console.log("Kraunama...");
// //   try {
// //     return JSON.parse(text);
// //   } catch {
// //     console.log("Blogas JSON");
// //     return null;
// //   } finally {
// //     loading = false;
// //     console.log("Baigta");
// //   }
// // }

// // console.log(parseUser('{"name": "Ona"}'));
// // console.log(parseUser("{ blogas JSON"));
// // console.log(`loading: ${loading}`);

// // 2.4

// // setTimeout(() => {
// //   try {
// //     const user = null;
// //     console.log(user.name);
// //   } catch (error) {
// //     console.log("Gauta klaida: " + error.message);
// //   }
// // }, 500);

// // console.log("Laikmatis paleistas");
// // console.log("Programa baigta ");

// // 3.1

// // const first = new Error("Nėra ryšio");
// // const second = new TypeError("Blogas tipas");
// // console.log(first.message);
// // console.log(second.name);
// // console.log(second instanceof TypeError);
// // console.log(first instanceof TypeError);
// // console.log(second instanceof Error);
// // console.log(String(first));
// // console.log(typeof second);

// // 3.2

// // Čia parašyk addToCart

// // function addToCart(quantity) {
// //   if (!Number.isInteger(quantity)) {
// //     throw new TypeError("Kiekis turi buti sveikas skaicius");
// //   }
// //   if (quantity < 1 || quantity > 10) {
// //     throw new RangeError("Kiekis turi buti nuo 1 iki 10");
// //   }
// //   return quantity;
// // }

// // const inputs = [3, 0, "5", 11, 2.5, 10];

// // for (const input of inputs) {
// //   try {
// //     console.log("Pridėta: " + addToCart(input));
// //   } catch (error) {
// //     console.log(error.name + ": " + error.message);
// //   }
// // }

// // 3.3

// // const stock = 5;

// // function addToCart(quantity) {
// //   if (!Number.isInteger(quantity)) {
// //     throw new TypeError("Kiekis turi būti sveikas skaičius");
// //   }

// //   if (quantity < 1 || quantity > 10) {
// //     throw new RangeError("Kiekis turi būti nuo 1 iki 10");
// //   }

// //   if (quantity > stock) {
// //     throw new Error("Sandėlyje yra tik " + stock);
// //   }

// //   return quantity;
// // }

// // function tryAdd(quantity) {
// //   try {
// //     const added = addToCart(quantity);
// //     return "Prideta: " + added;
// //   } catch (error) {
// //     if (error instanceof TypeError) {
// //       return "Ivesk sveika skaiciu";
// //     } else if (error instanceof RangeError) {
// //       return "Pasirink nuo 1 iki 10";
// //     } else {
// //       throw error;
// //     }
// //   }
// // }

// // try {
// //   console.log(tryAdd(3));
// //   console.log(tryAdd("5"));
// //   console.log(tryAdd(0));
// //   console.log(tryAdd(8));
// // } catch (error) {
// //   console.log("Kita klaida: " + error.message);
// // }

// // 3.4
// function validationError(field, message) {
//   const error = new Error(message);

//   error.name = "ValidationError";
//   error.field = field;

//   return error;
// }

// function validateUser(user) {
//   if (user.name === "") {
//     throw validationError("name", "Vardas Privalomas!");
//   }
//   if (!user.email.includes("@")) {
//     throw validationError("email", "Neteisingas el. pastas");
//   }
//   return `Vartotojas ${user.name}: gerai`;
// }

// const users = [
//   { name: "Ona", email: "ona@vcs.lt" },
//   { name: "", email: "jonas@vcs.lt" },
//   { name: "Rūta", email: "ruta.vcs.lt" },
// ];

// for (const user of users) {
//   try {
//     console.log(validateUser(user));
//   } catch (error) {
//     console.log(`${error.name} (${error.field}): ${error.message}`);
//   }
// }

// 4.1
// function show(text) {
//   try {
//     console.log(JSON.parse(text));
//   } catch (error) {
//     console.log(error.name);
//   }
// }

// show('{"vardas": "Ona"}');
// show("");
// show("[1, 2, 3]");
// show("{'vardas': 'Ona'}");
// show("null");
// show("true");
// show("{vardas: 1}");

// 4.2

// function safeParse(text, fallback) {
//   try {
//     return JSON.parse(text) ?? fallback;
//   } catch (error) {
//     return fallback;
//   }
// }

// const saved = '{"theme": "dark"}';
// const broken = "{ theme: dark";

// console.log(safeParse(saved, {}));
// console.log(safeParse(broken, {}));
// console.log(safeParse(null, { theme: "light" }));
// console.log(safeParse("[1, 2, 3]", []));
// console.log(safeParse("not json", []));

// // 4.3
// const defaults = { theme: "light", fontSize: 16, language: "lt" };

// function safeParse(text, fallback) {
//   try {
//     return JSON.parse(text) ?? fallback;
//   } catch {
//     return fallback;
//   }
// }

// function readSettings(text) {
//   const parsed = safeParse(text, {});
//   return { ...defaults, ...parsed };
// }

// console.log(readSettings('{"theme": "dark"}'));
// console.log(readSettings("{ blogas"));
// console.log(readSettings('{"fontSize": 20, "language": "en"}'));
// console.log(readSettings(null));

// 5.1

// const products = [
//   { name: "Pienas", price: 1.2, stock: 40 },
//   { name: "Duona", price: "0.99", stock: 15 },
//   { name: "Sūris", price: 4.5, stock: -3 },
//   { name: "Kava", stock: 8 },
// ];

// console.table(products);

// console.log(typeof products[1].price);
// console.log(typeof products[2].stock);
// console.log()

// 5.2

// const orders = [
//   { id: 1, total: 25 },
//   { id: 2, total: 0 },
//   { id: 3, total: -4 },
//   { id: 4, total: 120 },
//   { id: 5, total: -1 },
// ];
// console.group("Uzsakymu pletra");
// for (const order of orders) {
//   if (order.total < 0) {
//     console.error(`Užsakymas ${order.id}: neigiama suma`);
//   } else if (order.total === 0) {
//     console.warn(`Užsakymas ${order.id}: nulinė suma`);
//   } else {
//     console.log(`Užsakymas ${order.id}: ${order.total} €`);
//   }
// }
// console.groupEnd();

// // 6.1

// const user = { firstName: "Ona", lastName: "Kazlauskaitė" };
// console.log(user.firstName.toUpperCase());
// console.log(user.lastName.toUpperCase());

// 6.2

// function sumPrices(prices) {
//   let total = 0;
//   for (const price of prices) {
//     total += price;
//   }
//   console.log("Suma: " + total);
//   console.log("Su pristatymu: " + (total + 3));
// }
// sumPrices([5, 12, 3]);

// 6.3

// const scores = [7, 9, 6, 10, 8];
// let best = 0;
// for (const score of scores) {
//   if (score > best) {
//     best = score;
//   }
// }
// console.log("Geriausias: " + best);

// 6.4

// const text = '{"users": [{"name": "Ona"}, {"name": "Jonas"}]}';
// const data = JSON.parse(text);
// const names = data.users.map((user) => user.name);
// console.log(names);

// // 6.5
// const quantities = [2, 1, 4];
// let total = 0;
// for (const quantity of quantities) {
//   total += quantity;
// }
// console.log("Prekių viso: " + total);

// 6.5

function checkAge(age) {
  if (age >= 18) {
    return "Pilnametis";
  }
  return "Nepilnametis";
}
console.log(checkAge(25));
console.log(checkAge(12));
console.log(checkAge(18));

// 6.7
function loadSettings(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    // nieko nedarome
  }
}
const settings = loadSettings('{ "theme": "dark" }');
console.log(settings.theme);
