
const API_URL =
    "http://localhost:8080/TranslatorService/api/translator/translate";

const USERNAME = "translator";
const PASSWORD = "Your_password";

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const translateBtn = document.getElementById("translateBtn");
const status = document.getElementById("status");

// Load selected text
async function loadSelectedText() {

    const data = await chrome.storage.local.get("selectedText");

    if (data.selectedText) {
        inputText.value = data.selectedText;
        outputText.textContent = "Your translation will appear here...";
    }
}

// Load selected text when opening the panel
loadSelectedText();

// Listen for new selected text
chrome.storage.onChanged.addListener((changes, areaName) => {

    if (areaName === "local" && changes.selectedText) {

        inputText.value = changes.selectedText.newValue || "";

        outputText.textContent =
            "Your translation will appear here...";

        status.textContent = "";
    }

});

// Translate function
translateBtn.addEventListener("click", async () => {

    const text = inputText.value.trim();

    if (!text) {
        status.textContent = "Please enter some text.";
        return;
    }

    translateBtn.disabled = true;
    translateBtn.textContent = "Translating...";
    status.textContent = "";

    try {
 
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "text/plain",
                "Authorization": "Basic " + btoa(USERNAME + ":" + PASSWORD)
            },
            body: text
        });

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const translation = await response.text();
        outputText.textContent = translation;

        outputText.dir = "rtl";
        status.textContent = "Translation completed!";

    } catch (error) {

        status.textContent = "Error: " + error.message;

    } finally {

        translateBtn.disabled = false;
        translateBtn.textContent = "Translate";

    }

});
