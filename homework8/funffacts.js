// 1. Selecting the elements from the HTML
const revealBtn = document.getElementById('reveal-btn');
const resetBtn = document.getElementById('reset-btn');
const counterText = document.getElementById('counter');
const message = document.getElementById('message');

// 2. Variable to track the current fact number (Starts at 0)
let currentFact = 0;
const totalFacts = 5;

// 3. The "Reveal" Event Listener
revealBtn.addEventListener('click', function() {
    // Only run if we haven't reached the limit
    if (currentFact < totalFacts) {
        currentFact++; // Add 1 to the count
        
        // Find the fact using its ID (e.g., 'fact-1', 'fact-2')
        let factElement = document.getElementById('fact-' + currentFact);
        
        // Use style.display to show it
        factElement.style.display = 'block';
        
        // Update the counter text dynamically
        counterText.innerText = "Facts revealed: " + currentFact;
    }

    // Check if we hit the end
    if (currentFact === totalFacts) {
        message.innerText = "All facts revealed!";
    }
});

// 4. The "Reset" Event Listener
resetBtn.addEventListener('click', function() {
    currentFact = 0; // Reset count
    counterText.innerText = "Facts revealed: 0";
    message.innerText = "";
    
    // Hide all facts using a loop
    for (let i = 1; i <= totalFacts; i++) {
        document.getElementById('fact-' + i).style.display = 'none';
    }
});