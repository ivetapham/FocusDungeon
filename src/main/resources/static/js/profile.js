// profile.js
import { openModal, closeModal, showToast } from './auth.js';
import { fetchUserStats, fetchFriendsList, sendFriendRequest, respondToFriendRequest, fetchFriendRequests,  } from './utils.js';

// DOM Elements
let avatarModal;
let avatarGrid;
let profileAvatar;
let avatarEditOverlay;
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
let addFriendBtn;
let friendRequestsBtn;
let friendsContainer;
let noFriendsPlaceholder;
let requestsBadge;
let inventoryItems = [];

// State
let friends = [];
let pendingRequests = [];

// Initialize profile modal elements
export function initializeProfileModal() {
    // Basic elements
    profileAvatar = document.getElementById('profileAvatar');
    avatarEditOverlay = document.querySelector('.avatar-edit-overlay');
    avatarModal = document.getElementById('avatarModal');
    avatarGrid = document.getElementById('avatarGrid');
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

    setupInventoryFunctionality();
    
    // Bio elements
    bioContent = document.getElementById('bioContent');
    bioEdit = document.getElementById('bioEdit');
    editBioBtn = document.getElementById('editBioBtn');
    saveBioBtn = document.getElementById('saveBioBtn');
    cancelBioBtn = document.getElementById('cancelBioBtn');
    
    // Friends elements
    addFriendBtn = document.getElementById('addFriendBtn');
    friendRequestsBtn = document.getElementById('friendRequestsBtn');
    friendsContainer = document.getElementById('friendsContainer');
    noFriendsPlaceholder = document.querySelector('.no-friends');
    requestsBadge = friendRequestsBtn.querySelector('.badge');

    // Close button
    const closeButton = profileModal.querySelector('.close');
    closeButton.addEventListener('click', () => closeModal('profile'));

    // Setup avatar edit functionality
    setupAvatarEditing();

    // Tab switching
    setupTabNavigation();

    // Bio editing
    setupBioEditing();
    
    // Friends functionality
    setupFriendsFunctionality();
}
const profilePictures = [
    { src: 'images/avatars/avatar1.png', requiredXP: 0 },   // Default profile picture
    { src: 'images/avatars/avatar2.png', requiredXP: 500 },
    { src: 'images/avatars/avatar3.png', requiredXP: 1000 },
    { src: 'images/avatars/avatar4.png', requiredXP: 2000 },
    { src: 'images/avatars/avatar5.png', requiredXP: 3000 },
    { src: 'images/avatars/avatar6.png', requiredXP: 5000 },
];


// Add this function to profile.js
function setupAvatarEditing() {
    // Show edit overlay on hover
    const avatarContainer = document.querySelector('.avatar-container');
    avatarContainer.addEventListener('click', openAvatarModal);

    // Close modal
    const closeButton = avatarModal.querySelector('.close');
    closeButton.addEventListener('click', () => closeModal('avatar'));
}

async function openAvatarModal() {
    try {
        const userStats = JSON.parse(localStorage.getItem('userStats') || '{}');
        const currentXP = userStats.xp || 0;

        renderProfilePictures(currentXP);
        openModal('avatar');
    } catch (error) {
        console.error('Error opening avatar modal:', error);
        showToast('Failed to load avatar options');
    }
}
function renderProfilePictures(currentXP) {
    avatarGrid.innerHTML = '';

    profilePictures.forEach(picture => {
        const pictureElement = document.createElement('div');
        pictureElement.className = 'avatar-option-container';
        pictureElement.innerHTML = `
            <img src="${picture.src}" alt="Avatar" class="avatar-option ${currentXP >= picture.requiredXP ? '' : 'locked'}">
            ${currentXP < picture.requiredXP ? `<div class="lock-overlay">Requires ${picture.requiredXP} XP</div>` : ''}
        `;

        // Allow selection only if unlocked
        if (currentXP >= picture.requiredXP) {
            pictureElement.addEventListener('click', () => selectAvatar(picture.src));
        }

        avatarGrid.appendChild(pictureElement);
    });
}
async function selectAvatar(avatarPath) {
    try {
        const userId = localStorage.getItem('userId');
        const token = localStorage.getItem('token');

        // In a real app, you would send this to your backend
        // await fetch(`/api/user/${userId}/avatar`, {
        //     method: 'PUT',
        //     headers: {
        //         'Authorization': `Bearer ${token}`,
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({ avatarPath })
        // });

        // For now, we'll just update the UI and localStorage
        profileAvatar.src = avatarPath;
        localStorage.setItem('avatarPath', avatarPath);

        closeModal('avatar');
        showToast('Avatar updated successfully!');
    } catch (error) {
        console.error('Error updating avatar:', error);
        showToast('Failed to update avatar');
    }
}

function setupBioEditing() {
    editBioBtn.addEventListener('click', () => {
        bioContent.classList.add('hidden');
        bioEdit.classList.remove('hidden');
        editBioBtn.classList.add('hidden');
        saveBioBtn.classList.remove('hidden');
        cancelBioBtn.classList.remove('hidden');

        bioEdit.value = bioContent.textContent.trim() === "This user hasn't written a bio yet."
            ? ""
            : bioContent.textContent;
        bioEdit.focus();
    });

    saveBioBtn.addEventListener('click', async () => {
        const newBio = bioEdit.value.trim();

        try {
            // Save bio to server
            await saveBioToServer(newBio);

            // Update UI
            bioContent.textContent = newBio || "This user hasn't written a bio yet.";
            resetBioEditingUI();
            showToast('Bio updated successfully!');
        } catch (error) {
            console.error('Error saving bio:', error);
            showToast('Failed to update bio. Please try again.');
        }
    });

    cancelBioBtn.addEventListener('click', resetBioEditingUI);
}

function resetBioEditingUI() {
    bioContent.classList.remove('hidden');
    bioEdit.classList.add('hidden');
    editBioBtn.classList.remove('hidden');
    saveBioBtn.classList.add('hidden');
    cancelBioBtn.classList.add('hidden');
}

async function saveBioToServer(bio) {
    const userId = localStorage.getItem('userId');
    const token = localStorage.getItem('token');

    const response = await fetch(`http://localhost:8080/api/user/${userId}/bio`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ bio })
    });

    if (!response.ok) {
        throw new Error('Failed to save bio');
    }

    // Update local storage
    localStorage.setItem('userBio', bio);
}

function setupFriendsFunctionality() {
    addFriendBtn.addEventListener('click', openAddFriendModal);
    friendRequestsBtn.addEventListener('click', openFriendRequestsModal);
}

async function loadFriendsList() {
    try {
        let friendships = await fetchFriendsList();
        let userId = Number(localStorage.getItem('userId'));
        friends = friendships.map(f => f.user.id === userId ? f.friend : f.user);
        renderFriendsList();
        updateFriendsListUI();
    } catch (error) {
        console.error('Error loading friends list:', error);
        showToast('Failed to load friends list');
    }
}
function renderFriendsList() {
    friendsContainer.innerHTML = '';
    
    if (friends.length === 0) {
        noFriendsPlaceholder.classList.remove('hidden');
        return;
    }
    
    friends.forEach(friend => {
        const friendCard = document.createElement('div');
        friendCard.className = 'friend-card';
        friendCard.innerHTML = `
            <img src="${friend.avatar || 'images/profile.jpg'}" alt="${friend.username}" class="friend-avatar">
            <h4 class="friend-name">${friend.username}</h4>
            <div class="friend-level">Lvl. ${friend.level || 1}</div>
            <div class="friend-actions">
                <button class="btn-message" data-userid="${friend.id}">MSG</button>
                <button class="btn-remove" data-userid="${friend.id}">REMOVE</button>
            </div>
        `;
        friendsContainer.appendChild(friendCard);
    });
    
    // Add event listeners to action buttons
    document.querySelectorAll('.btn-message').forEach(btn => {
        btn.addEventListener('click', () => startChat(btn.dataset.userid));
    });
    
    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', () => removeFriend(btn.dataset.userid));
    });
}

async function openAddFriendModal() {
    const friendUsername = prompt('Enter your friend\'s username:');
    if (!friendUsername) return;
    try {
        await sendFriendRequest(friendUsername);
        showToast('Žádost odeslána!');

        // Pokud je aktivní záložka FRIENDS, aktualizuj seznam přátel
        if (document.querySelector('.profile-tab[data-tab="friends"]').classList.contains('active')) {
            await loadFriendsList();
        }
    } catch (error) {
        showToast('Nepodařilo se odeslat žádost: ' + error.message);
    }
}


async function removeFriend(friendId) {
    if (!confirm('Are you sure you want to remove this friend?')) return;

    try {
        const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:8080/api/friends/${friendId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to remove friend');
        }

        // Po úspěšném odebrání načti znovu seznam přátel ze serveru
        await loadFriendsList();
        showToast('Friend removed successfully');
    } catch (error) {
        console.error('Error removing friend:', error);
        showToast('Failed to remove friend');
    }
}

function startChat(userId) {
    // Implementation would open a chat interface
    showToast(`Opening chat with user ${userId}`);
}

function updateFriendsListUI() {
    noFriendsPlaceholder.classList.toggle('hidden', friends.length > 0);
}

function updateRequestsBadge() {
    requestsBadge.textContent = pendingRequests.length;
    requestsBadge.style.display = pendingRequests.length > 0 ? 'inline-block' : 'none';
}

// Open profile modal and load data
// JavaScript
export async function openProfileModal() {
    try {
        // Retrieve userId and token from localStorage
        const userId = localStorage.getItem('userId');
        const token = localStorage.getItem('token');

        if (!userId || !token) {
            throw new Error('User ID or token is missing from localStorage');
        }

        // Load all necessary data including inventory
        await Promise.all([
            fetchUserStats(),
            loadFriendsList(),
            checkPendingRequests(),
            loadInventory() // Ensure inventory is loaded
        ]);

        // Fetch bio from the backend
        const response = await fetch(`http://localhost:8080/api/user/${userId}/bio`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch bio');
        }

        const data = await response.json();
        const bio = data.bio || "This user hasn't written a bio yet.";

        // Get data from storage
        const userStats = JSON.parse(localStorage.getItem('userStats') || '{}');
        const username = localStorage.getItem('username');
        const email = localStorage.getItem('email') || 'Not provided';
        const joinDateStr = localStorage.getItem('joinDate') || new Date().toLocaleDateString();

        // Update profile info
        profileUsername.textContent = username;
        profileEmail.textContent = email;
        joinDate.textContent = joinDateStr;
        bioContent.textContent = bio;

        // Update stats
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
        showToast('Failed to load profile data');
    }
}

async function checkPendingRequests() {
    try {
        pendingRequests = await fetchFriendRequests();
        updateRequestsBadge();
    } catch (error) {
        console.error('Error checking friend requests:', error);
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

// Add to the existing profile.js file

// profile.js
async function openFriendRequestsModal() {
    try {
        pendingRequests = await fetchFriendRequests();
        renderFriendRequests();
        openModal('friendRequests');

        // Přidání event listeneru na křížek pro zavření modalu
        const friendRequestsModal = document.getElementById('friendRequestsModal');
        const closeButton = friendRequestsModal.querySelector('.close');
        closeButton.addEventListener('click', () => closeModal('friendRequests'));
    } catch (error) {
        console.error('Error loading friend requests:', error);
        showToast('Failed to load friend requests');
    }
}

function renderFriendRequests() {
    const container = document.getElementById('requestsContainer');
    container.innerHTML = '';

    if (pendingRequests.length === 0) {
        container.innerHTML = '<div class="no-requests">You have no pending friend requests.</div>';
        return;
    }

    pendingRequests.forEach(request => {
        const requestCard = document.createElement('div');
        requestCard.className = 'request-card';
        requestCard.innerHTML = `
            <div class="request-user">
                <img src="${request.user.avatar || 'images/profile.jpg'}" 
                     alt="${request.user.username}" 
                     class="request-avatar">
                <div class="request-info">
                    <h4>${request.user.username}</h4>
                    <span>Level ${request.user.level || 1}</span>
                </div>
            </div>
            <div class="request-actions">
                <button class="request-btn accept" data-requestid="${request.id}">ACCEPT</button>
                <button class="request-btn decline" data-requestid="${request.id}">DECLINE</button>
            </div>
        `;

        container.appendChild(requestCard);
    });

    // Add event listeners
    document.querySelectorAll('.request-btn.accept').forEach(btn => {
        btn.addEventListener('click', () => handleRequestResponse(btn.dataset.requestid, true));
    });

    document.querySelectorAll('.request-btn.decline').forEach(btn => {
        btn.addEventListener('click', () => handleRequestResponse(btn.dataset.requestid, false));
    });
}

async function handleRequestResponse(requestId, accept) {
    try {
        await respondToFriendRequest(requestId, accept);

        // Přetypování na číslo pro správné filtrování
        pendingRequests = pendingRequests.filter(req => req.id !== Number(requestId));
        renderFriendRequests();
        updateRequestsBadge();

        if (accept && document.querySelector('.profile-tab[data-tab="friends"]').classList.contains('active')) {
            await loadFriendsList();
        }

        showToast(`Friend request ${accept ? 'accepted' : 'declined'}`);
    } catch (error) {
        console.error('Error handling friend request:', error);
        showToast('Failed to process request');
    }
}
// Add to your existing profile.js

// State
// Initialize inventory functionality
function setupInventoryFunctionality() {
    const inventoryTab = document.querySelector('.profile-tab[data-tab="inventory"]');
    inventoryTab.addEventListener('click', () => {
        loadInventory();
    });
}

async function loadInventory() {
    try {
        console.log('[DEBUG] Starting inventory load...');

        const userId = localStorage.getItem('userId');
        const token = localStorage.getItem('token');

        if (!userId || !token) {
            throw new Error('User not authenticated');
        }

        console.log('[DEBUG] Fetching inventory for user:', userId);
        const response = await fetch(`http://localhost:8080/api/inventory/${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('[DEBUG] Raw API response:', data);

        // Ensure inventoryItems is always an array
        inventoryItems = Array.isArray(data) ? data : [];
        console.log('[DEBUG] Processed inventory items:', inventoryItems);

        renderInventory();
    } catch (error) {
        console.error('[ERROR] Failed to load inventory:', error);
        showToast('Failed to load inventory');
        inventoryItems = []; // Fallback to empty array
        renderInventory();
    }
}

function renderInventory() {
    const container = document.getElementById('inventoryContainer');
    container.innerHTML = '';

    // Filter out items with quantity <= 0
    const validItems = inventoryItems.filter(item => item && item.quantity > 0);

    if (!validItems.length) {
        container.innerHTML = `
            <div class="no-items">
                <img src="images/empty-inventory.png" alt="Empty inventory" class="empty-icon">
                <p>No items in inventory</p>
                <small>Complete tasks to earn rewards!</small>
            </div>
        `;
        return;
    }

    validItems.forEach(item => {
        if (!item || !item.item) return; // Skip invalid items

        const itemCard = document.createElement('div');
        itemCard.className = `item-card ${item.equipped ? 'item-equipped' : ''}`;

        // Use the item card update function
        updateItemCard(itemCard, item);
        container.appendChild(itemCard);
    });
}
// Helper function to update card if image fails
function updateItemCard(card, item) {
    card.innerHTML = `
        <img src="${item.item.imagePath || 'images/items/default.png'}" 
             alt="${item.item.name}" 
             class="item-image"
             onerror="this.src='images/items/default.png'">
        <div class="item-name">${item.item.name}</div>
        ${item.quantity > 1 ? `<div class="item-quantity">${item.quantity}</div>` : ''}
        ${item.equipped ? '<div class="equipped-badge">EQUIPPED</div>' : ''}
    `;

    // Add click handler for the whole card
    card.addEventListener('click', () => handleItemUse(item));
}
async function useItem(itemId) {
    try {
        const userId = localStorage.getItem('userId');
        const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:8080/api/inventory/use/${userId}/${itemId}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json' // Add this header
            }
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Failed to use item');
        }

        // Check if response has content before parsing
        const contentLength = response.headers.get('Content-Length');
        if (contentLength && parseInt(contentLength) > 0) {
            return await response.json();
        }
        return null; // Return null for empty responses
    } catch (error) {
        console.error('Failed to use item:', error);
        throw error;
    }
}

// Update the existing setupTabNavigation function
function setupTabNavigation() {
    const tabs = document.querySelectorAll('.profile-tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            console.log('Tab clicked:', tab.getAttribute('data-tab')); // Debugging

            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to the clicked tab and its content
            tab.classList.add('active');
            const tabId = tab.getAttribute('data-tab');
            const activeContent = document.getElementById(`${tabId}-tab`);
            if (activeContent) {
                activeContent.classList.add('active');
                console.log('Active content:', activeContent.id); // Debugging

                // Load inventory only when the "Inventory" tab is clicked
                if (tabId === 'inventory') {
                    loadInventory();
                }
            }
        });
    });
}
async function handleItemUse(item) {
    // Create confirmation modal
    const modal = document.createElement('div');
    modal.className = 'item-use-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>Use ${item.item.name}?</h3>
            <p>${item.item.description}</p>
            <div class="modal-actions">
                <button id="confirmUse">Use</button>
                <button id="cancelUse">Cancel</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Handle button clicks
    document.getElementById('confirmUse').addEventListener('click', async () => {
        try {
            await useItem(item.item.id); // Use the API function
            showToast(`${item.item.name} used successfully!`);
            await loadInventory(); // Refresh inventory
        } catch (error) {
            showToast(error.message || 'Failed to use item');
        } finally {
            document.body.removeChild(modal);
        }
    });

    document.getElementById('cancelUse').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
}




