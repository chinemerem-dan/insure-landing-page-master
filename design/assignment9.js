const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileNav = document.getElementById("mobileNav");
const header = document.querySelector("header");
const mobileNavLi= document.querySelector("mobile-nav-li")
const mobileNavItems = document.querySelectorAll(".mobile-nav-links li");
menuBtn.addEventListener("click", () => {
  mobileNav.classList.add("active");
  header.classList.add("menu-open");
});

closeBtn.addEventListener("click", () => {
  mobileNav.classList.remove("active");
  header.classList.remove("menu-open");
});


mobileNavItems.forEach(item => {
  item.addEventListener("click", () => {
    // Remove active state from all
    mobileNavItems.forEach(i => i.classList.remove("active"));

    // Add active state to clicked item
    item.classList.add("active");
   
  });
});
// https://res.cloudinary.com/dbbfdahsb/image/upload/v1765739799/icon-hamburger_w4f8zy.svg
// https://res.cloudinary.com/dbbfdahsb/image/upload/v17