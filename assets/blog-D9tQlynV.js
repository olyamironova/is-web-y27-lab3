import"./script-C-xeEPmY.js";const a="https://ceramic-api.onrender.com",n=({image:t,title:r,excerpt:s})=>`
  <article class="card__item">
    <div class="card__info">
      <img
        class="card__img"
        src="${new URL(t,a)}"
        alt="${r}"
        loading="lazy"
      >
      <div class="card__title-btn">
        <h3 class="card__title">${r}</h3>
        <button class="btn-read card__btn" type="button">read</button>
      </div>
    </div>
    <p class="card__p">${s} €</p>
  </article>
`,o=async()=>{const t=await fetch(`${a}/api/posts`);if(!t.ok)throw new Error(`Failed to fetch: ${t.status}`);return t.json()},c=async()=>{const t=document.querySelector(".cards__grid");if(!t){console.warn("No .cards__grid found");return}t.innerHTML='<div class="loading">Loading…</div>';try{const r=await o();t.innerHTML=r.map(n).join("")}catch(r){console.error(r),t.innerHTML='<div class="error">Failed to load</div>'}};document.addEventListener("DOMContentLoaded",c);
