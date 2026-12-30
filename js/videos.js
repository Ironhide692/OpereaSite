/*
  Shows a thumbnail for each <a class="video"> link and loads the YouTube player
  only when someone clicks it. This keeps the page fast: seven players loading
  at once would be slow.
*/
(function () {
  "use strict";

  document.querySelectorAll("a.video").forEach(function (link) {
    const videoId = new URL(link.href).searchParams.get("v");
    if (!videoId) return;

    const thumbnail = document.createElement("img");
    thumbnail.src = "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg";
    thumbnail.alt = "";
    // Keep the text link if the thumbnail cannot load.
    thumbnail.addEventListener("load", function () {
      link.textContent = "";
      link.appendChild(thumbnail);
      link.classList.add("has-thumbnail");
    });

    link.addEventListener("click", function (event) {
      // YouTube players do not work from a file on your computer,
      // so in that case let the link open YouTube as usual.
      if (window.location.protocol === "file:") return;
      event.preventDefault();

      const player = document.createElement("iframe");
      player.src = "https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=1";
      player.title = link.getAttribute("aria-label") || "YouTube video";
      player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.allowFullscreen = true;

      const box = document.createElement("div");
      box.className = "video";
      box.appendChild(player);
      link.replaceWith(box);
    });
  });
})();
