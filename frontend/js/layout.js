// Apply the saved theme (light or dark) on every page
try {
  const savedSettings = JSON.parse(localStorage.getItem("settings"));
  if (savedSettings && savedSettings.theme === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch (e) {
  // ignore damaged data and keep the light theme
}
// Pages shown in the sidebar: [label, file name]
const pages = [
  ["🏠 Home", "index.html"],
  ["🤖 AI Chatbot", "chatbot.html"],
  ["📚 Knowledge & Documents", "documents.html"],
  ["📊 Data Analysis", "analysis.html"],
  ["🎬 Video Generation", "video.html"],
  ["🎙️ Voice", "voice.html"],
  ["👥 Campus Connect", "campus.html"],
  ["🎓 Student Profile", "profile.html"],
  ["📈 Progress Report", "progress.html"],
  ["⚙️ Settings", "settings.html"],
];

// Find which page we are on, e.g. "chatbot.html"
let current = window.location.pathname.split("/").pop();
if (current === "") current = "index.html";

// Build the sidebar
const links = pages
  .map(([label, file]) =>
    `<a href="${file}" class="${file === current ? "active" : ""}">${label}</a>`
  )
  .join("");

const sidebar = document.getElementById("app-sidebar");
sidebar.className = "sidebar";
sidebar.innerHTML = `<div class="logo">🧠 Universal AI Platform</div>${links}`;

// Build the top bar (page title comes from the page's data-title attribute)
const title = document.body.dataset.title || "Dashboard";
const topbar = document.getElementById("app-topbar");
topbar.className = "topbar";

const heading = document.createElement("h2");
heading.textContent = title;

// Show the saved profile name, if the user has saved one
let displayName = "Student";
try {
  const saved = JSON.parse(localStorage.getItem("profile"));
  if (saved && saved.name) displayName = saved.name;
} catch (e) {
  // ignore damaged data and keep the default name
}
const chip = document.createElement("div");
chip.className = "user-chip";
chip.textContent = "👤 " + displayName;

topbar.append(heading, chip);