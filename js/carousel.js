document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.carousel-container');
    const prevBtn = document.querySelector('.carousel-nav-layer.prev');
    const nextBtn = document.querySelector('.carousel-nav-layer.next');

    if (!container || !prevBtn || !nextBtn) {
        console.warn('Carousel elements not found');
        return;
    }

    const scrollAmount = () => {
        // Scroll by about 70% of the container width
        return container.clientWidth * 0.7;
    };

    prevBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent any default behavior
        e.stopPropagation(); // Stop bubbling
        console.log('Prev clicked');

        container.scrollBy({
            left: -scrollAmount(),
            behavior: 'smooth'
        });
    });

    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Next clicked');

        container.scrollBy({
            left: scrollAmount(),
            behavior: 'smooth'
        });
    });
});
