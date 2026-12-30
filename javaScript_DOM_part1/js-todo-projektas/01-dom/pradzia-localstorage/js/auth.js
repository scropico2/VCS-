const USERS = [
  { id: 1, name: "Simas", email: "simas249@gmail.com", password: "simas249" },
  { id: 2, name: "Ema", email: "emaforthewin@gmail.com", password: "ema249" },
];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function register(name, email, password) {
  await delay();
  if (name === "" || email === "" || password === "") {
    throw new Error("Užpildykite visus laukus");
  }
  if (!EMAIL_REGEX.test(email)) {
    throw new Error("Neteisingas el. pašto formatas");
  }
  if (password.length < 6) {
    throw new Error("Slaptažodis turi būti bent 6 simbolių");
  }
  const users = readCollection("users");
  if (users.find((u) => u.email === email)) {
    throw new Error("Toks el. paštas jau užregistruotas");
  }
  const user = {
    id: Date.now(),
    name: name,
    email: email,
    password: password,
  };
  users.push(user);
  writeCollection("users", users);
  return createToken(user);
}
function createToken(user) {
  const payload = {
    userId: user.id,
    name: user.name,
  };
  return btoa(encodeURIComponent(JSON.stringify(payload)));
}
async function login(email, password) {
  await delay();
  const users = readCollection("users");
  const user = readCollection("users").find((u) => u.email === email && u.password === password);
  if (!user) {
    throw new Error("Neteisingas el.paštas arba slaptažodis");
  }
  return createToken(user);
}

function saveToken(token) {
  localStorage.setItem("token", token);
}
function getCurrentUser() {
  const token = localStorage.getItem("token");
  if (token === null) {
    return null;
  }
  return JSON.parse(decodeURIComponent(atob(token)));
}
function logout() {
  localStorage.removeItem("token");
}
