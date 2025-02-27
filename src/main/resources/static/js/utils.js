// utils.js

// Function to check if the user is logged in
export function checkIfUserIsLoggedIn() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    console.log('Is user logged in?', isLoggedIn);
    return isLoggedIn;
}