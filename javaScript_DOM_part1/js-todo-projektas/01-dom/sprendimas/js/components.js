// components.js – KOMPONENTAI (UI)
// Kiekvienas komponentas – funkcija, kuri sukuria ir GRĄŽINA elementą.
// Komponentai nekeičia duomenų: apie paspaudimus praneša per gautas funkcijas (onAdd, onToggle, onDelete).

// Meniu nuorodos. Naujus puslapius (pvz., „Straipsniai“) pridėsime čia.
const NAV_LINKS = [
  { title: "Užduotys", href: "index.html" },
  { title: "Straipsniai", href: "#" },
];

function Header() {
  const logo = el("a", { href: "index.html", className: "text-2xl font-bold text-indigo-600" },
    "Atlik",
    el("span", { className: "text-slate-800", textContent: "." })
  );

  const nav = el("nav", { className: "flex items-center gap-6 text-sm font-medium" });
  for (const link of NAV_LINKS) {
    const a = el("a", { href: link.href, textContent: link.title });
    if (link.title === "Užduotys") {
      a.classList.add("text-indigo-600");
    } else {
      a.classList.add("text-slate-500", "hover:text-indigo-600");
    }
    nav.append(a);
  }

  const login = el("a", {
    href: "#",
    className: "rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:border-indigo-500 hover:text-indigo-600",
    textContent: "Prisijungti",
  });

  return el("header", { className: "bg-white shadow-sm" },
    el("div", { className: "mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4" }, logo, nav, login)
  );
}

function TodoForm(onAdd, hasError) {
  const input = el("input", {
    id: "todo-input",
    type: "text",
    placeholder: "Ką reikia padaryti?",
    autocomplete: "off",
    className: "min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 focus:border-indigo-500 focus:outline-none",
  });

  const button = el("button", {
    type: "submit",
    className: "rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700",
    textContent: "Pridėti",
  });

  const form = el("form", {
    className: "flex gap-3",
    onSubmit: (event) => {
      event.preventDefault(); // neleidžiame puslapiui persikrauti
      onAdd(input.value.trim());
    },
  }, input, button);

  const wrapper = el("div", {}, form);

  if (hasError) {
    wrapper.append(el("p", { className: "mt-2 text-sm text-red-600", textContent: "Įveskite užduoties pavadinimą." }));
  }

  return wrapper;
}

function TodoItem(todo, onToggle, onDelete) {
  const toggleBtn = el("button", {
    type: "button",
    title: "Pažymėti kaip atliktą",
    className: "flex size-7 shrink-0 items-center justify-center rounded-full border-2",
    onClick: () => onToggle(todo.id),
  });

  // Užduoties tekstas – visada per textContent (saugu)
  const title = el("span", { className: "flex-1", textContent: todo.title });

  const deleteBtn = el("button", {
    type: "button",
    className: "rounded-md px-3 py-1 text-sm text-slate-400 hover:bg-red-50 hover:text-red-600",
    textContent: "Ištrinti",
    onClick: () => onDelete(todo.id),
  });

  const item = el("li", { className: "flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3" },
    toggleBtn, title, deleteBtn
  );

  // Atliktos užduoties išvaizda – tik klasės
  if (todo.done) {
    item.classList.add("bg-slate-50");
    toggleBtn.classList.add("border-emerald-500", "bg-emerald-500", "text-white");
    toggleBtn.textContent = "✓";
    title.classList.add("text-slate-400", "line-through");
  } else {
    toggleBtn.classList.add("border-slate-300", "hover:border-emerald-500");
  }

  return item;
}

function TodoList(todos, onToggle, onDelete) {
  if (todos.length === 0) {
    return el("p", { className: "mt-6 py-8 text-center text-slate-400", textContent: "Užduočių nėra. Pridėkite pirmą!" });
  }

  const list = el("ul", { className: "mt-6 flex flex-col gap-3" });
  for (const todo of todos) {
    list.append(TodoItem(todo, onToggle, onDelete));
  }
  return list;
}

function Footer() {
  return el("footer", { className: "py-6 text-center text-sm text-slate-400" },
    "© 2026 Atlik. Mokomasis projektas · ",
    el("a", {
      href: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
      target: "_blank",
      className: "underline hover:text-indigo-600",
      textContent: "MDN: DOM",
    })
  );
}
