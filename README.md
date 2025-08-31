🎬 Projet de Réservation de Places de Cinéma
Une application web interactive permettant aux utilisateurs de sélectionner un film, choisir leurs places, sélectionner leurs billets, ajouter des snacks et finaliser leur réservation avec génération de ticket et QR code.

📁 Structure du projet
.
├── index.html
├── place.html
├── tarif.html
├── snack.html
├── paiement.html
├── assets/
│   ├── images/
│   │   ├── films/
│   │   ├── pictos/
│   │   └── snacks/
│   └── css/
├── js/
│   ├── main.js
│   ├── places.js
│   ├── tarifs.js
│   ├── snacks.js
│   └── paiement.js
├── films.json
├── snack.json
└── README.md

🚀 Fonctionnalités
🎥 Choix du Film
Affichage de la liste des films disponibles à partir d’un fichier JSON (films.json).
Filtres disponibles : genre, format (IMAX, 4K, 4D), langue (VF, VOST).
Sélection d’un horaire disponible.

🪑 Sélection des Places
Affichage du plan de salle.
Sélection d’un nombre de places.
Vérification des disponibilités (prise en compte des places déjà réservées).

🎟️ Choix des Tarifs
Sélection de tarifs disponibles : ex. matin, -14 ans, etc.
Attribution des tarifs au nombre de places sélectionnées.

🍿 Choix des Snacks
Interface de sélection interactive (quantité +/−).
Chargement des snacks depuis snack.json.

💳 Paiement / Récapitulatif
Affichage du ticket virtuel (film, horaires, salle, places, tarifs, snacks).
Calcul du total à payer.
Génération d’un QR code unique à afficher lors de l’entrée en salle.

🛠️ Technologies utilisées
HTML5 / CSS3 – Structure et styles de l'application.
JavaScript Vanilla (ES6+) – Logique interactive.
LocalStorage – Persistance des données entre les étapes.
QRCode.js – Génération du QR Code à la fin.

📦 Installation
✅ Prérequis

Navigateur web moderne (Chrome, Firefox, Safari…)
Serveur local recommandé (ex: Live Server, XAMPP, http-server...)

📥 Étapes
Clone ce dépôt :
git clone https://github.com/ton-utilisateur/projet-cinema.git
Ouvre le projet dans un éditeur de code (VS Code, etc.)
Lance un serveur local (exemple avec VS Code + Live Server).
Ouvre index.html dans ton navigateur.

🧪 Données utilisées
🎞️ films.json
Contient la liste des films, leurs genres, horaires, formats, langues et badges (nouveauté, mention spéciale, etc.)

🍬 snack.json
Liste des snacks disponibles, classés par catégorie.

🔒 Gestion du LocalStorage
Clé	Contenu
filmSelectionne	Titre, horaire, langue, image, salle, etc.
placesReservees	Liste des places choisies
tarifsSelectionnes	Tarifs sélectionnés et quantités
panierSnacks	Liste des snacks avec quantité
reservationEnCours	Booléen indiquant qu'une réservation est active
dernierePageReservation	Mémorise la dernière page visitée

🔁 Navigation
index.html → Choix du film
place.html → Choix des places
tarif.html → Sélection des tarifs
snack.html → Choix des snacks
paiement.html → Résumé + QR code

📌 Bonnes pratiques
Utilisation d’événements DOMContentLoaded pour s'assurer du chargement du DOM.
Vérifications et validations à chaque étape (nombre de places vs tarifs, etc.).
Encapsulation des données dans LocalStorage pour fluidité multi-page.

🧹 Nettoyage / Réinitialisation
Le bouton "Retour à l'accueil" vide toutes les données du localStorage afin de recommencer une réservation propre.

📷 Aperçu (Screenshots)
(Ajoute ici des captures d’écran si tu veux montrer les étapes visuellement)

🙋‍♂️ Contribuer
Fork le repo
Crée une branche (git checkout -b ma-feature)
Commits tes modifications (git commit -am 'Ajout feature')
Push sur ta branche (git push origin ma-feature)
Ouvre une Pull Request

📄 Licence
Projet libre de droit à but pédagogique / personnel.
Créé par Christophe Campidelli — 2025.