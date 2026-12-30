/* The "Menu" button shown on tablets and phones. */
(function () {
  "use strict";

  const button = document.getElementById("menu-button");
  const links = document.getElementById("nav-links");

  // Tells the CSS that JavaScript is running, so it can hide the links.
  document.documentElement.classList.add("has-js");

  function setOpen(open) {
    links.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
  }

  button.addEventListener("click", function () {
    setOpen(!links.classList.contains("is-open"));
  });

  // Close after choosing a link, or when pressing Escape.
  links.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && links.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });
})();
