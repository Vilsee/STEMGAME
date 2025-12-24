// === Navigation functions ===
function classes() {
  window.location.href = "classes.html";
}

function progress() {
  window.location.href = "progress/psign.html";
}

// === Google Translate ===
function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    {
      pageLanguage: "en",
      includedLanguages: "en,or", // English & Odia
      layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
    },
    "google_translate_element"
  );
}

// === DOMContentLoaded Events ===
document.addEventListener("DOMContentLoaded", () => {
  // Toggle Google Translate
  const btn = document.getElementById("translate-btn");
  const el = document.getElementById("google_translate_element");

  btn.addEventListener("click", () => {
    el.style.display =
      el.style.display === "none" || el.style.display === ""
        ? "block"
        : "none";
  });

  // Notifications
  const notifyBtn = document.getElementById("notifyBtn");
  const dropdown = document.getElementById("notifyDropdown");
  const badge = document.querySelector(".notify-btn .badge");

  notifyBtn.addEventListener("click", () => {
    dropdown.style.display =
      dropdown.style.display === "block" ? "none" : "block";

    // Clear badge when opened
    if (dropdown.style.display === "block") {
      badge.textContent = 0;
    }
  });

  // Example notifications (replace later with backend fetch)
  const notifications = [
    "Biology: Mitochondria assignment due tomorrow",
    "Math: Algebra quiz unlocked",
    "Reminder: Finish pending Physics game",
  ];

  badge.textContent = notifications.length;

  notifications.forEach((n) => {
    const p = document.createElement("p");
    p.textContent = n;
    dropdown.appendChild(p);
  });

  // Example logged-in username (replace with real session)
  document.getElementById("usernameDisplay").textContent = "Monick S";
});
