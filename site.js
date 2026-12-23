const audio = document.querySelector("audio");
const play = document.querySelector("#play");
const seek = document.querySelector(".seek input");
const wave = document.querySelector(".wave");
const time = document.querySelector("#time");

// Peak levels from 90 equal sections of the stereo recording.
const peaks = [
  10, 58, 77, 49, 78, 56, 65, 59, 72, 80, 53, 31, 27, 20, 74,
  76, 75, 71, 64, 69, 60, 32, 21, 16, 13, 8, 71, 65, 49, 71,
  63, 47, 27, 21, 15, 9, 7, 5, 9, 20, 44, 35, 37, 34, 48,
  73, 38, 67, 49, 46, 60, 46, 29, 16, 12, 33, 74, 58, 100, 75,
  53, 46, 36, 18, 12, 7, 5, 3, 53, 30, 68, 51, 34, 79, 67,
  48, 34, 25, 16, 13, 10, 6, 5, 3, 5, 3, 3, 3, 3, 3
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
