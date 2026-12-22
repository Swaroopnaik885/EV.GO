const chatBox = document.getElementById("chat");
const inputField = document.getElementById("Search-Bar");
const sendBtn = document.getElementById("arrow-up");

function addMessage(message, sender) {
    const div = document.createElement("div");
    div.className = sender === "user"
        ? "self-end bg-cyan-400 text-black px-4 py-2 rounded-xl max-w-[75%]"
        : "self-start bg-gray-200 text-black px-4 py-2 rounded-xl max-w-[75%]";
    div.innerText = message;
    chatBox.prepend(div);
}

function typeMessage(text) {
    const div = document.createElement("div");
    div.className = "self-start bg-gray-200 text-black px-4 py-2 rounded-xl max-w-[75%]";
    chatBox.prepend(div);
    let index = 0;
    function typing() {
        if (index < text.length) {
            div.textContent += text.charAt(index);
            index++;
            window.setTimeout(typing, 18);
        }
    }
    typing();
}

function getBotResponse() {
    return "EV.GO is a fictional website concept created for a design and development portfolio. The vehicle names, specifications, prices, testimonials, locations and service information shown here are illustrative examples only. This sample assistant does not access real inventory, charging availability, bookings or customer support."; 
}
function sendMessage() {
    const message = inputField.value.trim();
    if (message === "") return;

    addMessage(message, "user");
    const reply = getBotResponse(message);

    setTimeout(() => {
        typeMessage(reply);
    }, 400);

    inputField.value = "";
}
sendBtn.addEventListener("click", sendMessage);
inputField.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault(); // prevents default form behaviour
        sendMessage();
    }
});