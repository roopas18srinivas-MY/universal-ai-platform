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
topbar.innerHTML = `<h2>${title}</h2><div class="user-chip">👤 Student</div>`;