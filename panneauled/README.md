# Panneau LED — Web App iOS d'affichage géant

Application web (PWA) conçue pour iPhone permettant d'afficher un texte géant en **plein écran paysage** (façon panneau LED / banderole lumineuse).

## Fonctionnalités

- **Texte personnalisable** : saisie libre avec emojis, messages rapides prédéfinis et historique des messages récents.
- **Format & rendu** :
  - Mode **Défilement** fluide (60/120 Hz) ou **Fixe géant** (ajustement automatique à la largeur).
  - Rendus **Matrice LED**, **Néon** ou **Lisse**.
  - 4 polices (**Gras**, **LED**, **Arrondi**, **Élégant**), taille réglable (`45%` à `96%`), **MAJUSCULES**, **Clignotant**, **Miroir** (idéal pour pare-brise) et sens de défilement (`← Gauche` / `→ Droite`).
- **Couleurs** : palettes néon/OLED optimisées + sélecteurs personnalisés texte/fond + bouton d'inversion rapide.
- **Vitesse** : réglage précis de `1` à `10` + raccourcis (`Lent`, `Normal`, `Rapide`, `Turbo`).
- **Plein écran paysage intelligent** :
  - Bascule automatiquement en affichage paysage plein écran même si l'iPhone est tenu verticalement (option **Forcer le mode paysage**), ou s'adapte à la rotation physique de l'appareil.
  - Empêche la mise en veille de l'écran pendant l'affichage (`Wake Lock API`).
  - Touchez l'écran pendant l'affichage pour faire apparaître les contrôles rapides (Pause/Lecture, Vitesse −/+, Miroir, Rotation, Quitter).

## Tester sur Mac et sur iPhone (Wi-Fi local)

1. Lancez un serveur HTTP local dans ce dossier :
   ```bash
   python3 -m http.server 8080
   ```
2. Sur Mac, ouvrez `http://localhost:8080`.
3. Sur iPhone (connecté au même Wi-Fi), ouvrez Safari et accédez à `http://<IP_DE_VOTRE_MAC>:8080`.

> **Astuce iOS (mode App plein écran sans barre Safari)** :
> Dans Safari sur iPhone, touchez l'icône **Partager** puis **« Sur l'écran d'accueil »**. L'application s'ouvrira ensuite comme une app native sans barre d'adresse et fonctionnera aussi hors connexion (via Service Worker).
> *(Note : pour que le Service Worker hors-ligne s'active sur iPhone, hébergez les fichiers en HTTPS, par exemple sur GitHub Pages, Netlify, Cloudflare Pages ou Vercel.)*
