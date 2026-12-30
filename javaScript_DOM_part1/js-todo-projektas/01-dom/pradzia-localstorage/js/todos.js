// todos.js – DUOMENYS (data)
// Čia saugome užduočių masyvą ir funkcijas, kurios jį keičia.
// Šis failas NIEKO nežino apie HTML: jokio document, querySelector ar el().
// Vėlesnėje pamokoje šias funkcijas pakeisime netikru serveriu (localStorage + async).

// let todos = [
//   { id: 1, title: "Perskaityti DOM skaidres", done: true },
//   { id: 2, title: "Sukurti užduočių sąrašo maketą", done: false },
//   { id: 3, title: "Pridėti mygtuką „Ištrinti“", done: false },
// ];

// // Grąžina visas užduotis (jau parašyta)
// function getTodos() {
//   return todos;
// }

// // ===== 5 UŽDUOTIS: DUOMENŲ FUNKCIJOS =====

// // 5.1 addTodo(title)
// //     Sukurkite objektą { id: Date.now(), title: title, done: false },
// //     įdėkite jį į masyvo galą (push) ir grąžinkite (return).
// function addTodo(title) {
//   const todo = {
//     id: Date.now(),
//     title: title,
//     done: false,
//   };
//   todos.push(todo);
//   return todo;
// }

// // 5.2 toggleTodo(id)
// //     Raskite užduotį pagal id (todos.find) ir pakeiskite done į priešingą reikšmę (!).
// function toggleTodo(id) {
//   const todo = todos.find((t) => t.id === id);
//   if (todo) {
//     todo.done = !todo.done;
//   }
// }

// // 5.3 deleteTodo(id)
// //     Palikite masyve tik tas užduotis, kurių id NESUTAMPA (todos.filter).
// function deleteTodo(id) {
//   todos = todos.filter((t) => t.id !== id);
// }
// console.log(todos);

// CRUD ASYNC//AWAIT

const COLLECTION = "todos";

async function getTodos() {
  await delay();
  return readCollection(COLLECTION);
}

async function createTodo(title) {
  await delay();
  const todos = readCollection(COLLECTION);
  const todo = {
    id: Date.now(),
    title: title,
    done: false,
  };
  todos.push(todo);
  writeCollection(COLLECTION, todos);
  return todo;
}

async function updateTodo(id, changes) {
  await delay();
  const todos = readCollection(COLLECTION);
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    Object.assign(todo, changes);
  }
  writeCollection(COLLECTION, todos);
  return todo;
}
async function deleteTodo(id) {
  await delay();
  const todos = readCollection(COLLECTION).filter((t) => t.id !== id);
  writeCollection(COLLECTION, todos);
}
async function getTodos() {
  await delay();
  const user = getCurrentUser();
  return readCollection("todos").filter((t) => t.userId === user.userId);
}

async function createTodo(title) {
  await delay();
  const user = getCurrentUser();
  const todos = readCollection("todos");
  const todo = {
    id: Date.now(),
    userId: user.userId,
    title: title,
    done: false,
  };
  todos.push(todo);
  writeCollection("todos", todos);
  return todo;
}
