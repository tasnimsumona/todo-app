import { fetchTodos } from "./api.js";
import { renderTodos, showStatus, showFormMessage, onFormSubmit } from "./ui.js";

let todos = [];

function render() {
  renderTodos(todos, toggleTodo, deleteTodo);
}

function toggleTodo(id) {
  todos = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  render();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  render();
}

function addTodo(title) {
  if (title === "") {
    showFormMessage("Task title cannot be empty.");
    return;
  }
  showFormMessage("");
  todos.push({ id: Date.now(), title: title, completed: false });
  render();
}

async function init() {
  showStatus("Loading...");
  try {
    todos = await fetchTodos();
    showStatus("");
    render();
  } catch (error) {
    showStatus("Could not load tasks. Please check your internet and try again.");
  }
}

onFormSubmit(addTodo);
init();