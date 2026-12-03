const text = prompt("Ask me a question").split(" ");

function longest(words) {
  let result = words[0];
  for (let i = 1; i < words.length; i++) {
    if (words[i].length > result.length) {
      result = words[i];
    }
  }
  return result;
}

function reversed(words) {
  const copy = words.slice();
  copy.reverse();
  return copy.join(" ");
}

function capitalize(words) {
  const result = [];
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    result.push(word[0].toUpperCase() + word.slice(1));
  }

  return result.join(" ");
}

console.log(`Žodžių: ${text.length}`);
console.log(`Ilgiausias: ${longest(text)}`);
console.log(`Atvirkščiai: ${reversed(text)}`);
console.log(`Antraštė: ${capitalize(text)}`);
