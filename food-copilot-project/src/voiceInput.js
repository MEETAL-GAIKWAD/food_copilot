// voiceInput.js - Speech-to-text functionality
// Handles voice recording and transcription

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function startVoiceInput() {
    if (!SpeechRecognition) {
        alert('Speech recognition not supported in this browser. Please use Chrome, Firefox, or Safari.');
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    const voiceBtn = document.getElementById('voiceBtn');
    voiceBtn.classList.add('recording');
    voiceBtn.textContent = '🎤 Listening...';
    voiceBtn.disabled = true;

    const statusText = document.getElementById('statusText');
    statusText.textContent = '🎤 Listening...';

    recognition.onstart = () => {
        statusText.textContent = '🎤 Listening...';
    };

    recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        document.getElementById('foodInput').value = transcript;
        statusText.textContent = `You said: "${transcript}"`;
    };

    recognition.onerror = (event) => {
        statusText.textContent = `❌ Error: ${event.error}`;
        resetVoiceButton();
    };

    recognition.onend = () => {
        statusText.textContent = 'Processing...';
        resetVoiceButton();

        // Auto-analyze after voice input
        setTimeout(() => {
            const input = document.getElementById('foodInput').value;
            if (input.trim()) {
                analyzeFood();
            }
        }, 500);
    };

    recognition.start();
}

function resetVoiceButton() {
    const voiceBtn = document.getElementById('voiceBtn');
    voiceBtn.classList.remove('recording');
    voiceBtn.textContent = '🎤 Speak';
    voiceBtn.disabled = false;
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { startVoiceInput, resetVoiceButton };
}