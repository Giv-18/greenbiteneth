const form = document.getElementById("workout-form");
const workoutDiv = document.getElementById("workout-plan");
const exerciseList = document.getElementById("exercise-list");
const timerDisplay = document.getElementById("timer");

// Simple exercise database
const exercises = {
  arms: {
    none: ["Push-ups", "Tricep Dips", "Arm Circles"],
    dumbbells: ["Bicep Curls", "Overhead Press", "Lateral Raises"]
  },
  legs: {
    none: ["Squats", "Lunges", "Calf Raises"],
    dumbbells: ["Goblet Squats", "Dumbbell Deadlifts", "Step-ups"]
  },
  full: {
    none: ["Burpees", "Mountain Climbers", "Jumping Jacks"],
    dumbbells: ["Thrusters", "Dumbbell Snatch", "Renegade Rows"]
  }
};

// Generate workout
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const bodyPart = document.getElementById("body-part").value;
  const equipment = document.getElementById("equipment").value;

  if (!bodyPart || !equipment) return;

  const chosenExercises = exercises[bodyPart][equipment];

  // Pick 3 random exercises
  const plan = [];
  while (plan.length < 3) {
    const random = chosenExercises[Math.floor(Math.random() * chosenExercises.length)];
    if (!plan.includes(random)) {
      plan.push(random);
    }
  }

  // Show plan
  exerciseList.innerHTML = "";
  plan.forEach(ex => {
    const li = document.createElement("li");
    li.textContent = ex + " (click to start 30s)";
    li.addEventListener("click", () => startTimer(30, ex));
    exerciseList.appendChild(li);
  });

  workoutDiv.style.display = "block";
});

// Countdown timer
function startTimer(seconds, exercise) {
  let timeLeft = seconds;
  timerDisplay.textContent = exercise + " - " + timeLeft + "s";

  const countdown = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = exercise + " - " + timeLeft + "s";

    if (timeLeft <= 0) {
      clearInterval(countdown);
      timerDisplay.textContent = exercise + " - Done!";
      alert("Time's up for " + exercise + "!");
    }
  }, 1000);
}
