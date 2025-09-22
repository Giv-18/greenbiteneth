// Feedback Form
const form = document.getElementById("feedback-form");
const confirmation = document.getElementById("confirmation");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return;
  }

  // Store feedback in localStorage
  const feedback = { name, email, message, date: new Date().toISOString() };
  let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];
  feedbackList.push(feedback);
  localStorage.setItem("feedbackList", JSON.stringify(feedbackList));

  confirmation.textContent = "Thank you! Your feedback has been submitted.";
  form.reset();
});

// FAQ Accordion
const questions = document.querySelectorAll(".faq-question");
questions.forEach(q => {
  q.addEventListener("click", function() {
    const answer = this.nextElementSibling;
    if (answer.style.display === "block") {
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
});
