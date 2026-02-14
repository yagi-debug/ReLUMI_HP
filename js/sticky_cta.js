
document.addEventListener('DOMContentLoaded', function () {
    const fvCta = document.querySelector('.fv-cta');
    const stickyFooter = document.getElementById('sticky-footer');

    // Only run if both elements exist (Top page specific logic)
    if (fvCta && stickyFooter) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // If FV CTA is intersecting (visible), HIDE sticky footer
                // If FV CTA is NOT intersecting (not visible), SHOW sticky footer
                if (entry.isIntersecting) {
                    stickyFooter.classList.remove('is-visible');
                } else {
                    stickyFooter.classList.add('is-visible');
                }
            });
        }, {
            threshold: 0 // Trigger as soon as one pixel is visible/hidden
        });

        observer.observe(fvCta);
    } else if (stickyFooter && !fvCta) {
        // If no banner (Subpages?), always show? 
        // User only specified Top Page logic. 
        // For now, let's assume subpages might want it always or never.
        // Given "Top page about...", I'll leave subpages hidden or handle later.
        // Let's force show on subpages if included there, but for now specific to index.
        stickyFooter.classList.add('is-visible');
    }
});
