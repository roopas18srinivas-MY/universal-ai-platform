// SAMPLE DATA. In Stage F10 this object will come from the backend,
// which counts the user's real questions, uploads and discussions.
const report = {
  questions: 24,
  documents: 5,
  discussions: 3,
  contributions: 18,
  topics: [
    { name: "Machine Learning", questions: 9 },
    { name: "Databases", questions: 6 },
    { name: "Operating Systems", questions: 5 },
    { name: "Networks", questions: 4 }
  ],
  weekly: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [3, 5, 2, 6, 4, 8, 1]
  },
  recent: [
    { when: "Today", text: "Asked: What is overfitting?" },
    { when: "Today", text: "Posted in Machine Learning Study Group" },
    { when: "Yesterday", text: "Uploaded DBMS-notes.pdf" },
    { when: "2 days ago", text: "Joined DBMS Exam Prep" },
    { when: "3 days ago", text: "Analysed marks.csv in Data Analysis" }
  ]
};

// ----- Student details from the saved profile -----
let student = { name: "Student", info: "" };
try {
  const saved = JSON.parse(localStorage.getItem("profile"));
  if (saved && saved.name) {
    student.name = saved.name;
    student.info = [saved.roll, saved.branch, saved.year].filter(Boolean).join(" · ");
  }
} catch (e) {
  // keep defaults
}
document.getElementById("student-name").textContent = student.name;
document.getElementById("student-info").textContent = student.info;
document.getElementById("report-date").textContent =
  "Report generated on " + new Date().toLocaleDateString();

// ----- Numbers -----
document.getElementById("stat-questions").textContent = report.questions;
document.getElementById("stat-documents").textContent = report.documents;
document.getElementById("stat-discussions").textContent = report.discussions;
document.getElementById("stat-contributions").textContent = report.contributions;

// ----- Charts -----
new Chart(document.getElementById("topic-chart"), {
  type: "bar",
  data: {
    labels: report.topics.map(function (t) { return t.name; }),
    datasets: [{
      label: "Questions",
      data: report.topics.map(function (t) { return t.questions; }),
      backgroundColor: "#4f46e5"
    }]
  },
  options: {
    indexAxis: "y", // horizontal bars
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } }
  }
});

new Chart(document.getElementById("week-chart"), {
  type: "line",
  data: {
    labels: report.weekly.labels,
    datasets: [{
      label: "Activities",
      data: report.weekly.values,
      borderColor: "#059669",
      backgroundColor: "rgba(5,150,105,0.15)",
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } }
  }
});

// ----- Recent activity list -----
const listEl = document.getElementById("activity-list");
report.recent.forEach(function (item) {
  const li = document.createElement("li");
  li.textContent = item.text;
  const small = document.createElement("small");
  small.textContent = item.when;
  li.appendChild(small);
  listEl.appendChild(li);
});

// ----- Print button -----
document.getElementById("print-btn").addEventListener("click", function () {
  window.print();
});