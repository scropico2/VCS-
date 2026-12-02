// Mini projektas

// 8.1

function printUsers(list) {
  if (list.length === 0) {
    console.log("Sarasas tuscias");
    return;
  }

  for (let i = 0; i < list.length; i++) {
    console.log(i + 1 + ". " + list[i]);
  }
  console.log("Is viso: " + list.length);
}

printUsers(["Simas", "Ernestas"]);
printUsers([]);
printUsers(["Simas"]);

// 8.2

function formatName(name) {
  return name[0].toUpperCase() + name.slice(1).toLowerCase();
}

function addUser(list, name) {
  if (name === "") {
    return false;
  }

  const formatted = formatName(name);
  if (list.includes(formatted)) {
    return false;
  }

  list.push(formatted);
  return true;
}

const users = ["Simas", "Ernestas"];

console.log(addUser(users, "Rūta"));
console.log(addUser(users, "simas"));
console.log(addUser(users, "LINA"));
console.log(addUser(users, ""));
console.log(users);

// 8.3

function removeUser(list, name) {
  const index = list.indexOf(name);

  if (index === -1) {
    return false;
  }

  list.splice(index, 1);
  return true;
}

console.log(removeUser(users, "Ernestas"));
console.log(removeUser(users, " Jacop"));
console.log(removeUser(users, "Lina"));
console.log(users);

//8.4

function searchUsers(list, text) {
  const result = [];
  for (const name of list) {
    if (name.toLowerCase().includes(text.toLowerCase())) {
      result.push(name);
    }
  }
  return result;
}

console.log(searchUsers(users, "as"));
console.log(searchUsers(users, "SI"));
console.log(searchUsers(users, "lin"));
console.log(searchUsers(users, "x"));

//8.5

function getStats(list) {
  if (list.length === 0) {
    return "Sarasas tuscias";
  }

  let longest = list[0];

  for (const name of list) {
    if (name.length > longest.length) {
      longest = name;
    }
  }
  return "Is viso: " + list.length + ", ilgiausias: " + longest;
}

console.log(getStats(users));
console.log(getStats(["Ruta"]));
console.log(getStats([]));
console.log(getStats(["Ona", "Egle", "Simas", "AAADAAAMKUS"]));
