/*
  Courtyard Cup Café
  Two jobs:
  1. Open and close the menu on a phone.
  2. Make "View Menu" scroll to the menu and move the keyboard focus there.

  The page has no form. Nothing is sent anywhere.
*/

"use strict";

setupMenu();
setupViewMenu();

function setupMenu() {
  var button = document.querySelector(".menu-toggle");
  var nav = document.querySelector("#site-nav");
  var label = document.querySelector(".menu-label");

  if (!button || !nav || !label) {
    return;
  }

  function setOpen(open) {
    button.setAttribute("aria-expanded", open ? "true" : "false");
    label.textContent = open ? "Close menu" : "Open menu";
    nav.classList.toggle("is-open", open);
  }

  button.addEventListener("click", function () {
    var open = button.getAttribute("aria-expanded") === "true";
    setOpen(!open);
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setOpen(false);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 760) {
      setOpen(false);
    }
  });
}

function setupViewMenu() {
  var links = document.querySelectorAll("a[href='#menu']");
  var menu = document.querySelector("#menu");

  if (!menu || links.length === 0) {
    return;
  }

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      menu.scrollIntoView({ behavior: motion ? "auto" : "smooth", block: "start" });
      menu.focus({ preventScroll: true });
    });
  });
}
