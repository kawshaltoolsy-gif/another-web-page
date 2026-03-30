// 1. Grab the elements from the HTML
const counterDisplay = document.getElementById('counter');
const button = document.getElementById('btn');

// 2. Set a starting variable
let count = 0;

// 3. Add an "Event Listener" to the button
button.addEventListener('click', () => {
    // Increase the count by 1
    count = count + 1;
    
    // Update the text on the screen
    counterDisplay.innerText = count;
});