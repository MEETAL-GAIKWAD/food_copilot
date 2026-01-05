// utils.js - Utility functions and helpers

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        analyzeFood();
    }
}

function analyzeFood() {
    const input = document.getElementById('foodInput').value.trim();
    
    if (!input && !uploadedImageFile) {
        alert('Please enter a product name, speak, or upload an image.');
        return;
    }

    document.getElementById('homeScreen').style.display = 'none';
    document.getElementById('loadingScreen').classList.add('active');

    // If image uploaded, extract text first
    if (uploadedImageFile && !input) {
        extractTextFromImage();
    } else {
        setTimeout(() => {
            const result = generateAnalysis(input);
            setCurrentAnalysis(result);
            displayResult(result);
        }, 2000);
    }
}

function displayResult(analysis) {
    document.getElementById('loadingScreen').classList.remove('active');
    document.getElementById('resultScreen').classList.add('active');

    // Show image if uploaded
    displayImageResult();

    let html = `
        <div class="card blue">
            <h3>What matters here</h3>
            <ul>
                ${analysis.whatMatters.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>

        <div class="card yellow">
            <h3>Why it matters</h3>
            <p>${analysis.whyItMatters}</p>
        </div>

        <div class="card green">
            <h3>Is it okay?</h3>
            <div class="badge-group">
                ${analysis.isItOkay.map(item => `<div class="badge">${item}</div>`).join('')}
            </div>
        </div>

        <div class="card purple">
            <h3>Decision help</h3>
            <p>${analysis.decisionHelp}</p>
        </div>

        <p class="confidence-text">Confidence: ${analysis.confidence}</p>
    `;

    document.getElementById('resultContent').innerHTML = html;
}

function goBack() {
    stopSpeech();
    document.getElementById('resultScreen').classList.remove('active');
    document.getElementById('homeScreen').style.display = 'block';
    document.getElementById('foodInput').value = '';
    document.getElementById('foodInput').focus();
    document.getElementById('statusText').textContent = '';
    resetImageUpload();

    const voiceOutputBtn = document.getElementById('voiceOutputBtn');
    voiceOutputBtn.classList.remove('playing');
    voiceOutputBtn.textContent = '🔊 Hear';
}

// Initialize PWA
function initPWA() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(err => console.log('SW registration failed:', err));
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        handleKeyPress, 
        analyzeFood, 
        displayResult, 
        goBack, 
        initPWA 
    };
}