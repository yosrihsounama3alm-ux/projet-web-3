"# projet-web-3" 
# Club Robotique Campus
## Projet d'intégration Web – Atelier Développement Web 1

**Année universitaire :** 2026–2027  
**Enseignante :** Mme BEN ABDALLAH FATMA  
**Niveau :** 1ère TC  
**Travail :** En binôme  

**Dépôt GitHub :** [Lien du dépôt GitHub]

---

## 1. Présentation du projet

Ce projet consiste à intégrer une même maquette web représentant le site du **Club Robotique Campus**, en utilisant quatre techniques différentes de mise en page.

L'objectif est de comparer les approches Traditionnelle, Flexbox, CSS Grid et Bootstrap, tout en conservant un rendu visuel similaire sur ordinateur, tablette et mobile.

Ce travail permet également de mettre en pratique HTML5, CSS3, JavaScript et la gestion de versions avec Git et GitHub.

## 2. Les quatre versions réalisées

### V1 – Mise en page traditionnelle
Dossier : `v1-traditionnel/`

Utilisation de :
- Float
- Inline-block
- Position
- Display: table
- Clearfix

Flexbox et CSS Grid ne sont pas utilisés pour la mise en page.

### V2 – Mise en page Flexbox
Dossier : `v2-flexbox/`

Utilisation de :
- display: flex
- justify-content
- align-items
- flex-wrap
- gap
- flex

### V3 – Mise en page CSS Grid
Dossier : `v3-grid/`

Utilisation de :
- grid-template-areas
- grid-template-columns
- grid-template-rows
- repeat()
- minmax()
- auto-fit

### V4 – Mise en page Bootstrap 5
Dossier : `v4-bootstrap/`

Utilisation de :
- Bootstrap 5
- container
- row
- col-*
- Classes utilitaires Bootstrap

## 3. Pages du site

Chaque version contient trois pages principales :

| Page | Description |
|---|---|
| `index.html` | Page d'accueil du club |
| `projects.html` | Présentation des projets robotiques |
| `contact.html` | Formulaire de contact |

Les pages sont liées entre elles grâce à la navigation du site.

## 4. Technologies utilisées

- HTML5 : structure des pages.
- CSS3 : mise en forme et responsive design.
- JavaScript : interactivité et manipulation du DOM.
- JSON : stockage des données des projets.
- Bootstrap 5 : framework CSS de la quatrième version.
- Git : gestion des versions.
- GitHub : hébergement du dépôt et collaboration.
- Visual Studio Code : environnement de développement.

## 5. Fonctionnalités JavaScript

Le projet utilise du JavaScript Vanilla, partagé autant que possible entre les quatre versions.

Les fonctionnalités comprennent notamment :

- Gestion du menu de navigation.
- Recherche et filtrage des projets.
- Validation du formulaire de contact.
- Activation du mode sombre avec mémorisation dans localStorage.
- Chargement des projets depuis un fichier JSON.

## 6. Structure du projet

```text
projet-web-3/
│
├── shared/
│   ├── data/
│   │   └── projects.json
│   ├── images/
│   └── js/
│       └── script.js
│
├── v1-traditionnel/
│   ├── index.html
│   ├── projects.html
│   ├── contact.html
│   └── css/
│       └── style.css
│
├── v2-flexbox/
│   ├── index.html
│   ├── projects.html
│   ├── contact.html
│   └── css/
│       └── style.css
│
├── v3-grid/
│   ├── index.html
│   ├── projects.html
│   ├── contact.html
│   └── css/
│       └── style.css
│
├── v4-bootstrap/
│   ├── index.html
│   ├── projects.html
│   └── contact.html
│
├── README.md
├── .gitignore
└── bush.bat
```

## 7. Installation et lancement

### Prérequis
- Un navigateur web moderne.
- Visual Studio Code.
- L'extension Live Server.

### Étapes

1. Cloner le dépôt GitHub :

```bash
git clone URL_DU_DEPOT
```

2. Ouvrir le dossier `projet-web-3` dans Visual Studio Code.

3. Choisir la version à exécuter :
   - `v1-traditionnel`
   - `v2-flexbox`
   - `v3-grid`
   - `v4-bootstrap`

4. Ouvrir le fichier `index.html` correspondant.

5. Cliquer sur **Open with Live Server**.

## 8. Gestion du projet avec Git et GitHub

Le projet utilise plusieurs branches pour organiser le développement :

- `main` : branche principale et stable.
- `dev` : branche d'intégration.
- `feature/*` : développement de nouvelles fonctionnalités.
- `fix/*` : correction des problèmes.

Les modifications sont enregistrées avec des commits ayant des messages explicites.

Les Pull Requests permettent de proposer et de vérifier les modifications avant leur fusion dans `dev`.

### Tags utilisés

- `v1.0-traditionnel`
- `v2.0-flexbox`
- `v3.0-grid`
- `v4.0-bootstrap`
- `v1.0.0` : version finale du projet.

## 9. Répartition des tâches

| Membre | Tâches réalisées |
|---|---|
| Membre 1 : [Nom et prénom] | [Préciser les tâches réellement réalisées] |
| Membre 2 : [Nom et prénom] | [Préciser les tâches réellement réalisées] |

Les deux membres participent au développement, aux tests, à la gestion Git et à la vérification du projet.

## 10. Conclusion

Ce projet permet de comprendre les différences entre plusieurs techniques de mise en page web.

Chaque approche possède ses avantages et ses limites en matière de lisibilité, de maintenabilité, de difficulté et de responsive design.

La comparaison des quatre versions permet de mieux choisir la technique adaptée selon les besoins d'un projet web.