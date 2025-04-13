import {fetchUserStats, updateUI,fetchUserIdAndStore} from './utils.js';
import { resetUserStats } from "./celebrationModal.js";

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



export async function registerUser(username, email, password) {
    try {
        const response = await fetch("http://localhost:8080/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password }),
        });

        console.log("Raw response:", response); // Debugging response

        // Ensure response is valid
        if (!response.ok) {
            const errorText = await response.text(); // Try to get the error message
            console.error("Registration failed:", errorText);
            throw new Error(`Registration failed: ${errorText}`);
        }

        // Parse JSON response
        const result = await response.json();
        console.log("Parsed response:", result);

        // Return result so the calling function can use it
        return result;
    } catch (error) {
        console.error("Error connecting to server:", error);
        throw error;
    }
}

export async function loginUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("❌ Please enter both username and password.");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const result = await response.json(); // ✅ Opraveno: Správné parsování JSON odpovědi

        if (response.ok) {
            alert("✅ Login successful!");

            // ✅ Uložení tokenu do localStorage
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("username", username);
            localStorage.setItem("token", result.token); // ✅ Oprava: Uložení tokenu

            // ✅ Správně čekáme na získání userId, než se načtou statistiky
            await fetchUserIdAndStore();

            // ✅ Teprve teď načteme statistiky, protože userId už je v localStorage
            await fetchUserStats();

            // ✅ Zavření modalu a aktualizace UI
            closeModal("auth");
            updateUI();

            // Debugging: Log the token to the console
            console.log("✅ Logged in as:", username);
            console.log("✅ Received token:", result.token);
        } else {
            alert("❌ Login failed: " + result.message);
        }
    } catch (error) {
        console.error("❌ Error:", error);
        alert("❌ Error connecting to server.");
    }
}
export function logoutUser() {
    console.log("🚪 Logging out...");

    // ✅ Odstranění všech dat ze session/localStorage
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userStats"); // ❗ Přidejte odstranění userStats, pokud se ukládají
    localStorage.removeItem("focusDungeonUserData");
    localStorage.clear(); // ❗ Pro jistotu odstraníme VŠECHNO

    // ✅ Zkontrolujte, zda se localStorage opravdu vyprázdnilo
    console.log("📦 localStorage after logout:", localStorage);

    // ✅ Aktualizace UI
    updateUI();

    // ✅ Přesměrování na hlavní stránku
    window.location.href = "index.html";
}


// Helper function to validate email
export function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export function showToast(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, duration);
}