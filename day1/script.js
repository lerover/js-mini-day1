const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const totalCount = document.querySelector("#totalCount");
const activeCount = document.querySelector("#activeCount");
const doneCount = document.querySelector("#doneCount");
const dateLabel = document.querySelector("#dateLabel");

const STORAGE_KEY = "luxuryTodoTasks";

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

dateLabel.textContent = new Intl.DateTimeFormat("en", {
  weekday: "short",
  month: "short",
  day: "numeric"
}).format(new Date());

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function updateStats() {
  const done = tasks.filter((task) => task.completed).length;
  const active = tasks.length - done;

  totalCount.textContent = tasks.length;
  activeCount.textContent = active;
  doneCount.textContent = done;
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;
    item.dataset.id = task.id;

    const completeButton = document.createElement("button");
    completeButton.className = "complete-btn";
    completeButton.type = "button";
    completeButton.setAttribute("aria-label", "Mark task complete");
    completeButton.textContent = task.completed ? "✓" : "";

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", "Delete task");
    deleteButton.textContent = "×";

    item.append(completeButton, taskText, deleteButton);
    taskList.appendChild(item);
  });

  emptyState.classList.toggle("show", tasks.length === 0);
  updateStats();
}

function addTask(text) {
  tasks.unshift({
    id: Date.now().toString(),
    text,
    completed: false
  });

  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }

    return task;
  });

  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (!text) {
    taskInput.focus();
    return;
  }

  addTask(text);
  taskInput.value = "";
  taskInput.focus();
});

taskList.addEventListener("click", (event) => {
  const item = event.target.closest(".task-item");

  if (!item) {
    return;
  }

  if (event.target.closest(".complete-btn")) {
    toggleTask(item.dataset.id);
  }

  if (event.target.closest(".delete-btn")) {
    deleteTask(item.dataset.id);
  }
});

renderTasks();
