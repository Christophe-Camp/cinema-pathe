document.addEventListener("DOMContentLoaded", () => {
  // Récupération des éléments du DOM
  const filmsContainer = document.getElementById("films-container");
  const searchInput = document.getElementById("search");
  const filterGenre = document.getElementById("filter-genre");
  const filterFormat = document.getElementById("filter-format");
  const filterLangue = document.getElementById("filter-langue");

  let filmsData = []; // Contiendra la liste des films

  // Charger les films depuis le fichier JSON
  fetch("films.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Erreur lors du chargement du JSON");
      }
      return response.json();
    })
    .then(data => {
      filmsData = data;
      initGenreFilter(data);   // Initialisation du filtre des genres
      initFormatFilter(data);  // Initialisation du filtre des formats
      initLangueFilter(data);  // Initialisation du filtre des langues
      displayFilms(data);      // Affichage initial des films
    })
    .catch(error => console.error(error));

  // --- Fonctions d'initialisation des filtres ---

  // Remplit la liste déroulante des genres
  function initGenreFilter(films) {
    const genres = new Set();
    films.forEach(film => film.genre.forEach(g => genres.add(g)));

    genres.forEach(g => {
      const option = document.createElement("option");
      option.value = g;
      option.textContent = g;
      filterGenre.appendChild(option);
    });
  }

  // Remplit la liste déroulante des formats (IMAX, 4K, 4D)
  function initFormatFilter(films) {
    const formats = new Set();

    films.forEach(film => {
      film.séances.forEach(s => {
        if (s.imax) formats.add("IMAX");
        if (s["4k"]) formats.add("4K");
        if (s["4D"]) formats.add("4D");
      });
    });

    formats.forEach(f => {
      const option = document.createElement("option");
      option.value = f.toLowerCase(); // Valeur en minuscule pour comparaison
      option.textContent = f;
      filterFormat.appendChild(option);
    });
  }

  // Remplit la liste déroulante des langues (VF, VOST)
  function initLangueFilter(films) {
    const langues = new Set();

    films.forEach(film => {
      film.séances.forEach(s => {
        if (s.vf) langues.add("VF");
        if (s.vost) langues.add("VOST");
      });
    });

    langues.forEach(l => {
      const option = document.createElement("option");
      option.value = l.toLowerCase();
      option.textContent = l;
      filterLangue.appendChild(option);
    });
  }

  // --- Fonction d'affichage des films selon les filtres appliqués ---
  function displayFilms(films, selectedFormat = "", selectedLangue = "") {
    filmsContainer.innerHTML = "";

    if (films.length === 0) {
      filmsContainer.innerHTML = "<p>Aucun film trouvé.</p>";
      return;
    }

    // Récupérer la sélection actuelle depuis localStorage pour marquer les séances sélectionnées
    const filmSelectionne = JSON.parse(localStorage.getItem("filmSelectionne")) || {};

    films.forEach(film => {
      const filmCard = document.createElement("div");
      filmCard.classList.add("film-card");

      const genres = film.genre.join(", ");

      // Création des badges "Nouveau" et "Frisson"
      let badges = '';
      if (film.nouveau) badges += `<span class="badge">Nouveau</span>`;
      if (film.mention_frisson) badges += `<span class="badge frisson">Frisson</span>`;

      // Filtrer les séances selon format et langue sélectionnés
      let filteredSeances = film.séances.filter(s => {
        const matchFormat = selectedFormat
          ? (selectedFormat === "imax" && s.imax) ||
            (selectedFormat === "4k" && s["4k"]) ||
            (selectedFormat === "4d" && s["4D"])
          : true;

        const matchLangue = selectedLangue
          ? (selectedLangue === "vf" && s.vf) ||
            (selectedLangue === "vost" && s.vost)
          : true;

        return matchFormat && matchLangue;
      });

      // Ne pas afficher le film s'il n'y a pas de séances après filtrage
      if (filteredSeances.length === 0) return;

      // Construction du contenu HTML de la carte film
      filmCard.innerHTML = `
        <div class="film-header">
          <img src="assets/images/films/${film.image}" alt="${film.titre}">
          <div class="film-info">
            ${badges}
            <h3>${film.titre}</h3>
            <p>${genres} • ${film.durée_minutes} min</p>
          </div>
        </div>
        <div class="seances">
          ${filteredSeances.map(s => {
            const isSelected = 
              filmSelectionne.film === film.titre && 
              filmSelectionne.horaire === s.horaire;

            return `
              <div class="horaire ${isSelected ? 'selected' : ''}" tabindex="0"
                   onclick='ajouterAuPanierEtAller("${film.titre}", "${s.horaire}", ${JSON.stringify(s).replace(/"/g, '&quot;')}, "${film.image}")'>
                <div class="format">
                  ${s.imax ? "<small>IMAX</small>" : ""}
                  ${s["4k"] ? "<small>4K</small>" : ""}
                  ${s["4D"] ? "<small>4D</small>" : ""}
                </div>
                <div class="info-seance">
                  <span class="horaire-time">${s.horaire}</span>
                  ${s.vf ? "<small class='langue'>VF</small>" : ""}
                  ${s.vost ? "<small class='langue'>VOST</small>" : ""}
                  ${s.handicap ? `<img src="/assets/images/pictos/handicap-blanc.png" alt="Accessible" class="picto-handicap">` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      filmsContainer.appendChild(filmCard);
    });

    // Activer l'effet de suivi du curseur sur les horaires
    activerSuiviSourisSurHoraires();
  }

  // --- Fonction combinée pour filtrer les films selon recherche et filtres ---
  function filterFilms() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = filterGenre.value;
    const selectedFormat = filterFormat.value;
    const selectedLangue = filterLangue.value;

    // Filtrer les films selon tous les critères
    const filtered = filmsData.filter(film => {
      const matchSearch = film.titre.toLowerCase().includes(searchTerm);
      const matchGenre = selectedGenre ? film.genre.includes(selectedGenre) : true;
      const matchFormat = selectedFormat
        ? film.séances.some(s =>
            (selectedFormat === "imax" && s.imax) ||
            (selectedFormat === "4k" && s["4k"]) ||
            (selectedFormat === "4d" && s["4D"])
          )
        : true;
      const matchLangue = selectedLangue
        ? film.séances.some(s =>
            (selectedLangue === "vf" && s.vf) ||
            (selectedLangue === "vost" && s.vost)
          )
        : true;

      return matchSearch && matchGenre && matchFormat && matchLangue;
    });

    displayFilms(filtered, selectedFormat, selectedLangue);
  }

  // Ajouter les écouteurs d'événements pour les inputs de recherche et filtres
  searchInput.addEventListener("input", filterFilms);
  filterGenre.addEventListener("change", filterFilms);
  filterFormat.addEventListener("change", filterFilms);
  filterLangue.addEventListener("change", filterFilms);
});

// --- Fonction d'ajout au panier et redirection vers la page de sélection des places ---
function ajouterAuPanierEtAller(titre, horaire, format, image) {
  const selection = {
    film: titre,
    horaire: horaire,
    format: format,
    image: image,
    fin: format.fin,
    salle: format.salle,
    libres: format.libres,
    handicap: format.handicap,
    langue: format.vf ? "VF" : (format.vost ? "VOST" : "")
  };

  localStorage.setItem("filmSelectionne", JSON.stringify(selection));

  // Rediriger vers la page de choix des places
  window.location.href = "place.html";
}

// --- Gestion des clics clavier sur les horaires pour accessibilité ---
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    const activeElement = document.activeElement;
    if (activeElement.classList.contains("horaire")) {
      activeElement.click(); // Simuler un clic sur la séance sélectionnée
    }
  }
});

// --- Fonction d'effet curseur personnalisé sur les horaires et bouton retour ---
function activerSuiviSourisSurHoraires() {
  const cursor = document.querySelector('.cursor-point');
  if (!cursor) return; // Sécurité si le curseur personnalisé n'existe pas

  let transitionActive = false;

  function suivreSouris(e) {
    if (!transitionActive) {
      cursor.style.transition = 'none';
      cursor.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
      cursor.offsetHeight; // Forcer le reflow
      cursor.style.transition = 'transform 0.05s linear';
      transitionActive = true;
    } else {
      cursor.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
    }
  }

  // Sélection des éléments qui doivent déclencher l'effet curseur
  const elementsASuivre = [...document.querySelectorAll('.horaire'), document.querySelector('.btn-retour')].filter(Boolean);

  elementsASuivre.forEach(el => {
    el.addEventListener('mouseenter', () => {
      transitionActive = false;
      document.addEventListener('mousemove', suivreSouris);
    });

    el.addEventListener('mouseleave', () => {
      document.removeEventListener('mousemove', suivreSouris);
      cursor.style.transform = 'translate(-9999px, -9999px)'; // Cacher le curseur personnalisé
    });
  });
}

// --- Mise à jour de la dernière page visitée dans une réservation en cours ---
window.addEventListener('DOMContentLoaded', () => {
  const reservationEnCours = localStorage.getItem('reservationEnCours') === 'true';
  if (reservationEnCours) {
    // Mettre à jour la page actuelle comme dernière page visitée
    localStorage.setItem('dernierePageReservation', window.location.pathname);
  }
});