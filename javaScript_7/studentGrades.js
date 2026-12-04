// 8.1

const students = [
  { name: "Ona", grades: [8, 9, 10, 7] },
  { name: "Jonas", grades: [5, 6, 4, 7] },
  { name: "Rūta", grades: [10, 9, 10, 10] },
  { name: "Lina", grades: [3, 5, 4, 2] },
  { name: "Tomas", grades: [7, 8, 6, 9] },
  { name: "Aistė", grades: [] },
];

function average(grades) {
  if (grades.length === 0) {
    return 0;
  }

  const sum = grades.reduce((sum, g) => sum + g, 0);
  return sum / grades.length;
}

for (const s of students) {
  console.log(`${s.name}: ${average(s.grades).toFixed(2)}`);
}

console.log(average(students[0].grades));
console.log(average(students[2].grades));

// 8.2

function makeRow(students) {
  return {
    name: students.name,
    average: average(students.grades),
  };
}

const rows = students.map(makeRow);

for (const row of rows) {
  console.log(`${row.name}: ${row.average.toFixed(2)}`);
}

console.table(rows);

// 8.3

function passedNames(rows, limit) {
  const passed = rows.filter((row) => row.average >= limit);

  const names = passed.map((row) => row.name);
  return names;
}

console.log(passedNames(rows, 5));
console.log(passedNames(rows, 9));
console.log(passedNames(rows, 10));

// 8.4
function bestRow(rows) {
  return rows.reduce((best, row) => (row.average > best.average ? row : best), rows[0]);
}

const best = bestRow(rows);
const groupAverage = average(rows.map((r) => r.average));

console.log(`Geriausias: ${best.name} (${best.average.toFixed(2)})`);
console.log(`Grupės vidurkis: ${groupAverage.toFixed(2)}`);

// 8.5
function ranking(rows) {
  return rows.slice().sort((a, b) => b.average - a.average);
}

function namesAbc(rows) {
  return rows.map((row) => row.name).sort((a, b) => a.localeCompare(b, "lt"));
}

const ranked = ranking(rows);
for (let i = 0; i < ranked.length; i++) {
  console.log(`${i + 1}. ${ranked[i].name} - ${ranked[i].average.toFixed(2)}`);
}

console.log(namesAbc(rows));
console.log(rows[0].name); // still Ona, so rows was not changed

// 8.6
const text = JSON.stringify(rows);
const loaded = JSON.parse(text);

console.log(typeof text);
console.log(loaded.length);
console.log(JSON.stringify(loaded[2]));
console.log(loaded === rows);
console.log(passedNames(loaded, 5));
