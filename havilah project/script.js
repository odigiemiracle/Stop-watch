let timer;
let seconds = 0, minutes = 0, hours = 0;
let running = false;

const displayTimer = document.getElementById("display");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

function updateDisplay(){
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    display.textContent = `${h}:${m}:${s}`;
}

// START THE TIMER
function startTimer(){
    if(!running){
        running = true;
        timer = setInterval(() =>{
            seconds++;
            if (seconds === 60){
                seconds = 0;
                minutes++
            }
            if (minutes === 60){
                minutes = 0;
                hours++
            }
            updateDisplay();
        }, 1000);
    }
}

// STOP TIMER
function stopTimer(){
    clearInterval(timer);
    running = false;
}

// RESET TIMER
function resetTimer(){
    clearInterval(timer);
    running = false;
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateDisplay();
}

// LISTEN FOR BUTTON CLICK
startButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", stopTimer);
resetButton.addEventListener("click", resetTimer);