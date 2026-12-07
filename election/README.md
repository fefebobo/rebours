# Boussole Politique — Présidentielle 2027

Application web 100 % statique protégée par mot de passe proposant un questionnaire QCM de **20 questions** (5 options chacune) sur les grands thèmes de la campagne présidentielle française de 2027, avec **permalink de partage** des résultats.

## Fonctionnalités

- **Protection par mot de passe**, vérifiée par hachage SHA-256 côté client avec maintien de session (`sessionStorage`) et bouton de verrouillage.
- **20 questions politiques au format QCM à 5 options** couvrant retraites, pouvoir d'achat, travail, fiscalité, dette, réindustrialisation, énergie/nucléaire, agriculture, logement, immigration, modèle social, sécurité/justice, éducation, santé, institutions, vote, Union européenne, défense, territoires et numérique.
- **Modèle multi-dimensionnel à 6 axes** comparant les réponses aux orientations publiques documentées (fin 2026) de 10 personnalités politiques déclarées ou pressenties.
- **Graphique radar SVG interactif** permettant de visualiser le profil du candidat le plus proche et de comparer avec n'importe quel autre profil.
- **Permalink de partage (`?r=v1-...`)** encodant de manière compacte et vérifiée (checksum) les 20 réponses. L'accès au résultat partagé reste protégé par le mot de passe.

## Déploiement sur GitHub Pages

Les fichiers nécessaires pour héberger l'application sur GitHub Pages sont :
- `index.html`
- `styles.css`
- `data.js`
- `app.js`
- `.nojekyll`
- `.github/workflows/pages.yml` (déploiement automatique via GitHub Actions)

### Étapes rapides
1. Créez un dépôt sur GitHub (par exemple `presidentielle-2027`).
2. Poussez les fichiers sur la branche `main`.
3. Dans **Settings → Pages → Source**, sélectionnez **GitHub Actions** (ou **Deploy from a branch** sur `main` / `/ (root)`).

> **Note de sécurité importante :** Comme GitHub Pages sert uniquement des fichiers statiques publics, la vérification du mot de passe s'effectue côté navigateur (via empreinte SHA-256). Cela protège l'accès interface contre les visiteurs sans mot de passe, mais le code source public du dépôt reste lisible si le dépôt GitHub est public (utilisez un dépôt privé si vous souhaitez masquer le code source, tout en sachant que GitHub Pages public reste accessible côté client).

## Lancement en local

```bash
chmod +x start_web.sh
./start_web.sh
```

Ou directement avec Python 3 :

```bash
python3 server.py
```
