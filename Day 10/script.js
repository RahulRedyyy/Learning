function getValues() {
  let a = parseFloat(document.getElementById("num1").value);
  let b = parseFloat(document.getElementById("num2").value);

  if (isNaN(a) || isNaN(b)) {
    document.getElementById("result").innerText = "Enter valid numbers";
    return null;
  }

  return { a, b };
}

function add() {
  let values = getValues();
  if (!values) return;
  document.getElementById("result").innerText = values.a + values.b;
}

function subtract() {
  let values = getValues();
  if (!values) return;
  document.getElementById("result").innerText = values.a - values.b;
}

function multiply() {
  let values = getValues();
  if (!values) return;
  document.getElementById("result").innerText = values.a * values.b;
}

function divide() {
  let values = getValues();
  if (!values) return;

  if (values.b === 0) {
    document.getElementById("result").innerText = "Cannot divide by zero";
    return;
  }

  document.getElementById("result").innerText = values.a / values.b;
}