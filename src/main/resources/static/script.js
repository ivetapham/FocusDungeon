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
            sound.play();
        });
    });

    sound.onload = () => {
        console.log("JE TU ZVUK JUPI");
    };
    sound.onerror = () => {
        console.log("CHYBA U NACTENI ZVUKU :(");
    };
});
