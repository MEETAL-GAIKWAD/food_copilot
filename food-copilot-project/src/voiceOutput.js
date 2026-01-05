// voiceOutput.js - Text-to-speech functionality
// Handles audio playback of analysis

const synth = window.speechSynthesis;
let currentAnalysis = null;

function speakResult() {
    if (!synth || !currentAnalysis) return;

    synth.cancel();

    const voiceOutputBtn = document.getElementById('voiceOutputBtn');
    voiceOutputBtn.classList.add('playing');
    voiceOutputBtn.textContent = '🔊 Playing...';

    const fullText = `
        I'm analyzing ${currentAnalysis.product}. 
        Here's what matters: ${currentAnalysis.whatMatters.join('. ')}
        Why it matters: ${currentAnalysis.whyItMatters}
        ${currentAnalysis.decisionHelp}
    `;

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => {
        voiceOutputBtn.classList.remove('playing');
        voiceOutputBtn.textContent = '🔊 Hear';
    };

    synth.speak(utterance);
}

function setCurrentAnalysis(analysis) {
    currentAnalysis = analysis;
}

function stopSpeech() {
    synth.cancel();
    const voiceOutputBtn = document.getElementById('voiceOutputBtn');
    if (voiceOutputBtn) {
        voiceOutputBtn.classList.remove('playing');
        voiceOutputBtn.textContent = '🔊 Hear';
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { speakResult, setCurrentAnalysis, stopSpeech };
}