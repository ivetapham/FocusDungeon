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
            sound.play();
        });
    });

    sound.onload = () => {
        console.log("Zvuk je načten.");
    };
    sound.onerror = () => {
        console.log("Došlo k chybě při načítání zvuku.");
    };
});
