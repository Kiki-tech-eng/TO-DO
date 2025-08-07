'use strict';

const taskInput = document.getElementById("task-input");
const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks(filter = 'all') {
  taskList.innerHTML = "";

  let filteredTasks = [...tasks];
  if (filter === "completed") {
    filteredTasks = filteredTasks.filter(task => task.completed);
  } else if (filter === "pending") {
    filteredTasks = filteredTasks.filter(task => !task.completed);
  }

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `<li class="text-center text-gray-500">No tasks found</li>`;
    return;
  }

  filteredTasks.forEach(task => {
    const li = document.createElement("li");

    li.className = "flex justify-between items-center border-b pb-2";

    li.innerHTML = `
      <span class="${task.completed ? "line-through text-gray-400" : "text-gray-800"}">
        ${task.text}
      </span>
      <div class="flex gap-2">
        <button
          onclick="toggleTask(${task.id})"
          class="text-sm bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
          ${task.completed ? "Undo" : "Complete"}
        </button>
        <button
          onclick="deleteTask(${task.id})"
          class="text-sm bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
          Delete
        </button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

taskForm.addEventListener("submit", e => {
  e.preventDefault();
  const text = taskInput.value.trim();

  if (text) {
    const task = {
      id: Date.now(),
      text,
      completed: false
    };

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskInput.value = "";
    renderTasks();
  }
});

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function filterList(status) {
  renderTasks(status);
}

// Initial render
renderTasks();
