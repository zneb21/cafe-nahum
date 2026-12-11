// Shared scripts for every page
// 1. The menu button: opens and closes the side menu (mouse, keyboard
//    and Escape), and keeps keyboard focus inside it while it is open.
// 2. The gallery photo viewer: opens a larger photo in a <dialog>, with
//    previous and next buttons, arrow keys, swipe and Escape to close.

(() => {
    const menuToggle = document.querySelector('.site-menu-toggle');
    const sidebarMenu = document.getElementById('sidebar-menu');

    if (menuToggle && sidebarMenu) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const backdrop = document.createElement('div');
        backdrop.className = 'sidebar-backdrop';
        backdrop.hidden = true;
        backdrop.setAttribute('aria-hidden', 'true');
        document.body.append(backdrop);

        let isOpen = false;
        let closeTimer = 0;

        const setToggleState = (open) => {
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
            const icon = menuToggle.querySelector('i');
            if (icon) icon.className = open ? 'bi bi-x-lg' : 'bi bi-list';
        };

        const finishClose = (returnFocus) => {
            window.clearTimeout(closeTimer);
            isOpen = false;
            sidebarMenu.classList.remove('is-open');
            backdrop.classList.remove('is-open');
            setToggleState(false);
            document.body.classList.remove('menu-open');
            closeTimer = window.setTimeout(() => {
                if (isOpen) return;
                sidebarMenu.hidden = true;
                backdrop.hidden = true;
                if (returnFocus) menuToggle.focus();
            }, reduceMotion.matches ? 0 : 220);
        };

        const openMenu = () => {
            window.clearTimeout(closeTimer);
            isOpen = true;
            sidebarMenu.hidden = false;
            backdrop.hidden = false;
            document.body.classList.add('menu-open');
            setToggleState(true);
            requestAnimationFrame(() => {
                if (!isOpen) return;
                sidebarMenu.classList.add('is-open');
                backdrop.classList.add('is-open');
                const firstLink = sidebarMenu.querySelector('a[href]');
                (firstLink || sidebarMenu).focus({ preventScroll: true });
            });
        };

        menuToggle.addEventListener('click', () => isOpen ? finishClose(true) : openMenu());
        backdrop.addEventListener('click', () => finishClose(true));

        document.addEventListener('keydown', (event) => {
            if (!isOpen) return;
            if (event.key === 'Escape') {
                event.preventDefault();
                finishClose(true);
            } else if (event.key === 'Tab') {
                const controls = [...sidebarMenu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'), menuToggle];
                if (!controls.length) {
                    event.preventDefault();
                    return;
                }
                const first = controls[0];
                const last = controls[controls.length - 1];
                if (event.shiftKey && (document.activeElement === first || !sidebarMenu.contains(document.activeElement))) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && (document.activeElement === last || !sidebarMenu.contains(document.activeElement))) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });

        document.addEventListener('click', (event) => {
            if (isOpen && event.target.closest('#sidebar-menu a[href]')) finishClose(false);
        });

        window.addEventListener('resize', () => {
            if (isOpen && window.innerWidth > 620) finishClose(true);
        });
    }

    function initializeGalleryLightbox() {
        const gallery = document.querySelector('.gallery-grid');
        if (!gallery) return;

        const triggers = [...gallery.querySelectorAll('.gallery-image-trigger')];
        if (!triggers.length) return;

        const dialog = document.createElement('dialog');
        dialog.className = 'gallery-lightbox';
        dialog.setAttribute('aria-label', 'Cafe Nahum photo viewer');
        dialog.innerHTML = `
            <button class="gallery-lightbox-close" type="button" aria-label="Close photo viewer">Close photo</button>
            <div class="gallery-lightbox-stage">
                <button class="gallery-lightbox-nav gallery-lightbox-prev" type="button" aria-label="Previous photo">‹</button>
                <img class="gallery-lightbox-image" alt="">
                <button class="gallery-lightbox-nav gallery-lightbox-next" type="button" aria-label="Next photo">›</button>
            </div>
            <div class="gallery-lightbox-meta"><p class="gallery-lightbox-caption"></p><p class="gallery-lightbox-counter" aria-live="polite"></p></div>`;
        document.body.append(dialog);

        const image = dialog.querySelector('.gallery-lightbox-image');
        const caption = dialog.querySelector('.gallery-lightbox-caption');
        const counter = dialog.querySelector('.gallery-lightbox-counter');
        const closeButton = dialog.querySelector('.gallery-lightbox-close');
        const previousButton = dialog.querySelector('.gallery-lightbox-prev');
        const nextButton = dialog.querySelector('.gallery-lightbox-next');
        const photos = triggers.map((trigger) => {
            const img = trigger.querySelector('img');
            return { trigger, img, src: img.dataset.full || img.currentSrc || img.src,
                alt: img.alt, caption: trigger.closest('figure')?.querySelector('figcaption')?.innerText.trim() || img.alt };
        });
        let currentIndex = 0;
        let opener = null;
        let closeTimer = 0;
        let touchStart = null;
        let imageRequest = 0;

        const showPhoto = (index, animate = true) => {
            currentIndex = (index + photos.length) % photos.length;
            const photo = photos[currentIndex];
            const requestId = ++imageRequest;
            if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                image.classList.add('is-changing');
                caption.classList.add('is-changing');
            }
            const nextImage = new Image();
            nextImage.onload = () => {
                if (requestId !== imageRequest) return;
                image.src = photo.src;
                image.alt = photo.alt;
                caption.textContent = photo.caption;
                counter.textContent = `${currentIndex + 1} of ${photos.length}`;
                requestAnimationFrame(() => {
                    image.classList.remove('is-changing');
                    caption.classList.remove('is-changing');
                });
            };
            nextImage.onerror = () => {
                if (requestId !== imageRequest) return;
                image.src = photo.src;
                image.alt = photo.alt;
                caption.textContent = photo.caption;
                counter.textContent = `${currentIndex + 1} of ${photos.length}`;
                image.classList.remove('is-changing');
                caption.classList.remove('is-changing');
            };
            nextImage.src = photo.src;
        };

        const closeLightbox = (returnFocus = true) => {
            if (!dialog.open || dialog.classList.contains('is-closing')) return;
            dialog.classList.add('is-closing');
            window.clearTimeout(closeTimer);
            closeTimer = window.setTimeout(() => {
                dialog.close();
                dialog.classList.remove('is-closing');
                if (returnFocus && opener) opener.focus({ preventScroll: true });
                opener = null;
            }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 150);
        };

        triggers.forEach((trigger, index) => trigger.addEventListener('click', () => {
            window.clearTimeout(closeTimer);
            opener = trigger;
            showPhoto(index, false);
            dialog.showModal();
            dialog.classList.remove('is-closing');
            requestAnimationFrame(() => dialog.classList.add('is-visible'));
            closeButton.focus({ preventScroll: true });
        }));

        previousButton.addEventListener('click', () => showPhoto(currentIndex - 1));
        nextButton.addEventListener('click', () => showPhoto(currentIndex + 1));
        closeButton.addEventListener('click', () => closeLightbox());

        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) closeLightbox();
        });
        dialog.addEventListener('cancel', (event) => {
            event.preventDefault();
            closeLightbox();
        });
        dialog.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                showPhoto(currentIndex - 1);
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                showPhoto(currentIndex + 1);
            }
        });
        dialog.addEventListener('touchstart', (event) => {
            const touch = event.changedTouches[0];
            touchStart = { x: touch.clientX, y: touch.clientY };
        }, { passive: true });
        dialog.addEventListener('touchend', (event) => {
            if (!touchStart) return;
            const touch = event.changedTouches[0];
            const dx = touch.clientX - touchStart.x;
            const dy = touch.clientY - touchStart.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
                showPhoto(currentIndex + (dx < 0 ? 1 : -1));
            }
            touchStart = null;
        }, { passive: true });
        dialog.addEventListener('close', () => {
            dialog.classList.remove('is-visible', 'is-closing');
        });
    }

    initializeGalleryLightbox();
})();
