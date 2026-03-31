let timer;
let ms = 0;
let running = false;
let lapCount = 1;

function updateDisplay(){
    let milliseconds = String(ms % 100).padStart(2,'0');
    let totalSeconds = Math.floor(ms / 100);

    let secs = String(totalSeconds % 60).padStart(2,'0');
    let mins = String(Math.floor(totalSeconds / 60) % 60).padStart(2,'0');
    let hrs = String(Math.floor(totalSeconds / 3600)).padStart(2,'0');

    document.getElementById("display").textContent =
        `${hrs}:${mins}:${secs}:${milliseconds}`;
}

function start(){
    if(!running){
        running = true;
        document.getElementById("status").textContent = "Running...";
        timer = setInterval(()=>{
            ms++;
            updateDisplay();
        },10);
    }
}

function pause(){
    running = false;
    document.getElementById("status").textContent = "Paused";
    clearInterval(timer);
}

function reset(){
    running = false;
    clearInterval(timer);
    ms = 0;
    lapCount = 1;
    updateDisplay();
    document.getElementById("laps").innerHTML = "";
    document.getElementById("status").textContent = "Stopped";
}

function lap(){
    if(ms === 0) return;

    let li = document.createElement("li");
    li.innerHTML = `<span>Lap ${lapCount++}</span> <span>${document.getElementById("display").textContent}</span>`;
    document.getElementById("laps").appendChild(li);
}

/* KEYBOARD SHORTCUTS */
document.addEventListener("keydown", (e)=>{
    if(e.key === " "){
        running ? pause() : start();
    }
    if(e.key === "r") reset();
    if(e.key === "l") lap();
});