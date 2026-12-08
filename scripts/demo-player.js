const video = document.querySelector(".demo-video");
const start = document.querySelector(".demo-start");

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
