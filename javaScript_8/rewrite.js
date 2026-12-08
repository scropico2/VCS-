const customer = { name: "Ona", address: { city: "Vilnius" } };
const items = [
  { name: "duona", price: 1.2, amount: 2 },
  { name: "pienas", price: 0.9, amount: 3 },
];

function createOrder(id, customer, items, { express = false, note = "" } = {}) {
  return { id, customer, items: [...items], express, note };
}

console.log(createOrder(1, "Simas", ["Miltai"]));
const order = createOrder(1, "Simas", ["Miltai"]);
console.log(order.items[0]);
console.log(createOrder(2, "Jonas", ["Pienas"], { express: true, note: "greitai" }));

function cityOf(order) {
  return order.customer?.address?.city ?? "nežinomas";
}
console.log(cityOf({ customer: { address: { city: "Vilnius" } } }));
console.log(cityOf({}));

function mostExpensive(items) {
  const prices = items.map(function (item) {
    return item.price;
  });

  return Math.max(...prices);
}
console.log(mostExpensive(items));

function addItem(order, item) {
  return {
    ...order,
    items: [...order.items, item],
  };
}

const newOrder = addItem(order, "Grybai");
console.log(newOrder.items); // dasisdeda prie turimo
console.log(order.items); // orginalas islieka

/*

function describe(order) {
  var name = order.customer.name;
  var total = 0;

  for (var i = 0; i < order.items.length; i++) {
    total = total + order.items[i].price * order.items[i].amount;
  }

  return "Užsakymas " + order.id + " (" + name + "): " + total.toFixed(2) + " €" + (order.express ? " [skubus]" : "");
}

var order = createOrder(1, customer, items, { express: true });
var plain = createOrder(2, { name: "Jonas" }, items);
var bigger = addItem(plain, { name: "sūris", price: 4.5, amount: 1 });
*/
