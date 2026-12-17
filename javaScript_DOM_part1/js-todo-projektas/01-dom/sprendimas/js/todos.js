// todos.js – DUOMENYS (data)
// Čia saugome užduočių masyvą ir funkcijas, kurios jį keičia.
// Šis failas NIEKO nežino apie HTML: jokio document, querySelector ar el().
// Vėlesnėje pamokoje šias funkcijas pakeisime netikru serveriu (localStorage + async).

let todos = [
  { id: 1, title: "Perskaityti DOM skaidres", done: true },
  { id: 2, title: "Sukurti užduočių sąrašo maketą", done: false },
  { id: 3, title: "Pridėti mygtuką „Ištrinti“", done: false },
];

// Grąžina visas užduotis
function getTodos() {
  return todos;
}

// Sukuria naują užduotį ir įdeda ją į masyvo galą
function addTodo(title) {
  const todo = {
    id: Date.now(), // unikalus skaičius – milisekundės nuo 1970 m.
    title: title,
    done: false,
  };
  todos.push(todo);
  return todo;
}

// Perjungia užduoties būseną: atlikta ↔ neatlikta
function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  todo.done = !todo.done;
  return todo;
}

// Pašalina užduotį iš masyvo
function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
}
