// Function to switch between login and signup tabs
export function switchTab(tab) {
    console.log('Switching to tab:', tab);
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.querySelectorAll('.tabs button').forEach(button => {
        button.classList.remove('active');
    });

    document.getElementById(`${tab}Form`).classList.add('active');
    document.getElementById(`${tab}TabButton`).classList.add('active');
}

// Function to close a modal
export function closeModal(modalType) {
    console.log('Closing modal:', modalType);
    const modal = document.getElementById(`${modalType}Modal`);
    if (modal) {
        modal.classList.add('hidden');
    } else {
        console.error('Modal not found:', modalType);
    }
}

// Function to open a modal
export function openModal(modalType) {
    console.log('Opening modal:', modalType);
    const modal = document.getElementById(`${modalType}Modal`);
    if (modal) {
        modal.classList.remove('hidden');
    } else {
        console.error('Modal not found:', modalType);
    }
}

// Mocked login function
export function mockLogin(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username === "user" && password === "password") {
                resolve({ success: true, username: "user" });
            } else {
                reject({ success: false, message: "Invalid username or password" });
            }
        }, 1000); // Simulate network delay
    });
}

// Mocked signup function
export function mockSignup(newUsername, email, newPassword) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!newUsername || !email || !newPassword) {
                reject({ success: false, message: "Please fill all fields" });
            } else if (!validateEmail(email)) {
                reject({ success: false, message: "Please enter a valid email address" });
            } else {
                resolve({ success: true, username: newUsername });
            }
        }, 1000); // Simulate network delay
    });
}

// Helper function to validate email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}