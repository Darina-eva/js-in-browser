const timerElement = document.getElementById('timer');

let seconds = parseInt(timerElement.textContent, 10);

const intervalId = setInterval(function () {
    seconds -= 1;
    timerElement.textContent = seconds;

    if (seconds <= 0) {
        clearInterval(intervalId);
        alert('Вы победили в конкурсе!');
    }
}, 1000);
