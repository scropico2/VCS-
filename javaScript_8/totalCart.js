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

console.log(result2.length);

function removeItem(list, id) {
  return list.filter((product) => product.id !== id);
}

function setAmount(list, id, amount) {
  if (amount <= 0) {
    return removeItem(list, id);
  }
  return list.map((product) => (product.id === id ? { ...product, amount: amount } : product));
}

console.log(total(cart).toFixed(2)); // 3.30
console.log(cart.length); // 2
console.log(addItem(cart, { id: 1, name: "Batai", price: 1.2, amount: 3 })[0].amount); // 5
console.log(addItem(cart, { id: 3, name: "sūris", price: 4.5, amount: 1 }).length); // 3
console.log(setAmount(cart, 2, 0).length); // 1
console.log(setAmount(cart, 1, 7)[0].amount); // 7
console.log(cart[0].amount); // 2
