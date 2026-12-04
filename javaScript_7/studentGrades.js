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
