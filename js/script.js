  import { articles } from "./article-data.js";
  import { modalFunctionality } from "./modal.js";

  const container = document.querySelector(".articles");
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenus=document.querySelectorAll("#mobileMenu a");

  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    mobileMenu.classList.toggle("active");
  });

  mobileMenus.forEach(link=>{
     link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    menuBtn.classList.remove("active");
  });
  });

  articles.forEach(article=>{
    container.innerHTML+=`
        <div class="card">
    <img src="${article.image}" alt="${article.title}">
   <div class="texts">
    <p class="p1">${article.author}</p>
    <p class="p2">${article.title}</p>
    <p class="p3">${article.excerpt}</p>
  </div>
  </div>
    `
  })

  const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});


document.addEventListener("DOMContentLoaded", () => {
  modalFunctionality();
});

