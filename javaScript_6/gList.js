const names = ["duona", "pienas", "suris", "kiausiniai", "sviestas", "jogurtas"];
const prices = [1.2, 0.9, 4.5, 3.2, 2.8, 0.7];

function printProducts(names, prices) {
  if (names.length === 0) {
    console.log("Sarasas tuscias");
    return;
  }
  const lines = names.map((n, i) => `${i + 1}. ${n} - ${prices}`);
  for (const line of lines) {
    console.log(line);
  }
  console.log(`Is viso: ${names.length}`);
}
printProducts(names, prices);
