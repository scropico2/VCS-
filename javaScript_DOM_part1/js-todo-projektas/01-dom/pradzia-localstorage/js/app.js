// app.js – PROGRAMA (App)
// Laiko būseną, apdoroja veiksmus ir perpiešia visą puslapį.

const root = document.querySelector("#app");
let todos = [];
let isLoading = true;
let hasError = false; // ar rodyti klaidą po forma
let loginError = "";

// function App() {
//   return el(
//     "div",
//     { className: "flex flex-col min-h-screen" },
//     Header(),
//     el(
//       "main",
//       {
//         className: "max-w-3xl mx-auto w-full p-4 flex flex-col gap-4 flex-1",
//       },
//       TodoForm(handleAdd, hasError),
//       TodoList(todos, isLoading, handleToggle, handleDelete),
//       el("button", {
//         type: "button",
//         textContent: "Ištrinti atliktas",
//         className: "mt-4 self-center bg-red-600 text-white rounded-lg px-5 py-2 hover:bg-red-700",
//         onClick: deleteDone,
//       }),
//       Footer(),
//     ),
//   );
// }

function TodoPage() {
  return el(
    "div",
    { className: "flex flex-col gap-4" },
    TodoForm(handleAdd, hasError),
    TodoList(todos, isLoading, handleToggle, handleDelete),
    el("button", {
      type: "button",
      textContent: "Ištrinti atliktas",
      className: "mt-4 self-center bg-red-600 text-white rounded-lg px-5 py-2 hover:bg-red-700",
      onClick: deleteDone,
    }),
  );
}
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
if (getCurrentUser()) {
  loadTodos();
}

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
async function handleLogin(email, password) {
  try {
    const token = await login(email, password);
    saveToken(token);
    loginError = "";
    isLoading = true;
    render();
    await loadTodos();
  } catch (error) {
    loginError = error.message;
    render();
  }
}
function handleLogout() {
  logout(); // calls the function from auth.js
  todos = [];
  loginError = "";
  render();
}
function App() {
  const user = getCurrentUser();
  let page;
  if (user) {
    page = TodoPage();
  } else {
    page = LoginForm(handleLogin, loginError);
  }
  return el(
    "div",
    { className: "flex flex-col min-h-screen" },
    Header(user, handleLogout),
    el("main", { className: "max-w-3xl mx-auto w-full p-4 flex-1" }, page),
    Footer(),
  );
}
