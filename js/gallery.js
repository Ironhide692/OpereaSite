/*
  Full-screen photo viewer. Click a photo to open it, then use the arrows
  (buttons or keyboard). Escape or a click on the dark background closes it.
*/
(function () {
  "use strict";

  const viewer = document.getElementById("lightbox");
  const viewerImage = document.getElementById("lightbox-image");
  const buttons = Array.from(document.querySelectorAll(".gallery button"));
  let current = 0;

  function show(index) {
    // The remainder (%) wraps around from the last photo to the first.
    current = (index + buttons.length) % buttons.length;
    const photo = buttons[current].querySelector("img");
    viewerImage.src = photo.src;
    viewerImage.alt = photo.alt;
  }

  buttons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      show(index);
      viewer.showModal();
    });
  });

  viewer.addEventListener("click", function (event) {
    const action = event.target.dataset.action;
    if (action === "previous") show(current - 1);
    else if (action === "next") show(current + 1);
    else if (action === "close" || event.target === viewer) viewer.close();
  });

  viewer.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
})();
