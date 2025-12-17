// --- 0. CRITICAL SETUP VARIABLES ---
const YOUR_WHATSAPP_NUMBER = "2348165961750"; 
const WHATSAPP_MESSAGE = "Hello! I just won a prize in your MBC WIN DREAM Draw. Here are my details to claim: "; 

// Prize list
const prizes = [
    { name: "₦1 Million Cash Prize", value: 1000000 },
    { name: "New iPhone Pro Max", value: "iPhone" },
    { name: "PlayStation 5 (PS5)", value: "PS5" },
    { name: "Premium Fridge", value: "Fridge" }
];

// --- 1. Get ALL necessary element references ---
const dreamButtons = document.querySelectorAll('.dream-btn'); // Step 1 Buttons
const detailsForm = document.getElementById('details-form'); // Step 2 Form
const spinBtn = document.getElementById('spin-btn'); // Step 3 Button

const step1Welcome = document.getElementById('step-1-welcome');
const step2Form = document.getElementById('step-2-form');
const step3Spin = document.getElementById('step-3-spin');
const step4Reward = document.getElementById('step-4-reward');

const resultMessage = document.getElementById('result-message');
const prizeWonElement = document.getElementById('prize-won');
const whatsappLink = document.getElementById('whatsapp-link');


// Variables to hold user input globally
let userData = {};
let winningPrize = null;
let selectedDream = '';


// --- 2. Step 1: Dream Selection to Form Transition ---

function startChallenge(event) {
    // 1. Capture the selected dream
    selectedDream = event.currentTarget.getAttribute('data-dream');
    
    // 2. Hide the welcome screen
    step1Welcome.style.display = 'none'; 
    
    // 3. Show the form screen
    step2Form.style.display = 'block'; 
}

// 4. Attach the function to ALL dream buttons
dreamButtons.forEach(button => {
    button.addEventListener('click', startChallenge);
});


// --- 3. Step 2: Form Submission to Spin Wheel Transition ---

function handleFormSubmit(event) {
    event.preventDefault(); 

    // Capture the data
    userData.name = document.getElementById('name').value;
    userData.location = document.getElementById('location').value;
    userData.email = document.getElementById('email').value;

    // Basic validation
    if (!userData.name || !userData.location || !userData.email) {
        alert("Please fill in all details before proceeding.");
        return; 
    }

    // Transition to Step 3 (The Spin Wheel)
    step2Form.style.display = 'none';
    step3Spin.style.display = 'block';
    resultMessage.textContent = 'Tap SPIN NOW when you are ready!';
}
detailsForm.addEventListener('submit', handleFormSubmit);


// --- 4. Step 3: Spin to Win Logic (The Randomizer) ---

function spinWheel() {
    // Disable button to prevent multiple spins
    spinBtn.disabled = true;
    spinBtn.textContent = '...Spinning...';
    resultMessage.textContent = 'Generating your lucky number...';
    
    // Simulate spinning delay (3 seconds)
    setTimeout(() => {
        // Randomly select a prize
        const randomIndex = Math.floor(Math.random() * prizes.length);
        winningPrize = prizes[randomIndex];
        
        resultMessage.textContent = `Congratulations! You won the ${winningPrize.name}! Proceed to claim.`;
        
        // Transition to Step 4 after a short delay
        setTimeout(() => {
            handleRewardTransition();
        }, 1500); // 1.5 second delay
        
    }, 3000); // 3 second spin time
}

spinBtn.addEventListener('click', spinWheel);


// --- 5. Step 4: Reward and WhatsApp Link Generation ---

function handleRewardTransition() {
    // Hide spin section
    step3Spin.style.display = 'none';
    
    // Show reward section
    step4Reward.style.display = 'block';
    
    // Update the prize won text
    prizeWonElement.textContent = `You have won a: ${winningPrize.name}!`;

    // --- Generate the WhatsApp Message ---
    
    const whatsappText = `${WHATSAPP_MESSAGE}\n` + 
                         `Prize: ${winningPrize.name}\n` + 
                         `Dream Selected: ${selectedDream}\n` + 
                         `Name: ${userData.name}\n` +
                         `Location: ${userData.location}\n` +
                         `Email: ${userData.email}\n`;
                         
    // Encode the message
    const encodedMessage = encodeURIComponent(whatsappText);
    
    // Construct the final WhatsApp URL
    const finalWhatsAppURL = `https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Set the link on the button
    whatsappLink.href = finalWhatsAppURL;
}
