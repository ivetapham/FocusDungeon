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
//Moc nevím kam to dát tak si to pak dej kam myslíš :)) - Iveta:TODO
export async function fetchUserStats() {
    const userId = localStorage.getItem("userId");

    if (!userId) {
        console.error("❌ Nelze načíst statistiky – userId není v localStorage!");
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/api/user/stats/${userId}`);
        if (!response.ok) throw new Error("❌ Chyba při načítání uživatelských statistik!");

        const userStats = await response.json();

        console.log("📡 Data přijatá z API:", userStats);

        // ✅ Uložení kompletních statistik
        localStorage.setItem("userStats", JSON.stringify(userStats));

        // ✅ Přetvoření dat pro focusDungeonUserData
        const focusDungeonData = {
            xp: userStats.xp,
            level: userStats.level,
            streak: userStats.longestStreak,
            xpNextLevel: 500, // Můžeš přidat dynamický výpočet
            lastCompletionDate: new Date().toISOString().split("T")[0], // Aktuální datum
            totalFocusTime: userStats.totalFocusTime || 0
        };

        // ✅ Uložení dat pro Focus Dungeon
        localStorage.setItem("focusDungeonUserData", JSON.stringify(focusDungeonData));

        console.log("📦 Uložené userStats v localStorage:", localStorage.getItem("userStats"));
        console.log("🏰 Uložené focusDungeonUserData v localStorage:", localStorage.getItem("focusDungeonUserData"));

    } catch (error) {
        console.error("❌ Error fetching user stats:", error);
    }
}



export async function updateUserStats(xp, level, totalFocusTime, longestStreak) {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token"); // ✅ Opravený název klíče

    if (!token) {
        console.error("Nelze aktualizovat statistiky - chybí token!");
        return; // Přidáno return, aby se funkce zastavila
    }

    console.log("Odesílám data na backend...", { xp, level, totalFocusTime, longestStreak });

    try {
        const response = await fetch(`http://localhost:8080/api/user/stats/${userId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}` // ✅ Token se teď načítá správně
            },
            body: JSON.stringify({ xp, level, totalFocusTime, longestStreak }),
        });

        if (!response.ok) {
            const errorMsg = await response.text();
            throw new Error(`Chyba při aktualizaci statistik: ${errorMsg}`);
        }

        console.log("Statistika úspěšně aktualizována!", await response.json());

        await fetchUserStats();
    } catch (error) {
        console.error("Chyba při odesílání statistik:", error);
    }
}
export async function fetchUserIdAndStore() {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
        const response = await fetch("http://localhost:8080/api/auth/me", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) throw new Error("Failed to fetch user ID");

        const userData = await response.json();
        localStorage.setItem("userId", userData.id); // ✅ Uložíme ID
        console.log("Uživatelské ID načteno:", userData.id);
    } catch (error) {
        console.error("Chyba při načítání ID uživatele:", error);
    }

}

// utils.js - Add these new functions

// Fetch user's friends list
export async function fetchFriendsList() {
    const userId = localStorage.getItem('userId');
    const token = localStorage.getItem('token');
    
    try {
        const response = await fetch(`http://localhost:8080/api/user/${userId}/friends`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to fetch friends list');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching friends list:', error);
        throw error;
    }
}

// Send friend request
export async function sendFriendRequest(username) {
    const userId = localStorage.getItem('userId');
    const token = localStorage.getItem('token');
    
    try {
        const response = await fetch(`http://localhost:8080/api/user/friend-requests`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                fromUserId: userId,
                toUsername: username
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to send friend request');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error sending friend request:', error);
        throw error;
    }
}

// Respond to friend request
export async function respondToFriendRequest(requestId, accept) {
    const userId = localStorage.getItem('userId');
    const token = localStorage.getItem('token');
    
    try {
        const response = await fetch(`http://localhost:8080/api/user/${userId}/friend-requests/${requestId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                action: accept ? 'accept' : 'reject'
            })
        });
        
        if (!response.ok) {
            throw new Error('Failed to respond to friend request');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error responding to friend request:', error);
        throw error;
    }
}

// Fetch pending friend requests
export async function fetchFriendRequests() {
    const userId = localStorage.getItem('userId');
    const token = localStorage.getItem('token');
    
    try {
        const response = await fetch(`http://localhost:8080/api/user/${userId}/friend-requests`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to fetch friend requests');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching friend requests:', error);
        throw error;
    }
}







