// Project broken program
// debugging exercise project
// 7.1 - 7.5

const menu = { kava: 2.5, arbata: 1.8, pyragas: 3.9 };

const rawOrders = [
  '{"name": "Ona", "items": ["kava", "kava", "pyragas"], "vip": true}',
  '{"name": "Jonas", "items": ["arbata", "arbata", "arbata"]}',
  '{"name": "Rūta", "items": ["sultys"]}',
  '{"name": "Lukas", "items": []}',
  '{name: "Mantas", "items": ["kava"]}',
  '{"name": "Eglė", "items": ["kava", "pyragas", "pyragas"], "vip": true}',
];

// 7.4: custom error
function validationError(message) {
  const error = new Error(message);
  error.name = "ValidationError";
  return error;
}

function parseOrder(text) {
  let order;
  try {
    order = JSON.parse(text);
  } catch {
    throw validationError("Blogas JSON");
  }
  if (order.items.length === 0) {
    throw validationError("Užsakymas tuščias");
  }
  return order;
}

function priceOf(product) {
  const price = menu[product];
  if (price === undefined) {
    throw validationError("Nėra prekės: " + product);
  }
  return price;
}

function orderTotal(order) {
  let total = 0;
  for (let i = 0; i < order.items.length; i++) {
    total += priceOf(order.items[i]);
  }
  if (order.vip) {
    total = total * 0.9;
  }
  return Math.round(total * 100) / 100;
}

// 7.2 and 7.5: counters
let done = 0;
let failed = 0;
let checked = 0;
let revenue = 0;

for (let i = 0; i < rawOrders.length; i++) {
  try {
    const order = parseOrder(rawOrders[i]);
    const total = orderTotal(order);

    console.log(`Užsakymas ${i + 1} (${order.name}): ${total.toFixed(2)} €`);
    done++;
    revenue += total;
  } catch (error) {
    if (error.name !== "ValidationError") {
      throw error;
    }
    console.log(`Užsakymas ${i + 1} praleistas: ${error.message}`);
    failed++;
  } finally {
    checked++;
  }
}

console.log(`Peržiūrėta: ${checked}`);
console.log(`Apdorota: ${done}`);
console.log(`Praleista: ${failed}`);
console.log(`Pajamos: ${revenue.toFixed(2)} €`);
