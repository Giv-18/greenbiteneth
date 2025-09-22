// Simple recipe data
const recipes = [
  {
    name: "Avocado Toast",
    category: "Breakfast",
    image: "images/rec/avacado toast.jpg",
    description: "A quick and healthy breakfast option.",
    ingredients: ["2 slices whole grain bread", "1 avocado", "Salt", "Pepper"],
    steps: ["Toast the bread.", "Mash the avocado.", "Spread avocado on toast.", "Season with salt and pepper."],
    nutrition: { Calories: "250", Protein: "6g", Fat: "12g", Carbs: "28g" }
  },
  {
    name: "Grilled Chicken Salad",
    category: "Lunch",
    image: "images/rec/Grilled Chicken Salad.jpg",
    description: "Light, refreshing, and protein-packed.",
    ingredients: ["Chicken breast", "Lettuce", "Tomatoes", "Cucumber", "Olive oil"],
    steps: ["Grill chicken until cooked.", "Chop vegetables.", "Mix together in a bowl.", "Drizzle with olive oil."],
    nutrition: { Calories: "350", Protein: "30g", Fat: "15g", Carbs: "20g" }
  },
  {
    name: "Greek Yogurt Parfait",
    category: "Breakfast",
    image: "images/rec/Greek Yogurt Berry Parfaits.jpg",
    description: "Quick, balanced",
    ingredients: ["Greek yogurt ", "Granola", "Mixed berries", "Honey"],
    steps: ["Layer yogurt, granola, and berries in a glass.", "Drizzle honey on top."],
    nutrition: { Calories: "300", Protein: "15g", Fat: "8g", Carbs: "40g" }
  },

    {
    name: "Oatmeal Bowl",
    category: "Breakfast, Dinner",
    image: "images/rec/Oatmeal Bowl.jpg",
    description: "Warm, filling, and heart-healthy.",
    ingredients: ["Rolled oats", "Milk", "Banana", "Nuts", "Cinnamon"],
    steps: ["Cook oats in milk until soft.", "Add banana, nuts, and cinnamon on top."],
    nutrition: { Calories: "280", Protein: "9g", Fat: "7g", Carbs: "50g" }
  }
  
];

// Elements
const recipeContainer = document.getElementById("recipe-container");
const searchInput = document.getElementById("search");
const modal = document.getElementById("recipe-modal");
const closeBtn = document.getElementById("close-btn");

// Modal elements
const modalTitle = document.getElementById("modal-title");
const modalImg = document.getElementById("modal-img");
const modalDesc = document.getElementById("modal-desc");
const modalIngredients = document.getElementById("modal-ingredients");
const modalSteps = document.getElementById("modal-steps");
const modalNutrition = document.getElementById("modal-nutrition");

// Display recipes
function displayRecipes(list) {
  recipeContainer.innerHTML = "";
  list.forEach((recipe, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <h3>${recipe.name}</h3>
      <p>${recipe.description}</p>
    `;
    card.addEventListener("click", () => openModal(recipe));
    recipeContainer.appendChild(card);
  });
}

// Open modal
function openModal(recipe) {
  modalTitle.textContent = recipe.name;
//   modalImg.src = recipe.image;
  modalDesc.textContent = recipe.description;

  // Ingredients
  modalIngredients.innerHTML = "";
  recipe.ingredients.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    modalIngredients.appendChild(li);
  });

  // Steps
  modalSteps.innerHTML = "";
  recipe.steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    modalSteps.appendChild(li);
  });

  // Nutrition
  modalNutrition.innerHTML = "";
  let headerRow = "<tr>";
  let valueRow = "<tr>";
  for (let key in recipe.nutrition) {
    headerRow += `<th>${key}</th>`;
    valueRow += `<td>${recipe.nutrition[key]}</td>`;
  }
  headerRow += "</tr>";
  valueRow += "</tr>";
  modalNutrition.innerHTML = headerRow + valueRow;

  modal.style.display = "flex";
}

// Close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close modal when clicking outside
window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});

// Search function
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  const filtered = recipes.filter(r =>
    r.name.toLowerCase().includes(term) ||
    r.category.toLowerCase().includes(term)
  );
  displayRecipes(filtered);
});

// Initial load
displayRecipes(recipes);
