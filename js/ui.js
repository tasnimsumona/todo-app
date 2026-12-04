const list = document.getElementById("todo-list");
const statusEl = document.getElementById("status");
const count = document.getElementById("count");
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const formMessage = document.getElementById("form-message");

export function showStatus(text) {
  statusEl.textContent = text;
}

export function showFormMessage(text) {
  formMessage.textContent = text;
}

export function onFormSubmit(callback) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    callback(input.value.trim());
    input.value = "";
  });
}

export function renderTodos(todos, onToggle, onDelete) {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("done");

    const title = document.createElement("span");
    title.textContent = todo.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = todo.completed ? "Undo" : "Done";
    toggleBtn.addEventListener("click", () => onToggle(todo.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => onDelete(todo.id));

    li.append(title, toggleBtn, deleteBtn);
    list.appendChild(li);
  });

  const doneCount = todos.filter((t) => t.completed).length;
  count.textContent = `${doneCount} of ${todos.length} completed`;
  statusEl.textContent = todos.length === 0 ? "No tasks yet. Add one." : "";
}