let transcript = document.getElementById('transcript');
let ws = null;

function startTranscriptionStream() {
    transcript.value = '';
    ws = new WebSocket('ws://localhost:8000/ws/transcribe');

    ws.onmessage = function(event) {
        transcript.value += event.data; // Append streaming chunks
    };

    ws.onopen = function() {
        // Optionally send any initial message or handshake here
    };

    ws.onclose = function() {
        console.log("WebSocket closed");
    };

    ws.onerror = function(e) {
        console.error("WebSocket error", e);
    };
}

// Example: Start streaming on button click
document.getElementById('sendBtn').onclick = startTranscriptionStream;
