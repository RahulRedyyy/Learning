let tasks = [];

function addTask() {
  let taskInput = document.getElementById("task").value;

  if (taskInput === "") {
    alert("Enter a task");
    return;
  }

  tasks.push(taskInput);
  displayTasks();
}

function displayTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    list.innerHTML += `
      <li>
        ${task}
        <button onclick="deleteTask(${index})">Delete</button>
      </li>
    `;
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}