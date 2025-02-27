import { switchTab, closeModal, openModal, loginUser, registerUser, validateEmail } from './auth.js';
import { createTitleParticles, createBackgroundParticles } from './particles.js';
import { toggleMusic, setupHoverSounds } from './music.js';
import { checkIfUserIsLoggedIn } from './utils.js';

// Initialize particles
createTitleParticles();
createBackgroundParticles();

// Music toggle
const musicToggle = document.querySelector('.music-toggle');
const backgroundMusic = document.getElementById('background-music');

if (musicToggle) {
    musicToggle.addEventListener('click', toggleMusic);
}

// Save music state when navigating away
window.addEventListener('beforeunload', () => {
    localStorage.setItem('musicPlaying', !backgroundMusic.paused);
});

// Setup hover sounds
setupHoverSounds(); 

// Modal handling
const loginTabButton = document.getElementById('loginTabButton');
const signupTabButton = document.getElementById('signupTabButton');
const closeButton = document.querySelector('.close');
const startButton = document.getElementById('startButton');

loginTabButton.addEventListener('click', () => switchTab('login'));
signupTabButton.addEventListener('click', () => switchTab('signup'));
closeButton.addEventListener('click', () => closeModal('auth'));

startButton.addEventListener('click', (event) => {
    event.preventDefault();
    const isLoggedIn = checkIfUserIsLoggedIn();
    if (isLoggedIn) {
        window.location.href = "setTime.html";
    } else {
        openModal('auth');
    }
});

// Check if user is logged in on page load
const isLoggedIn = checkIfUserIsLoggedIn();
if (isLoggedIn) {
    document.getElementById('profileButton').classList.remove('hidden');
    document.getElementById('logoutButton').classList.remove('hidden');
    document.getElementById('usernameDisplay').textContent = localStorage.getItem('username');
}

// Logout button click
document.getElementById('logoutButton').addEventListener('click', () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    document.getElementById('profileButton').classList.add('hidden');
    document.getElementById('logoutButton').classList.add('hidden');
    document.getElementById('usernameDisplay').textContent = '';
    alert('You have been logged out.');
});

// Login form submission
document.getElementById('loginForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    loginUser(username, password)
        .then(response => {
            console.log('Login successful:', response);
            localStorage.setItem('isLoggedIn', 'true'); // Simulate login state
            localStorage.setItem('username', response.username); // Save username
            closeModal('auth');
            profileButton.classList.remove('hidden'); // Show profile button after login
            logoutButton.classList.remove('hidden'); // Show logout button
            if (usernameDisplay) {
                usernameDisplay.textContent = response.username; // Update username display
            } else {
                console.error('usernameDisplay element not found'); // Debugging
            }
        })
        .catch(error => {
            console.log('Login failed:', error.message);
            alert(error.message); // Show error message to user
        });
});

// Signup form submission
document.getElementById('signupForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const newUsername = document.getElementById('newUsername').value;
    const email = document.getElementById('email').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (newPassword !== confirmPassword) {
        alert('Passwords do not match. Please try again.');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    registerUser(newUsername, email, newPassword) // Přidáno email
        .then(response => {
            console.log('Signup successful:', response);
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', response.username);
            closeModal('auth');
            profileButton.classList.remove('hidden');
            logoutButton.classList.remove('hidden');
            if (usernameDisplay) {
                usernameDisplay.textContent = response.username;
            } else {
                console.error('usernameDisplay element not found');
            }
        })
        .catch(error => {
            console.log('Signup failed:', error.message);
            alert(error.message);
        });
});