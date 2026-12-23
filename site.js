const audio = document.querySelector("audio");
const play = document.querySelector("#play");
const seek = document.querySelector(".seek input");
const wave = document.querySelector(".wave");
const time = document.querySelector("#time");

// Peak levels from 90 equal sections of the stereo recording.
const peaks = [
  9, 55, 73, 46, 74, 53, 62, 56, 68, 75, 50, 30, 26, 19, 70,
  72, 71, 67, 60, 65, 56, 30, 20, 16, 12, 8, 68, 61, 46, 67,
  60, 45, 26, 20, 14, 8, 7, 4, 8, 19, 41, 34, 35, 32, 45,
  69, 36, 63, 46, 43, 57, 43, 27, 15, 11, 31, 71, 55, 100, 71,
  51, 44, 34, 17, 12, 7, 5, 3, 50, 28, 65, 48, 32, 75, 64,
  46, 32, 24, 15, 12, 10, 6, 5, 3, 5, 3, 3, 3, 3, 3
];
const bars = peaks.map(peak => {
  const bar = document.createElement("i");
  bar.style.height = peak + "%";
  wave.append(bar);
  return bar;
});

function updatePlayback() {
  play.classList.toggle("playing", !audio.paused);
  play.setAttribute("aria-label", audio.paused ? "Play" : "Pause");
}

function timestamp(seconds) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

function updateProgress() {
  if (Number.isFinite(audio.duration)) seek.max = audio.duration;
  const duration = Number(seek.max);
  const position = audio.ended ? duration : audio.currentTime;
  const elapsed = Math.round(position);
  const total = Math.round(duration);
  seek.value = position;
  seek.setAttribute("aria-valuetext", elapsed + " of " + total + " seconds");
  time.textContent = timestamp(elapsed) + " / " + timestamp(total);
  bars.forEach((bar, i) => bar.classList.toggle("played", i < position / duration * bars.length));
}

play.addEventListener("click", async () => {
  if (!audio.paused) {
    audio.pause();
    return;
  }
  try {
    await audio.play();
  } catch (error) {
    if (error.name !== "AbortError") time.textContent = "Audio unavailable";
  }
});
audio.addEventListener("play", updatePlayback);
audio.addEventListener("pause", updatePlayback);
audio.addEventListener("durationchange", updateProgress);
audio.addEventListener("timeupdate", updateProgress);
seek.addEventListener("input", () => {
  audio.currentTime = seek.valueAsNumber;
});
updateProgress();
