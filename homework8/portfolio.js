// 1. Select the button and the body
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// 2. Check localStorage on load so it remembers your choice
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light-theme') {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
    themeToggle.textContent = '🌙 Dark Mode';
}

// 3. The Toggle Logic
themeToggle.addEventListener('click', () => {
    // If it's currently dark, make it light
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeToggle.textContent = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light-theme');
    } 
    // If it's currently light, make it dark
    else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️ Light Mode';
        localStorage.setItem('theme', 'dark-theme');
    }
});

// --- TYPING ANIMATION (Feature 2) ---
const typeTarget = document.getElementById('typing-text');
const messages = ["I'm a developer.", "I'm a creator.", "I build cinematic experiences."];
let msgIdx = 0;
let charIdx = 0;

function typewriter() {
    if (charIdx < messages[msgIdx].length) {
        typeTarget.textContent += messages[msgIdx].charAt(charIdx);
        charIdx++;
        setTimeout(typewriter, 100);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIdx > 0) {
        typeTarget.textContent = messages[msgIdx].substring(0, charIdx - 1);
        charIdx--;
        setTimeout(erase, 50);
    } else {
        msgIdx = (msgIdx + 1) % messages.length;
        setTimeout(typewriter, 500);
    }
}
typewriter(); // Start the animation