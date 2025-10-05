# Guide d'Uniformisation - Application Métier

## 📋 Table des matières
1. [Introduction](#introduction)
2. [Structure des fichiers](#structure-des-fichiers)
3. [Système de couleurs](#système-de-couleurs)
4. [Composants CSS](#composants-css)
5. [Fonctions JavaScript](#fonctions-javascript)
6. [Guide d'utilisation](#guide-dutilisation)
7. [Exemples pratiques](#exemples-pratiques)

---

## Introduction

Ce guide présente le nouveau système unifié mis en place pour l'application. Il centralise tous les styles, couleurs et composants réutilisables pour garantir une cohérence visuelle et fonctionnelle à travers toute l'application.

### Avantages du système unifié :
- ✅ **Cohérence visuelle** : Tous les composants partagent la même charte graphique
- ✅ **Maintenance facilitée** : Un seul fichier à modifier pour changer un style
- ✅ **Performance** : CSS et JS optimisés et minifiés
- ✅ **Réutilisabilité** : Composants prêts à l'emploi
- ✅ **Responsive** : Adapté automatiquement aux mobiles et tablettes

---

## Structure des fichiers

### Nouveaux fichiers créés :

```
/assets/
  /css/
    app-common.css       ← Styles globaux unifiés (NOUVEAU)
    style.css            ← Template NiceAdmin original
    style2.css           ← Styles existants
    ...
  /js/
    app-common.js        ← Fonctions et composants JS (NOUVEAU)
    main.js              ← Script principal existant
```

### Ordre d'importation (IMPORTANT) :

Dans chaque page HTML, importez les fichiers dans cet ordre :

```html
<head>
  <!-- Vendor CSS -->
  <link href="./assets/vendor/bootstrap/css/bootstrap.min.css" rel="stylesheet">

  <!-- Application CSS - ORDRE IMPORTANT -->
  <link href="assets/css/app-common.css" rel="stylesheet">
  <link href="assets/css/style.css" rel="stylesheet">
  <!-- Vos autres styles CSS -->
</head>

<body>
  <!-- Votre contenu -->

  <!-- Vendor JS -->
  <script src="./assets/vendor/bootstrap/js/bootstrap.bundle.min.js"></script>

  <!-- Application JS - ORDRE IMPORTANT -->
  <script src="./assets/js/app-common.js"></script>
  <script src="./assets/js/main.js"></script>
</body>
```

---

## Système de couleurs

### Variables CSS disponibles :

Le fichier `app-common.css` définit toutes les couleurs via des variables CSS :

```css
:root {
  /* Couleurs principales */
  --primary-color: #007bff;
  --primary-dark: #0056b3;
  --primary-light: #e3f2fd;

  --success-color: #28a745;
  --danger-color: #dc3545;
  --warning-color: #ffc107;
  --info-color: #17a2b8;

  /* Échelle de gris */
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  ...
  --gray-900: #111827;
}
```

### Utilisation :

```css
/* Dans vos styles personnalisés */
.mon-element {
  background-color: var(--primary-color);
  color: var(--gray-700);
}
```

---

## Composants CSS

### 1. Boutons uniformisés

**Classes disponibles :**

```html
<!-- Bouton principal -->
<button class="app-btn app-btn-primary">
  Action principale
</button>

<!-- Bouton secondaire -->
<button class="app-btn app-btn-secondary">
  Annuler
</button>

<!-- Variantes -->
<button class="app-btn app-btn-success">Valider</button>
<button class="app-btn app-btn-danger">Supprimer</button>
<button class="app-btn app-btn-warning">Attention</button>
<button class="app-btn app-btn-info">Information</button>

<!-- Tailles -->
<button class="app-btn app-btn-primary app-btn-sm">Petit</button>
<button class="app-btn app-btn-primary">Normal</button>
<button class="app-btn app-btn-primary app-btn-lg">Grand</button>
```

**Boutons avec icônes :**

```html
<button class="app-btn app-btn-primary">
  <i class="bi bi-plus-circle"></i>
  Nouveau
</button>
```

### 2. Cartes uniformisées

```html
<div class="app-card">
  <div class="app-card-header">
    <h3 class="app-card-title">
      <i class="bi bi-star"></i>
      Titre de la carte
    </h3>
    <div>
      <button class="app-btn app-btn-sm app-btn-secondary">Action</button>
    </div>
  </div>
  <div class="app-card-body">
    Contenu de la carte...
  </div>
</div>
```

### 3. Formulaires uniformisés

```html
<form>
  <div class="app-form-group">
    <label class="app-form-label">Nom complet *</label>
    <input type="text" class="app-form-input" placeholder="Entrez votre nom" required>
    <small class="app-form-help">Ce champ est obligatoire</small>
  </div>

  <div class="app-form-group">
    <label class="app-form-label">Description</label>
    <textarea class="app-form-textarea" placeholder="Décrivez..."></textarea>
  </div>

  <div class="app-form-group">
    <label class="app-form-label">Catégorie</label>
    <select class="app-form-select">
      <option>Option 1</option>
      <option>Option 2</option>
    </select>
  </div>

  <button type="submit" class="app-btn app-btn-primary">Envoyer</button>
</form>
```

### 4. Badges et tags

```html
<!-- Badge par défaut -->
<span class="app-badge">Normal</span>

<!-- Variantes colorées -->
<span class="app-badge app-badge-primary">Primaire</span>
<span class="app-badge app-badge-success">Succès</span>
<span class="app-badge app-badge-danger">Danger</span>
<span class="app-badge app-badge-warning">Attention</span>
<span class="app-badge app-badge-info">Info</span>
```

### 5. Alertes

```html
<!-- Alerte de succès -->
<div class="app-alert app-alert-success">
  ✅ Opération réussie !
</div>

<!-- Alerte d'erreur -->
<div class="app-alert app-alert-danger">
  ❌ Une erreur s'est produite
</div>

<!-- Alerte d'avertissement -->
<div class="app-alert app-alert-warning">
  ⚠️ Attention à cette action
</div>

<!-- Alerte d'information -->
<div class="app-alert app-alert-info">
  ℹ️ Information importante
</div>
```

### 6. Tables uniformisées

```html
<div class="app-table-container">
  <table class="app-table">
    <thead>
      <tr>
        <th>Nom</th>
        <th>Email</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Jean Dupont</td>
        <td>jean@example.com</td>
        <td>
          <button class="app-btn app-btn-sm app-btn-info">Voir</button>
          <button class="app-btn app-btn-sm app-btn-danger">Supprimer</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Fonctions JavaScript

### 1. Stockage local (AppStorage)

```javascript
// Sauvegarder une valeur
App.Storage.set('utilisateur', { nom: 'Jean', role: 'Admin' });

// Récupérer une valeur
const utilisateur = App.Storage.get('utilisateur');

// Supprimer une valeur
App.Storage.remove('utilisateur');

// Tout effacer
App.Storage.clear();
```

### 2. Utilitaires (AppUtils)

```javascript
// Formater une date
const dateFormatee = App.Utils.formatDate(new Date());
// Résultat : "04/10/2025"

const dateTimeFormatee = App.Utils.formatDateTime(new Date());
// Résultat : "04/10/2025 14:30"

// Tronquer un texte
const texte = App.Utils.truncateText("Un texte très long...", 20);
// Résultat : "Un texte très lon..."

// Générer un ID unique
const id = App.Utils.generateId();

// Normaliser pour recherche
const normalise = App.Utils.normalizeString("Éléphant");
// Résultat : "elephant"

// Copier dans le presse-papiers
await App.Utils.copyToClipboard("Texte à copier");
```

### 3. Notifications (AppNotifications)

```javascript
// Notification de succès
App.Notifications.success('Sauvegarde réussie !');

// Notification d'erreur
App.Notifications.error('Une erreur est survenue');

// Notification d'avertissement
App.Notifications.warning('Attention aux modifications');

// Notification d'information
App.Notifications.info('Nouvelle fonctionnalité disponible');

// Notification personnalisée
App.Notifications.show('Message personnalisé', 'info', 5000);
```

### 4. Formulaires (AppForms)

```javascript
const form = document.querySelector('#mon-formulaire');

// Valider le formulaire
if (App.Forms.validate(form)) {
  console.log('Formulaire valide !');
}

// Sérialiser en objet
const data = App.Forms.serialize(form);
console.log(data); // { nom: "Jean", email: "jean@example.com" }

// Réinitialiser le formulaire
App.Forms.reset(form);

// Afficher une erreur sur un champ
const input = document.querySelector('#email');
App.Forms.showError(input, 'Email invalide');

// Effacer l'erreur
App.Forms.clearError(input);
```

### 5. Modales (AppModal)

```javascript
// Ouvrir une modale existante
App.Modal.open('monModalId');

// Fermer une modale
App.Modal.close('monModalId');

// Modale de confirmation
App.Modal.confirm(
  'Confirmer la suppression',
  'Êtes-vous sûr de vouloir supprimer cet élément ?',
  () => {
    // Action si confirmé
    console.log('Supprimé !');
  },
  () => {
    // Action si annulé (optionnel)
    console.log('Annulé');
  }
);
```

### 6. Thème (AppTheme)

```javascript
// Basculer entre clair/sombre
App.Theme.toggle();

// Définir un thème spécifique
App.Theme.setTheme('dark'); // ou 'light'

// Obtenir le thème actuel
const themeActuel = App.Theme.getCurrentTheme();
```

---

## Guide d'utilisation

### Pour créer une nouvelle page :

1. **Copier la structure de base** depuis `index.html`

2. **Importer les CSS dans l'ordre** :
```html
<link href="assets/css/app-common.css" rel="stylesheet">
<link href="assets/css/style.css" rel="stylesheet">
```

3. **Importer les JS dans l'ordre** :
```html
<script src="./assets/js/app-common.js"></script>
<script src="./assets/js/main.js"></script>
```

4. **Utiliser les composants** :
```html
<div class="app-card">
  <div class="app-card-header">
    <h3 class="app-card-title">Ma nouvelle page</h3>
  </div>
  <div class="app-card-body">
    <button class="app-btn app-btn-primary">Action</button>
  </div>
</div>
```

### Classes utilitaires disponibles :

```html
<!-- Marges -->
<div class="app-mt-lg app-mb-md">Contenu avec marges</div>

<!-- Padding -->
<div class="app-pt-xl app-pb-lg">Contenu avec padding</div>

<!-- Flexbox -->
<div class="app-flex app-items-center app-justify-between">
  <span>Gauche</span>
  <span>Droite</span>
</div>

<!-- Gaps -->
<div class="app-flex app-gap-md">
  <button>Bouton 1</button>
  <button>Bouton 2</button>
</div>

<!-- Alignement texte -->
<p class="app-text-center">Texte centré</p>
<p class="app-text-right">Texte à droite</p>

<!-- Animations -->
<div class="app-fade-in">Animation de fondu</div>
<div class="app-slide-in">Animation de glissement</div>
```

---

## Exemples pratiques

### Exemple 1 : Formulaire de création

```html
<div class="app-card">
  <div class="app-card-header">
    <h3 class="app-card-title">
      <i class="bi bi-plus-circle"></i>
      Nouvelle fiche
    </h3>
  </div>
  <div class="app-card-body">
    <form id="nouvelle-fiche">
      <div class="app-form-group">
        <label class="app-form-label">Titre *</label>
        <input type="text" class="app-form-input" name="titre" required>
      </div>

      <div class="app-form-group">
        <label class="app-form-label">Description</label>
        <textarea class="app-form-textarea" name="description"></textarea>
      </div>

      <div class="app-flex app-gap-md app-mt-lg">
        <button type="submit" class="app-btn app-btn-primary">
          <i class="bi bi-save"></i>
          Enregistrer
        </button>
        <button type="button" class="app-btn app-btn-secondary">
          Annuler
        </button>
      </div>
    </form>
  </div>
</div>

<script>
document.getElementById('nouvelle-fiche').addEventListener('submit', (e) => {
  e.preventDefault();

  if (App.Forms.validate(e.target)) {
    const data = App.Forms.serialize(e.target);
    App.Storage.set('fiche_' + App.Utils.generateId(), data);
    App.Notifications.success('Fiche créée avec succès !');
    App.Forms.reset(e.target);
  }
});
</script>
```

### Exemple 2 : Liste avec filtres

```html
<div class="app-card">
  <div class="app-card-header">
    <h3 class="app-card-title">
      <i class="bi bi-list"></i>
      Liste des documents
    </h3>
    <div class="app-flex app-gap-sm">
      <span class="app-badge app-badge-primary">12 documents</span>
      <button class="app-btn app-btn-sm app-btn-primary">
        <i class="bi bi-plus"></i>
        Ajouter
      </button>
    </div>
  </div>
  <div class="app-card-body">
    <!-- Barre de recherche -->
    <div class="app-form-group">
      <input type="text" class="app-form-input" placeholder="Rechercher...">
    </div>

    <!-- Table -->
    <div class="app-table-container">
      <table class="app-table">
        <thead>
          <tr>
            <th>Document</th>
            <th>Date</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rapport Q1 2025</td>
            <td>04/10/2025</td>
            <td><span class="app-badge app-badge-success">Validé</span></td>
            <td>
              <button class="app-btn app-btn-sm app-btn-info">Voir</button>
              <button class="app-btn app-btn-sm app-btn-danger">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

### Exemple 3 : Tableau de bord avec statistiques

```html
<div class="app-container">
  <h1 class="app-mb-xl">Tableau de bord</h1>

  <!-- Cartes de statistiques -->
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--spacing-lg);">

    <div class="app-card">
      <div class="app-card-body app-text-center">
        <div style="font-size: 3rem; color: var(--primary-color);">
          <i class="bi bi-file-earmark-text"></i>
        </div>
        <h3 style="margin: var(--spacing-md) 0;">124</h3>
        <p style="color: var(--gray-600); margin: 0;">Documents</p>
      </div>
    </div>

    <div class="app-card">
      <div class="app-card-body app-text-center">
        <div style="font-size: 3rem; color: var(--success-color);">
          <i class="bi bi-check-circle"></i>
        </div>
        <h3 style="margin: var(--spacing-md) 0;">89</h3>
        <p style="color: var(--gray-600); margin: 0;">Validés</p>
      </div>
    </div>

    <div class="app-card">
      <div class="app-card-body app-text-center">
        <div style="font-size: 3rem; color: var(--warning-color);">
          <i class="bi bi-clock"></i>
        </div>
        <h3 style="margin: var(--spacing-md) 0;">35</h3>
        <p style="color: var(--gray-600); margin: 0;">En attente</p>
      </div>
    </div>

  </div>
</div>
```

---

## Personnalisation

### Modifier les couleurs de l'application

Éditez le fichier `assets/css/app-common.css` et modifiez les variables :

```css
:root {
  --primary-color: #007bff;  /* Changez cette valeur */
  --primary-dark: #0056b3;   /* Changez cette valeur */
  /* etc... */
}
```

### Ajouter vos propres composants

Créez un fichier `assets/css/custom.css` et importez-le **après** `app-common.css` :

```html
<link href="assets/css/app-common.css" rel="stylesheet">
<link href="assets/css/custom.css" rel="stylesheet">
```

---

## Support et contribution

Pour toute question ou suggestion d'amélioration, consultez le fichier README.md du projet.

**Version du guide :** 1.0.0
**Dernière mise à jour :** Octobre 2025
