/* ===== ВКЛАДКИ ===== */

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        const tabId = button.dataset.tab;

        tabButtons.forEach(btn => btn.classList.remove("active-tab"));
        tabContents.forEach(content => content.classList.remove("active-content"));

        button.classList.add("active-tab");
        document.getElementById(tabId).classList.add("active-content");
    });
});

/* ===== КАРУСЕЛЬ ===== */

let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active-dot"));

    slideIndex = (index + slides.length) % slides.length;

    slides[slideIndex].classList.add("active");
    dots[slideIndex].classList.add("active-dot");
}

prevBtn.addEventListener("click", () => showSlide(slideIndex - 1));
nextBtn.addEventListener("click", () => showSlide(slideIndex + 1));

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
});