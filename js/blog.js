 import { blogPosts } from "./blogData.js";
 import { modalFunctionality } from "./modal.js";

 const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenus=document.querySelectorAll("#mobileMenu a");
  const blogContainer = document.getElementById("blog-container");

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

  function renderPosts(posts){
  blogContainer.innerHTML="";
  
  posts.forEach(post=>{
    blogContainer.innerHTML+=`
         <div class="blog-card">
  <img src="${post.image}" alt="Blog Image">
  <div class="blog-content">
<h2 class="blog-title">${post.title}</h2>
    <p class="blog-excerpt">${post.excerpt}</p>
    <span class="blog-author">By <strong>${post.author}</strong></span>
       <a href="${post.link}" target="_blank"><span class="blog-authors">Read more</span></a>
    <span class="blog-date">${post.date}</span>
  </div>
</div>
    `
  });
}

renderPosts(blogPosts);

   const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    // active button UI
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;

    const filteredPosts =
      category === "all"
        ? blogPosts
        : blogPosts.filter(post => post.category === category);

    renderPosts(filteredPosts);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  modalFunctionality();
});

