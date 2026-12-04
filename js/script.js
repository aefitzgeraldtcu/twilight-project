// ---------- Music player ----------
// Put your audio file at music/song.mp3 (or change the <source> in index.html).
// Browsers block autoplay, so the music only starts when the visitor clicks play.
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const volume = document.getElementById("volume");
const player = document.getElementById("player");

audio.volume = Number(volume.value);

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().then(() => {
      playBtn.textContent = "❚❚ pause";
      player.classList.add("playing");
    }).catch(() => {
      document.getElementById("songName").textContent = "add music/song.mp3 to play";
    });
  } else {
    audio.pause();
    playBtn.textContent = "▶ play";
    player.classList.remove("playing");
  }
});

volume.addEventListener("input", () => { audio.volume = Number(volume.value); });

// ---------- Like and reblog buttons ----------
function formatNumber(n) { return n.toLocaleString("en-US"); }

document.querySelectorAll(".post").forEach((post) => {
  const count = post.querySelector(".count");
  if (!count) return;
  const base = Number(count.dataset.base);
  const like = post.querySelector('[data-action="like"]');
  const reblog = post.querySelector('[data-action="reblog"]');

  function update() {
    const extra = (like.classList.contains("liked") ? 1 : 0) +
                  (reblog.classList.contains("reblogged") ? 1 : 0);
    count.textContent = formatNumber(base + extra);
  }

  like.addEventListener("click", () => {
    like.classList.toggle("liked");
    like.textContent = like.classList.contains("liked") ? "♥" : "♡";
    update();
  });
  reblog.addEventListener("click", () => {
    reblog.classList.toggle("reblogged");
    update();
  });
});

// ---------- Ask box ----------
document.getElementById("askBtn").addEventListener("click", () => {
  const box = document.getElementById("askText");
  const msg = document.getElementById("askMsg");
  if (!box.value.trim()) {
    msg.textContent = "Type a question first.";
    return;
  }
  msg.textContent = "Sent. (Demo only: connect a real form service to receive questions.)";
  box.value = "";
});
