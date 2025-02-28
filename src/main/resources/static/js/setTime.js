// Import necessary modules
import { toggleMusic, setupHoverSounds, playArrowSound, setVolume, setSoundVolume } from './music.js';
import { createBackgroundParticles } from './particles.js';

// Set initial volume for music and sound effects
setVolume(0.05); // Initial music volume
setSoundVolume(0.5); // Initial sound effects volume

// Timer state variables
let isSetupMode = true;
let isFocusMode = false;
let isPaused = false;
let timerId = null;
let totalTime = 0;
let remainingTime = 0;
let startTime = 0;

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
        playArrowSound();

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

// Start focus mode timer
function startFocus() {
    const hours = parseInt(document.getElementById('hours').textContent);
    const minutes = parseInt(document.getElementById('minutes').textContent);
    const seconds = parseInt(document.getElementById('seconds').textContent || '0');

    // Calculate total seconds
    totalTime = (hours * 60 * 60) + (minutes * 60) + seconds;
    remainingTime = totalTime;
    startTime = Date.now();

    // Switch to focus mode
    document.querySelector('.timer-container').classList.add('hidden');
    document.getElementById('startFocusButton').classList.add('hidden');
    document.getElementById('focus-mode').classList.remove('hidden');

    // Update the focus display
    updateFocusDisplay(hours, minutes, seconds);

    // Start the timer
    isFocusMode = true;
    isPaused = false;
    document.querySelector('.focus-display').classList.add('active');

    // Play a start sound
    playSound('sounds/button.mp3');

    // Start the countdown
    startCountdown();
}

// Update the focus mode display
function updateFocusDisplay(hours, minutes, seconds) {
    document.getElementById('focus-hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('focus-minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('focus-seconds').textContent = seconds.toString().padStart(2, '0');
}

// Start the countdown timer
function startCountdown() {
    // Clear any existing timer
    if (timerId) {
        clearInterval(timerId);
    }

    timerId = setInterval(() => {
        if (!isPaused) {
            // Calculate elapsed time
            const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
            remainingTime = Math.max(0, totalTime - elapsedSeconds);

            // Update the display
            const hours = Math.floor(remainingTime / 3600);
            const minutes = Math.floor((remainingTime % 3600) / 60);
            const seconds = remainingTime % 60;

            updateFocusDisplay(hours, minutes, seconds);

            // Update progress bar
            const progressPercent = ((totalTime - remainingTime) / totalTime) * 100;
            document.getElementById('timer-progress').style.width = `${progressPercent}%`;

            // Check if timer is complete
            if (remainingTime <= 0) {
                timerComplete();
            }
        }
    }, 1000); // Update every second
}

// Pause or resume the timer
function togglePause() {
    isPaused = !isPaused;

    // Update the pause button text
    const pauseButton = document.getElementById('pauseButton');
    pauseButton.textContent = isPaused ? 'RESUME' : 'PAUSE';

    // Toggle the pulsing animation
    if (isPaused) {
        document.querySelector('.focus-display').classList.remove('active');
    } else {
        document.querySelector('.focus-display').classList.add('active');
        // Reset the start time to account for the pause duration
        startTime = Date.now() - ((totalTime - remainingTime) * 1000);
    }

    // Play a pause/resume sound
    playSound('sounds/button.mp3');
}

// Reset the timer
function resetTimer() {
    // Clear the interval
    if (timerId) {
        clearInterval(timerId);
        timerId = null;
    }

    // Reset mode states
    isFocusMode = false;
    isPaused = false;

    // Switch back to setup mode
    document.querySelector('.timer-container').classList.remove('hidden');
    document.getElementById('startFocusButton').classList.remove('hidden');
    document.getElementById('focus-mode').classList.add('hidden');

    // Reset the progress bar
    document.getElementById('timer-progress').style.width = '0';

    // Remove the active animation
    document.querySelector('.focus-display').classList.remove('active');

    // Play a reset sound
    playSound('sounds/button.mp3');
}

// Timer complete function
function timerComplete() {
    // Clear the interval
    clearInterval(timerId);
    timerId = null;

    // Set display to zeros
    updateFocusDisplay(0, 0, 0);

    // Set progress to 100%
    document.getElementById('timer-progress').style.width = '100%';

    // Stop the pulsing animation
    document.querySelector('.focus-display').classList.remove('active');

    // Play a completion sound
    playSound('sounds/button.mp3');

    // Show a completion message
    setTimeout(() => {
        alert('Focus session completed!');
        resetTimer();
    }, 1000);
}

// Open Options Modal
document.querySelector('.settings-button a').addEventListener('click', function(event) {
    event.preventDefault();
    document.getElementById('options-modal').classList.remove('hidden');
});

// Close Options Modal
document.querySelector('.modal .close').addEventListener('click', function() {
    document.getElementById('options-modal').classList.add('hidden');
});

// Exit to Main Menu
document.getElementById('exit-button').addEventListener('click', function() {
    window.location.href = 'index.html';
});

// Music Volume Control
document.getElementById('music-volume').addEventListener('input', function(event) {
    const volume = event.target.value;
    setVolume(volume);
});

// Sound Volume Control
document.getElementById('sound-volume').addEventListener('input', function(event) {
    const volume = event.target.value;
    setSoundVolume(volume);
});

// Background Choice
document.getElementById('background-choice').addEventListener('change', function(event) {
    const background = event.target.value;

    // Check if the selected value already includes the file extension
    if (!background.endsWith('.png') && !background.endsWith('.gif')) {
        // If not, assume it's a PNG by default
        document.body.style.backgroundImage = `url('images/${background}.png')`;
    } else {
        // If it includes an extension, use it as-is
        document.body.style.backgroundImage = `url('images/${background}')`;
    }
});

// Music Choice
document.getElementById('music-choice').addEventListener('change', function(event) {
    const music = event.target.value;
    const audio = document.getElementById('background-music');
    audio.src = `sounds/${music}.mp3`;
    audio.play();
});

// Play a sound effect
function playSound(soundPath) {
    const sound = new Audio(soundPath);
    sound.volume = window.soundVolume || 0.5; // Use the global sound volume setting
    sound.currentTime = 0;
    sound.play().catch(error => {
        console.log("Error playing sound:", error);
    });
}

// Function to update the range input track color
function updateRangeInputStyle(rangeInput) {
    const value = (rangeInput.value - rangeInput.min) / (rangeInput.max - rangeInput.min) * 100;
    rangeInput.style.setProperty('--range-percent', `${value}%`);
}

// Add event listeners to all range inputs
document.querySelectorAll('.option-row input[type="range"]').forEach(rangeInput => {
    // Update the track color when the input value changes
    rangeInput.addEventListener('input', () => {
        updateRangeInputStyle(rangeInput);
    });

    // Initialize the track color when the page loads
    updateRangeInputStyle(rangeInput);
});

// Add event listeners to all range inputs
document.querySelectorAll('.option-row input[type="range"]').forEach(rangeInput => {
    // Update the track color when the input value changes
    rangeInput.addEventListener('input', () => {
        updateRangeInputStyle(rangeInput);
    });

    // Initialize the track color when the page loads
    updateRangeInputStyle(rangeInput);
});

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for the arrows
    const leftArrow = document.querySelector('.arrow.left');
    const rightArrow = document.querySelector('.arrow.right');

    if (leftArrow && rightArrow) {
        setupLongPress(leftArrow, -1); // Decrease minutes on long press
        setupLongPress(rightArrow, 1); // Increase minutes on long press
    }

    // Add event listener for the start focus button
    const startFocusButton = document.getElementById('startFocusButton');
    if (startFocusButton) {
        startFocusButton.addEventListener('click', function(event) {
            event.preventDefault();
            startFocus();
        });
    }

    // Add event listeners for focus mode controls
    const pauseButton = document.getElementById('pauseButton');
    if (pauseButton) {
        pauseButton.addEventListener('click', function(event) {
            event.preventDefault();
            togglePause();
        });
    }

    const resetButton = document.getElementById('resetButton');
    if (resetButton) {
        resetButton.addEventListener('click', function(event) {
            event.preventDefault();
            resetTimer();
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
});