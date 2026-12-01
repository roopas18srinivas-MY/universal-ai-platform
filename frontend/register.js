const nameEl = document.getElementById("name");
const emailEl = document.getElementById("email");
const passwordEl = document.getElementById("password");
const confirmEl = document.getElementById("confirm");
const toggleBtn = document.getElementById("pw-toggle");
const fillEl = document.getElementById("strength-fill");
const strengthText = document.getElementById("strength-text");
const formError = document.getElementById("form-error");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(id, text) {
  document.getElementById(id).textContent = text;
}

// Score the password from 0 to 4
function passwordScore(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

passwordEl.addEventListener("input", function () {
  const pw = passwordEl.value;
  const score = passwordScore(pw);
  const levels = [
    { text: "Use at least 8 characters.", color: "#dc2626" },
    { text: "Weak", color: "#dc2626" },
    { text: "Fair", color: "#f59e0b" },
    { text: "Good", color: "#10b981" },
    { text: "Strong", color: "#059669" }
  ];
  const level = pw === "" ? levels[0] : levels[score];
  fillEl.style.width = (pw === "" ? 0 : Math.max(score, 1) * 25) + "%";
  fillEl.style.background = level.color;
  strengthText.textContent = level.text;
});

toggleBtn.addEventListener("click", function () {
  const hidden = passwordEl.type === "password";
  passwordEl.type = hidden ? "text" : "password";
  confirmEl.type = hidden ? "text" : "password";
  toggleBtn.textContent = hidden ? "Hide" : "Show";
});

// TEMPORARY fake registration. In Stage F10 this becomes a fetch() call to
// the FastAPI backend, which hashes the password and saves the user.
async function registerUser(name, email, password) {
  await new Promise(function (resolve) { setTimeout(resolve, 600); });
  return { ok: true };
}

async function handleRegister() {
  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const password = passwordEl.value;
  const confirm = confirmEl.value;
  let valid = true;

  ["name-error", "email-error", "password-error", "confirm-error"].forEach(function (id) {
    setError(id, "");
  });
  formError.textContent = "";

  if (name.length < 2) { setError("name-error", "Enter your full name."); valid = false; }
  if (!EMAIL_PATTERN.test(email)) { setError("email-error", "Enter a valid email address."); valid = false; }
  if (passwordScore(password) < 2 || password.length < 8) {
    setError("password-error", "Use 8+ characters with letters and numbers.");
    valid = false;
  }
  if (password !== confirm) { setError("confirm-error", "Passwords do not match."); valid = false; }
  if (!valid) return;

  const button = document.getElementById("register-btn");
  button.disabled = true;
  button.textContent = "Creating account...";

  const result = await registerUser(name, email, password);

  if (result.ok) {
    // Save the name and email so the profile page and top bar can show them.
    // The password is never stored.
    localStorage.setItem("profile", JSON.stringify({ name: name, email: email }));
    localStorage.setItem("session", JSON.stringify({ email: email }));
    window.location.href = "index.html";
  } else {
    formError.textContent = "Could not create the account. Try again.";
    button.disabled = false;
    button.textContent = "Create account";
  }
}

document.getElementById("register-btn").addEventListener("click", handleRegister);
confirmEl.addEventListener("keydown", function (e) {
  if (e.key === "Enter") handleRegister();
});