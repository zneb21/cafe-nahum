// Opening hours on the Contact page
// 1. Highlights today's row in the opening hours list.
// 2. Shows "Open now" or "Closed now" using the visitor's clock.

document.addEventListener('DOMContentLoaded', function () {
    const status = document.getElementById('open-status');
    const rows = document.querySelectorAll('.hours-box [data-days]');

    if (!status || rows.length === 0) return;

    // Opening hours for each day (0 = Sunday ... 6 = Saturday), in 24-hour time.
    // 26 means 2:00 AM the next day (the cafe closes after midnight).
    // Hours come from the cafe's own Instagram post.
    const hours = {
        0: [14, 26],
        1: [10, 26],
        2: [10, 26],
        3: [10, 26],
        4: [10, 26],
        5: [10, 26],
        6: [10, 24]
    };

    const now = new Date();
    const day = now.getDay();
    const time = now.getHours() + now.getMinutes() / 60;

    // Highlight today's row
    rows.forEach(function (row) {
        const days = row.dataset.days.split(',');
        if (days.includes(String(day))) {
            row.classList.add('is-today');
        }
    });

    // Is the cafe open right now?
    const today = hours[day];
    const yesterday = hours[(day + 6) % 7];
    let isOpen = false;
    let closesAt = 0;

    if (time >= today[0] && time < today[1]) {
        isOpen = true;
        closesAt = today[1];
    } else if (yesterday[1] > 24 && time < yesterday[1] - 24) {
        // Still open from last night (for example 1:00 AM on a Saturday)
        isOpen = true;
        closesAt = yesterday[1];
    }

    if (isOpen) {
        status.textContent = `Open now · closes ${formatTime(closesAt)}`;
        status.classList.add('is-open');
    } else if (time < today[0]) {
        status.textContent = `Closed now · opens ${formatTime(today[0])} today`;
        status.classList.add('is-closed');
    } else {
        const tomorrow = hours[(day + 1) % 7];
        status.textContent = `Closed now · opens ${formatTime(tomorrow[0])} tomorrow`;
        status.classList.add('is-closed');
    }

    // Turns 14 into "2:00 PM" and 26 into "2:00 AM"
    function formatTime(hour) {
        const h = hour % 24;
        const suffix = h < 12 ? 'AM' : 'PM';
        const twelveHour = h % 12 === 0 ? 12 : h % 12;
        return `${twelveHour}:00 ${suffix}`;
    }
});
