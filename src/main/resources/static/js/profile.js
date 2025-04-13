// profile.js
import { openModal, closeModal } from './auth.js';
import { fetchUserStats } from './utils.js';

// DOM Elements
let profileModal;
let profileUsername;
let profileEmail;
let levelBadge;
let currentLevel;
let currentXP;
let nextLevelXP;
let xpProgress;
let totalSessions;
let totalTime;
let currentStreak;
let longestStreak;

// Initialize profile modal elements
export function initializeProfileModal() {
    profileModal = document.getElementById('profileModal');
    profileUsername = document.getElementById('profileUsername');
    profileEmail = document.getElementById('profileEmail');
    levelBadge = document.getElementById('levelBadge');
    currentLevel = document.getElementById('currentLevel');
    currentXP = document.getElementById('currentXP');
    nextLevelXP = document.getElementById('nextLevelXP');
    xpProgress = document.getElementById('xpProgress');
    totalSessions = document.getElementById('totalSessions');
    totalTime = document.getElementById('totalTime');
    currentStreak = document.getElementById('currentStreak');
    longestStreak = document.getElementById('longestStreak');

    // Close button event listener
    const closeButton = profileModal.querySelector('.close');
    closeButton.addEventListener('click', () => closeModal('profile'));
}

// Open profile modal and load data
export async function openProfileModal() {
    try {
        // Fetch latest stats from server
        await fetchUserStats();
        
        // Get data from localStorage
        const userStats = JSON.parse(localStorage.getItem('userStats') || '{}');
        const username = localStorage.getItem('username');
        const email = localStorage.getItem('email') || 'Not provided';
        
        // Update modal content
        profileUsername.textContent = username;
        profileEmail.textContent = email;
        currentLevel.textContent = userStats.level || 1;
        levelBadge.textContent = userStats.level || 1;
        currentXP.textContent = userStats.xp || 0;
        nextLevelXP.textContent = userStats.xpNextLevel || 100;
        xpProgress.style.width = `${calculateXPPercentage(userStats.xp || 0, userStats.xpNextLevel || 100)}%`;
        totalSessions.textContent = userStats.totalSessions || 0;
        totalTime.textContent = formatTime(userStats.totalFocusTime || 0);
        currentStreak.textContent = userStats.currentStreak || 0;
        longestStreak.textContent = userStats.longestStreak || 0;
        
        openModal('profile');
    } catch (error) {
        console.error('Error opening profile modal:', error);
        alert('Failed to load profile data. Please try again.');
    }
}

// Helper functions
function calculateXPPercentage(currentXP, nextLevelXP) {
    return Math.min(100, (currentXP / nextLevelXP) * 100);
}

function formatTime(minutes) {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h${remainingMinutes > 0 ? ` ${remainingMinutes}m` : ''}`;
}