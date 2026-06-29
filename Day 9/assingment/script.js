function generateTable() {
  let num = document.getElementById("number").value;
  let output = "";

  for (let i = 1; i <= 10; i++) {
    output += num + " x " + i + " = " + (num * i) + "<br>";
  }

  document.getElementById("table").innerHTML = output;
}