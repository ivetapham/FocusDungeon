// Define switchTab in the global scope
// This function switches between the login and signup tabs in the modal.
window.switchTab = function (tab) {
    console.log('Switching to tab:', tab); // Debugging
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.querySelectorAll('.tabs button').forEach(button => {
        button.classList.remove('active');
    });

    document.getElementById(`${tab}Form`).classList.add('active');
    document.getElementById(`${tab}TabButton`).classList.add('active');
};

// Define closeModal in the global scope
// This function closes the specified modal by adding the 'hidden' class.
window.closeModal = function (modalType) {
    console.log('Closing modal:', modalType); // Debugging
    const modal = document.getElementById(`${modalType}Modal`);
    if (modal) {
        modal.classList.add('hidden');
    } else {
        console.error('Modal not found:', modalType); // Debugging
    }
};

// Main script that runs when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    const sound = new Audio('sounds/button.mp3'); // Sound effect for hover
    const links = document.querySelectorAll('.menu a'); // Menu links
    const startButton = document.getElementById('startButton'); // Start button
    const profileButton = document.getElementById('profileButton'); // Profile button
    const authModal = document.getElementById('authModal'); // Auth modal
    const logoutButton = document.getElementById('logoutButton'); // Logout button
    const usernameDisplay = document.getElementById('usernameDisplay'); // Username display

    // Particle effects for the title
    const particlesContainer = document.querySelector('.particles');
    const numParticles = 30;

    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particlesContainer.appendChild(particle);
    }

    // Background particle effects
    const backgroundParticlesContainer = document.querySelector('.background-particles');
    const numParticlesLayer1 = 50; // First layer (Soft Blue)
    const numParticlesLayer2 = 70; // Second layer (Light Gray-Blue)
    const numParticlesLayer3 = 40; // Third layer (Pastel Blue)

    // First layer of particles
    for (let i = 0; i < numParticlesLayer1; i++) {
        const particle = document.createElement('div');
        particle.classList.add('background-particle', 'layer-1');
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        backgroundParticlesContainer.appendChild(particle);
    }

    // Second layer of particles
    for (let i = 0; i < numParticlesLayer2; i++) {
        const particle = document.createElement('div');
        particle.classList.add('background-particle', 'layer-2');
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 12}s`;
        backgroundParticlesContainer.appendChild(particle);
    }

    // Third layer of particles
    for (let i = 0; i < numParticlesLayer3; i++) {
        const particle = document.createElement('div');
        particle.classList.add('background-particle', 'layer-3');
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        backgroundParticlesContainer.appendChild(particle);
    }

    // Debug mode: Clear local storage on page load
    // Uncomment this line to clear local storage for debugging
    // localStorage.clear();
    console.log('Local storage cleared for debugging.');

    // Check if user is logged in on page load
    const isLoggedIn = checkIfUserIsLoggedIn();
    if (isLoggedIn) {
        profileButton.classList.remove('hidden'); // Show profile button
        logoutButton.classList.remove('hidden'); // Show logout button
        if (usernameDisplay) {
            usernameDisplay.textContent = localStorage.getItem('username'); // Show username
        } else {
            console.error('usernameDisplay element not found'); // Debugging
        }
    }

    // Play hover sound on menu items
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            sound.currentTime = 0;
            sound.play().catch(error => {
                console.log("Error playing sound:", error);
            });
        });
    });

    // Play hover sound on modal buttons
    const modalButtons = document.querySelectorAll('.modal-content button, .tabs button, .close');
    modalButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            sound.currentTime = 0;
            sound.play().catch(error => {
                console.log("Error playing sound:", error);
            });
        });
    });

    // Music toggle
    let isPlaying = true;
    window.toggleMusic = function () {
        const audio = document.getElementById('background-music');
        const toggleIcon = document.querySelector('.music-toggle');

        if (isPlaying) {
            audio.pause();
            toggleIcon.textContent = "►";
        } else {
            audio.play();
            toggleIcon.textContent = "⏸";
        }
        isPlaying = !isPlaying;
    };

    // START button click
    startButton.addEventListener('click', (event) => {
        event.preventDefault();
        console.log('START button clicked'); // Debugging
        const isLoggedIn = checkIfUserIsLoggedIn(); // Check if user is logged in
        if (isLoggedIn) {
            console.log('User is logged in, redirecting to setTime.html'); // Debugging
            window.location.href = "setTime.html"; // Redirect to timer page
        } else {
            console.log('User is not logged in, opening auth modal'); // Debugging
            openModal('auth'); // Show login/signup modal
        }
    });

    // Logout button click
    logoutButton.addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn'); // Clear login state
        localStorage.removeItem('username'); // Clear username
        profileButton.classList.add('hidden'); // Hide profile button
        logoutButton.classList.add('hidden'); // Hide logout button
        if (usernameDisplay) {
            usernameDisplay.textContent = ''; // Clear username display
        } else {
            console.error('usernameDisplay element not found'); // Debugging
        }
        alert('You have been logged out.');
    });

    // Modal handling
    window.openModal = function (modalType) {
        console.log('Opening modal:', modalType); // Debugging
        const modal = document.getElementById(`${modalType}Modal`);
        if (modal) {
            modal.classList.remove('hidden');
        } else {
            console.error('Modal not found:', modalType); // Debugging
        }
    };

    // Mocked login function
    // TODO: Replace this with a real API call to the backend.
    // Backend should validate the username and password and return a response.
    function mockLogin(username, password) {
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
    async function loginUser() {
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
    // TODO: Replace this with a real API call to the backend.
    // Backend should validate the input and create a new user in the database.
    function mockSignup(newUsername, email, newPassword) {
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

    async function registerUser() {
        const username = document.getElementById("newUsername").value;
        const password = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (!username || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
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
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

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

        // Check if passwords match
        if (newPassword !== confirmPassword) {
            alert('Passwords do not match. Please try again.');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        registerUser(newUsername, email, newPassword)
            .then(response => {
                console.log('Signup successful:', response);
                localStorage.setItem('isLoggedIn', 'true'); // Simulate login state
                localStorage.setItem('username', response.username); // Save username
                closeModal('auth');
                profileButton.classList.remove('hidden'); // Show profile button after signup
                logoutButton.classList.remove('hidden'); // Show logout button
                if (usernameDisplay) {
                    usernameDisplay.textContent = response.username; // Update username display
                } else {
                    console.error('usernameDisplay element not found'); // Debugging
                }
            })
            .catch(error => {
                console.log('Signup failed:', error.message);
                alert(error.message); // Show error message to user
            });
    });

    // Function to check if user is logged in
    function checkIfUserIsLoggedIn() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        console.log('Is user logged in?', isLoggedIn); // Debugging
        return isLoggedIn;
    }
});