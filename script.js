const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let current = 0;

function updateSlider() {

    const slideWidth = slides[0].offsetWidth + 24; // 24px is the gap

    slider.style.transform = `translateX(-${current * slideWidth}px)`;

    // Active Slide
    slides.forEach((slide) => slide.classList.remove("active"));
    slides[current].classList.add("active");

    // Active Dot
    dots.forEach((dot) => dot.classList.remove("active"));
    dots[current].classList.add("active");
}

// Next Button
nextBtn.addEventListener("click", () => {

    if (current < slides.length - 1) {
        current++;
    } else {
        current = 0;
    }

    updateSlider();
});

// Previous Button
prevBtn.addEventListener("click", () => {

    if (current > 0) {
        current--;
    } else {
        current = slides.length - 1;
    }

    updateSlider();
});

// Dot Navigation
dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        current = index;
        updateSlider();

    });

});

// Auto Slide
let autoSlide = setInterval(() => {

    current++;

    if (current >= slides.length) {
        current = 0;
    }

    updateSlider();

}, 4000);

// Stop Auto Slide on Hover
slider.addEventListener("mouseenter", () => {
    clearInterval(autoSlide);
});

// Resume Auto Slide
slider.addEventListener("mouseleave", () => {

    autoSlide = setInterval(() => {

        current++;

        if (current >= slides.length) {
            current = 0;
        }

        updateSlider();

    }, 4000);

});

// Initial Load
updateSlider();