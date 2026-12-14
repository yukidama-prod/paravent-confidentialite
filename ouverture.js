// Ouverture : mesure la place du titre, de la phrase, de la ligne « En bref » et du texte,
// puis le CSS fait glisser la zone. Ensuite, la démo du téléphone fait son passage quand on la voit.
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var zone = document.querySelector(".zone");
  var phone = document.querySelector(".phone");
  [".hero h1", ".tagline", ".faits", ".intro"].forEach(function (q, i) {
    var r = document.querySelector(q).getBoundingClientRect();
    zone.style.setProperty("--y" + (i + 1), r.top + scrollY + "px");
    zone.style.setProperty("--h" + (i + 1), r.height + "px");
  });
  // Fin de l'ouverture (une seule fois) : la démo attend d'être en grande partie à l'écran,
  // pour qu'on voie son passage au lieu de le manquer en descendant.
  function fin() {
    if (!zone.isConnected) return;
    zone.remove();
    new IntersectionObserver(function (vus, obs) {
      if (!vus[0].isIntersecting) return;
      phone.classList.add("lire");
      obs.disconnect();
    }, { threshold: 0.6 }).observe(phone);
  }
  zone.addEventListener("animationend", fin);
  zone.classList.add("on");
  // Au premier geste (défiler, toucher, une touche) ou si l'écran tourne, l'ouverture s'efface en douceur.
  var gestes = ["scroll", "pointerdown", "keydown", "resize"];
  function passer() {
    gestes.forEach(function (e) { removeEventListener(e, passer); });
    if (!zone.isConnected) return;
    zone.animate([{ opacity: getComputedStyle(zone).opacity }, { opacity: 0 }], { duration: 400, fill: "forwards" })
      .onfinish = fin;
  }
  gestes.forEach(function (e) { addEventListener(e, passer, { passive: true }); });
})();
