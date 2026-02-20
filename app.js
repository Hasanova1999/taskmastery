// ---- Proyektin Vəziyyəti (State Management) ---- //
// Tapşırıqlar siyahısını massiv (array) formatında saxlayırıq.
// Hər bir tapşırıq bir obyektdir: id, mətn, prioritet və tamamlanma statusu.
let tasks = [
 { id: 1, text: "JavaScript Funksiyalarını Öyrən", priority: "high", completed: true },
 { id: 2, text: "Array Metodlarını Master Et", priority: "high", completed: false },
 { id: 3, text: "DOM Manipulyasiyasını Anla", priority: "medium", completed: false }
];

let currentFilter = "all"; // Aktiv filtr (hamısı, vacib və ya tamamlanmış)
let searchQuery = ""; // Axtarış sözü

// ---- DOM Elementlərinin Seçilməsi (Selectors) ---- //
// HTML-dəki elementləri JavaScript-də idarə etmək üçün onları dəyişənlərə bağlayırıq.
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const totalCount = document.getElementById("totalCount");
const highCount = document.getElementById("highCount");
const clearCompletedBtn = document.getElementById("clearCompleted");

// ---- Əsas Funksiyalar ---- //

/**
 * Tapşırıqları ekrana çıxaran funksiya (Rendering).
 * Bu funksiya filtr və axtarışa uyğun olaraq siyahını yeniləyir.
 */
function renderTasks() {

 let filteredTasks = tasks.filter(task => {
  if (currentFilter === "high") return task.priority === "high";
  if (currentFilter === "completed") return task.completed;
  return true;
 });

 if (searchQuery) {
  filteredTasks = filteredTasks.filter(task =>
   task.text.toLowerCase().includes(searchQuery.toLowerCase())
  );
 }

 taskList.innerHTML = "";

 filteredTasks.forEach(task => {
  const item = document.createElement("div");
  item.className = `task-item ${task.completed ? "completed" : ""}`;

  item.innerHTML = `
   <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}>
   <span class="priority-badge priority-${task.priority}">${task.priority}</span>
   <span class="task-text">${task.text}</span>
   <button class="delete-btn" title="Sil">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
     <path d="M3 6h18"></path>
     <path d="M19 6l-1 14c0 1-1 2-2 2H8c-1 0-2-1-2-2L5 6"></path>
     <path d="M8 6V4c0-1 2-2 4-2s4 1 4 2v2"></path>
    </svg>
   </button>
  `;

  item.querySelector(".task-checkbox").addEventListener("change", () => {
   toggleTask(task.id);
  });

  item.querySelector(".delete-btn").addEventListener("click", () => {
   deleteTask(task.id);
  });

  taskList.appendChild(item);
 });

 updateStats();
}

/**
 * Tapşırığın tamamlanma statusunu (true/false) dəyişir.
 */
function toggleTask(id) {
 tasks = tasks.map(t => {
  if (t.id === id) return { ...t, completed: !t.completed };
  return t;
 });

 renderTasks();
}

// --- Hadisə Dinləyiciləri (Event Listeners) ---

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
 if (e.key === "Enter") addTask();
});

searchInput.addEventListener("input", (e) => {
 searchQuery = e.target.value;
 renderTasks();
});

filterBtns.forEach(btn => {
 btn.addEventListener("click", () => {
  filterBtns.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  currentFilter = btn.dataset.filter;
  renderTasks();
 });
});

clearCompletedBtn.addEventListener("click", () => {
 tasks = tasks.filter(t => !t.completed);
 renderTasks();
});

renderTasks();
