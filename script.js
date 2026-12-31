
 function envoyer() {
    var nom = document.getElementById("nom").value;
    var message = document.getElementById("message").value;
    if (nom == "" || message == "") { alert("Écrivez votre nom et votre message."); return; }
    var texte = "Salam, je suis " + nom + ". " + message;
    window.open("https://wa.me/213556036543?text=" + encodeURIComponent(texte));
  }

  document.querySelectorAll(".card img").forEach(function (photo) {
    photo.onclick = function () {
      document.getElementById("grande").src = photo.src;
      document.getElementById("zoom").style.display = "flex";
    };
  });

  function fermer() {
    document.getElementById("zoom").style.display = "none";
  }

window.addEventListener("scroll", function () {
  var zone = document.querySelector(".slide");
  var fond = document.querySelector(".fond");
  var avance = (55 - zone.getBoundingClientRect().top) / (zone.offsetHeight - fond.offsetHeight);
  avance = Math.min(1, Math.max(0, avance));
  fond.style.backgroundPositionY = (avance * 100) + "%";
});