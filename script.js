let elapsedTime = 0;
let startTime = 0;
let timerId = null;
let isRunning = false;

const display = document.getElementById('display');

function updateDisplay() {
    const hours = Math.floor(elapsedTime / 3600000);
    const minutes = Math.floor((elapsedTime % 3600000) / 60000);
    const seconds = Math.floor((elapsedTime % 60000) / 1000);
    display.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startStopwatch() {
    if (isRunning) return;
    isRunning = true;
    startTime = Date.now() - elapsedTime;
    timerId = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay();
    }, 1000);
    updateDisplay(); // Update immediately on start
    console.log("Stopwatch started");
}

function stopStopwatch() {
    if (!isRunning) return;
    isRunning = false;
    clearInterval(timerId);
    elapsedTime = Date.now() - startTime;
    updateDisplay(); // Update on stop to reflect final time
    console.log("Stopwatch stopped");
}

function resetStopwatch() {
    isRunning = false;
    clearInterval(timerId);
    elapsedTime = 0;
    updateDisplay();
    console.log("Stopwatch reset");
}

document.addEventListener('DOMContentLoaded', function() {
    updateDisplay(); // Set initial display
    document.getElementById("start").addEventListener("click", startStopwatch);
    document.getElementById("stop").addEventListener("click", stopStopwatch);
    document.getElementById("reset").addEventListener("click", resetStopwatch);
});
