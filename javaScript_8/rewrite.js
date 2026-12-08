var customer = { name: "Ona", address: { city: "Vilnius" } };
var items = [
  { name: "duona", price: 1.2, amount: 2 },
  { name: "pienas", price: 0.9, amount: 3 },
];

function createOrder(id, customer, items, options) {
  options = options || {};
  var express = options.express !== undefined ? options.express : false;
  var note = options.note || "";

  return { id: id, customer: customer, items: items.slice(), express: express, note: note };
}

function cityOf(order) {
  if (order.customer && order.customer.address && order.customer.address.city) {
    return order.customer.address.city;
  }

  return "nežinomas";
}

function mostExpensive(items) {
  var prices = items.map(function (item) {
    return item.price;
  });

  return Math.max.apply(null, prices);
}

function addItem(order, item) {
  var copy = Object.assign({}, order);
  copy.items = order.items.concat([item]);

  return copy;
}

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

console.log(describe(order));
console.log(describe(plain));
console.log(describe(bigger));
console.log(cityOf(order));
console.log(cityOf(plain));
console.log(mostExpensive(bigger.items));
console.log(plain.items.length);
console.log(order);
