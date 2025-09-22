// Rotating slogans
const slogans = [
  "Eat healthy, live happy!",
  "Small steps lead to big changes.",
  "Stay active, stay strong.",
  "Mindful moments matter."
];
let sloganIndex = 0;
const sloganEl = document.getElementById("slogan");

function changeSlogan() {
  sloganIndex = (sloganIndex + 1) % slogans.length;
  sloganEl.textContent = slogans[sloganIndex];
}
setInterval(changeSlogan, 4000); // change every 4 seconds

// Health tip of the day
const tips = [
  "Drink 8 glasses of water today.",
  "Take a 10-minute walk.",
  "Add a vegetable to your meal.",
  "Practice deep breathing for 5 minutes."
];
const tipEl = document.getElementById("health-tip");
const today = new Date().getDate(); // 1–31
tipEl.textContent = tips[today % tips.length];

// Newsletter subscription
const form = document.getElementById("newsletter-form");
const emailInput = document.getElementById("email");
const messageEl = document.getElementById("message");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = emailInput.value;
  localStorage.setItem("greenbiteEmail", email);
  messageEl.textContent = "Thank you for subscribing!";
});

// Mobile menu button
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function() {
  if (menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
