// Récupération des données depuis localStorage
const film = JSON.parse(localStorage.getItem("filmSelectionne")) || {};
const places = JSON.parse(localStorage.getItem("placesReservees")) || [];
const tarifs = JSON.parse(localStorage.getItem("tarifsSelectionnes")) || [];
const snacks = JSON.parse(localStorage.getItem("panierSnacks")) || [];

// 1. Mise à jour des infos film à gauche
document.getElementById("film-title").textContent = film.film || "";
document.getElementById("film-horaire").textContent = `${film.horaire || ""} ${film.langue || ""}`;
document.getElementById("film-affiche").src = `assets/images/films/${film.image || "placeholder.jpg"}`;
document.getElementById("film-bg").src = `assets/images/films/${film.image || "placeholder.jpg"}`;
document.getElementById("fin-seance").textContent = film.fin || "";

// 2. Mise à jour du ticket avec les infos réservées
document.getElementById("ticket-film").textContent = film.film || "";
document.getElementById("ticket-seance").textContent = `${film.horaire || ""} ${film.langue || ""}`;
document.getElementById("ticket-salle").textContent = film.salle || "";
document.getElementById("ticket-places").textContent = places.join(", ");

// 3. Calcul du total payé (places + snacks)
let total = 0;
tarifs.forEach(t => total += (parseFloat(t.prix) || 0) * (parseInt(t.qty) || 1));
snacks.forEach(s => total += (parseFloat(s.prix) || 0) * (parseInt(s.qty) || 1));
document.getElementById("ticket-total").textContent = `${total.toFixed(2)} €`;

// 4. Génération du QR code (avec identifiant unique simple)
const qrContainer = document.getElementById("qrcode");
const ticketID = `TICKET-${Date.now()}-${film.film?.replace(/\s+/g, "-") || "FILM"}`;
new QRCode(qrContainer, {
  text: ticketID,
  width: 100,
  height: 100
});

// Fonction pour nettoyer les données de réservation dans localStorage
function resetReservationData() {
  [
    'reservationEnCours',
    'dernierePageReservation',
    'filmSelectionne',
    'placesReservees',
    'tarifsSelectionnes',
    'panierSnacks'
  ].forEach(key => localStorage.removeItem(key));
}

// 5. Bouton accueil : vider les données et rediriger vers la page d'accueil
const btnAccueil = document.getElementById('btn-accueil');
if (btnAccueil) {
  btnAccueil.addEventListener('click', e => {
    e.preventDefault();
    resetReservationData();
    window.location.href = 'index.html';
  });
}

// Mise à jour de la dernière page visitée pendant la réservation
window.addEventListener('DOMContentLoaded', () => {
  const reservationEnCours = localStorage.getItem('reservationEnCours') === 'true';
  if (reservationEnCours) {
    localStorage.setItem('dernierePageReservation', window.location.pathname);
  }
});