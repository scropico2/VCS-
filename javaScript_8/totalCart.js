const cart = [
  { id: 1, name: "Batai", price: 240, amount: 3 },
  { id: 2, name: "Kelnės", price: 120, amount: 4 },
];

function total(list) {
  return list.reduce((sum, { price, amount }) => sum + price * amount, 0);
}

console.log(total([cart[0]]).toFixed(2));
console.log(total([cart[1]]).toFixed(2));

function addItem(list, item) {
  const exists = list.find((product) => product.id === item.id);

  if (exists) {
    return list.map((product) =>
      product.id === item.id ? { ...product, amount: product.amount + item.amount } : product,
    );
  }
  return [...list, item];
}
const result = addItem(cart, { id: 1, name: "duona", price: 1.2, amount: 3 });
console.log(addItem(cart, { id: 1, name: "Batai", price: 1.2, amount: 3 }));
console.log(result[0].amount);
const result2 = addItem(cart, { id: 3, name: "sūris", price: 4.5, amount: 1 });
cons;
console.log(result2.length);
