const USERS = [
  { id: 1, name: "Simas", email: "simas249@gmail.com", password: "simas249" },
  { id: 2, name: "Ema", email: "emaforthewin@gmail.com", password: "ema249" },
];

async function login(email, password) {
  await delay();
  const user = USERS.find((u) => u.email === email && u.password === password);
  if (!user) {
    throw new Error("Neteisingas el.paštas arba slaptažodis");
  }
  const payload = { userId: user.id, name: user.name };
  return btoa(JSON.stringify(payload));
}

function saveToken(token) {
  localStorage.setItem("token", token);
}
function getCurrentUser() {
  const token = localStorage.getItem("token");
  if (token === null) {
    return null;
  }
  return JSON.parse(atob(token));
}
function logout() {
  localStorage.removeItem("token");
}
