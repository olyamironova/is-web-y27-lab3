import"./script-C-xeEPmY.js";const c="https://ceramic-api.onrender.com",s=({image:t,title:e,price:a})=>`
  <article class="catalog__item">
    <img src="${new URL(t,c)}" alt="${e}" loading="lazy">
    <div class="catalog__info">
      <h3>${e}</h3>
      <p>${a} €</p>
    </div>
  </article>
`,i=async()=>{const t=await fetch(`${c}/api/products`);if(!t.ok)throw new Error(`Failed to fetch: ${t.status}`);return t.json()},r={tea:5,kitchen:3,plants:2},n=async(t="tea")=>{const e=document.querySelector(".catalog__grid");if(!e){console.warn("No .catalog__grid found");return}e.innerHTML='<div class="loading">Loading…</div>';try{const a=await i(),o=r[t]??r.tea;e.innerHTML=a.slice(0,o).map(s).join("")}catch(a){console.error(a),e.innerHTML='<div class="error">Failed to load</div>'}},d=()=>{const t=Array.from(document.querySelectorAll(".catalog__filter"));if(!t.length)return;const e=a=>{t.forEach(o=>o.classList.toggle("active",o===a))};t.forEach(a=>{a.addEventListener("click",()=>{e(a),n(a.dataset.category||"tea")})})};document.addEventListener("DOMContentLoaded",()=>{d(),n("tea")});
