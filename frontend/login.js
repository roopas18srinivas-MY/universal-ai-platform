const emailEl = document.getElementById("email");
const passwordEl = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const formError = document.getElementById("form-error");
const toggleBtn = document.getElementById("pw-toggle");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Show / hide the password
toggleBtn.addEventListener("click", function () {
  const hidden = passwordEl.type === "password";
  passwordEl.type = hidden ? "text" : "password";
  toggleBtn.textContent = hidden ? "Hide" : "Show";
});

// TEMPORARY fake login. In Stage F10 the inside of this function becomes a
// fetch() call to the FastAPI backend, which checks the password hash and
// returns a login token.
async function loginUser(email, password) {
  await new Promise(function (resolve) { setTimeout(resolve, 600); });
  return { ok: true, email: email };
}

async function handleLogin() {
  const email = emailEl.value.trim();
  const password = passwordEl.value;
  let valid = true;

  emailError.textContent = "";
  passwordError.textContent = "";
  formError.textContent = "";

  if (!EMAIL_PATTERN.test(email)) {
    emailError.textContent = "Enter a valid email address.";
    valid = false;
  }
  if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  }
  if (!valid) return;

  const button = document.getElementById("login-btn");
  button.disabled = true;
  button.textContent = "Logging in...";

  const result = await loginUser(email, password);

  if (result.ok) {
    // We store only the email, never the password.
    localStorage.setItem("session", JSON.stringify({ email: result.email }));
    window.location.href = "index.html";
  } else {
    formError.textContent = "Incorrect email or password.";
    button.disabled = false;
    button.textContent = "Log in";
  }
}

document.getElementById("login-btn").addEventListener("click", handleLogin);
passwordEl.addEventListener("keydown", function (e) {
  if (e.key === "Enter") handleLogin();
});