// Safe Scanner

const defaults = { theme: "light", fontSize: 16, language: "lt" };

function safeParse(text, fallback) {
  try {
    return JSON.parse(text) ?? fallback;
  } catch {
    return fallback;
  }
}
const rules = {
  theme: (value) => value === "light" || value === "dark",
  fontSize: (value) => value === "number" && value >= 10 && value <= 40,
  language: (value) => value === "string" && value.length === 2,
};

function readSettings(text) {
  const parsed = safeParse(text, {});
  const result = {};

  for (const key in defaults) {
    if (Object.hasOwn(parsed, key)) {
      if (rules[key](parsed[key])) {
        result[key] = parsed[key]; // laukas yra ir tinkamas
      } else {
        console.log(`Pataisyta: ${key}`); // laukas yra, bet netinkamas
        result[key] = defaults[key];
      }
    } else {
      result[key] = defaults[key]; // lauko nėra: tyliai numatytoji
    }
  }

  return result;
}

console.log(readSettings('{"theme": "dark", "fontSize": 20}'));
console.log(readSettings("{ blogas"));
console.log(readSettings('{"theme": "mėlyna", "fontSize": "didelis"}'));
console.log(readSettings('{"language": "en", "fontSize": 5, "theme": "dark"}'));
