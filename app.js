const animals = [
  {
    id: 1,
    name: "Lion",
    type: "Wild",
    diet: "Carnivore",
    description: "The king of the jungle.",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    name: "Tiger",
    type: "Wild",
    diet: "Carnivore",
    description: "A powerful striped hunter.",
    image: "tiger.jpg"
  },        
  {
    id: 3,
    name: "Elephant",
    type: "Wild",
    diet: "Herbivore",
    description: "Largest land animal.",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600&auto=format&fit=crop&q=80"
  },
  
    {                                
    id: 4,
    name: "Giraffe",
    type: "Wild",
    diet: "Herbivore",
    description: "Tallest animal on earth.",
    image: "Giraffe.jpg"
    },
  {
    id: 5,
    name: "Zebra",
    type: "Wild",
    diet: "Herbivore",
    description: "Striped African grazer.",
    image: "zebra.jpg"
  },
  {
    id: 6,
    name: "Panda",
    type: "Wild",
    diet: "Herbivore",
    description: "Bamboo eating bear.",
    image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 7,
    name: "Wolf",
    type: "Wild",
    diet: "Carnivore",
    description: "Smart pack hunter.",
    image: "https://images.unsplash.com/photo-1590420485404-f86d22b8abf8?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 8,
    name: "Leopard",
    type: "Wild",
    diet: "Carnivore",
    description: "Stealthy jungle climber.",
    image: "Leopard.jpg"
  },

  /* ✅ UPDATED CAMEL IMAGE HERE */
 {
  id: 9,
  name: "Camel",
  type: "Wild",
  diet: "Herbivore",
  description: "Survivor of the desert.",
  image: "images.jpg"
},

  {
    id: 10,
    name: "Cow",
    type: "Domestic",
    diet: "Herbivore",
    description: "Farm milk provider.",
    image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 11,
    name: "Dog",
    type: "Domestic",
    diet: "Omnivore",
    description: "Loyal companion.",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 12,
    name: "Cat",
    type: "Domestic",
    diet: "Carnivore",
    description: "Independent pet.",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=80"
  }

  
];

const grid = document.getElementById("animalGrid");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const dietFilter = document.getElementById("dietFilter");
const emptyState = document.getElementById("emptyState");

function render(data) {
  grid.innerHTML = "";

  if (data.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  data.forEach(a => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${a.image}" />
      <div class="card-content">
        <h3>${a.name}</h3>
        <p>${a.description}</p>
        <div class="badges">
          <span class="badge">${a.type}</span>
          <span class="badge accent">${a.diet}</span>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

function filter() {
  const text = searchInput.value.toLowerCase();
  const type = typeFilter.value;
  const diet = dietFilter.value;

  const filtered = animals.filter(a =>
    a.name.toLowerCase().includes(text) &&
    (type === "All" || a.type === type) &&
    (diet === "All" || a.diet === diet)
  );

  render(filtered);
}

searchInput.addEventListener("input", filter);
typeFilter.addEventListener("change", filter);
dietFilter.addEventListener("change", filter);

render(animals);