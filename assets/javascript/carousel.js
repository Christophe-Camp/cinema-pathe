// Tableau contenant les noms des fichiers images à afficher dans le carrousel
const imagesCarrousel = [
  'nobody_deux.jpg',
  'karate_kid.webp',
  'weapons.webp',
  'wishy.jpg',
  'yatilunflic.png'
];

// Création d'un élément <div> qui servira de conteneur pour le carrousel
const carousel = document.createElement('div');
carousel.classList.add('carousel'); // Ajout de la classe CSS 'carousel' pour le style

// Ajout du carrousel au début du <body> du document HTML
document.body.prepend(carousel); // Tu peux modifier l'emplacement selon ta structure HTML

// Parcourir le tableau des images pour créer dynamiquement chaque <img>
imagesCarrousel.forEach((image, index) => {
  const img = document.createElement('img'); // Création d'une balise <img>
  img.src = `/assets/images/films_en_vedette/${image}`; // Définition du chemin de l'image
  // Génération automatique du texte alternatif (alt) en retirant l'extension et en remplaçant les underscores par des espaces
  img.alt = image.replace(/\.\w+$/, '').replace(/_/g, ' ');
  // Ajouter la classe 'active' à la première image pour qu'elle soit visible au départ
  if (index === 0) img.classList.add('active');
  // Ajouter l'image au conteneur carrousel
  carousel.appendChild(img);
});

// Sélectionner toutes les images du carrousel pour les manipuler ensuite
const allImages = carousel.querySelectorAll('img');
let current = 0; // Index de l'image actuellement affichée

// Fonction pour changer l'image affichée dans le carrousel
function changeImage() {
  allImages[current].classList.remove('active'); // Cacher l'image actuellement visible
  // Passer à l'image suivante (et revenir à la première si on est à la fin)
  current = (current + 1) % allImages.length;
  allImages[current].classList.add('active'); // Afficher la nouvelle image
}

// Lancer la fonction changeImage toutes les 5 secondes (5000 millisecondes)
setInterval(changeImage, 5000);