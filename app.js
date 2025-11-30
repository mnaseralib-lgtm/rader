// Basic PWA + placeholder ID reader logic
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}

document.getElementById('readBtn').addEventListener('click', () => {
  document.getElementById('output').textContent =
    "Demo placeholder — integrate camera OCR or NFC here.";
});