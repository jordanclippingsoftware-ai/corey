// Set the date we're counting down to
// For a logical 24 hour timer that resets or persists, we can just set it 24 hours from now
// Or simply hardcode a countdown from 24:00:00 for visual effect (which is often what these landing pages want)

// Let's do a visual countdown from 24 hours for maximum impact
let totalSeconds = 24 * 60 * 60;

const countdownEl = document.getElementById('countdown');

function updateCountdown() {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const h = hours < 10 ? '0' + hours : hours;
    const m = minutes < 10 ? '0' + minutes : minutes;
    const s = seconds < 10 ? '0' + seconds : seconds;

    countdownEl.innerHTML = `${h}:${m}:${s}`;

    if (totalSeconds > 0) {
        totalSeconds--;
    } else {
        countdownEl.innerHTML = "RELEASED";
        countdownEl.style.color = "#00ff00"; // Turn green
    }
}

// Update every second
setInterval(updateCountdown, 1000);

// Initial call
updateCountdown();
