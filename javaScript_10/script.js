// // // // // // // // 1.1

// // // // // // // const hello = (name) => "Labas, " + name;
// // // // // // // const shout = (text) => text.toUpperCase();
// // // // // // // const handlers = [hello, shout];
// // // // // // // const tools = { hello, shout };

// // // // // // // console.log(typeof hello);
// // // // // // // console.log(handlers.length);
// // // // // // // console.log(handlers[0]("Ona"));
// // // // // // // console.log(tools.shout("ona"));
// // // // // // // console.log(tools["hello"]("Jonas"));
// // // // // // // console.log(typeof hello("Ona"));

// // // // // // // //

// // // // // // // // 1.2

// // // // // // // const ops = {
// // // // // // //   "+": (a, b) => a + b,
// // // // // // //   "-": (a, b) => a - b,
// // // // // // //   "*": (a, b) => a * b,
// // // // // // //   "/": (a, b) => a / b,
// // // // // // // };

// // // // // // // function calc(a, sign, b) {
// // // // // // //   const fn = ops[sign];
// // // // // // //   if (!fn) {
// // // // // // //     return null;
// // // // // // //   }
// // // // // // //   return fn(a, b);
// // // // // // // }

// // // // // // // console.log(calc(6, "*", 7));
// // // // // // // console.log(calc(10, "-", 4));
// // // // // // // console.log(calc(9, "/", 2));
// // // // // // // console.log(calc(1, "%", 2));
// // // // // // // console.log(calc(2, "+", 3));

// // // // // // // 1.3

// // // // // // // const trim = (s) => s.trim();
// // // // // // // const upper = (s) => s.toUpperCase();
// // // // // // // const exclaim = (s) => s + "!";

// // // // // // // function applyAll(text, steps) {
// // // // // // //   let result = text;
// // // // // // //   for (const step of steps) {
// // // // // // //     result = step(result);
// // // // // // //   }
// // // // // // //   return result;
// // // // // // // }

// // // // // // // console.log(applyAll("  Labas  ", [trim, upper, exclaim]));
// // // // // // // console.log(applyAll("ona", [exclaim, exclaim]));
// // // // // // // console.log(applyAll("abc", []));
// // // // // // // console.log(applyAll(" x ", [upper, trim]));

// // // // // // // 2.1

// // // // // // // const sum = (a, b) => a + b;
// // // // // // // const multiply = (a, b) => a * b;
// // // // // // // const power = (a, b) => a ** b;

// // // // // // // function calculate(a, b, opration) {
// // // // // // //   return opration(a, b);
// // // // // // // }

// // // // // // // console.log(calculate(4, 5, sum));
// // // // // // // console.log(calculate(4, 5, multiply));
// // // // // // // console.log(calculate(2, 10, power));
// // // // // // // console.log(calculate(4, 5, Math.max));
// // // // // // // console.log(calculate(4, 5, (x, y) => x - y));

// // // // // // // 2.2

// // // // // // //for let method

// // // // // // // function each(list, callback) {
// // // // // // //   for (let i = 0; i < list.length; i++) {
// // // // // // //     callback(list[i], i, list);
// // // // // // //   }
// // // // // // // }

// // // // // // //forEach method

// // // // // // // const names = ["Ona", "Jonas", "Rūta"];
// // // // // // // let total = 0;

// // // // // // // names.forEach((name, index) => {
// // // // // // //   console.log(`${index + 1}. ${name}`);
// // // // // // // });

// // // // // // // [4, 9, 2].forEach((n) => {
// // // // // // //   total += n;
// // // // // // // });

// // // // // // // console.log(`Suma: ${total}`);

// // // // // // // 2.3

// // // // // // // function times(count, action) {
// // // // // // //   let result = [];

// // // // // // //   for (let i = 0; i < count; i++) {
// // // // // // //     result.push(action(i));
// // // // // // //   }
// // // // // // //   return result;
// // // // // // // }

// // // // // // // console.log(times(5, (i) => i * i)); // [0, 1, 4, 9, 16]
// // // // // // // console.log(times(3, () => "ha")); // ['ha', 'ha', 'ha']
// // // // // // // console.log(times(0, (i) => i)); // []
// // // // // // // console.log(times(4, (i) => i + 1).join("-"));

// // // // // // // 2.4

// // // // // // // console.log("1");
// // // // // // // setTimeout(() => console.log("2"), 1000);
// // // // // // // setTimeout(() => console.log("3"), 0);
// // // // // // // console.log("4");
// // // // // // // setTimeout(() => console.log("5"), 500);

// // // // // // // // 3.1
// // // // // // // function myMap(list, fn) {
// // // // // // //   const newArr = [];
// // // // // // //   for (let i = 0; i < list.length; i++) {
// // // // // // //     newArr.push(fn(list[i], i));
// // // // // // //   }
// // // // // // //   return newArr;
// // // // // // // }

// // // // // // // console.log(myMap([1, 2, 3], (n) => n * 2));
// // // // // // // console.log(myMap(["a", "b"], (t) => t.toUpperCase()));
// // // // // // // console.log(myMap(["pirmas tekstas", "antras tekstas", "trecias!"], (t, i) => t + i));
// // // // // // // console.log(myMap([], (n) => n));

// // // // // // // 3.2

// // // // // // function myFilter(list, test) {
// // // // // //   const newArr = [];
// // // // // //   for (let i = 0; i < list.length; i++) {
// // // // // //     if (test(list[i], i)) {
// // // // // //       newArr.push(list[i]);
// // // // // //     }
// // // // // //   }
// // // // // //   return newArr;
// // // // // // }

// // // // // // console.log(myFilter([5, 12, 8, 20], (n) => n > 7));
// // // // // // console.log(myFilter(["Ona", "Rūta"], (t) => t.length > 3));
// // // // // // console.log(myFilter([1, 2, 3, 4], (n, i) => i % 2 === 0));
// // // // // // console.log(myFilter([1, 2, 3], () => false));

// // // // // // // 3.3

// // // // // // function count(list, test) {
// // // // // //   return myFilter(list, test).length;
// // // // // // }
// // // // // // console.log(count([5, 12, 8, 20], (n) => n > 7)); // 3
// // // // // // console.log(count(["a", "bb", "cc"], (t) => t.length === 2)); // 2
// // // // // // console.log(count([], (n) => true)); // 0
// // // // // // console.log(count([3, 3, 3], (n) => n === 3));

// // // // // // 3.4

// // // // // // const sortBy = (list, getKey) => list.slice().sort((a, b) => getKey(a) - getKey(b));

// // // // // // const words = ["obuolys", "kiwi", "slyva"];

// // // // // // console.log(sortBy(words, (w) => w.length));
// // // // // // console.log(sortBy(words, (w) => -w.length));
// // // // // // console.log(words);

// // // // // // 4.1

// // // // // // function makeAdder(n) {
// // // // // //   return (x) => x + n;
// // // // // // }

// // // // // // const a = makeAdder(1);
// // // // // // const b = makeAdder(10);

// // // // // // console.log(typeof makeAdder);
// // // // // // console.log(typeof a(5));
// // // // // // console.log(typeof a);
// // // // // // console.log(a === b);
// // // // // // console.log(a(1) + b(1));
// // // // // // console.log(makeAdder(2)(3) === makeAdder(3)(2));

// // // // // // 4.2

// // // // // // const makePower = (exponent) => (base) => base ** exponent;

// // // // // // const square = makePower(2);
// // // // // // const cube = makePower(3);

// // // // // // console.log(square(7));
// // // // // // console.log(cube(3));
// // // // // // console.log([1, 2, 3, 4].map(cube));

// // // // // // 4.3

// // // // // // const addOne = (n) => n + 1;
// // // // // // const double = (n) => n * 2;
// // // // // // const exclaim = (text) => text + "!";

// // // // // // const twice = (fn) => (x) => fn(fn(x)); // arrow function

// // // // // // longer version of double function inside

// // // // // // function twice(fn) {
// // // // // //   return function (x) {
// // // // // //     return fn(fn(x));
// // // // // //   };
// // // // // // }

// // // // // // console.log(twice(addOne)(5));
// // // // // // console.log(twice(double)(5));
// // // // // // console.log(twice(exclaim)("labas"));
// // // // // // console.log(twice(twice(double))(1));

// // // // // // 5.1

// // // // // // function makeAccumulator() {
// // // // // //   let total = 0;
// // // // // //   return (n) => {
// // // // // //     total += n;
// // // // // //     return total;
// // // // // //   };
// // // // // // }
// // // // // // const first = makeAccumulator();
// // // // // // const second = makeAccumulator();
// // // // // // console.log(first(5));
// // // // // // console.log(first(10));
// // // // // // console.log(second(1));
// // // // // // console.log(first(0));
// // // // // // console.log(second(2));

// // // // // // 5.2

// // // // // function makeCounter(start, step) {
// // // // //   let value = start;

// // // // //   return function () {
// // // // //     const current = value;
// // // // //     value += step;
// // // // //     return current;
// // // // //   };
// // // // // }

// // // // // const byOne = makeCounter(1, 1);
// // // // // const byTen = makeCounter(0, 10);
// // // // // const down = makeCounter(5, -1);

// // // // // console.log(byOne(), byOne(), byOne());
// // // // // console.log(byTen(), byTen());
// // // // // console.log(down(), down(), down());
// // // // // console.log(byOne());

// // // // // 5.3
// // // // function makeAccount(start) {
// // // //   let balance = start;

// // // //   return {
// // // //     deposit(amount) {
// // // //       balance += amount;
// // // //     },

// // // //     withdraw(amount) {
// // // //       if (amount > balance) {
// // // //         return false;
// // // //       }
// // // //       balance -= amount;
// // // //       return true;
// // // //     },
// // // //     getBalance() {
// // // //       return balance;
// // // //     },
// // // //   };
// // // // }

// // // // const account = makeAccount(100);

// // // // account.deposit(50);

// // // // console.log(account.getBalance());
// // // // console.log(account.withdraw(30));
// // // // console.log(account.getBalance());
// // // // console.log(account.withdraw(500));
// // // // console.log(account.getBalance());
// // // // console.log(account.balance);

// // // // const other = makeAccount(10);

// // // // console.log(other.getBalance());

// // // // 5.4

// // // function makeNotes() {
// // //   const notes = [];
// // //   return {
// // //     add(text) {
// // //       notes.push(text);
// // //     },
// // //     count() {
// // //       return notes.length;
// // //     },

// // //     list() {
// // //       return [...notes];
// // //     },
// // //   };
// // // }
// // // const notes = makeNotes();

// // // notes.add("Nusipirkti pieno");
// // // notes.add("Paskambinti Onai");

// // // const copy = notes.list();

// // // copy.push("Kažkas svetimas");

// // // console.log(notes.count());
// // // console.log(notes.list());
// // // console.log(copy.length);
// // // console.log(notes.notes);

// // // 6.1

// // // const makeRange = (min, max) => (age) => age >= min && age <= max;
// // // const ages = [12, 17, 18, 35, 64, 65, 70];

// // // const isAdult = makeRange(18, 64);
// // // const isTeen = makeRange(13, 19);

// // // console.log(ages.filter(isAdult));
// // // console.log(ages.filter(isTeen));
// // // console.log(isAdult(65), isAdult(64));

// // // 6.2

// // //arrow method
// // const makeTax = (rate) => (price) => Math.round(price * (1 + rate) * 100) / 100;

// // //full body

// // // const makeTax = (rate) => {
// // //   return (price) => {
// // //     const total = price * (1 + rate);
// // //     return Math.round(total * 100) / 100;
// // //   };
// // // };

// // const withVat = makeTax(0.21);
// // const withReduced = makeTax(0.09);

// // console.log(withVat(100));
// // console.log(withVat(9.99));
// // console.log(withReduced(10));
// // console.log([10, 20, 30].map(withReduced));

// // 6.3

// // const makeLogger = (tag) => {
// //   let count = 0;

// //   return (message) => {
// //     count++;
// //     console.log(` [${tag} #${count}] ${message} `);
// //   };
// // };

// // const info = makeLogger("INFO");
// // const error = makeLogger("KLAIDA");

// // info("Serveris paleistas");
// // info("Prisijungė 3 vartotojai");
// // error("Nepavyko įkelti failo");
// // info("Viskas gerai");

// // // 6.4

// // const makeSorter = (key) => (a, b) => a[key] - b[key];
// // const people = [
// //   { name: "Ona", age: 31, score: 72 },
// //   { name: "Jonas", age: 24, score: 95 },
// //   { name: "Rūta", age: 45, score: 60 },
// // ];

// // const byAge = makeSorter("age");
// // const byScore = makeSorter("score");

// // console.log([...people].sort(byAge).map((p) => p.name));
// // console.log([...people].sort(byScore).map((p) => p.name));
// // console.log(people.map((p) => p.name));

// // // 7.1

// // const texts = ["1", "2", "3"];
// // const numbers = texts.map(parseFloat); // parseInt supranta antra argumenta kaipn skaiciu sistema!
// // console.log(numbers);

// // // 7.2
// // function showMessage() {
// //   console.log("Labas!");
// // }
// // setTimeout(showMessage, 500);
// // console.log("Programa baigta");

// // // 7.3

// const actions = [];
// for (let i = 1; i <= 3; i++) {
//   actions.push(() => `Veiksmas ${i}`);
// }
// console.log(actions[0](), actions[1](), actions[2]());

// // // 7.4

// function makeMultiplier(factor) {
//   return (n) => n * factor;
// }
// const triple = makeMultiplier(3);
// console.log(triple(5));

// // 7.5

// function makeCounter() {
//   let count = 0;
//   return () => {
//     count++;
//     return count;
//   };
// }
// const a = makeCounter();
// const b = makeCounter();
// console.log(a());
// console.log(a());
// console.log(b());
