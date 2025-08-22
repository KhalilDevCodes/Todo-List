const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let editTask = null; // store task being edited

addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  if (editTask) {
    // If editing
    editTask.querySelector("span").textContent = taskText;
    editTask = null;
    addBtn.textContent = "Add";
  } else {
    // Create new task
    const li = document.createElement("li");
    li.innerHTML = `
          <span>${taskText}</span>
          <div class="btns">
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
          </div>
        `;

    // Delete task
    li.querySelector(".delete").addEventListener("click", () => {
      li.remove();
    });

    // Edit task
    li.querySelector(".edit").addEventListener("click", () => {
      taskInput.value = li.querySelector("span").textContent;
      editTask = li;
      addBtn.textContent = "Update";
    });

    taskList.appendChild(li);
  }

  taskInput.value = "";
});
