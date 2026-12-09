const cart = [
  { Num: 1, name: "Batai", price: 240, amount: 3 },
  { Num: 2, name: "Kelnės", price: 120, amount: 4 },
];

function total(list) {
  return list.reduce((sum, { price, amount }) => sum + price * amount, 0);
}

console.log(total([cart[0]]).toFixed(2));
console.log(total([cart[1]]).toFixed(2));
