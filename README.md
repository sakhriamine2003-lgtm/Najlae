# Bouquet pour Najlae

Page cadeau en HTML, CSS et JavaScript (sans framework).

## Fichiers
- `index.html` : structure de la page
- `style.css` : design (thème clair et sombre)
- `script.js` : textes FR/EN, bouton de langue, galerie photos, pétales animés
- `photos/` : mets tes images ici

## Ajouter les photos
1. Copie tes images dans `photos/` (ex. `1.jpg`, `2.jpg`).
2. Dans `script.js`, remplis le tableau `PHOTOS` :
```js
const PHOTOS = [
  { src: "photos/1.jpg", caption: "Marrakech 2024" },
  { src: "photos/2.jpg", caption: "" }
];
```

## Lancer
Ouvre simplement `index.html` dans le navigateur (ou avec Live Server dans VS Code).
Le bouton « Musique d’anniversaire » lance ou arrête une mélodie instrumentale, sans fichier audio externe.

## Modifier les textes
Tous les textes sont dans l'objet `TEXT` en haut de `script.js` (`fr` et `en`).
