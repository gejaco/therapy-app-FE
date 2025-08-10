let audioFile = null;
let mediaRecorder = null;
let audioChunks = [];

const audioInput = document.getElementById('audioInput');
const recordBtn = document.getElementById('recordBtn');
const stopBtn = document.getElementById('stopBtn');
const sendBtn = document.getElementById('sendBtn');
const transcript = document.getElementById('transcript');

// Enable the 'Transcribe' button if a file is chosen or recording is done
function updateSendBtn() {
    sendBtn.disabled = !(audioFile instanceof File || audioChunks.length > 0);
}

audioInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        audioFile = e.target.files[0];
    }
    updateSendBtn();
});

recordBtn.addEventListener('click', async () => {
    if (!navigator.mediaDevices) {
        alert('Audio recording not supported in this browser.');
        return;
    }
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioChunks = [];

        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
        mediaRecorder.onstop = () => {
            audioFile = null;
            stream.getTracks().forEach(track => track.stop());
            updateSendBtn();
        };
        mediaRecorder.start();
        recordBtn.disabled = true;
        stopBtn.disabled = false;
        recordBtn.setAttribute('aria-pressed', 'true');
    } catch (err) {
        alert('Could not access microphone.');
    }
});

stopBtn.addEventListener('click', () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
    }
    stopBtn.disabled = true;
    recordBtn.disabled = false;
    recordBtn.setAttribute('aria-pressed', 'false');
    updateSendBtn();
});

// Simulate transcription: replace with fetch() call to your real backend
sendBtn.addEventListener('click', async () => {
    transcript.value = "Transcribing audio, please wait...";

    // Simulated async: In production, send audioFile or audioChunks to backend Python API
    setTimeout(() => {
        transcript.value = "This is where the transcribed text will appear.\n(Integrate with your backend transcript API here.)";
    }, 1800);
});
