function loadTasks(filterText = "", filterType = "all") {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    // 🔍 Search filter
    let matchesSearch = task.text.toLowerCase().includes(filterText.toLowerCase());

    // 📌 Status filter
    let matchesFilter =
      filterType === "all" ||
      (filterType === "completed" && task.done) ||
      (filterType === "pending" && !task.done);

    if (matchesSearch && matchesFilter) {
      let li = document.createElement("li");
      li.className = task.done ? "completed" : "";

      // Task span
      let span = document.createElement("span");
      span.textContent = task.text;
      span.onclick = () => toggleTask(index);
      span.ondblclick = () => editTask(index, span);

      // Action buttons
      let actions = document.createElement("div");
      actions.innerHTML = `
        <button class="action" onclick="toggleTask(${index})">✔</button>
        <button class="action" onclick="deleteTask(${index})">❌</button>
      `;

      li.appendChild(span);
      li.appendChild(actions);
      list.appendChild(li);
    }
  });
}

function addTask() {
  let input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: input.value, done: false });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";
  applyFilters();
}

function toggleTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks[index].done = !tasks[index].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  applyFilters();
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  applyFilters();
}

// ✨ Edit task feature
function editTask(index, spanElement) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  let input = document.createElement("input");
  input.type = "text";
  input.value = tasks[index].text;
  input.className = "edit-input";

  spanElement.replaceWith(input);
  input.focus();

  input.onblur = () => saveEdit(index, input);
  input.onkeypress = (e) => {
    if (e.key === "Enter") saveEdit(index, input);
  };
}

function saveEdit(index, inputElement) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let newText = inputElement.value.trim();
  if (newText) {
    tasks[index].text = newText;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
  applyFilters();
}

/* 🌙 Dark Mode Toggle */
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

/* 🔎 Search + 📌 Filter */
function applyFilters() {
  let searchText = document.getElementById("searchInput").value;
  let filterType = document.getElementById("filterSelect").value;
  loadTasks(searchText, filterType);
}

function applyFilters() {
  let searchText = document.getElementById("searchInput").value;
  let filterType = document.getElementById("filterSelect").value;
  loadTasks(searchText, filterType);
  updateTaskCounter();
}

function updateTaskCounter() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let completed = tasks.filter(t => t.done).length;
  let pending = tasks.length - completed;

  document.getElementById("completedCount").textContent = `${completed} Completed`;
  document.getElementById("pendingCount").textContent = `${pending} Pending`;
}

// 🔗 Clickable counters
document.getElementById("completedCount").addEventListener("click", () => {
  document.getElementById("filterSelect").value = "completed";
  applyFilters();
});

document.getElementById("pendingCount").addEventListener("click", () => {
  document.getElementById("filterSelect").value = "pending";
  applyFilters();
});


applyFilters();


  const bubblesContainer = document.querySelector(".bubbles");

  function createBubble() {
    let bubble = document.createElement("span");

    // Random size
    let size = Math.random() * 40 + 15; 
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;

    // Random position
    bubble.style.left = Math.random() * 100 + "%";

    // Random animation duration
    let duration = Math.random() * 15 + 10; 
    bubble.style.animationDuration = `${duration}s`;

    // Hover → pop
    bubble.addEventListener("mouseenter", () => {
      bubble.style.transform = "scale(0.3) translateY(-50px)";
      bubble.style.opacity = "0";
      setTimeout(() => {
        bubble.remove();
        createBubble(); // respawn a new bubble
      }, 300);
    });

    bubblesContainer.appendChild(bubble);

    // Auto remove after animation ends & respawn
    setTimeout(() => {
      bubble.remove();
      createBubble();
    }, duration * 1000);
  }

  // Create initial bubbles
  for (let i = 0; i < 15; i++) {
    createBubble();
  }

