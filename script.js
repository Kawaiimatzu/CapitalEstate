// script.js

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){
    navbar.style.background = "rgba(2,8,23,0.95)";
  } else {
    navbar.style.background = "rgba(2,8,23,0.7)";
  }

});

/* HOVER EFFECT */

const hoverItems = document.querySelectorAll(
  "a, button, .card, .service-box"
);

hoverItems.forEach(item=>{

  item.addEventListener("mouseenter",()=>{

    cursor.classList.add("hover");

  });

  item.addEventListener("mouseleave",()=>{

    cursor.classList.remove("hover");

  });

});

/* ============================= */
/* GOLD SPARKLE CURSOR TRAIL */
/* ============================= */

document.addEventListener("mousemove",(e)=>{

  createSparkle(e.clientX,e.clientY);

});

function createSparkle(x,y){

  const sparkle = document.createElement("div");

  sparkle.classList.add("sparkle");

  document.body.appendChild(sparkle);

  sparkle.style.left =
    x + (Math.random()*20 - 10) + "px";

  sparkle.style.top =
    y + (Math.random()*20 - 10) + "px";

  const size = Math.random()*6 + 4;

  sparkle.style.width = size + "px";
  sparkle.style.height = size + "px";

  setTimeout(()=>{

    sparkle.remove();

  },800);

}

/* MOBILE NAVBAR */

const menuToggle =
document.getElementById("menu-toggle");

const navMenu =
document.getElementById("nav-menu");

menuToggle.addEventListener("click",()=>{

  navMenu.classList.toggle("active");

});