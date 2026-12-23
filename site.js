const audio = document.querySelector("audio");
const play = document.querySelector("#play");
const seek = document.querySelector(".seek input");
const wave = document.querySelector(".wave");
const time = document.querySelector("#time");

// Peak levels from 90 equal sections of the stereo recording.
const peaks = [
  7, 46, 61, 40, 62, 44, 51, 46, 66, 71, 41, 24, 21, 15, 59,
  68, 69, 58, 49, 57, 47, 24, 16, 12, 9, 6, 60, 55, 37, 63,
  55, 36, 20, 16, 11, 6, 5, 4, 6, 15, 33, 27, 28, 26, 36,
  56, 29, 52, 38, 35, 48, 35, 22, 12, 9, 25, 60, 45, 100, 75,
  42, 35, 27, 14, 9, 6, 4, 3, 40, 22, 57, 41, 25, 75, 60,
  37, 26, 19, 12, 10, 8, 5, 4, 3, 4, 3, 3, 3, 3, 3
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
