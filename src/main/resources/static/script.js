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
            console.log("Hover na odkazu");  

            sound.currentTime = 0;
            sound.play().catch(error => {
                console.log("Chyba při přehrávání zvuku:", error);
            });
        });
    });

    let isPlaying = true; 

    window.toggleMusic = function() { 
        const audio = document.getElementById('background-music'); 
        const toggleIcon = document.querySelector('.music-toggle');

        //TODO: změna ikonky/ test UX

        if (isPlaying) {
            audio.pause();
            toggleIcon.textContent = "►"; 
        } else {
            audio.play();
            toggleIcon.textContent = "⏸"; 
        }

        isPlaying = !isPlaying; 
    };
});
