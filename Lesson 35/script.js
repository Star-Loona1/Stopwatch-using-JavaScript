window.onload = function () {
    var seconds = 0;
    var milliseconds = 0;
    var appendseconds = document.getElementById("Seconds")
    var appendmilliseconds = document.getElementById("milliseconds")
    var button_start = document.getElementById("button_start")
    var button_stop = document.getElementById("button_stop")
    var button_reset = document.getElementById("button_reset")
    var Interval;

    button_start.onclick = function(){
        clearInterval(Interval)
        Interval = setInterval(startTimer, 10);
    }

    button_stop.onclick = function(){
        clearInterval(Interval);
    }

    button_reset.onclick = function(){
        clearInterval(Interval);
        seconds = "00";
        milliseconds = "00";
        appendseconds.innerHTML = seconds;
        appendmilliseconds.innerHTML = milliseconds;
    }

    function startTimer(){
        milliseconds++;

        if(milliseconds <= 9){
            appendmilliseconds.innerHTML = "0" + milliseconds;
        }
        if(milliseconds > 9){
            appendmilliseconds.innerHTML = milliseconds;
        }
        if(milliseconds > 99){
            seconds++;
            appendseconds.innerHTML = "0" + seconds;
            milliseconds = 0;
            appendmilliseconds.innerHTML = "0" + 0;
        }
        if (seconds > 9) {
            appendseconds.innerHTML = seconds;
        }
    }
}