let display=document.querySelector('.display');
let stopbutton=document.getElementById('stopbutton');
let startbutton=document.getElementById('startbutton');
let resetbutton=document.getElementById('resetbutton');

let millisecond = 0;
let seconds=0;
let minutes=0;

let timerId=null;
startbutton.addEventListener('click', function () {
    if (timerId !== null) return;  // ✅ prevents multiple timers
    timerId = setInterval(startTimer, 10);
});

stopbutton.addEventListener('click',function(){
    clearInterval(timerId);
    timerId=null;
});

resetbutton.addEventListener('click',function(){
    clearInterval(timerId);
    timerId=null;
    display.innerHTML=`00 : 00 : 00`;
    millisecond = 0;
    seconds = 0;
    minutes = 0;
});
function startTimer(){
    millisecond++;
    if(millisecond==100){
        millisecond=0;
        seconds++;
        if(seconds==60){
            seconds=0;
            minutes++;
        }
    }

    let millisecondstr = millisecond < 10 ? `0${millisecond}` : millisecond;
    let secondstr = seconds < 10 ? `0${seconds}` : seconds;
    let minutestr = minutes < 10 ? `0${minutes}` : minutes;

    display.innerHTML = `${minutestr} : ${secondstr} : ${millisecondstr}`;
}


