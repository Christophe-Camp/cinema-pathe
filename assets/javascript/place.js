document.addEventListener("DOMContentLoaded", () => {
    const planSalle = document.getElementById("plan-salle");
    const selectionElement = document.querySelector(".places-selectionnees");

    // --- Récupération des informations du film sélectionné dans le stockage local ---
    const data = JSON.parse(localStorage.getItem("filmSelectionne"));
    if (!data) {
        alert("Aucune information de film sélectionné.");
        window.location.href = "index.html";
        return;
    }

    // --- Remplissage des informations du film sur la page ---
    document.getElementById("film-title").textContent = data.film;
    document.getElementById("film-horaire").textContent = `${data.horaire} ${data.langue}`;
    document.getElementById("fin-seance").textContent = data.fin;
    document.querySelector(".places-libres").textContent = `${data.libres} places libres`;
    document.getElementById("film-affiche").src = `/assets/images/films/${data.image}`;
    document.getElementById("film-bg").src = `/assets/images/films/${data.image}`;
    document.getElementById("numero-salle").innerHTML = `Salle ${data.salle} ${
        data.handicap
        ? '<img src="/assets/images/pictos/handicap-noir.png" alt="Accessible" class="picto-handicap">'
        : ''
    }`;

    // Lettres représentant les rangées, de la première à la dernière (A à M)
    const lettres = "ABCDEFGHIJKLM".split("");

    // Fonction qui génère un ensemble de places occupées aléatoires, en prenant en compte les rangées et colonnes
    function genererPlacesOccupeesAleatoires(nombrePlaces, listeRangees, nombreColonnes) {
        const places = new Set();

        while (places.size < nombrePlaces) {
            const rangeeAleatoire = listeRangees[Math.floor(Math.random() * listeRangees.length)];
            const colonneAleatoire = Math.floor(Math.random() * nombreColonnes) + 1;
            places.add(`${rangeeAleatoire}${colonneAleatoire}`);
        }

        return Array.from(places);
    }

    // Définition des paramètres : rangées de A à M, nombre de colonnes par rangée
    const rangees = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'];
    const colonnes = 20;

    // Génération d'un ensemble de places occupées aléatoires (exemple : dix places)
    const placesOccupees = genererPlacesOccupeesAleatoires(10, rangees, colonnes);

    console.log(placesOccupees); // Exemple de résultat : ["C12", "H5", "A7", ...]

    // Initialisation des places sélectionnées, récupérées du stockage local ou tableau vide par défaut
    let placesSelectionnees = JSON.parse(localStorage.getItem("placesReservees")) || [];

    // Fonction pour générer la grille complète des sièges dans la salle
    function genererPlan() {
        planSalle.innerHTML = "";

        // Parcours des rangées de la dernière à la première (M à A)
        [...lettres].reverse().forEach((lettre) => {
            const ligne = document.createElement("div");
            ligne.classList.add("rangee");

            // Configuration spéciale pour la rangée la plus haute (lettre M)
            if (lettre === "M") {
                const rangee = [
                    ...creerGroupSieges(3, lettre, 1),
                    ...creerMultipleCouloirs(3),
                    ...creerGroupSieges(6, lettre, 7, "handicap"),
                    ...creerMultipleCouloirs(3),
                    ...creerGroupSieges(3, lettre, 14)
                ];
                rangee.forEach(element => ligne.appendChild(element));
                planSalle.appendChild(ligne);
                return;
            }

            // Configuration spéciale pour la rangée la plus basse (lettre A)
            if (lettre === "A") {
                const rangee = [
                    ...creerGroupSieges(2, lettre, 1),
                    creerCouloir(),
                    ...creerGroupSieges(10, lettre, 3),
                    creerCouloir(),
                    ...creerGroupSieges(2, lettre, 13)
                ];
                rangee.forEach(element => ligne.appendChild(element));
                planSalle.appendChild(ligne);
                return;
            }

            // Configuration standard pour les autres rangées
            const rangee = [
                ...creerGroupSieges(3, lettre, 1),
                creerCouloir(),
                ...creerGroupSieges(10, lettre, 4),
                creerCouloir(),
                ...creerGroupSieges(3, lettre, 14)
            ];
            rangee.forEach(element => ligne.appendChild(element));
            planSalle.appendChild(ligne);
        });
    }

    // Fonction pour créer un siège avec un identifiant et un état donné (libre, occupé, handicap, etc.)
    function creerSiege(id, etat = "libre") {
        const seat = document.createElement("div");
        seat.classList.add("seat");
        seat.dataset.id = id;

        const img = document.createElement("img");

        // Vérification si le siège est déjà sélectionné
        const estSelectionnee = placesSelectionnees.includes(id);

        if (etat === "occupee") {
            img.src = "assets/images/pictos/siege-gris.png";
            seat.classList.add("occupee");
        } else if (etat === "handicap-occupee") {
            img.src = "assets/images/pictos/handicap-blanc.png";
            seat.classList.add("handicap-bg", "handicap-occupee");
        } else {
            seat.setAttribute("tabindex", "0");  // Ajout pour accessibilité clavier
            seat.addEventListener("click", () => toggleSelection(seat, id));
            seat.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleSelection(seat, id);
                }
            });

            // Gestion des sièges adaptés handicapés
            if (etat === "handicap") {
                seat.classList.add("handicap-bg");
                if (estSelectionnee) {
                    seat.classList.add("selectionnee", "handicap-selectionnee");
                    img.src = "assets/images/pictos/handicap-blanc.png";
                } else {
                    img.src = "assets/images/pictos/handicap-blanc.png";
                }
            } else {
                // Gestion des sièges libres ou sélectionnés
                if (estSelectionnee) {
                    seat.classList.add("selectionnee");
                    img.src = "assets/images/pictos/siege-vert.png";
                } else {
                    img.src = "assets/images/pictos/siege-jaune.png";
                }
            }
        }

        seat.appendChild(img);
        return seat;
    }

    // Fonction pour créer un groupe de sièges sur une même rangée, avec début et type d'état spécifié
    function creerGroupSieges(nombreSieges, lettreRangee, numeroDepart, typeEtat = "libre") {
        const seats = [];
        for (let i = 0; i < nombreSieges; i++) {
            const numero = numeroDepart + i;
            const id = `${lettreRangee}${numero}`;
            let etat = typeEtat;

            // Si le siège est dans la liste des places occupées, on change son état
            if (placesOccupees.includes(id)) {
                etat = (typeEtat === "handicap") ? "handicap-occupee" : "occupee";
            }
            seats.push(creerSiege(id, etat));
        }
        return seats;
    }

    // Création d'un élément visuel représentant un couloir
    function creerCouloir() {
        const couloir = document.createElement("div");
        couloir.classList.add("couloir");
        return couloir;
    }

    // Création de plusieurs couloirs (nombre spécifié)
    function creerMultipleCouloirs(nombreCouloirs) {
        return Array.from({ length: nombreCouloirs }, () => creerCouloir());
    }

    // Fonction qui gère la sélection ou désélection d'un siège au clic ou au clavier
    function toggleSelection(seat, id) {
        const img = seat.querySelector("img");

        if (seat.classList.contains("selectionnee")) {
            // Démarquage du siège comme sélectionné
            seat.classList.remove("selectionnee");

            if (seat.classList.contains("handicap-bg")) {
                seat.classList.remove("handicap-selectionnee");
                img.src = "assets/images/pictos/handicap-blanc.png";
            } else {
                img.src = "assets/images/pictos/siege-jaune.png";
            }

            // Suppression de la place de la liste des places sélectionnées
            placesSelectionnees = placesSelectionnees.filter(place => place !== id);
        } else {
            // Limite maximale atteinte : alerte si on essaie d'ajouter plus de dix places
            if (placesSelectionnees.length >= 10) {
                alert("Vous ne pouvez pas sélectionner plus de 10 places.");
                return;
            }

            // Marquage du siège comme sélectionné
            seat.classList.add("selectionnee");

            if (seat.classList.contains("handicap-bg")) {
                seat.classList.add("handicap-selectionnee");
                img.src = "assets/images/pictos/handicap-blanc.png";
            } else {
                img.src = "assets/images/pictos/siege-vert.png";
            }

            // Ajout de la place à la liste des places sélectionnées
            placesSelectionnees.push(id);
        }

        // Mise à jour de l'affichage des places sélectionnées
        updateSelectionInfo();
    }

    // Fonction pour mettre à jour le texte affichant les places sélectionnées
    function updateSelectionInfo() {
        if (placesSelectionnees.length > 0) {
            selectionElement.textContent = `${placesSelectionnees.length} place(s) sélectionnée(s) : ${placesSelectionnees.join(", ")}`;
        } else {
            selectionElement.textContent = "";
        }
    }

    // Gestion du clic sur le bouton de réservation
    document.querySelector(".btn-reserver").addEventListener("click", () => {
        if (placesSelectionnees.length === 0) {
            alert("Veuillez sélectionner au moins une place.");
            return;
        }

        // Sauvegarde des places réservées dans le stockage local
        localStorage.setItem("placesReservees", JSON.stringify(placesSelectionnees));
        // Redirection vers la page des tarifs
        window.location.href = "tarif.html";
    });

    // Génération du plan des places et mise à jour des informations de sélection après chargement
    genererPlan();
    updateSelectionInfo();
});

// Mémorisation de la dernière page visitée pendant une réservation active
window.addEventListener('DOMContentLoaded', () => {
    const reservationEnCours = localStorage.getItem('reservationEnCours') === 'true';
    if (reservationEnCours) {
        localStorage.setItem('dernierePageReservation', window.location.pathname);
    }
});