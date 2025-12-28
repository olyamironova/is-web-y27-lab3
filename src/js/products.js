const API_BASE = "https://ceramic-api.onrender.com";

const productCard = ({ image, title, price }) => `
  <article class="catalog__item">
    <img src="${new URL(image, API_BASE)}" alt="${title}" loading="lazy">
    <div class="catalog__info">
      <h3>${title}</h3>
      <p>${price} €</p>
    </div>
  </article>
`;

const getProducts = async () => {
  const response = await fetch(`${API_BASE}/api/products`);

  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.status}`);
  }

  return response.json();
};

const LIMITS_BY_CATEGORY = {
  tea: 5,
  kitchen: 3,
  plants: 2,
};

const renderCatalog = async (category = "tea") => {
  const grid = document.querySelector(".catalog__grid");
  if (!grid) {
    console.warn("No .catalog__grid found");
    return;
  }

  grid.innerHTML = `<div class="loading">Loading…</div>`;

  try {
    const products = await getProducts();
    const limit = LIMITS_BY_CATEGORY[category] ?? LIMITS_BY_CATEGORY.tea;

    grid.innerHTML = products.slice(0, limit).map(productCard).join("");
  } catch (error) {
    console.error(error);
    grid.innerHTML = `<div class="error">Failed to load</div>`;
  }
};

const initTabs = () => {
  const tabs = Array.from(document.querySelectorAll(".catalog__filter"));
  if (!tabs.length) return;

  const setActiveTab = (active) => {
    tabs.forEach((btn) => btn.classList.toggle("active", btn === active));
  };

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveTab(btn);
      renderCatalog(btn.dataset.category || "tea");
    });
  });
};

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  renderCatalog("tea");
});