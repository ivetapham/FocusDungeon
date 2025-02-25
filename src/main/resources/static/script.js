/* document.getElementById("fetchData").addEventListener("click", function() {
   fetch('/api/hello') // Calls Spring Boot backend
        .then(response => response.text())
        .then(data => document.getElementById("output").innerText = data)
        .catch(error => console.error('Error:', error));
}); */

document.addEventListener('DOMContentLoaded', () => {
    const sound = new Audio('sounds/button.mp3'); 
    const links = document.querySelectorAll('.menu a');  

    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            console.log("NA ODKAZU JSOU HOVERS ZEJO");  

            sound.currentTime = 0;
            sound.play().catch(error => {
                console.log("CHYBA PŘI PŘEHRÁVÁNÍ ZVUKU:", error);
            });
        });
    });

    let isPlaying = true; // Hudba hraje při načtení stránky

    window.toggleMusic = function() { // Přidal jsem "window" pro zajištění dostupnosti funkce z HTML
        const audio = document.getElementById('background-music'); // Opraveno ID
        const toggleIcon = document.querySelector('.music-toggle');

        if (isPlaying) {
            audio.pause();
            toggleIcon.textContent = "►"; // Ikona pro přehrávání
        } else {
            audio.play();
            toggleIcon.textContent = "⏸"; // Ikona pro pauzu
        }

        isPlaying = !isPlaying; // Přepnutí stavu
    };
});
