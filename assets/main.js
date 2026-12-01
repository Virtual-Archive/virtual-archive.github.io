// Virtual Archive portal - minimal progressive enhancement.
// No dependencies, no tracking, no network requests.
(() => {
  "use strict";

  const year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
