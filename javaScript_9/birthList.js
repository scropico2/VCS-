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
