const video = document.querySelector(".hms-demo");
const start = document.querySelector(".hms-start");

function attemptPlayback() {
  video.play().catch((error) => {
    start.hidden = error.name !== "NotAllowedError" || !video.paused;
  });
}

video.addEventListener("playing", () => { start.hidden = true; });
start.addEventListener("click", () => {
  video.muted = false;
  attemptPlayback();
});
attemptPlayback();
