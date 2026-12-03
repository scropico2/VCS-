const items = ["Adidas", "Nike", "Reebook", "Zara"];
const prices = [240, 100, 400, 150];

function addItem(name, price) {
  items.push(name);
  prices.push(price);
}

function removeItem(name) {
  const index = items.indexOf(name);
  if (index === -1) {
    return false;
  }

  items.splice(index, 1);
  prices.splice(index, 1);
  return true;
}

function printCart() {
  if (items.length === 0) {
    console.log("Krepselis tuscias");
    return;
  }

  let total = 0;

  for (let i = 0; i < items.length; i++) {
    console.log(`${i + 1} . ${items[i]} - ${prices[i].toFixed(2)} eur`);
    total += prices[i];
  }
  console.log(`Is viso: ${total.toFixed(2)} eur`);
}

addItem("Gucci", 320);
removeItem("Reebook");
printCart();
