const form = document.getElementById("carForm");
const container = document.getElementById("collectionContainer");

const searchInput = document.getElementById("searchInput");
const filterRarity = document.getElementById("filterRarity");

const feedback = document.getElementById("feedback");

const totalItems = document.getElementById("totalItems");
const totalRepeated = document.getElementById("totalRepeated");
const totalUnique = document.getElementById("totalUnique");
const totalFavorites = document.getElementById("totalFavorites");
const totalTrade = document.getElementById("totalTrade");

const imageModal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

let collection = JSON.parse(localStorage.getItem("hotwheels")) || [];

function updateStats() {
  totalItems.textContent = collection.length;

  const repeated = collection.filter((item) => item.repeated).length;

  totalRepeated.textContent = repeated;

  totalUnique.textContent = collection.length - repeated;

  totalFavorites.textContent = collection.filter(
    (item) => item.favorite,
  ).length;

  totalTrade.textContent = collection.filter((item) => item.trade).length;
}

function saveStorage() {
  localStorage.setItem("hotwheels", JSON.stringify(collection));
}

function renderCollection() {
  container.innerHTML = "";

  collection.forEach((item, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    if (item.favorite) {
      card.classList.add("favorite");
    }

    if (item.trade) {
      card.classList.add("trade");
    }

    const img = document.createElement("img");
    img.src = item.image;

    img.addEventListener("click", () => {
      imageModal.style.display = "flex";
      modalImg.src = item.image;
    });

    const content = document.createElement("div");
    content.classList.add("card-content");

    const title = document.createElement("h3");
    title.textContent = item.name;

    const category = document.createElement("p");
    category.textContent = `Categoria: ${item.category}`;

    const rarity = document.createElement("span");
    rarity.textContent = item.rarity;

    rarity.classList.add("badge");

    const rarityClass = item.rarity.toLowerCase().replace(" ", "-");

    rarity.classList.add(rarityClass);

    const repeated = document.createElement("p");
    repeated.textContent = item.repeated ? "Repetido" : "Único";

    const buttons = document.createElement("div");
    buttons.classList.add("card-buttons");

    const favoriteBtn = document.createElement("button");
    favoriteBtn.textContent = "Favorito";
    favoriteBtn.classList.add("favorite-btn");

    favoriteBtn.addEventListener("click", () => {
      card.classList.toggle("favorite");

      item.favorite = !item.favorite;

      updateStats();
      saveStorage();
    });

    const tradeBtn = document.createElement("button");
    tradeBtn.textContent = " Para Troca";
    tradeBtn.classList.add("trade-btn");

    tradeBtn.addEventListener("click", () => {
      card.classList.toggle("trade");

      item.trade = !item.trade;

      updateStats();
      saveStorage();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Excluir";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
      card.style.transform = "scale(0)";

      setTimeout(() => {
        collection.splice(index, 1);

        card.remove();

        saveStorage();
        renderCollection();
        updateStats();
      }, 300);
    });

    buttons.appendChild(favoriteBtn);
    buttons.appendChild(tradeBtn);
    buttons.appendChild(deleteBtn);

    content.appendChild(title);
    content.appendChild(category);
    content.appendChild(rarity);
    content.appendChild(repeated);
    content.appendChild(buttons);

    card.appendChild(img);
    card.appendChild(content);

    container.appendChild(card);
  });

  updateStats();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const item = {
    name: document.getElementById("name").value,

    image: document.getElementById("image").value,

    category: document.getElementById("category").value,

    rarity: document.getElementById("rarity").value,

    repeated: document.getElementById("repeated").checked,

    favorite: false,

    trade: false,
  };

  collection.push(item);

  saveStorage();

  renderCollection();

  feedback.textContent = "Item adicionado com sucesso!";

  setTimeout(() => {
    feedback.textContent = "";
  }, 2500);

  form.reset();
});

searchInput.addEventListener("input", filterCards);

filterRarity.addEventListener("change", filterCards);

function filterCards() {
  const searchValue = searchInput.value.toLowerCase();

  const rarityValue = filterRarity.value;

  const cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    const item = collection[index];

    const matchesSearch = item.name.toLowerCase().includes(searchValue);

    const matchesRarity =
      rarityValue === "Todos" || item.rarity === rarityValue;

    if (matchesSearch && matchesRarity) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

closeModal.addEventListener("click", () => {
  imageModal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === imageModal) {
    imageModal.style.display = "none";
  }
});

renderCollection();
