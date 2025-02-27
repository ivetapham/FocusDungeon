// setTime.js

import { toggleMusic, setupHoverSounds } from './music.js'; 
import { createBackgroundParticles } from './particles.js';

// Function to adjust the time (minutes and hours only)
function adjustTime(amount) {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');

    let hours = parseInt(hoursElement.textContent);
    let minutes = parseInt(minutesElement.textContent);

    // Adjust minutes
    minutes += amount;

    // Handle rollover for minutes and hours
    if (minutes >= 60) {
        hours += Math.floor(minutes / 60);
        minutes = minutes % 60;
    } else if (minutes < 0) {
        hours -= Math.ceil(Math.abs(minutes) / 60);
        minutes = 60 + (minutes % 60);
    }

    // Handle hours overflow
    if (hours >= 100) {
        hours = 0;
    } else if (hours < 0) {
        hours = 99;
    }

    // Pad the values with leading zeros
    hoursElement.textContent = hours.toString().padStart(2, '0');
    minutesElement.textContent = minutes.toString().padStart(2, '0');
}

// Long-press functionality with delay
function setupLongPress(button, amount) {
    let intervalId;
    let timeoutId;

    const startAdjusting = () => {
        // Adjust once immediately
        adjustTime(amount);

        // Set a delay before starting the long press
        timeoutId = setTimeout(() => {
            intervalId = setInterval(() => adjustTime(amount), 100); // Adjust every 100ms
        }, 500); // 500ms delay before long press starts
    };

    const stopAdjusting = () => {
        clearTimeout(timeoutId); // Clear the delay timeout
        clearInterval(intervalId); // Clear the interval
    };

    button.addEventListener('mousedown', startAdjusting);
    button.addEventListener('mouseup', stopAdjusting);
    button.addEventListener('mouseleave', stopAdjusting);

    // For touch devices
    button.addEventListener('touchstart', startAdjusting);
    button.addEventListener('touchend', stopAdjusting);
}

// Add event listeners for the arrows
const leftArrow = document.querySelector('.arrow.left');
const rightArrow = document.querySelector('.arrow.right');

if (leftArrow && rightArrow) {
    setupLongPress(leftArrow, -1); // Decrease minutes on long press
    setupLongPress(rightArrow, 1); // Increase minutes on long press
}

// Save the timer settings to localStorage before redirecting to focusMode.html
const setTimeButton = document.getElementById('setTimeButton');
if (setTimeButton) {
    setTimeButton.addEventListener('click', function (event) {
        event.preventDefault();
        const hours = document.getElementById('hours').textContent;
        const minutes = document.getElementById('minutes').textContent;

        localStorage.setItem('timerHours', hours);
        localStorage.setItem('timerMinutes', minutes);

        window.location.href = "focusMode.html";
    });
}

// Initialize music toggle
const musicToggle = document.querySelector('.music-toggle');
if (musicToggle) {
    musicToggle.addEventListener('click', toggleMusic);
}

// Setup hover sounds
setupHoverSounds(); 

// Initialize particles
createBackgroundParticles();

