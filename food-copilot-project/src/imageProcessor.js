// imageProcessor.js - OCR and image handling
// Uses Tesseract.js for optical character recognition

let uploadedImageFile = null;

async function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    uploadedImageFile = file;
    const fileName = document.getElementById('fileName');
    const previewImage = document.getElementById('previewImage');
    const statusText = document.getElementById('statusText');

    // Show file name
    fileName.textContent = `📁 ${file.name}`;

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImage.src = e.target.result;
        previewImage.style.display = 'block';
    };
    reader.readAsDataURL(file);

    statusText.textContent = '✅ Image ready. Click "Explain for me" to analyze ingredients.';
}

async function extractTextFromImage() {
    if (!uploadedImageFile) return null;

    const loadingText = document.getElementById('loadingText');
    loadingText.textContent = 'Scanning ingredients from image…';

    try {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const { data: { text } } = await Tesseract.recognize(
                    e.target.result,
                    'eng',
                    { logger: m => console.log(m) }
                );
                document.getElementById('foodInput').value = text;
                loadingText.textContent = 'Understanding what matters…';
            } catch (error) {
                console.error('OCR Error:', error);
                loadingText.textContent = 'Error reading image. Try typing instead.';
            }
        };
        reader.readAsArrayBuffer(uploadedImageFile);
    } catch (error) {
        console.error('OCR Error:', error);
        loadingText.textContent = 'Error reading image. Try typing instead.';
    }
}

function displayImageResult() {
    if (uploadedImageFile) {
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('resultImage').src = e.target.result;
            document.getElementById('resultImage').style.display = 'block';
        };
        reader.readAsDataURL(uploadedImageFile);
    }
}

function resetImageUpload() {
    document.getElementById('imageUpload').value = '';
    document.getElementById('previewImage').style.display = 'none';
    document.getElementById('resultImage').style.display = 'none';
    document.getElementById('fileName').textContent = '';
    uploadedImageFile = null;
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        handleImageUpload, 
        extractTextFromImage, 
        displayImageResult, 
        resetImageUpload,
        getUploadedImageFile: () => uploadedImageFile
    };
}