const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

const searchTabBtn = document.getElementById("searchTabBtn");
const randomTabBtn = document.getElementById("randomTabBtn");
const searchTab = document.getElementById("searchTab");
const randomTab = document.getElementById("randomTab");

const pokemonInput = document.getElementById("pokemonInput");
const searchBtn = document.getElementById("searchBtn");
const randomBtn = document.getElementById("randomBtn");

const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");
const pokemonCardContainer = document.getElementById("pokemonCardContainer");

searchTabBtn.addEventListener("click", () => {
  showSearchTab();
});

randomTabBtn.addEventListener("click", () => {
  showRandomTab();
});

function showSearchTab() {
  searchTabBtn.classList.add("active");
  randomTabBtn.classList.remove("active");

  searchTab.classList.add("active");
  randomTab.classList.remove("active");

  clearMessages();
}

function showRandomTab() {
  randomTabBtn.classList.add("active");
  searchTabBtn.classList.remove("active");

  randomTab.classList.add("active");
  searchTab.classList.remove("active");

  clearMessages();
}

searchBtn.addEventListener("click", () => {
  const value = pokemonInput.value.trim().toLowerCase();
  if (value !== "") {
    fetchPokemon(value);
  }
});

pokemonInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const value = pokemonInput.value.trim().toLowerCase();
    if (value !== "") {
      fetchPokemon(value);
    }
  }
});

randomBtn.addEventListener("click", () => {
  const randomId = Math.floor(Math.random() * 898) + 1;
  fetchPokemon(randomId);
});

async function fetchPokemon(identifier) {
  try {
    showLoading();
    clearCard();
    clearError();

    const response = await fetch(`${BASE_URL}/${identifier}`);

    if (!response.ok) {
      throw new Error("Pokemon not found.");
    }

    const data = await response.json();
    renderPokemonCard(data);
  } catch (error) {
    showError(error.message);
  } finally {
    hideLoading();
  }
}

function renderPokemonCard(pokemon) {
  const typesHtml = pokemon.types
    .map(typeInfo => {
      const typeName = typeInfo.type.name;
      return `<span class="type-badge type-${typeName}">${typeName}</span>`;
    })
    .join("");

  const cardHtml = `
    <div class="pokemon-card">
      <p class="pokemon-id">#${pokemon.id}</p>
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
      <h2>${pokemon.name}</h2>

      <div class="types">
        ${typesHtml}
      </div>

      <div class="stats-row">
        <div class="stat-box">
          <span>HEIGHT</span>
          <strong>${pokemon.height / 10} m</strong>
        </div>
        <div class="stat-box">
          <span>WEIGHT</span>
          <strong>${pokemon.weight / 10} kg</strong>
        </div>
      </div>
    </div>
  `;

  pokemonCardContainer.innerHTML = cardHtml;
}

function showLoading() {
  loadingMessage.classList.remove("hidden");
}

function hideLoading() {
  loadingMessage.classList.add("hidden");
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function clearError() {
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

function clearCard() {
  pokemonCardContainer.innerHTML = "";
}

function clearMessages() {
  clearError();
  hideLoading();
}