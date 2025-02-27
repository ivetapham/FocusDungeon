// utils.js

// Function to check if the user is logged in
export function checkIfUserIsLoggedIn() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    console.log('Is user logged in?', isLoggedIn);
    return isLoggedIn;
}
export function updateUI() {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const usernameDisplay = document.getElementById("usernameDisplay");
    const profileButton = document.getElementById("profileButton");
    const logoutButton = document.getElementById("logoutButton");

    if (isLoggedIn) {
        profileButton.classList.remove("hidden");
        logoutButton.classList.remove("hidden");
        if (usernameDisplay) {
            usernameDisplay.textContent = localStorage.getItem("username");
        }
    } else {
        profileButton.classList.add("hidden");
        logoutButton.classList.add("hidden");
        if (usernameDisplay) {
            usernameDisplay.textContent = "";
        }
    }
}
