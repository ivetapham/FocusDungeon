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
let joinDate;
let bioContent;
let bioEdit;
let editBioBtn;
let saveBioBtn;
let cancelBioBtn;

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
    joinDate = document.getElementById('joinDate');
    bioContent = document.getElementById('bioContent');
    bioEdit = document.getElementById('bioEdit');
    editBioBtn = document.getElementById('editBioBtn');
    saveBioBtn = document.getElementById('saveBioBtn');
    cancelBioBtn = document.getElementById('cancelBioBtn');

    // Close button event listener
    const closeButton = profileModal.querySelector('.close');
    closeButton.addEventListener('click', () => closeModal('profile'));

    // Tab switching
    const tabs = document.querySelectorAll('.profile-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and content
            tabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.profile-tab-content').forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            const tabId = tab.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });

    // Bio editing
    editBioBtn.addEventListener('click', () => {
        bioContent.classList.add('hidden');
        bioEdit.classList.remove('hidden');
        editBioBtn.classList.add('hidden');
        saveBioBtn.classList.remove('hidden');
        cancelBioBtn.classList.remove('hidden');
        
        // Load current bio into textarea
        bioEdit.value = bioContent.textContent.trim() === "This user hasn't written a bio yet." 
            ? "" 
            : bioContent.textContent;
    });

    saveBioBtn.addEventListener('click', () => {
        const newBio = bioEdit.value.trim();
        bioContent.textContent = newBio || "This user hasn't written a bio yet.";
        saveBioToStorage(newBio);
        
        // Reset UI
        bioContent.classList.remove('hidden');
        bioEdit.classList.add('hidden');
        editBioBtn.classList.remove('hidden');
        saveBioBtn.classList.add('hidden');
        cancelBioBtn.classList.add('hidden');
    });

    cancelBioBtn.addEventListener('click', () => {
        bioContent.classList.remove('hidden');
        bioEdit.classList.add('hidden');
        editBioBtn.classList.remove('hidden');
        saveBioBtn.classList.add('hidden');
        cancelBioBtn.classList.add('hidden');
    });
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
        const joinDateStr = localStorage.getItem('joinDate') || new Date().toLocaleDateString();
        const bio = localStorage.getItem('userBio') || "This user hasn't written a bio yet.";
        
        // Update modal content
        profileUsername.textContent = username;
        profileEmail.textContent = email;
        joinDate.textContent = joinDateStr;
        bioContent.textContent = bio;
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

function saveBioToStorage(bio) {
    localStorage.setItem('userBio', bio);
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