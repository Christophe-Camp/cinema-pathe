// Récupération des données film et places réservées depuis localStorage
const filmSelectionne = JSON.parse(localStorage.getItem("filmSelectionne"));
const placesReservees = JSON.parse(localStorage.getItem("placesReservees")) || [];

const maxPlaces = placesReservees.length;
let total = 0;

// Tarifs disponibles
const tarifs = [
  { nom: "Matin", prix: 9.90 },
  { nom: "Moins de 14 ans", prix: 6.50 }
];

// Initialisation des tarifs avec les quantités sauvegardées si présentes
const tarifsSauvegardes = JSON.parse(localStorage.getItem("tarifsSelectionnes")) || [];
let selectionTarifs = tarifs.map(t => {
  const sauvegarde = tarifsSauvegardes.find(saved => saved.nom === t.nom);
  return {
    ...t,
    qty: sauvegarde ? sauvegarde.qty : 0
  };
});

// Affichage des informations du film sélectionné
if (filmSelectionne) {
  document.getElementById("film-title").textContent = filmSelectionne.film;
  document.getElementById("film-horaire").textContent = `${filmSelectionne.horaire}  ${filmSelectionne.langue}`;
  document.querySelector(".film-bg").src = `assets/images/films/${filmSelectionne.image}`;
  document.querySelector(".film-affiche").src = `assets/images/films/${filmSelectionne.image}`;
  document.getElementById("numero-salle").textContent = `Salle ${filmSelectionne.salle}`;
  document.getElementById("fin-seance").textContent = filmSelectionne.fin;
}

// Fonction pour mettre à jour le récapitulatif des tarifs sélectionnés
const updateRecap = () => {
  const liste = document.getElementById("liste-tarifs");
  liste.innerHTML = "";
  total = 0;

  selectionTarifs.forEach(t => {
    if (t.qty > 0) {
      const li = document.createElement("li");
      li.classList.add("recap-item");

      const libelle = document.createElement("span");
      libelle.classList.add("recap-label");
      libelle.textContent = `${t.qty} x ${t.nom}`;

      const prix = document.createElement("span");
      prix.classList.add("recap-prix");
      prix.textContent = `${(t.qty * t.prix).toFixed(2)} €`;

      li.appendChild(libelle);
      li.appendChild(prix);
      liste.appendChild(li);

      total += t.qty * t.prix;
    }
  });

  document.getElementById("total").textContent = `${total.toFixed(2)} €`;
};

// Fonction pour sauvegarder les tarifs sélectionnés dans localStorage
const saveTarifs = () => {
  const tarifsSelectionnes = selectionTarifs
    .filter(t => t.qty > 0)
    .map(t => ({ nom: t.nom, prix: t.prix, qty: t.qty }));

  localStorage.setItem("tarifsSelectionnes", JSON.stringify(tarifsSelectionnes));
};

// Gestion des boutons "+" et "-" pour chaque tarif
document.querySelectorAll(".tarif-item").forEach((item, index) => {
  const plusBtn = item.querySelector(".plus");
  const moinsBtn = item.querySelector(".moins");
  const qtyEl = item.querySelector(".qty");

  // Affichage initial de la quantité
  qtyEl.textContent = selectionTarifs[index].qty;

  plusBtn.addEventListener("click", () => {
    const currentTotal = selectionTarifs.reduce((acc, t) => acc + t.qty, 0);
    if (currentTotal < maxPlaces) {
      selectionTarifs[index].qty++;
      qtyEl.textContent = selectionTarifs[index].qty;
      updateRecap();
    } else {
      alert(`Vous avez déjà sélectionné ${maxPlaces} tarif(s).`);
    }
  });

  moinsBtn.addEventListener("click", () => {
    if (selectionTarifs[index].qty > 0) {
      selectionTarifs[index].qty--;
      qtyEl.textContent = selectionTarifs[index].qty;
      updateRecap();
    }
  });
});

// Gestion du bouton "continuer" pour valider la sélection
document.getElementById("btn-continuer").addEventListener("click", () => {
  const totalTarifs = selectionTarifs.reduce((acc, t) => acc + t.qty, 0);

  if (maxPlaces === 0) {
    alert("Vous devez d'abord choisir vos places.");
    window.location.href = "place.html";
    return;
  }

  if (totalTarifs === maxPlaces) {
    saveTarifs();
    window.location.href = "snack.html";
  } else if (totalTarifs < maxPlaces) {
    alert(`Veuillez sélectionner ${maxPlaces - totalTarifs} tarif(s) supplémentaire(s).`);
  } else {
    alert(`Vous avez sélectionné trop de tarifs. Veuillez en retirer ${totalTarifs - maxPlaces}.`);
  }
});

// Mise à jour du récapitulatif dès le chargement
updateRecap();

// Mise à jour de la dernière page visitée pendant une réservation en cours
window.addEventListener('DOMContentLoaded', () => {
  const reservationEnCours = localStorage.getItem('reservationEnCours') === 'true';
  if (reservationEnCours) {
    localStorage.setItem('dernierePageReservation', window.location.pathname);
  }
});