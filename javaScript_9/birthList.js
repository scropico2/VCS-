// 8.1

const today = new Date(2026, 11, 10);
const raw = [
  { name: "  ona petrauskaitė", birth: "2001-05-17" },
  { name: "JONAS JONAITIS", birth: "1998-12-24" },
  { name: "rūta", birth: "2026-02-30" },
  { name: "lukas kazlauskas", birth: "2003-12-10" },
  { name: "gabija", birth: "1996-03-02" },
  { name: "petras", birth: "abc" },
  { name: "tomas", birth: "2001-01-05" },
];

function capitalize(word) {
  return word.slice(0, 1).toUpperCase() + word.slice(1).toLowerCase();
}

function titleCase(text) {
  return text.trim().split(" ").map(capitalize).join(" ");
}

function formatDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
}
function parseDate(text) {
  const parts = text.trim().split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return null;
  }

  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() + 1 !== month || date.getDate() !== day) {
    return null;
  }
  return date;
}
function calcAge(birth, today) {
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
}
function daysUntilBirthday(birth, today) {
  let next = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());

  if (next < today) {
    next = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
  }
  const diff = next - today;
  return Math.round(diff / 86400000);
}

function yearsText(n) {
  const lastDigit = n % 10;
  const lastTwo = n % 100;

  if (lastDigit === 0 || (lastTwo >= 11 && lastTwo <= 19)) {
    return n + " metų";
  }
  return n + " metai";
}

console.log(raw.length);
console.log(formatDate(today));

function cleanPerson(entry) {
  return {
    name: titleCase(entry.name),
    birth: parseDate(entry.birth),
  };
}

const people = raw.map(cleanPerson);

// console.log(people[0].name);
// console.log(people[2].birth);
// console.log(people[1].name);
// console.log(formatDate(people[3].birth));

function describe(person, today) {
  const { name, birth } = person;
  if (birth === null) {
    return `${name}: neteisinga gimimo data`;
  }
  const age = calcAge(birth, today);
  const days = daysUntilBirthday(birth, today);
  const base = `${name} (${formatDate(birth)}), ${yearsText(age)}`;
  if (days === 0) {
    return `${base}, siandien!`;
  }
  return `${base}, uz. ${days} d.`;
}

// console.log(describe(people[0], today));
// console.log(describe(people[3], today));
// console.log(describe(people[2], today));
// console.log(describe(people[4], today));
// console.log(describe(people[5], today));

function sortByBirthday(list, today) {
  return list
    .filter((person) => person.birth !== null)
    .sort((a, b) => daysUntilBirthday(a.birth, today) - daysUntilBirthday(b.birth, today));
}

function averageAge(list, today) {
  const valid = list.filter((person) => person.birth !== null);
  if (valid.length === 0) {
    return 0;
  }
  const sum = valid.reduce((total, person) => total + calcAge(person.birth, today), 0);
  return Number((sum / valid.length).toFixed(1));
}

// console.log(sortByBirthday(people, today)[0].name);
// console.log(sortByBirthday(people, today)[4].name);
// console.log(sortByBirthday(people, today).length);
// console.log(people.length);
// console.log(people[0].name);

// console.log(averageAge(people, today));
// console.log(averageAge(people.slice(0, 2), today));
// console.log(averageAge([people[3]], today));
// console.log(averageAge([people[2]], today));

const sorted = sortByBirthday(people, today);
const invalid = people.filter((person) => person.birth === null);
const all = [...sorted, ...invalid];

console.log(`Artimiausi gimtadieniai nuo ${formatDate(today)}`);

for (const person of all) {
  console.log(describe(person, today));
}

console.log(`Vidutinis amžius: ${averageAge(people, today)}`);
