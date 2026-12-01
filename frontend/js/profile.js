const fields = ["name", "email", "roll", "branch", "year", "college", "interests", "bio"];
const messageEl = document.getElementById("message");

// Show the name and initials at the top of the card
function updateHeader() {
  const name = document.getElementById("name").value.trim();
  const branch = document.getElementById("branch").value;
  const year = document.getElementById("year").value;

  document.getElementById("head-name").textContent = name || "Your name";
  document.getElementById("head-info").textContent =
    [branch, year].filter(Boolean).join(" · ") || "Fill in your details below";

  // Initials: first letter of up to two words
  const initials = name.split(" ").filter(Boolean).slice(0, 2)
    .map(function (w) { return w[0].toUpperCase(); }).join("");
  document.getElementById("avatar").textContent = initials || "S";
}

// Load a saved profile when the page opens
function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem("profile"));
    if (saved) {
      fields.forEach(function (id) {
        document.getElementById(id).value = saved[id] || "";
      });
    }
  } catch (e) {
    // damaged data: start with an empty form
  }
  updateHeader();
}

function showMessage(text, ok) {
  messageEl.style.color = ok ? "#065f46" : "#dc2626";
  messageEl.textContent = text;
}

// Save the profile
// In Stage F10 this will also send the data to the backend (PostgreSQL).
document.getElementById("save-btn").addEventListener("click", function () {
  const profile = {};
  fields.forEach(function (id) {
    profile[id] = document.getElementById(id).value.trim();
  });

  if (profile.name.length < 2) {
    showMessage("Please enter your full name.", false);
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
    showMessage("Please enter a valid email address.", false);
    return;
  }

  try {
    localStorage.setItem("profile", JSON.stringify(profile));
    showMessage("Profile saved.", true);
  } catch (e) {
    showMessage("Could not save. Your browser may be blocking storage.", false);
  }
});

// Keep the header up to date while typing
["name", "branch", "year"].forEach(function (id) {
  document.getElementById(id).addEventListener("input", updateHeader);
});

loadProfile();