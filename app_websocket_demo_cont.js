let transcriptBox = document.getElementById('transcript');
let ws = null;

function startWebSocket() {
    ws = new WebSocket('ws://localhost:8000/ws/transcribe');

    ws.onopen = function () {
        console.log("WebSocket connected.");
    };

    ws.onmessage = function (event) {
        // Overwrite the transcript box with latest transcript
        transcriptBox.value = event.data;

        // Or append, if you want history:
        // transcriptBox.value += "\n---\n" + event.data;
    };

    ws.onclose = function () {
        console.log("WebSocket closed. Reconnecting in 2s...");
        setTimeout(startWebSocket, 2000); // Auto-reconnect
    };

    ws.onerror = function (err) {
        console.error("WebSocket error:", err);
    };
}

// Start the socket connection
startWebSocket();
