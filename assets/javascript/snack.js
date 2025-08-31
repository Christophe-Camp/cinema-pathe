// Récupération des informations du film sélectionné depuis localStorage
const filmSelectionne = JSON.parse(localStorage.getItem("filmSelectionne"));
if (filmSelectionne) {
  document.getElementById("film-title").textContent = filmSelectionne.film;
  document.getElementById("film-horaire").textContent = `${filmSelectionne.horaire} ${filmSelectionne.langue}`;
  document.getElementById("film-affiche").src = `assets/images/films/${filmSelectionne.image}`;
  document.getElementById("film-bg").src = `assets/images/films/${filmSelectionne.image}`;
  document.getElementById("numero-salle").innerHTML = `Salle ${filmSelectionne.salle} ${
    filmSelectionne.handicap
      ? '<img src="/assets/images/pictos/handicap-noir.png" alt="Accessible" class="picto-handicap">'
      : ''
  }`;
  document.getElementById("fin-seance").textContent = filmSelectionne.fin;
}

// Initialisation du panier avec les snacks
let snacksSeulement = JSON.parse(localStorage.getItem("panierSnacks"))?.flatMap(snack =>
  Array.from({ length: snack.qty }, () => ({ nom: snack.nom, prix: snack.prix }))
) || [];

const panierList = document.getElementById("panier-list");
const totalEl = document.getElementById("total");

// Récupération des billets (places) sélectionnés
const tarifsPlaces = JSON.parse(localStorage.getItem("tarifsSelectionnes")) || [];
let totalPlaces = tarifsPlaces.reduce((acc, item) => acc + item.prix * item.qty, 0);

// Fonction pour mettre à jour l’affichage du panier
function updatePanier() {
  panierList.innerHTML = "";

  // Affichage des billets
  tarifsPlaces.forEach((item, index) => {
    const li = document.createElement("li");
    li.classList.add("panier-item");

    const label = document.createElement("span");
    label.classList.add("recap-label");
    label.textContent = `${item.qty}x ${item.nom}`;

    const rightSide = document.createElement("div");
    rightSide.classList.add("item-right");

    const price = document.createElement("span");
    price.classList.add("recap-prix");
    price.textContent = `${(item.qty * item.prix).toFixed(2)} €`;

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-billet");
    removeBtn.setAttribute("data-index", index);
    removeBtn.innerHTML = `<img src="assets/images/pictos/supprimer.png" alt="corbeille" class="corbeille" />`;

    rightSide.appendChild(price);
    rightSide.appendChild(removeBtn);
    li.appendChild(label);
    li.appendChild(rightSide);
    panierList.appendChild(li);
  });

  // Affichage des snacks
  snacksSeulement.forEach((item, index) => {
    const li = document.createElement("li");
    li.classList.add("panier-item");

    const label = document.createElement("span");
    label.classList.add("recap-label");
    label.textContent = `1x ${item.nom}`;

    const rightSide = document.createElement("div");
    rightSide.classList.add("item-right");

    const price = document.createElement("span");
    price.classList.add("recap-prix");
    price.textContent = `${item.prix.toFixed(2)} €`;

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-item");
    removeBtn.setAttribute("data-index", index);
    removeBtn.innerHTML = `<img src="assets/images/pictos/supprimer.png" alt="corbeille" class="corbeille" />`;

    rightSide.appendChild(price);
    rightSide.appendChild(removeBtn);
    li.appendChild(label);
    li.appendChild(rightSide);
    panierList.appendChild(li);
  });

  // Calcul du total
  totalPlaces = tarifsPlaces.reduce((acc, item) => acc + item.prix * item.qty, 0);
  const totalSnacks = snacksSeulement.reduce((acc, item) => acc + item.prix, 0);
  const total = totalPlaces + totalSnacks;
  totalEl.textContent = `${total.toFixed(2)} €`;

  // Gestion de la suppression des billets
  document.querySelectorAll(".remove-billet").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      if (!isNaN(idx)) {
        tarifsPlaces.splice(idx, 1);
        localStorage.setItem("tarifsSelectionnes", JSON.stringify(tarifsPlaces));
        updatePanier();
      }
    });
  });

  // Gestion de la suppression des snacks
  document.querySelectorAll(".remove-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      if (!isNaN(idx)) {
        snacksSeulement.splice(idx, 1);
        updatePanier();
        updateSnackQty();
      }
    });
  });

  checkValidation();
}

// Validation du bouton "valider-snacks" selon la sélection
function checkValidation() {
  const btnValider = document.getElementById("valider-snacks");
  if (tarifsPlaces.length === 0) {
    btnValider.disabled = true;
    btnValider.classList.add("disabled");
    btnValider.textContent = "Sélectionnez une place avant de continuer";
  } else {
    btnValider.disabled = false;
    btnValider.classList.remove("disabled");
  }
}

// Chargement des snacks depuis le fichier JSON et affichage
fetch("snack.json")
  .then(resp => resp.json())
  .then(data => {
    window.snackData = data;
    const container = document.getElementById("snacks-container");

    Object.keys(data).forEach(categorie => {
      const section = document.createElement("div");
      section.classList.add("category");
      section.innerHTML = `<h3>${categorie}</h3>`;

      const grid = document.createElement("div");
      grid.classList.add("snack-grid");

      data[categorie].forEach(snack => {
        const card = document.createElement("div");
        card.classList.add("snack-card");
        card.innerHTML = `
          <img src="assets/images/snacks/${snack.image}" alt="${snack.nom}" class="snack-image" />
          <p class="snack-title">${snack.nom}</p>
          <div class="snack-bottom">
            <p class="snack-price">${snack.prix.toFixed(2)} €</p>
            <div class="snack-controls">
              <button class="moins"><img src="assets/images/pictos/bouton-moins.png" alt="Moins"></button>
              <span class="snack-qty">0</span>
              <button class="plus"><img src="assets/images/pictos/bouton-plus.png" alt="Plus"></button>
            </div>
          </div>
        `;

        const qtyEl = card.querySelector(".snack-qty");
        snack.__dom = { updateQty: qty => qtyEl.textContent = qty };

        card.querySelector(".plus").addEventListener("click", e => {
          e.stopPropagation();
          snacksSeulement.push({ nom: snack.nom, prix: snack.prix });
          updatePanier();
          updateSnackQty();
        });

        card.querySelector(".moins").addEventListener("click", e => {
          e.stopPropagation();
          const idx = snacksSeulement.findIndex(p => p.nom === snack.nom);
          if (idx !== -1) {
            snacksSeulement.splice(idx, 1);
            updatePanier();
            updateSnackQty();
          }
        });

        grid.appendChild(card);
      });

      section.appendChild(grid);
      container.appendChild(section);
    });

    updateSnackQty();
    updatePanier();
  })
  .catch(console.error);

// Mise à jour des compteurs visuels pour les snacks
function updateSnackQty() {
  const snackCounts = {};
  snacksSeulement.forEach(item => {
    snackCounts[item.nom] = (snackCounts[item.nom] || 0) + 1;
  });

  if (window.snackData) {
    Object.values(window.snackData).forEach(cats =>
      cats.forEach(snack => {
        if (snack.__dom?.updateQty) {
          snack.__dom.updateQty(snackCounts[snack.nom] || 0);
        }
      })
    );
  }
}

// Gestion du clic sur le bouton valider
document.getElementById("valider-snacks").addEventListener("click", () => {
  const groupedSnacks = [];
  snacksSeulement.forEach(snack => {
    const exist = groupedSnacks.find(s => s.nom === snack.nom);
    if (exist) {
      exist.qty++;
    } else {
      groupedSnacks.push({ nom: snack.nom, prix: snack.prix, qty: 1 });
    }
  });

  localStorage.setItem("panierSnacks", JSON.stringify(groupedSnacks));
  window.location.href = "paiement.html";
});

// Mise à jour de la dernière page visitée pendant une réservation en cours
window.addEventListener('DOMContentLoaded', () => {
  const reservationEnCours = localStorage.getItem('reservationEnCours') === 'true';
  if (reservationEnCours) {
    localStorage.setItem('dernierePageReservation', window.location.pathname);
  }
});