// music.js

// Function to toggle background music
export function toggleMusic() {
    const audio = document.getElementById('background-music');
    const toggleIcon = document.querySelector('.music-toggle');

    if (audio.paused) {
        audio.play();
        toggleIcon.textContent = "⏸";
    } else {
        audio.pause();
        toggleIcon.textContent = "►";
    }
}

// Function to set the volume of the background music
export function setVolume(volume) {
    const audio = document.getElementById('background-music');
    if (audio) {
        audio.volume = volume; // Volume should be between 0 (silent) and 1 (full volume)
    } else {
        console.error("Background music audio element not found.");
    }
}

// Function to play hover sound
export function playHoverSound() {
    const sound = new Audio('sounds/button.mp3'); // Path to your hover sound file
    sound.currentTime = 0; // Reset sound to the start
    sound.play().catch(error => {
        console.log("Error playing sound:", error);
    });
}

// Add hover sound to menu links and modal buttons
export function setupHoverSounds() {
    // Menu links
    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('mouseenter', playHoverSound);
    });

    // Modal buttons
    const modalButtons = document.querySelectorAll('.modal-content button, .tabs button, .close');
    modalButtons.forEach(button => {
        button.addEventListener('mouseenter', playHoverSound);
    });
}