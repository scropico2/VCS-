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

function describe({ id, customer: { name }, items, express }) {
  const total = items.reduce((sum, { price, amount }) => sum + price * amount, 0);
  return `Užsakymas ${id} (${name}): ${total.toFixed(2)} eur`;
}

const order2 = {
  id: 4,
  customer: { name: "Remigijus" },
  items: [
    { name: "Alus", price: 4, amount: 3 },
    { name: "Saldainiai", price: 2.6, amount: 7 },
  ],
  express: false,
};
console.log(describe(order2));

function withoutNote(order) {
  const { note, ...rest } = order;
  return rest;
}

const withNote = createOrder(5, "John", ["Gerimai"], { note: "greitai" });
console.log(withNote);
console.log(withoutNote(withNote));
console.log(withNote.note);

function changeAmount(order, name, amount) {
  return { ...order, items: order.items.map((item) => (item.name === name ? { ...item, amount } : item)) };
}

const changed = changeAmount(order2, "Alus", 10);

console.log(changed.items);
console.log(order2.items[0].amount);
console.log(describe(changed));
