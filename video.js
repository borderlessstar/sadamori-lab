const video = document.querySelector(".intro-video");
const button = video.querySelector(".video-play");
const status = video.querySelector(".video-status");
const note = video.querySelector(".video-note[hidden]");
const pendingNote = video.querySelector(".video-note-pending");
const videoId = video.dataset.videoId;

if (/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
  video.closest(".video-section").hidden = false;
  status.hidden = true;
  note.hidden = false;
  pendingNote.hidden = true;
  button.hidden = false;

  button.addEventListener("click", () => {
    const player = document.createElement("iframe");
    player.title = video.dataset.videoTitle;
    player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&hl=ja`;
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    button.replaceWith(player);
    player.focus();
  }, { once: true });
}
