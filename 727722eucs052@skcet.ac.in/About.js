let hideTimeout;
function toggleVideo() {
  const video = document.getElementById("about-video");
  const button = document.getElementById("play-button");
  const icon = document.getElementById("play-icon");

  if (video.paused) {
    video.play();
    icon.innerHTML = `
      <circle cx="50" cy="50" r="50" fill="#16d195" />
      <rect x="35" y="30" width="10" height="40" rx="2" fill="#f1f1f1" />
      <rect x="55" y="30" width="10" height="40" rx="2" fill="#f1f1f1" />
    `;

    hideTimeout = setTimeout(() => {
      button.style.opacity = "0";
      button.style.pointerEvents = "none";
    }, 1000);
  } else {
    video.pause();
    icon.innerHTML = `
      <circle cx="50" cy="50" r="50" fill="#16d195" />
      <polygon points="40,30 70,50 40,70" fill="#f1f1f1" />
    `;
    clearTimeout(hideTimeout);
    button.style.opacity = "1";
    button.style.pointerEvents = "auto";
  }
}


document.getElementById("about-video").addEventListener("mousemove", () => {
  const video = document.getElementById("about-video");
  const button = document.getElementById("play-button");

  button.style.opacity = "1";
  button.style.pointerEvents = "auto";

  clearTimeout(hideTimeout);
  if (!video.paused) {
    hideTimeout = setTimeout(() => {
      button.style.opacity = "0";
      button.style.pointerEvents = "none";
    }, 1000);
  }
});


document.getElementById("about-video").addEventListener("ended", () => {
  const icon = document.getElementById("play-icon");
  const button = document.getElementById("play-button");

  icon.innerHTML = `
    <circle cx="50" cy="50" r="50" fill="#16d195" />
    <polygon points="40,30 70,50 40,70" fill="#f1f1f1" />
  `;
  button.style.opacity = "1";
  button.style.pointerEvents = "auto";
});
