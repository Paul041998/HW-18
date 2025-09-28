let timeLeft = 90;
const timerElement = document.getElementById("timer");

function formatTime() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const minutesStr = minutes < 10 ? "0" + minutes : minutes;
  const secondsStr = seconds < 10 ? "0" + seconds : seconds;

  return minutesStr + ":" + secondsStr;
}

timerElement.textContent = formatTime(timeLeft);
const timerId = setInterval(() => {
  timeLeft--;

  if (timeLeft < 0) {
    clearInterval(timerId);
    timerElement.textContent = "Time's up!";
    return;
  }
  timerElement.textContent = formatTime(timeLeft);
}, 1000);
