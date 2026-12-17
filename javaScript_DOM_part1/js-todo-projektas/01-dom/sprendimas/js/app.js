// app.js – PROGRAMA (App)
// Laiko būseną, apdoroja veiksmus ir perpiešia visą puslapį.

const root = document.querySelector("#app");

let hasError = false; // ar rodyti klaidą po forma

// ----- Veiksmai (handlers): keičia duomenis ir perpiešia -----

function handleAdd(title) {
  if (title === "") {
    hasError = true;
  } else {
    hasError = false;
    addTodo(title);
  }
  render();
  document.querySelector("#todo-input").focus();
}

function handleToggle(id) {
  toggleTodo(id);
  render();
}

function handleDelete(id) {
  deleteTodo(id);
  render();
}

// ----- Pagrindinis komponentas -----

function App() {
  const todos = getTodos();
  const doneCount = todos.filter((t) => t.done).length;

  const heading = el("div", { className: "mb-6 flex items-end justify-between gap-4" },
    el("h1", { className: "text-2xl font-bold sm:text-3xl", textContent: "Mano užduotys" }),
    el("p", { className: "whitespace-nowrap text-sm text-slate-500", textContent: "Atlikta: " + doneCount + " iš " + todos.length })
  );

  const card = el("section", { className: "rounded-2xl bg-white p-4 shadow-md sm:p-6" },
    heading,
    TodoForm(handleAdd, hasError),
    TodoList(todos, handleToggle, handleDelete)
  );

  return el("div", { className: "flex min-h-screen flex-col" },
    Header(),
    el("main", { className: "mx-auto w-full max-w-3xl flex-1 px-4 py-10" }, card),
    Footer()
  );
}

// ----- Piešimas -----

function render() {
  root.textContent = "";   // išvalome seną puslapį
  root.append(App());      // sukuriame naują pagal dabartinius duomenis
}

render();
