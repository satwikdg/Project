// Sticky Header Logic
const stickyHeader = document.getElementById('sticky-header');
const heroSection = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const heroHeight = heroSection.offsetHeight;
    
    if (window.scrollY > heroHeight) {
        stickyHeader.classList.add('header-visible');
    } else {
        stickyHeader.classList.remove('header-visible');
    }
});

// Carousel Logic
const track = document.querySelector('.carousel-track');
const images = document.querySelectorAll('.img-wrapper');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let index = 0;

function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
}

nextBtn.addEventListener('click', () => {
    index = (index + 1) % images.length;
    updateCarousel();
});

prevBtn.addEventListener('click', () => {
    index = (index - 1 + images.length) % images.length;
    updateCarousel();
});