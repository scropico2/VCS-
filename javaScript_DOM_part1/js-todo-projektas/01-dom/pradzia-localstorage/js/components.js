// components.js – KOMPONENTAI (UI)
// Kiekvienas komponentas – funkcija, kuri sukuria elementus su el() ir GRĄŽINA vieną elementą.
// Komponentai nekeičia duomenų: apie paspaudimus praneša per gautas funkcijas (onAdd, onToggle, onDelete).
// Tailwind klases rašykite į className. Spalvas ir tarpus galite rinktis patys – žiūrėkite tikslas.png.

// Meniu nuorodos. Naujus puslapius (pvz., „Straipsniai“) pridėsime čia.
const NAV_LINKS = [
  { title: "Užduotys", href: "index.html" },
  { title: "Straipsniai", href: "#" },
];
// ===== PAVYZDYS (jau parašytas): Footer =====
// HTML atitikmuo:
//   <footer class="...">© 2026 Atlik. Mokomasis projektas · <a href="..." target="_blank">MDN: DOM</a></footer>
function Footer() {
  return el(
    "footer",
    { className: "py-6 text-center text-sm text-slate-400" },
    "© 2026 Atlik. Mokomasis projektas · ",
    el("a", {
      href: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
      target: "_blank",
      className: "underline hover:text-indigo-600",
      textContent: "MDN: DOM",
    }),
  );
}

// ===== 3 UŽDUOTIS: Header =====
// HTML atitikmuo:
//   <header>                                   ← baltas fonas, šešėlis
//     <div>                                    ← max-w-3xl mx-auto, flex, justify-between
//       <a href="index.html">Atlik<span>.</span></a>
//       <nav>
//         <a href="index.html">Užduotys</a>     ← aktyvi: indigo spalva
//         <a href="#">Straipsniai</a>
//       </nav>
//       <a href="#">Prisijungti</a>            ← atrodo kaip mygtukas su rėmeliu
//     </div>
//   </header>
// 3.1 Sukurkite logotipą – nuorodą su span viduje
// 3.2 Sukurkite nav ir ciklu (for...of NAV_LINKS) įdėkite po vieną <a> kiekvienai nuorodai
// 3.3 Aktyviai nuorodai („Užduotys“) pridėkite kitą spalvą su classList.add
// 3.4 Sukurkite nuorodą „Prisijungti“ ir viską sudėkite į header → div

function Header(user, onLogout) {
  const logo = el(
    "a",
    { href: "index.html", className: "text-xl font-bold text-indigo-600" },
    "Atlik",
    el("span", { className: "text-indigo-600" }, "."),
  );
  //
  const nav = el("nav", { className: "flex gap-6" });
  for (const link of NAV_LINKS) {
    const a = el("a", {
      href: link.href,
      textContent: link.title,
      className: "text-slate-600 hover:text-indigo-600",
    });

    //
    if (link.href === "index.html") {
      a.classList.add("text-indigo-600", "font-semibold");
      a.classList.remove("text-slate-600");
    }
    nav.append(a);
  }
  //
  const right = el("div", { className: "flex items-center gap-3" });

  if (user) {
    right.append(
      el("span", { textContent: user.name }),
      el("button", {
        type: "button",
        textContent: "Atsijungti",
        className: "border border-slate-300 rounded-lg px-4 py-2 hover:bg-slate-100",
        onClick: onLogout,
      }),
    );
  }
  //
  return el(
    "header",
    { className: "bg-white shadow" },
    el("div", { className: "max-w-3xl mx-auto flex justify-between items-center p-4" }, logo, nav, right),
  );
}

// ===== 4 UŽDUOTIS: TodoItem ir TodoList =====
// TodoItem HTML atitikmuo:
//   <li>
//     <button type="button">✓</button>          ← apvalus; paspaudus kviečia onToggle(todo.id)
//     <span>Perskaityti DOM skaidres</span>     ← todo.title per textContent
//     <button type="button">Ištrinti</button>   ← paspaudus kviečia onDelete(todo.id)
//   </li>
// 4.1 Sukurkite abu mygtukus ir span; onClick: () => onToggle(todo.id)
// 4.2 Sudėkite juos į li (flex, items-center, gap, rėmelis)
// 4.3 Jei todo.done – žalias apskritimas su „✓“, tekstas perbrauktas (line-through) ir pilkas
// 4.4 Grąžinkite li
function TodoItem(todo, onToggle, onDelete) {
  const toggleBtn = el("button", {
    type: "button",
    className: "w-6 h-6 rounded-full border border-slate-300 flex items-center justify center text-sm shrink-0",
    onClick: () => onToggle(todo.id),
  });
  const title = el("span", {
    className: "text-slate-800",
    textContent: todo.title,
  });
  const deleteBtn = el("button", {
    type: "button",
    className: "ml-auto text-sm text-slate-500 hover:text-red-600",
    textContent: "Ištrinti",
    onClick: () => onDelete(todo.id),
  });

  if (todo.done) {
    toggleBtn.textContent = "✓";
    toggleBtn.classList.remove("border-slate-300");
    toggleBtn.classList.add("bg-green-500", "border-green-500", "text-white");

    title.classList.remove("text-slate-800");
    title.classList.add("line-through", "text-slate-400");
  }

  return el(
    "li",
    {
      className: "flex items-center gap-3 border border-slate-200 rounded-lg p-3 bg-white",
    },
    toggleBtn,
    title,
    deleteBtn,
  );
}
// TodoList grąžina:
//   - jei užduočių nėra: <p>Užduočių nėra. Pridėkite pirmą!</p>
//   - kitaip: <ul> su TodoItem kiekvienai užduočiai (for...of)
function TodoList(todos, isLoading, onToggle, onDelete) {
  if (isLoading) {
    return el("p", {
      className: "text-slate-500 text-center py-6",
      textContent: "Kraunama...",
    });
  }
  if (todos.length === 0) {
    return el("p", {
      className: "text-slate-500 text-center py-6",
      textContent: "Užduočių nėra. Pridėkite pirmą!",
    });
  }
  const ul = el("ul", { className: "flex flex-col gap-2" });
  for (const todo of todos) {
    ul.append(TodoItem(todo, onToggle, onDelete));
  }
  return ul;
}
// ===== 6 UŽDUOTIS: TodoForm =====
// HTML atitikmuo:
//   <div>
//     <form>                                                 ← flex, gap-3
//       <input id="todo-input" type="text" placeholder="Ką reikia padaryti?">   ← flex-1 min-w-0
//       <button type="submit">Pridėti</button>
//     </form>
//     <p>Įveskite užduoties pavadinimą.</p>                  ← TIK jei hasError === true, raudonas
//   </div>
// 6.1 Formai pridėkite onSubmit: (event) => { event.preventDefault(); onAdd(input.value.trim()); }
// 6.2 Klaidos <p> pridėkite su append tik tada, kai hasError yra true
function TodoForm(onAdd, hasError) {
  const input = el("input", {
    id: "todo-input",
    type: "text",
    placeholder: "Ką reikia padaryti?",
    className: "flex-1 min-w-0 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-600",
  });
  const button = el("button", {
    type: "submit",
    textContent: "Pridėti",
    className: "bg-indigo-600 text-white rounded-lg px-4 py-2 hover:bg-indigo-700",
  });
  const form = el(
    "form",
    {
      className: "flex gap-3",
      onSubmit: (event) => {
        event.preventDefault();
        onAdd(input.value.trim());
      },
    },
    input,
    button,
  );
  const wrapper = el("div", {}, form);

  if (hasError) {
    wrapper.append(
      el("p", {
        className: "text-red-600 text-sm mt-2",
        textContent: "Įveskite užduoties pavadinimą.",
      }),
    );
  }

  return wrapper;
}

const INPUT_CLASS = "rounded-lg border border-slate-300 px-4 py-3 focus:border-indigo-500 focus:outline-none";
const LABEL_CLASS = "flex flex-col gap-1 text-sm font-medium";

function LoginForm(onLogin, errorMessage) {
  const email = el("input", { type: "email", placeholder: "simas249@gmail.com", className: INPUT_CLASS });
  const password = el("input", { type: "password", className: INPUT_CLASS });

  const form = el(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (event) => {
        event.preventDefault();
        onLogin(email.value.trim(), password.value);
      },
    }, // the settings end here, but el( is still open
    el("label", { className: LABEL_CLASS }, "El. paštas", email),
    el("label", { className: LABEL_CLASS }, "Slaptažodis", password),
    el("button", {
      type: "submit",
      className: "rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700",
      textContent: "Prisijungti",
    }),
  ); // el("form") closes here
  const card = el(
    "section",
    { className: "mx-auto max-w-md rounded-2xl bg-white p-6 shadow-md" },
    el("h1", { className: "mb-6 text-2xl font-bold", textContent: "Prisijungimas" }),
    form,
  );
  if (errorMessage) {
    card.append(
      el("p", {
        className: "mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600",
        textContent: errorMessage,
      }),
    );
  }
  return card;
}

function RegisterForm(onRegister, errorMessage, onSwitch) {
  const name = el("input", { type: "text", placeholder: "Simas", className: INPUT_CLASS });
  const email = el("input", { type: "email", placeholder: "Simastestmail@gmail.com", className: INPUT_CLASS });
  const password = el("input", { type: "password", placeholder: "bent 6 simboliai", className: INPUT_CLASS });

  const form = el(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (event) => {
        event.preventDefault();
        onRegister(name.value.trim(), email.value.trim(), password.value);
      },
    },
    el("label", { className: LABEL_CLASS }, "Vardas", name),
    el("label", { className: LABEL_CLASS }, "El. paštas", email),
    el("label", { className: LABEL_CLASS }, "Slaptažodis", password),
    el("button", { type: "submit", className: BUTTON_CLASS, textContent: "Registruotis" }),
  );

  return AuthCard("Registracija", form, errorMessage, "Jau turite paskyrą? Prisijungti", onSwitch);
}
