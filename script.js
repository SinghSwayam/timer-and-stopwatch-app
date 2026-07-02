const timerTab = document.querySelector("#timer-tab");
const stopwatchTab = document.querySelector("#stopwatch-tab");

const timerView = document.querySelector("#timer-view");
const stopwatchView = document.querySelector("#stopwatch-view");

const timerInput = document.querySelector(".timer-inputs");
const timerInputHours = document.querySelector("#timer-input-hours");
const timerInputMinutes = document.querySelector("#timer-input-minutes");
const timerInputSeconds = document.querySelector("#timer-input-seconds");
const timerHours = document.querySelector("#timer-hours");
const timerMinutes = document.querySelector("#timer-minutes");
const timerSeconds = document.querySelector("#timer-seconds");

const timerStartBtn = document.querySelector("#timer-start-btn");
const timerPauseBtn = document.querySelector("#timer-pause-btn");
const timerResetBtn = document.querySelector("#timer-reset-btn");

const presetButtons = document.querySelector(".preset-buttons");

const stopwatchMinutes = document.querySelector("#stopwatch-minutes");
const stopwatchSeconds = document.querySelector("#stopwatch-seconds");
const stopwatchMilliseconds = document.querySelector("#stopwatch-milliseconds");

const stopwatchStartBtn = document.querySelector("#stopwatch-start-btn");
const stopwatchPauseBtn = document.querySelector("#stopwatch-pause-btn");
const stopwatchResetBtn = document.querySelector("#stopwatch-reset-btn");
const stopwatchLapBtn = document.querySelector("#stopwatch-lap-btn");

const lapList = document.querySelector("#lap-list");

const stopwatch = {
    interval: null,
    elapsedTime: 0,
    startTime: 0,
    isRunning: false,
    lapCount: 0,
};

const timer = {
    interval: null,
    endTime: 0,
    duration: 0,
    remainingTime: 0,
    isRunning: false
};

function switchView(showView, hideView, activeTab, inactiveTab) {
    showView.classList.remove("hidden");
    hideView.classList.add("hidden");

    activeTab.classList.add("active");
    inactiveTab.classList.remove("active");
}

function formatTime(miliseconds) {
    const hours = Math.floor(miliseconds / 3600000);
    const minutes = Math.floor((miliseconds % 3600000) / 60000);
    const seconds = Math.floor((miliseconds % 60000) / 1000);
    const milliseconds = Math.floor((miliseconds % 1000) / 10);
    return { 
        hours: hours.toString().padStart(2, '0'), 
        minutes: minutes.toString().padStart(2, '0'), 
        seconds: seconds.toString().padStart(2, '0'), 
        milliseconds: milliseconds.toString().padStart(2, '0') };
}

// stopwatch functions

function updateStopwatchDisplay() {
    const time = formatTime(stopwatch.elapsedTime);

    stopwatchMinutes.textContent = time.minutes;
    stopwatchSeconds.textContent = time.seconds;
    stopwatchMilliseconds.textContent = time.milliseconds;
}

function resetStopwatch(){
    if(stopwatch.isRunning) return;
    stopwatch.elapsedTime = 0;
    stopwatch.startTime = 0;
    lapList.innerHTML = "";
    stopwatch.lapCount = 0;
    updateStopwatchDisplay();
}

function startStopwatch(){
    if(stopwatch.isRunning) return;
    stopwatch.isRunning = true;
    stopwatch.startTime = Date.now() - stopwatch.elapsedTime;
    stopwatch.interval = setInterval(() => {
        stopwatch.elapsedTime = Date.now() - stopwatch.startTime;
        updateStopwatchDisplay();
    }, 10);
}

function stopStopwatch(){
    if(!stopwatch.isRunning) return;
    clearInterval(stopwatch.interval);
    stopwatch.interval = null;
    stopwatch.isRunning = false;
}

function lapStopwatch(){
    if(!stopwatch.isRunning) return;
    stopwatch.lapCount++;
    const lapItem = document.createElement("div");
    lapItem.classList.add("lap-item");
    const time = formatTime(stopwatch.elapsedTime);
    lapItem.innerHTML = `
        <span>Lap ${stopwatch.lapCount}</span>
        <span>${time.minutes}:${time.seconds}.${time.milliseconds}</span>
    `;
    lapList.prepend(lapItem);
}

// Timer Functions
function updateTimerDisplay(){
    const time = formatTime(timer.remainingTime);
    timerHours.textContent = time.hours;
    timerMinutes.textContent = time.minutes;
    timerSeconds.textContent = time.seconds;
}

function updateTimerDisplayFromInput() {
    let hrs = timerInputHours.value || "00";
    let mins = timerInputMinutes.value || "00";
    let secs = timerInputSeconds.value || "00";

    if(parseInt(hrs) > 100) {
        timerInputHours.value = "100";
        hrs = "100";
    }
    if(parseInt(mins) > 59) {
        timerInputMinutes.value = "59";
        mins = "59";
    }
    if(parseInt(secs) > 59) {
        timerInputSeconds.value = "59";
        secs = "59";
    }

    const millsec = (parseInt(hrs) * 3600000) + (parseInt(mins) * 60000) + (parseInt(secs) * 1000);
    timer.duration = millsec;
    timer.remainingTime = millsec;

    updateTimerDisplay();
}

function disableTimerInputs() {
    timerInputHours.disabled = true;
    timerInputMinutes.disabled = true;
    timerInputSeconds.disabled = true;
    timerInputHours.classList.add("disabled-input");
    timerInputMinutes.classList.add("disabled-input");
    timerInputSeconds.classList.add("disabled-input");
}

function enableTimerInputs() {
    timerInputHours.disabled = false;
    timerInputMinutes.disabled = false;
    timerInputSeconds.disabled = false;
    timerInputHours.classList.remove("disabled-input");
    timerInputMinutes.classList.remove("disabled-input");
    timerInputSeconds.classList.remove("disabled-input");
}

function startTimer() {
    if(timer.isRunning) return;
    if(timer.remainingTime <= 0) return;

    disableTimerInputs();

    timerPauseBtn.textContent = "Pause";
    timer.isRunning = true;
    timer.endTime = Date.now() + timer.remainingTime;
    timer.interval = setInterval( () => {
        timer.remainingTime = timer.endTime - Date.now();
        if(timer.remainingTime <= 0){
            timer.remainingTime = 0;
            clearInterval(timer.interval);
            timer.interval = null;
            timer.isRunning = false;

            enableTimerInputs();
        }
        updateTimerDisplay();
    }, 10);
}

function pauseTimer() {
    if(!timer.isRunning) return;
    clearInterval(timer.interval);
    timer.isRunning = false;
    timer.interval = null;
    timerPauseBtn.textContent = "Paused";
}

function resetTimer() {
    clearInterval(timer.interval);
    timer.interval = null;
    timer.endTime = 0;
    timer.remainingTime = timer.duration;
    timer.isRunning = false;
    timerPauseBtn.textContent = "Pause";
    enableTimerInputs();
    updateTimerDisplay();
}

timerTab.addEventListener("click", () => {
    switchView(timerView,stopwatchView,timerTab,stopwatchTab);
});

stopwatchTab.addEventListener("click", () => {
    switchView(stopwatchView,timerView,stopwatchTab,timerTab);
});

// Stopwatch eventlisteners
stopwatchResetBtn.addEventListener("click", resetStopwatch);

stopwatchStartBtn.addEventListener("click", startStopwatch);

stopwatchPauseBtn.addEventListener("click",stopStopwatch);

stopwatchLapBtn.addEventListener("click", lapStopwatch)


// Timer eventlistners
timerInput.addEventListener("input", updateTimerDisplayFromInput);

presetButtons.addEventListener("click", (e) => {
    if(timer.isRunning) return;
    if (timer.remainingTime > 0 && timer.remainingTime !== timer.duration) return;
    if(!e.target.classList.contains("preset-btn")) return;
    
    const minutes = e.target.dataset.time;
    
    timerInputHours.value = Math.floor(minutes / 60).toString().padStart(2, '0');
    timerInputMinutes.value = (minutes % 60).toString().padStart(2, '0');
    timerInputSeconds.value = "00";
    
    updateTimerDisplayFromInput(); 
});

timerStartBtn.addEventListener("click", startTimer);

timerPauseBtn.addEventListener("click", pauseTimer);

timerResetBtn.addEventListener("click", resetTimer);