// progress.js

// --- Load class progress ---
async function loadClassProgress() {
  const studentList = document.getElementById("studentList");
  studentList.innerHTML = "<li>Loading...</li>";

  try {
    const res = await fetch("http://localhost:5001/progress");
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

    const records = await res.json();
    console.log("Fetched records:", records);

    studentList.innerHTML = "";

    if (!records || !records.length) {
      studentList.innerHTML = "<li>No progress records found.</li>";
      return;
    }

    // Filter out invalid records (null username)
    const validRecords = records.filter(r => r.username);

    // Group progress by username
    const grouped = {};
    validRecords.forEach(r => {
      if (!grouped[r.username]) grouped[r.username] = [];
      grouped[r.username].push(r);
    });

    // Populate sidebar
    Object.keys(grouped).forEach((username, index) => {
      const overall = calculateOverall(grouped[username]);
      const li = document.createElement("li");
      li.innerHTML = `${index + 1}. ${username} ${getStatusBadge(overall)}`;
      li.onclick = () => showDetails(username, grouped[username], overall);
      studentList.appendChild(li);
    });

  } catch (err) {
    console.error("Error loading class progress:", err);
    studentList.innerHTML = "<li>Cannot fetch progress. Check server or CORS.</li>";
  }
}

// --- Calculate overall status ---
function calculateOverall(progressArr) {
  if (!progressArr.length) return "poor";
  const avg = progressArr.reduce((sum, p) => sum + (p.progressPercent || 0), 0) / progressArr.length;
  if (avg >= 70) return "excellent";
  if (avg >= 40) return "good";
  return "poor";
}

// --- Return HTML for status badge ---
function getStatusBadge(status) {
  if (status === "excellent") return `<span class="progress-badge excellent">Excellent</span>`;
  if (status === "good") return `<span class="progress-badge good">Good</span>`;
  return `<span class="progress-badge poor">Poor</span>`;
}

// --- Show detailed progress for a student ---
function showDetails(username, progressArr, overall) {
  const detailsContent = document.querySelector(".details-content");
  let html = `<h2>${username}'s Progress</h2>`;

  if (!progressArr.length) {
    html += "<p>No progress records for this student.</p>";
  } else {
    progressArr.forEach(p => {
      html += `
        <div class="progress-card">
          <p><b>Subject:</b> ${p.subject || "N/A"}</p>
          <p><b>Game:</b> ${p.gameName || "N/A"}</p>
          <p><b>Progress:</b> ${p.progressPercent != null ? p.progressPercent + "%" : "0%"}</p>
          <p><b>Last Updated:</b> ${p.updatedAt || "Not updated yet"}</p>
          <p><b>Overall Status:</b> ${getStatusBadge(overall)}</p>
        </div>
        <hr/>
      `;
    });
  }
  detailsContent.innerHTML = html;
}

// --- Assignment modal handlers ---
document.getElementById("assignBtn").onclick = () => {
  document.getElementById("assignModal").classList.add("show");
};

document.getElementById("closeModal").onclick = () => {
  document.getElementById("assignModal").classList.remove("show");
};

document.getElementById("assignType").onchange = (e) => {
  document.getElementById("singleStudentDiv").style.display =
    e.target.value === "single" ? "block" : "none";
};

document.getElementById("confirmAssign").onclick = () => {
  const subject = document.getElementById("subjectSelect").value;
  const topic = document.getElementById("topicSelect").value;
  const type = document.getElementById("assignType").value;

  if (!subject || !topic) return alert("Please select subject and topic.");

  let message = "";
  if (type === "all") {
    message = `Assignment: ${topic} in ${subject} sent to ALL students.`;
  } else {
    const student = document.getElementById("studentNameInput").value.trim();
    if (!student) return alert("Enter a student name.");
    message = `Assignment: ${topic} in ${subject} sent to ${student}.`;
  }

  alert(message);
  document.getElementById("assignModal").classList.remove("show");
};

// --- Load on page ready ---
window.addEventListener("DOMContentLoaded", loadClassProgress);
