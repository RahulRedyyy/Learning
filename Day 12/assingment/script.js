function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let message = document.getElementById("message");

  // Dummy credentials
  let validUser = "admin";
  let validPass = "1234";

  if (username === "" || password === "") {
    message.innerText = "All fields are required";
    message.style.color = "red";
    return;
  }

  if (username === validUser && password === validPass) {
    message.innerText = "Login Successful!";
    message.style.color = "green";
  } else {
    message.innerText = "Invalid Username or Password";
    message.style.color = "red";
  }
}