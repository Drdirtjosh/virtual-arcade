// Compatibility loader shim for edu_piece9_graphics_fixpack.js
(function () {
  if (window.EDU && window.EDU.modules && window.EDU.modules.piece9) return;
  var s = document.createElement("script");
  s.src = "edu_piece9_graphics_fixpack.js";
  document.head.appendChild(s);
})();
