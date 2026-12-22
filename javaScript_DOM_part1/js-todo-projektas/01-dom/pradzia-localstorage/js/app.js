// app.js – PROGRAMA (App)
// Laiko būseną, apdoroja veiksmus ir perpiešia visą puslapį.

const root = document.querySelector("#app");
let todos = [];
let isLoading = true;
let hasError = false; // ar rodyti klaidą po forma

// ===== 2 UŽDUOTIS: App ir render =====
// App() surenka visą puslapį iš komponentų ir grąžina vieną elementą:
//   <div>                         ← flex flex-col min-h-screen
//     Header()
//     <main>                      ← max-w-3xl mx-auto, flex-1
//       <section>                 ← balta kortelė
//         <div><h1>Mano užduotys</h1><p>Atlikta: 1 iš 3</p></div>
//         TodoForm(handleAdd, hasError)
//         TodoList(todos, handleToggle, handleDelete)
//       </section>
//     </main>
//     Footer()
//   </div>
// 2.1 Pradėkite nuo paprasto: grąžinkite div su Footer() ir patikrinkite, ar jis matosi
// 2.2 Kai parašysite Header, TodoList, TodoForm (3, 4, 6 užduotys) – įdėkite juos čia
// 2.3 Skaitliukas: kiek užduočių done === tr
function App() {
  return el(
    "div",
    { className: "flex flex-col min-h-screen" },
    Header(),
    el(
      "main",
      {
        className: "max-w-3xl mx-auto w-full p-4 flex flex-col gap-4 flex-1",
      },
      TodoForm(handleAdd, hasError),
      TodoList(todos, isLoading, handleToggle, handleDelete),
      el("button", {
        type: "button",
        textContent: "Ištrinti atliktas",
        className: "mt-4 self-center bg-red-600 text-white rounded-lg px-5 py-2 hover:bg-red-700",
        onClick: deleteDone,
      }),
      Footer(),
    ),
  );
}

// render() išvalo #app ir įdeda naują App()
// 2.4 root.textContent = ""; root.append(App());
function render() {
  root.textContent = "";
  root.append(App());
}
async function loadTodos() {
  todos = await getTodos();
  isLoading = false;
  render();
}
render();
loadTodos();

// ===== 6–7 UŽDUOTIS: veiksmai (handlers) =====
// Kiekvienas veiksmas pakeičia duomenis (todos.js) ir iškviečia render().

// 6.3 handleAdd(title): jei title tuščias – hasError = true; kitaip hasError = false ir addTodo(title).
//     Po to render() ir grąžinkite žymeklį į lauką: document.querySelector("#todo-input").focus()
// function handleAdd(title) {
//   if (title === "") {
//     hasError = true;
//   } else {
//     hasError = false;
//     addTodo(title);
//   }
//   render();
//   document.querySelector("#todo-input").focus();
// }

// // 7.1 handleToggle(id): toggleTodo(id) ir render()
// function handleToggle(id) {
//   toggleTodo(id);
//   render();
// }

// // 7.2 handleDelete(id): deleteTodo(id) ir render()
// function handleDelete(id) {
//   deleteTodo(id);
//   render();
// }
// function deleteDone() {
//   todos = todos.filter((todo) => !todo.done);
//   render();
// }

// Pirmas piešimas atidarius puslapį (atkomentuokite, kai parašysite render)
// render();

async function handleAdd(title) {
  if (title === "") {
    hasError = true;
    render();
    document.querySelector("#todo-input").focus();
    return;
  }
  hasError = false;
  await createTodo(title);
  await loadTodos();
  document.querySelector("#todo-input").focus();
}

async function handleToggle(id) {
  const todo = todos.find((t) => t.id === id);
  await updateTodo(id, { done: !todo.done });
  await loadTodos();
}
async function handleDelete(id) {
  await deleteTodo(id);
  await loadTodos();
}
async function deleteDone() {
  const doneTodos = todos.filter((t) => t.done);
  for (const todo of doneTodos) {
    await deleteTodo(todo.id);
  }
  await loadTodos();
}
