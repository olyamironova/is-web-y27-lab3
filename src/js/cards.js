const API_BASE = "https://ceramic-api.onrender.com";

const renderCard = ({ image, title, excerpt }) => `
  <article class="card__item">
    <div class="card__info">
      <img
        class="card__img"
        src="${new URL(image, API_BASE)}"
        alt="${title}"
        loading="lazy"
      >
      <div class="card__title-btn">
        <h3 class="card__title">${title}</h3>
        <button class="btn-read card__btn" type="button">read</button>
      </div>
    </div>
    <p class="card__p">${excerpt} €</p>
  </article>
`;

const loadPosts = async () => {
  const response = await fetch(`${API_BASE}/api/posts`);

  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.status}`);
  }

  return response.json();
};

const mountPosts = async () => {
  const grid = document.querySelector(".cards__grid");
  if (!grid) {
    console.warn("No .cards__grid found");
    return;
  }

  grid.innerHTML = `<div class="loading">Loading…</div>`;

  try {
    const posts = await loadPosts();
    grid.innerHTML = posts.map(renderCard).join("");
  } catch (error) {
    console.error(error);
    grid.innerHTML = `<div class="error">Failed to load</div>`;
  }
};

document.addEventListener("DOMContentLoaded", mountPosts);