const addButtons = document.querySelectorAll(".add-btn");
const columns = document.querySelectorAll(".task-list");

let draggedTask = null;

// ➕ Task qo‘shish
addButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const text = prompt("Task nomini kiriting:");
    if (!text) return;

    const task = document.createElement("div");
    task.className = "task";
    task.textContent = text;
    task.draggable = true;

    addDragEvents(task);

    btn.previousElementSibling.appendChild(task);
  });
});

// Drag events
function addDragEvents(task) {
  task.addEventListener("dragstart", () => {
    draggedTask = task;
    setTimeout(() => task.style.display = "none", 0);
  });

  task.addEventListener("dragend", () => {
    draggedTask.style.display = "block";
    draggedTask = null;
  });
}

columns.forEach(column => {
  column.addEventListener("dragover", e => e.preventDefault());

  column.addEventListener("drop", () => {
    if (draggedTask) {
      column.appendChild(draggedTask);
    }
  });
});
