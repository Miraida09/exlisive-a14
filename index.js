const TimerBtn = document.getElementById("Timer")
const startBtn = document.getElementById("start")
const stopBtn = document.getElementById("stop")
const resetBtn = document.getElementById("reset")
const lapBtn = document.getElementById("lap")


const result = document.querySelector(".result")
const sendBtn = document.querySelector("#send")
const block = document.querySelector(".block")

let second = 0;
let minute = 0;
let hour = 0;
let intervalId;

function updateTimer() {
    second++
    if (second >= 60) {
        second = 0;
        minute++;
    }
    if (minute >= 60) {
        minute = 0;
        hour++
    }


    Timer.innerHTML = `${hour}:${minute}:${second}`
}

function startTimer() {
    intervalId = setInterval(updateTimer, 1000)
    startBtn.disabled = true
}

function stopTimer() {
    clearInterval(intervalId)
    startBtn.disabled = false
}

function resetTimer() {
    clearInterval(intervalId)
    startBtn.disabled = false
    second = 0;
    minute = 0;
    hour = 0;

    Timer.innerHTML = ` ${hour}:${minute}:${second}`
}

function lapTimer() {
    let item = document.createElement("button")

    item.innerHTML = Timer.textContent
    result.appendChild(item)

}
lapBtn.onclick = lapTimer

startBtn.addEventListener("click", startTimer)
stopBtn.addEventListener("click", stopTimer)
resetBtn.addEventListener("click", resetTimer)
