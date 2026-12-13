// 8.1

const forms = [
  { name: "Ona", email: "ona@vcs.lt", age: 25, password: "labas12345" },
  { name: "J", email: "jonas.vcs.lt", age: 17, password: "abc" },
  { name: "Rūta", email: "ruta@mail.lt", age: 130, password: "ruta12345" },
  { name: "", email: "", age: "", password: "" },
  { name: "Lukas", email: "lukas@vcs", age: 30, password: "slaptas123" },
];

const required = () => (value) => (String(value).trim() === "" ? "Laukas privalomas" : null);

const minLength = (n) => (value) => (String(value).length >= n ? null : `Bent ${n} simb.`);

const maxLength = (n) => (value) => (String(value).length <= n ? null : `Daugiausiai ${n} simb.`);

const range = (min, max) => (value) => {
  const num = Number(value);
  return num >= min && num <= max ? null : `Turi būti nuo ${min} iki ${max}`;
};

const email = () => (value) => {
  const parts = String(value).split("@");
  const valid = parts.length === 2 && parts[0] !== "" && parts[1].includes(".");
  return valid ? null : "Neteisingas el. pastas!";
};

console.log(required()("")); // "Laukas privalomas"
console.log(required()("Ona")); // null
console.log(minLength(3)("ab")); // "Bent 3 simb."
console.log(maxLength(5)("abcdef")); // "Daugiausiai 5 simb."
console.log(range(18, 120)(17)); // "Turi būti nuo 18 iki 120"
console.log(range(18, 120)(25)); // null
console.log(email()("jonas.vcs.lt")); // "Neteisingas el. paštas"
console.log(email()("lukas@vcs")); // "Neteisingas el. paštas"
console.log(email()("ona@vcs.lt"));

// 8.2

const validate = (value, rules) => rules.map((rule) => rule(value)).filter((msg) => msg !== null);

const nameRules = [required(), minLength(2), maxLength(30)];
const ageRules = [required(), range(18, 120)];

// 8.3

const schema = {
  name: [required(), minLength(2), maxLength(30)],
  email: [required(), email()],
  age: [required(), range(18, 120)],
  password: [minLength(8)],
};

const validateForm = (form, schema) => {
  const errors = {};

  for (const field of Object.keys(schema)) {
    const found = validate(form[field], schema[field]);
    if (found.length > 0) {
      errors[field] = found[0];
    }
  }
  return errors;
};

console.log(validateForm(forms[0], schema)); // {}
console.log(validateForm(forms[2], schema)); // {age: 'Turi būti nuo 18 iki 120'}
console.log(validateForm(forms[4], schema)); // {email: 'Neteisingas el. paštas'}
console.log(validateForm(forms[1], schema).name); // Bent 2 simb.
console.log(validateForm(forms[3], schema).email); // Laukas privalomas
console.log(validateForm(forms[2], schema).name); // undefined

// 8.4

const makeFormChcker = (schema) => (form) => validateForm(form, schema);

const check = makeFormChcker(schema);
const countErrors = (errors) => Object.keys(errors).length;

// 8.5

const formatReport = (number, errors) => {
  const fields = Object.keys(errors);

  if (fields.length === 0) {
    return [`Forma ${number} : viskas gerai!`];
  }

  const lines = fields.map((field) => `${field}: ${errors[field]}`);
  return [`Forma ${number}: klaidų: ${fields.length}`, ...lines];
};

console.log(formatReport(1, check(forms[0]))[0]); // Forma 1: viskas gerai
console.log(formatReport(2, check(forms[1])).length); // 5
console.log(formatReport(2, check(forms[1]))[0]); // Forma 2: klaidų: 4

// 8.6

forms.forEach((form, index) => {
  formatReport(index + 1, check(form)).forEach((line) => console.log(line));
  const validCount = forms.filter((form) => countErrors(check(form)) === 0).length;
  console.log(`Teisingų formų: ${validCount} iš ${forms.length}`);
});
