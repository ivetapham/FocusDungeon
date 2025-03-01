// userStats.js - A new module to track and display user statistics

// Import required modules
import { playSound } from './music.js';
import { userData } from './celebrationModal.js';
import { getLevelMinXP } from './celebrationModal.js';

// Stats variables
let userStats = {
    totalFocusTime: 0, // in seconds
    sessionsCompleted: 0,
    longestStreak: 0,
    dailyGoal: 25, // Default daily goal in minutes
    dailyProgress: 0, // Today's focus minutes
    lastActiveDate: null,
    achievements: []
};

// Achievement definitions
const achievements = [
    { id: 'first_focus', name: 'First Focus', description: 'Complete your first focus session', icon: '🏆', earned: false },
    { id: 'streak_3', name: 'Focus Warrior', description: 'Maintain a 3-day focus streak', icon: '🔥', earned: false },
    { id: 'streak_7', name: 'Focus Master', description: 'Maintain a 7-day focus streak', icon: '⚡', earned: false },
    { id: 'hour_1', name: 'Hour Power', description: 'Complete a total of 1 hour of focus time', icon: '⏱️', earned: false },
    { id: 'sessions_10', name: 'Dedication', description: 'Complete 10 focus sessions', icon: '🧠', earned: false },
    { id: 'daily_goal', name: 'Goal Crusher', description: 'Meet your daily focus goal 5 times', icon: '🎯', earned: false }
];

// Initialize stats
export function initializeStats() {
    loadStats();
    updateDailyProgress();
    setupStatsPanelListeners(); 
}

// Record a completed session
export function recordSession(durationSeconds, isComplete) {
    // Update total focus time
    userStats.totalFocusTime += durationSeconds;
    
    // Update sessions completed if fully completed
    if (isComplete) {
        userStats.sessionsCompleted++;
    }
    
    // Update daily progress
    const minutesCompleted = Math.floor(durationSeconds / 60);
    userStats.dailyProgress += minutesCompleted;
    
    // Check for achievements
    checkAchievements();
    
    // Save stats
    saveStats();

    updateStatsPanel();

    // Check daily goal progress
    checkDailyGoal(); // Add this line
    
    return userStats;
}

// Update streak data
export function updateStreak(currentStreak) {
    // Update longest streak if current streak is longer
    if (currentStreak > userStats.longestStreak) {
        userStats.longestStreak = currentStreak;
    }
    
    // Check for streak achievements
    checkAchievements();
    
    // Save stats
    saveStats();
}

// Reset daily progress if it's a new day
function updateDailyProgress() {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize to start of day
    
    const todayStr = today.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    
    if (!userStats.lastActiveDate || userStats.lastActiveDate !== todayStr) {
        // It's a new day, reset daily progress
        userStats.dailyProgress = 0;
        userStats.lastActiveDate = todayStr;
    }
}

// Modify the checkAchievements function to show notifications
function checkAchievements() {
    let newAchievements = [];
    
    // First focus session
    if (!hasAchievement('first_focus') && userStats.sessionsCompleted >= 1) {
        newAchievements.push(unlockAchievement('first_focus'));
    }
    
    // Streak achievements
    if (!hasAchievement('streak_3') && userStats.longestStreak >= 3) {
        newAchievements.push(unlockAchievement('streak_3'));
    }
    
    if (!hasAchievement('streak_7') && userStats.longestStreak >= 7) {
        newAchievements.push(unlockAchievement('streak_7'));
    }
    
    // Total time achievement
    if (!hasAchievement('hour_1') && userStats.totalFocusTime >= 3600) {
        newAchievements.push(unlockAchievement('hour_1'));
    }
    
    // Sessions completed achievement
    if (!hasAchievement('sessions_10') && userStats.sessionsCompleted >= 10) {
        newAchievements.push(unlockAchievement('sessions_10'));
    }
    
    // Show achievement notification if any new achievements
    if (newAchievements.length > 0) {
        showAchievementNotification(newAchievements);
    }
}

// Check if user has a specific achievement
function hasAchievement(achievementId) {
    return userStats.achievements.includes(achievementId);
}

// Unlock a new achievement
function unlockAchievement(achievementId) {
    userStats.achievements.push(achievementId);
    
    // Find achievement details
    return achievements.find(a => a.id === achievementId);
}

// Show achievement notification
function showAchievementNotification(newAchievements) {
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    
    const achievementInfo = newAchievements[0]; // Show first new achievement
    
    notification.innerHTML = `
        <div class="achievement-icon">${achievementInfo.icon}</div>
        <div class="achievement-text">
            <div class="achievement-title">Achievement Unlocked!</div>
            <div class="achievement-name">${achievementInfo.name}</div>
            <div class="achievement-desc">${achievementInfo.description}</div>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Play achievement sound
    playSound('sounds/achievement.mp3');
    
    // Remove after animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
            
            // Show next achievement if there are more
            if (newAchievements.length > 1) {
                showAchievementNotification(newAchievements.slice(1));
            }
        }, 500);
    }, 4000);
}

// Set daily goal
export function setDailyGoal(minutes) {
    userStats.dailyGoal = minutes;
    saveStats();
}

// Get progress toward daily goal as percentage
export function getDailyGoalProgress() {
    return Math.min(100, Math.round((userStats.dailyProgress / userStats.dailyGoal) * 100));
}

// Get user stats
export function getStats() {
    return userStats;
}

// Save stats to localStorage
function saveStats() {
    localStorage.setItem('focusDungeonStats', JSON.stringify(userStats));
}

// Load stats from localStorage
function loadStats() {
    try {
        const savedStats = localStorage.getItem('focusDungeonStats');
        if (savedStats) {
            userStats = JSON.parse(savedStats);
        }
    } catch (e) {
        console.error("Error loading user stats:", e);
    }
}

// userStats.js - new functions

// Function to show the stats panel
export function showStatsPanel() {
    document.getElementById('stats-panel').classList.add('open');
    updateStatsPanel(); // Update the panel content
}

// Function to hide the stats panel
export function hideStatsPanel() {
    document.getElementById('stats-panel').classList.remove('open');
}

function updateStatsPanel() {
    const stats = getStats();

    // Update total focus time
    const totalFocusTimeElement = document.getElementById('total-focus-time');
    if (totalFocusTimeElement) {
        const hours = Math.floor(stats.totalFocusTime / 3600);
        const minutes = Math.floor((stats.totalFocusTime % 3600) / 60);
        totalFocusTimeElement.textContent = `${hours}h ${minutes}m`;
    }

    // Update level progress
    const levelProgress = ((userData.xp - getLevelMinXP(userData.level)) / 
                          (userData.xpToNextLevel - getLevelMinXP(userData.level))) * 100;
    const levelProgressBar = document.getElementById('level-progress-bar-stats');
    if (levelProgressBar) {
        levelProgressBar.style.width = `${levelProgress}%`;
    }

    // Update current level and next level
    const currentLevelElement = document.getElementById('current-level-stats');
    const nextLevelElement = document.getElementById('next-level-stats');
    if (currentLevelElement && nextLevelElement) {
        currentLevelElement.textContent = userData.level;
        nextLevelElement.textContent = userData.level + 1;
    }
}

// Add event listeners for the stats panel
export function setupStatsPanelListeners() {
    // Open stats panel
    document.getElementById('stats-button').addEventListener('click', () => {
        playSound('sounds/button.mp3');
        showStatsPanel();
    });

    // Close stats panel
    document.getElementById('stats-close').addEventListener('click', () => {
        playSound('sounds/button.mp3');
        hideStatsPanel();
    });
}

// Function to check daily goal progress
export function checkDailyGoal() {
    const progressPercent = getDailyGoalProgress();
    if (progressPercent >= 100) {
        showAchievementNotification([{
            icon: '🎯',
            name: 'Goal Crusher',
            description: 'You met your daily focus goal!'
        }]);
    }
}
