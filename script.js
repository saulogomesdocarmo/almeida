/* ========================= */
/* MENU INTELIGENTE */
/* ========================= */

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

// abre ao clicar
menuToggle.addEventListener("click", () => {
menu.classList.toggle("active");
});

// fecha ao tirar o mouse do menu
menu.addEventListener("mouseleave", () => {
menu.classList.remove("active");
});


/* ========================= */
/* CARROSSEL */
/* ========================= */

const images = [
"img/fachada-01.jpg",
"img/fachada-02.jpg",
"img/fachada-03.jpg"
];

let index = 0;

const carousel = document.getElementById("carousel-image");

// define primeira imagem
carousel.src = images[0];

setInterval(() => {

index++;

if(index >= images.length){
index = 0;
}

carousel.src = images[index];

}, 4000);