// Récupération des informations du film sélectionné dans le stockage local
const filmSelectionne = JSON.parse(localStorage.getItem("filmSelectionne"));

if (filmSelectionne) {
  // Mise à jour du titre du film affiché
  document.getElementById("film-title").textContent = filmSelectionne.film;

  // Affichage de l'horaire et de la langue du film
  document.getElementById("film-horaire").textContent = `${filmSelectionne.horaire} ${filmSelectionne.langue}`;

  // Changement de l'image d'affiche principale
  document.getElementById("film-affiche").src = `assets/images/films/${filmSelectionne.image}`;

  // Mise à jour de l'image de fond correspondant au film
  document.getElementById("film-bg").src = `assets/images/films/${filmSelectionne.image}`;

  // Affichage de la salle avec une icône si l'accès est adapté aux personnes handicapées
  document.getElementById("numero-salle").innerHTML = `Salle ${filmSelectionne.salle} ${
    filmSelectionne.handicap
      ? '<img src="/assets/images/pictos/handicap-noir.png" alt="Accessible" class="picto-handicap">'
      : ''
  }`;

  // Affichage de l'heure de fin prévue pour la séance
  document.getElementById("fin-seance").textContent = filmSelectionne.fin;
}

// Calcul du total à payer en cumulant les tarifs des places et des snacks
const tarifsPlaces = JSON.parse(localStorage.getItem("tarifsSelectionnes")) || [];
const snacks = JSON.parse(localStorage.getItem("panierSnacks")) || [];

let total = 0;

// Addition des prix multipliés par les quantités pour chaque tarif de place
tarifsPlaces.forEach(tarif => total += tarif.prix * tarif.qty);

// Addition des prix multipliés par les quantités pour chaque snack
snacks.forEach(snack => total += snack.prix * snack.qty);

// Mise à jour de l'affichage du total avec deux décimales et le symbole euro
document.getElementById("total").textContent = `${total.toFixed(2)} €`;

// Gestion du formulaire de paiement à la soumission
document.getElementById("paymentForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Empêche le rechargement automatique de la page

  // Récupération du numéro de carte sans espaces
  const numeroCarte = document.getElementById("cardNumber").value.replace(/\s+/g, '');

  // Validation simplifiée : si le numéro correspond à la valeur démo
  if (numeroCarte === "4242424242424242") {
    // Redirection vers la page du ticket
    window.location.href = "ticket.html";
  } else {
    // Affichage d'une alerte indiquant le numéro de carte à utiliser pour la démo
    alert("Utilisez 4242 4242 4242 4242 pour la démo.");
  }
});

// Mise à jour de la dernière page visitée lors du chargement du contenu
window.addEventListener('DOMContentLoaded', () => {
  // Vérification si une réservation est en cours (stockée en chaîne de caractères)
  const reservationEnCours = localStorage.getItem('reservationEnCours') === 'true';

  if (reservationEnCours) {
    // Enregistrement du chemin de la page actuelle comme dernière page visitée pendant la réservation
    localStorage.setItem('dernierePageReservation', window.location.pathname);
  }
});