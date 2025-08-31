// Attendre que le contenu de la page soit chargé
window.addEventListener('DOMContentLoaded', () => {
  // Récupérer le bouton de réservation
  const btn = document.getElementById('reservationButton');
  // Si le bouton n'existe pas, arrêter l'exécution
  if (!btn) return;

  // Mettre à jour l'apparence et le texte du bouton selon la situation de réservation
  mettreAJourBoutonReservation(btn);

  // Ajouter un écouteur d'événement au clic sur le bouton
  btn.addEventListener('click', () => {
    gererClicReservation();
  });
});

// Met à jour le bouton en fonction de la présence d'une réservation en cours
function mettreAJourBoutonReservation(btn) {
  // Vérifier si une réservation est en cours dans le stockage local
  const enReservationActive = localStorage.getItem('reservationEnCours') === 'true';
  // Récupérer le film sélectionné stocké localement
  const filmSelectionne = localStorage.getItem('filmSelectionne');
  // Récupérer la dernière page visitée lors de la réservation
  const dernierePageVisitee = localStorage.getItem('dernierePageReservation');

  // Si une réservation est active et que les informations nécessaires sont présentes
  if (enReservationActive && filmSelectionne && dernierePageVisitee) {
    // Modifier le contenu du bouton pour proposer de reprendre la réservation
    btn.innerHTML = `
      <img src="/assets/images/pictos/billet.png" alt="ticket de cinéma" class="img-ticket">
      Reprendre ma réservation
    `;
  } else {
    // Sinon, proposer de démarrer une nouvelle réservation
    btn.innerHTML = `
      <img src="/assets/images/pictos/billet.png" alt="ticket de cinéma" class="img-ticket">
      Réserver maintenant
    `;
    // Supprimer les données de réservation si elles existent
    localStorage.removeItem('reservationEnCours');
    localStorage.removeItem('dernierePageReservation');
  }
}

// Gère le comportement du bouton lors du clic
function gererClicReservation() {
  // Vérifier si une réservation est active
  const enReservationActive = localStorage.getItem('reservationEnCours') === 'true';
  // Récupérer la dernière page visitée lors de la réservation
  const dernierePageVisitee = localStorage.getItem('dernierePageReservation');

  // Si une réservation est en cours et qu'on connaît la dernière page
  if (enReservationActive && dernierePageVisitee) {
    // Rediriger vers cette dernière page pour reprendre la réservation
    window.location.href = dernierePageVisitee;
  } else {
    // Sinon, démarrer une nouvelle réservation
    localStorage.setItem('reservationEnCours', 'true');
    // Définir la page de sélection de séance comme dernière page visitée
    localStorage.setItem('dernierePageReservation', '/seance.html');
    // Rediriger vers la page de sélection de séance
    window.location.href = '/seance.html';
  }
}