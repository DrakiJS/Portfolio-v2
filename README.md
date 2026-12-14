# Portfolio de Gabriel Delysse

Site statique autonome en HTML, CSS et JavaScript. Ouvrir `index.html` dans un navigateur. Aucun build, package ou service distant n’est nécessaire. Les illustrations SVG et le CV sont inclus dans `assets/`.

## Contenu

Présentation, projets Aurora Backend et Aurora Launcher avec fiches détaillées et galeries, stages, compétences, formation, veille technologique, dossier E5 et contact. L’illustration Aurora est une création graphique. Les quatre images de galerie sont des emplacements réservés, à remplacer par de vraies captures.

## Interactions

Navigation mobile avec fermeture par Échap, repère de section active, progression de lecture, thèmes clair et sombre mémorisés localement, copie de l’adresse e-mail, téléchargement du CV et fiches dépliables. Le contenu reste visible sans JavaScript. Les animations respectent les préférences de mouvement réduit.

## Modifier

- `index.html` : texte, liens et rubriques.
- `config.js` : lien Pearltrees.
- `css/base.css` : couleurs, typographie et styles communs.
- `css/navigation.css` : en-tête et menu.
- `css/hero.css` : présentation et carte de profil.
- `css/projects.css` : projet principal et fiches détaillées.
- `css/parcours.css` : expériences, compétences et formation.
- `css/contact.css` : contact et pied de page.
- `css/portfolio.css` : launcher, galeries, veille et documents E5.
- `css/responsive.css` : adaptations générales aux écrans.
- `css/print.css` : impression.
- `script.js` : comportements interactifs.
- `assets/cv-gabriel-delysse.pdf` : CV à remplacer lors de sa prochaine mise à jour.

Les liens e-mail ouvrent l’application de messagerie. Aucun formulaire n’envoie de données et aucun outil de suivi n’est intégré. Le site n’a pas été mis en ligne.

## Vérifications

Syntaxe JavaScript, ancres internes, présence des fichiers et structure SVG vérifiées. Rendu contrôlé dans le navigateur sur ordinateur et aux largeurs 390 et 320 pixels. Fiche Aurora, changement de thème et ouverture/fermeture du menu mobile contrôlés ; aucune erreur de console observée.

## Ajouter les captures

Remplacer les fichiers PNG dans `assets/captures/`, en conservant leurs noms :

- `backend-01.png` : comptes, profils et services.
- `backend-02.png` : architecture et fonctionnement.
- `launcher-01.png` : accueil et bibliothèque de versions.
- `launcher-02.png` : compte et progression.

Les images s’affichent automatiquement et peuvent être agrandies au clic. Format conseillé : 1440 × 900 pixels ; les autres dimensions restent acceptées. Pour utiliser un autre nom ou format, modifier `src` et `data-capture` dans `index.html`, ainsi que les légendes si nécessaire. Éviter les secrets, jetons et données personnelles dans les captures.

## Renseigner Pearltrees

La collection `Gabriel7800006` est configurée et intégrée dans la rubrique Veille. Le bouton permet aussi de l’ouvrir directement dans Pearltrees. L’affichage intégré se charge à l’approche de la rubrique.

Dans `config.js`, `pearltreesUrl` contient l’adresse publique et `pearltreesEmbedUrl` l’adresse `src` de l’iframe fournie par Pearltrees. Ces deux valeurs sont des URL, sans balises HTML. Si tu changes de collection, mets à jour ces adresses ainsi que le lien de secours et le nom affiché dans `index.html`.

## Tableau E5

Les versions PDF et Excel modifiable sont dans `assets/documents/` et accessibles depuis la rubrique E5. Session : 2027 ; option : SLAM ; première année : 2025–2026 ; seconde année en cours : 2026–2027. Un seul stage a été effectué chez HN Services, en première année. Aucun stage de deuxième année n’a encore été effectué.

Les croix correspondent aux compétences documentées par les réalisations. Une case vide signifie « non retenue ou à justifier ». Le tableau conserve l’état établi lors de sa préparation : captures et contenu de veille à justifier. L’intégration du lien Pearltrees seule ne modifie pas les croix. La seconde page du PDF explique les choix de remplissage.

À compléter : numéro de candidat, dates exactes et justificatifs détaillés du stage HN Services. Les croix du stage restent à renseigner après validation des compétences. URL du portfolio : https://drakijs.github.io/Portfolio-v2/. Toute correction dans Excel doit aussi être reportée dans le PDF.
