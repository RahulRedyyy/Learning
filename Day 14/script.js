let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  let taskInput = document.getElementById("task");
  let taskValue = taskInput.value;

  if (taskValue === "") {
    alert("Enter a task");
    return;
  }

  tasks.push({ text: taskValue, completed: false });
  taskInput.value = "";

  saveTasks();
  displayTasks();
}

function displayTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span onclick="toggleTask(${index})" class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>
      <button onclick="deleteTask(${index})">Delete</button>
    `;

    list.appendChild(li);
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks on page load
displayTasks();