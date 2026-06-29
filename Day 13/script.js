let students = [];

function addStudent() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let course = document.getElementById("course").value;

  if (name === "" || age === "" || course === "") {
    alert("Fill all fields");
    return;
  }

  let student = {
    name: name,
    age: age,
    course: course
  };

  students.push(student);
  displayStudents();
}

function displayStudents() {
  let list = document.getElementById("studentList");
  list.innerHTML = "";

  students.forEach((s, index) => {
    list.innerHTML += `<li>${s.name} (${s.age}) - ${s.course}</li>`;
  });
}