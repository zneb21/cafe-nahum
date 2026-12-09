// Scroll reveal: cards, photos and notes gently slide up the first time
// they come into view. The look of the animation is in css/animations.css.

document.addEventListener('DOMContentLoaded', function () {
    // Very old browsers do not have IntersectionObserver, so we skip the effect
    if (!('IntersectionObserver' in window)) return;

    // Everything we want to animate
    const items = document.querySelectorAll(
        '.pin, .story-photo, .story-copy, .visit-copy, .hours-note, ' +
        '.menu-section, .menu-extras, .gallery-card, .purpose-card, .value, ' +
        '.about-photo, .verse, .hours-box, .map-frame, .contact-form-section'
    );

    // This watcher tells us when an item scrolls onto the screen
    const watcher = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const item = entry.target;
                item.classList.add('is-visible');

                // After the slide-in is done, remove the delay so hover
                // effects react right away
                setTimeout(function () {
                    item.style.transitionDelay = '';
                }, 800);

                // Each item only animates once
                watcher.unobserve(item);
            }
        });
    }, { threshold: 0.15 });

    // We add the "reveal" class here (not in the HTML), so if JavaScript
    // is turned off nothing is ever hidden
    items.forEach(function (item) {
        item.classList.add('reveal');

        // Cards next to each other appear one after another (100ms apart)
        const position = Array.from(item.parentElement.children).indexOf(item);
        item.style.transitionDelay = (position % 4) * 100 + 'ms';

        watcher.observe(item);
    });
});
