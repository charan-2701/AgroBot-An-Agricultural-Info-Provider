const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');

// Function to add message
function addMessage(content, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    const messageText = document.createElement('p');
    messageText.textContent = content;
    messageDiv.appendChild(messageText);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to the bottom
}

// Function to send message
async function sendMessage() {
    const message = userInput.value.trim();

    if (!message) return;

    // Add user's message to the chat
    addMessage(message, 'user');
    userInput.value = ''; // Clear input field

    // Send the message to the bot
    try {
        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();
        addMessage(data.response, 'bot');
    } catch (error) {
        addMessage('Error: Could not connect to the bot. Please try again later.', 'bot');
    }
}

// Add event listener for Enter key
userInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
