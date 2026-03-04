// ===== Counter =====
let count = 0;
const countEl = document.getElementById("count");
const btnMinus = document.getElementById("btnMinus");
const btnReset = document.getElementById("btnReset");
const btnPlus = document.getElementById("btnPlus");

function renderCount() {
  countEl.textContent = count;
}

btnMinus.addEventListener("click", () => {
  count--;
  renderCount();
});

btnPlus.addEventListener("click", () => {
  count++;
  renderCount();
});

btnReset.addEventListener("click", () => {
  count = 0;
  renderCount();
});

renderCount();

// ===== Mini Todo (lưu localStorage) =====
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

const STORAGE_KEY = "basic_todos";
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((text, index) => {
    const li = document.createElement("li");
    li.className = "item";

    const span = document.createElement("span");
    span.textContent = text;

    const btn = document.createElement("button");
    btn.className = "remove";
    btn.type = "button";
    btn.textContent = "X";
    btn.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(span);
    li.appendChild(btn);
    todoList.appendChild(li);
  });
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = todoInput.value.trim();
  if (!value) return;

  todos.unshift(value);
  todoInput.value = "";
  saveTodos();
  renderTodos();
});

renderTodos();

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();