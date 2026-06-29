function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirm = document.getElementById("confirm").value;

  let message = document.getElementById("message");

  if (name === "" || email === "" || password === "" || confirm === "") {
    message.innerText = "All fields are required";
    message.style.color = "red";
    return;
  }

  if (password.length < 6) {
    message.innerText = "Password must be at least 6 characters";
    message.style.color = "red";
    return;
  }

  if (password !== confirm) {
    message.innerText = "Passwords do not match";
    message.style.color = "red";
    return;
  }

  message.innerText = "Registration Successful!";
  message.style.color = "green";
}