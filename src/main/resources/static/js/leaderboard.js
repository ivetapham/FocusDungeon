document.addEventListener('DOMContentLoaded', function() {
    fetch('/leaderboard')
        .then(response => response.json())
        .then(data => {
            const tbody = document.querySelector('#leaderboard tbody');
            tbody.innerHTML = '';
            data.forEach((userStats, index) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${userStats.user.username}</td>
                    <td>${userStats.xp}</td>
                `;
                tbody.appendChild(row);
            });
        })
        .catch(error => console.error('Error fetching leaderboard data:', error));
});