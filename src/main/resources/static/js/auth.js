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
export async function loginUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Please enter both username and password.");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const result = await response.text();

        if (response.ok) {
            alert("Login successful!");
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("username", username);
            closeModal("auth");
            updateUI();
        } else {
            alert("Login failed: " + result);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error connecting to server.");
    }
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

export async function registerUser() {
    const username = document.getElementById("newUsername").value;
    const email = document.getElementById("email").value; // Získání e-mailu
    const password = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!username||!email||!password||!confirmPassword) {
        alert("Please fill in all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    if (!validateEmail(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password }) // Přidáno email
        });

        const result = await response.text();

        if (response.ok) {
            alert("Registration successful!");
            closeModal("auth");
        } else {
            alert("Registration failed: " + result);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error connecting to server.");
    }
}

// Helper function to validate email
export function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}