
const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");

// Create and display a message bubble
function addMessage(message, sender, sources = "") {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", sender);

    const messageText = document.createElement("div");
    messageText.textContent = message;

    messageDiv.appendChild(messageText);

    // Display document sources below bot reply
    if (sources) {
        const sourceText = document.createElement("small");

        sourceText.classList.add("sources");
        sourceText.textContent = "Sources: " + sources;

        messageDiv.appendChild(sourceText);
    }

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    return messageDiv;
}


async function getBotReply(userMessage) {

    // Fake backend delay: one second
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
        reply: `This is a demo reply. You asked: "${userMessage}"`,
        sources: "demo-document.pdf (page 1)"
    };
}

// Send message
async function sendMessage() {

    const message = userInput.value.trim();

    if (!message) return;

    // Display user message
    addMessage(message, "user");

    userInput.value = "";

    sendButton.disabled = true;

    // Display thinking indicator
    const thinkingMessage = addMessage("Thinking...", "thinking");

    try {

        // Wait for fake AI response
        const response = await getBotReply(message);

        // Remove thinking indicator
        thinkingMessage.remove();

        // Display bot response and source
        addMessage(
            response.reply,
            "bot",
            response.sources
        );

    } catch (error) {

        thinkingMessage.remove();

        addMessage(
            "Sorry, something went wrong. Please try again.",
            "bot"
        );

        console.error(error);

    } finally {

        sendButton.disabled = false;
        userInput.focus();

    }
}

// Send button
sendButton.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
