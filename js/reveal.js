// Scroll reveal: cards, photos and notes gently slide up the first time
// they come into view. The look of the animation is in css/mobile.css,
// so it only happens on phones and tablets.

document.addEventListener('DOMContentLoaded', function () {
    // Very old browsers do not have IntersectionObserver, so we skip the effect
    if (!('IntersectionObserver' in window)) return;

    // Everything we want to animate
    const items = document.querySelectorAll(
        '.pin, .story-photo, .story-copy, .visit-copy, .hours-note, ' +
        '.menu-section, .menu-extras, .gallery-card, .purpose-card, .value, ' +
        '.about-photo, .hours-box, .map-frame, .social-links a, .contact-form-section'
    );

    // This watcher tells us when an item scrolls onto the screen
    const watcher = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Each item only animates once
                watcher.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    // We add the "reveal" class here (not in the HTML), so if JavaScript
    // is turned off nothing is ever hidden
    items.forEach(function (item) {
        item.classList.add('reveal');
        watcher.observe(item);
    });
});
