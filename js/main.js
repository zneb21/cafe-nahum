const menuToggle = document.querySelector('.site-menu-toggle');
const sidebarMenu = document.getElementById('sidebar-menu');

if (menuToggle && sidebarMenu) {
    const setMenuOpen = (isOpen, returnFocus = false) => {
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        sidebarMenu.hidden = !isOpen;

        if (returnFocus) {
            menuToggle.focus();
        }
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false, true);
        }
    });

    // Close the menu when clicking anywhere outside of it
    document.addEventListener('click', (event) => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        const clickedInside = sidebarMenu.contains(event.target) || menuToggle.contains(event.target);

        if (isOpen && !clickedInside) {
            setMenuOpen(false);
        }
    });
}

function initializeGalleryLightbox() {
    const gallery = document.querySelector('.gallery-grid');
    if (!gallery) return;

    const triggers = gallery.querySelectorAll('.gallery-image-trigger');
    if (!triggers.length) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'gallery-lightbox';

    const closeButton = document.createElement('button');
    closeButton.className = 'gallery-lightbox-close';
    closeButton.type = 'button';
    closeButton.textContent = 'Close';

    const enlargedImage = document.createElement('img');
    enlargedImage.className = 'gallery-lightbox-image';

    dialog.append(closeButton, enlargedImage);
    document.body.append(dialog);

    let activeTrigger = null;

    const closeLightbox = () => {
        if (dialog.open) {
            dialog.close();
        }
    };

    triggers.forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const image = trigger.querySelector('img');
            if (!image) return;

            activeTrigger = trigger;
            enlargedImage.src = image.currentSrc || image.src;
            enlargedImage.alt = image.alt;
            dialog.setAttribute('aria-label', `Enlarged image: ${image.alt}`);
            dialog.showModal();
            closeButton.focus();
        });
    });

    closeButton.addEventListener('click', closeLightbox);

    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            closeLightbox();
        }
    });

    dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        closeLightbox();
    });

    dialog.addEventListener('close', () => {
        if (activeTrigger) {
            activeTrigger.focus();
            activeTrigger = null;
        }
    });
}

initializeGalleryLightbox();
