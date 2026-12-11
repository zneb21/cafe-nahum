// Menu filter buttons
// Each button shows only one group (Coffee, Matcha, Fruit Tea, Milk &
// Frappes or Food), marks itself as pressed, and a line of text says how
// many items are showing, so screen readers hear the change too.

document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-section');
    const menuStatus = document.getElementById('menu-status');

    if (filterButtons.length === 0 || menuCards.length === 0) return;

    // Show the full menu when the page first loads
    updateStatus('all', menuCards.length, countDrinks(menuCards));

    // Write how many items each filter button shows inside its small badge
    filterButtons.forEach(function (button) {
        const filter = button.dataset.filter;
        const badge = button.querySelector('.filter-count');
        let cards = [];

        menuCards.forEach(function (card) {
            if (filter === 'all' || card.dataset.category === filter) {
                cards.push(card);
            }
        });

        if (badge) {
            badge.textContent = countDrinks(cards);
        }
    });

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            const selected = button.dataset.filter;
            let visibleCards = [];

            // Highlight the clicked button and reset the others
            filterButtons.forEach(function (btn) {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            // Show matching cards and hide the rest
            menuCards.forEach(function (card) {
                const matches = selected === 'all' || card.dataset.category === selected;

                card.classList.remove('is-showing');
                card.classList.toggle('is-hidden', !matches);

                if (matches) {
                    // Restart the fade-in animation on the cards that stay visible
                    void card.offsetWidth;
                    card.classList.add('is-showing');
                    visibleCards.push(card);
                }
            });

            updateStatus(selected, visibleCards.length, countDrinks(visibleCards));
        });
    });

    // Counts the drink rows inside the given cards
    function countDrinks(cards) {
        let total = 0;
        cards.forEach(function (card) {
            total += card.querySelectorAll('.menu-list li').length;
        });
        return total;
    }

    // Updates the text below the filter buttons
    function updateStatus(filter, categoryCount, itemCount) {
        if (!menuStatus) return;

        if (filter === 'all') {
            menuStatus.textContent = `Showing all ${itemCount} items in ${categoryCount} categories.`;
        } else {
            const labels = {
                'coffee': 'coffee',
                'matcha': 'matcha',
                'fruit-tea': 'fruit tea',
                'milk': 'milk and frappé',
                'food': 'food'
            };
            const label = labels[filter] || filter;
            menuStatus.textContent = `Showing ${itemCount} ${label} items.`;
        }
    }
});
