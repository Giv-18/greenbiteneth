// Timer Logic
let timer;
function startTimer(seconds) {
  clearInterval(timer);
  let remaining = seconds;
  updateDisplay(remaining);
  timer = setInterval(() => {
    remaining--;
    updateDisplay(remaining);
    if (remaining <= 0) {
      clearInterval(timer);
      alert("Session Complete!");
      trackSession();
    }
  }, 1000);
}

function updateDisplay(seconds) {
  let min = Math.floor(seconds / 60);
  let sec = seconds % 60;
  document.getElementById("timerDisplay").textContent =
    `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
}

// Ambient Sounds (placeholder)
function toggleSound(type) {
  alert(type + " sound toggled (replace with actual audio).");
}

// Track Completed Sessions
function trackSession() {
  let count = localStorage.getItem("sessions") || 0;
  count++;
  localStorage.setItem("sessions", count);
  document.getElementById("sessionCount").textContent = count + " sessions completed";
}

// Load stored sessions
window.onload = function() {
  let count = localStorage.getItem("sessions") || 0;
  document.getElementById("sessionCount").textContent = count + " sessions completed";
}
