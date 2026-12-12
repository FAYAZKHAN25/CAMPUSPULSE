const today = document.getElementById("today");
today.textContent = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" }).format(new Date());

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

function updateTaskCount() {
  const remaining = [...taskList.querySelectorAll('input[type="checkbox"]')].filter(box => !box.checked).length;
  taskCount.textContent = String(remaining).padStart(2, "0");
}

taskList.addEventListener("change", event => {
  if (event.target.matches('input[type="checkbox"]')) {
    event.target.closest("li").classList.toggle("done", event.target.checked);
    updateTaskCount();
  }
});

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const value = taskInput.value.trim();
  if (!value) return;

  const item = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  const text = document.createElement("span");
  const date = document.createElement("small");

  checkbox.type = "checkbox";
  text.textContent = value;
  date.textContent = "Added";
  label.append(checkbox, text);
  item.append(label, date);
  taskList.append(item);
  taskInput.value = "";
  updateTaskCount();
});

updateTaskCount();
