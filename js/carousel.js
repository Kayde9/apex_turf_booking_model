// Image Carousel Functionality

// Carousel state
let currentSlide = 0;
let autoPlayInterval = null;

// Turf images (placeholder - replace with actual images)
const carouselImages = [
    {
        url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200',
        title: 'Premium Cricket Turf',
        description: 'Professional-grade cricket pitch with quality equipment'
    },
    {
        url: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200',
        title: 'Football Ground',
        description: 'Artificial grass football turf with standard goals'
    },
    {
        url: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=1200',
        title: 'Floodlit Facility',
        description: 'Play day or night with professional floodlights'
    },
    {
        url: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=1200',
        title: 'Modern Amenities',
        description: 'Changing rooms, seating area, and refreshments'
    },
    {
        url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1200',
        title: 'Group Bookings',
        description: 'Perfect for tournaments and team events'
    }
];

// Initialize carousel
function initCarousel() {
    const track = document.getElementById('carousel-track');
    const dotsContainer = document.getElementById('carousel-dots');

    if (!track || !dotsContainer) return;

    // Create slides
    track.innerHTML = carouselImages.map((image, index) => `
        <div class="carousel-slide min-w-full relative">
            <img src="${image.url}" alt="${image.title}" class="w-full h-96 md:h-[500px] object-cover">
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <h3 class="text-white text-3xl font-bold mb-2">${image.title}</h3>
                <p class="text-green-200 text-lg">${image.description}</p>
            </div>
        </div>
    `).join('');

    // Create dots
    dotsContainer.innerHTML = carouselImages.map((_, index) => `
        <button 
            onclick="goToSlide(${index})" 
            class="carousel-dot w-3 h-3 rounded-full transition-all ${index === 0 ? 'bg-white w-8' : 'bg-white/50'}"
            aria-label="Go to slide ${index + 1}">
        </button>
    `).join('');

    // Start autoplay
    startAutoPlay();
}

// Go to specific slide
function goToSlide(index) {
    const track = document.getElementById('carousel-track');
    const dots = document.querySelectorAll('.carousel-dot');

    if (!track || !dots.length) return;

    currentSlide = index;

    // Update track position
    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update dots
    dots.forEach((dot, i) => {
        if (i === currentSlide) {
            dot.className = 'carousel-dot w-3 h-3 rounded-full transition-all bg-white w-8';
        } else {
            dot.className = 'carousel-dot w-3 h-3 rounded-full transition-all bg-white/50';
        }
    });

    // Reset autoplay
    resetAutoPlay();
}

// Next slide
function nextSlide() {
    const nextIndex = (currentSlide + 1) % carouselImages.length;
    goToSlide(nextIndex);
}

// Previous slide
function previousSlide() {
    const prevIndex = (currentSlide - 1 + carouselImages.length) % carouselImages.length;
    goToSlide(prevIndex);
}

// Start autoplay
function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
}

// Stop autoplay
function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
}

// Reset autoplay
function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
}

// Pause on hover
document.addEventListener('DOMContentLoaded', () => {
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopAutoPlay);
        carouselContainer.addEventListener('mouseleave', startAutoPlay);
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        previousSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Touch/Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('DOMContentLoaded', () => {
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        carouselContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            nextSlide();
        } else {
            // Swipe right - previous slide
            previousSlide();
        }
    }
}
