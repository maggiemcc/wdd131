// Local Storage for visits
let pageVisits = Number(localStorage.getItem('pageVisits')) || 0;
pageVisits++
localStorage.setItem('pageVisits', pageVisits);
const displayCount = document.querySelector('#pageVisits');
const totalVisits = localStorage.getItem('pageVisits');

function displayPageVisits() {
    if (pageVisits <= 1) {
        displayCount.textContent = '';
    } else if (pageVisits > 1 && pageVisits <= 30) {
        let welcomeMessage = document.createElement("section");
        welcomeMessage.innerHTML = `
        <div class="welcome-info">
        <h3>Welcome Back</h3>
        <p>You have visited us ${totalVisits} times.</p>
        <p>Thank you for your interest!</p>
        </div>`;
        displayCount.appendChild(welcomeMessage);
    }  else if (pageVisits > 30) {
        let welcomeMessage = document.createElement("section");
        welcomeMessage.innerHTML = `
        <div class="welcome-info">
        <h3>Welcome Back</h3>
        <p>You have visited us ${totalVisits} times.</p>
        <p>Thank you for your continued support and loyalty!</p>
        </div>`;
        displayCount.appendChild(welcomeMessage);
    }
}

displayPageVisits();