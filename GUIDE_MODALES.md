# Guide des Modales Améliorées
## Gestionnaire de Matériel v2.0

---

## 📋 Vue d'ensemble

Le système de modales amélioré apporte une expérience utilisateur moderne et ergonomique au gestionnaire de matériel avec :

- ✅ **4 types de modales** professionnelles
- ✅ **Animations fluides** et transitions
- ✅ **Navigation avancée** entre les lignes
- ✅ **Édition inline** avec sauvegarde
- ✅ **Statistiques et graphiques** interactifs
- ✅ **Comparaison de lignes** côte à côte
- ✅ **Interface épurée** et focalisée
- ✅ **Responsive** complet (mobile/tablette/desktop)

---

## 🎨 Types de modales disponibles

### 1. **Modale de Visualisation Détaillée**

**Déclencheur :** Bouton 👁️ (œil) dans la colonne Actions

**Fonctionnalités :**
- Affichage structuré de tous les champs
- Navigation Précédent/Suivant entre les lignes
- Bouton "Modifier" pour basculer en mode édition
- Indicateur visuel pour les champs vides
- Compteur de position (Ligne X / Total)

**Raccourcis clavier :**
- `Echap` : Fermer la modale

**Code d'utilisation :**
```javascript
materialManager.viewDetails(rowIndex);
```

**Exemple de contenu :**
```
┌─────────────────────────────────────────┐
│ 👁️ Détails de la ligne 5              × │
│ Ligne 5 sur 150                          │
├─────────────────────────────────────────┤
│ Ligne 5 / 150    [◀ Précédent] [Suivant ▶] │
├─────────────────────────────────────────┤
│ 🏷️ Nom du matériel                      │
│ Ordinateur Portable                      │
│                                          │
│ 🏷️ Quantité                             │
│ 15                                       │
│                                          │
│ 🏷️ Prix unitaire                        │
│ 1200€                                    │
├─────────────────────────────────────────┤
│         [❌ Fermer] [✏️ Modifier]        │
└─────────────────────────────────────────┘
```

---

### 2. **Modale d'Édition**

**Déclencheur :** Bouton ✏️ (crayon) dans la colonne Actions

**Fonctionnalités :**
- Tous les champs en mode édition
- Indicateur visuel des champs modifiés (fond jaune)
- Avertissement avant modification
- Sauvegarde automatique dans localStorage
- Validation avant fermeture

**Alerte de sécurité :**
> ⚠️ **Attention :** Les champs modifiés apparaîtront en jaune. N'oubliez pas de sauvegarder vos modifications.

**Code d'utilisation :**
```javascript
materialManager.editRow(rowIndex);
```

**Gestion des modifications :**
```javascript
// Les modifications sont automatiquement détectées
input.onchange = () => {
  input.classList.add('modified'); // Ajoute le fond jaune
}

// Sauvegarde
matModalSaveEdit(index) {
  // Collecte toutes les valeurs modifiées
  // Met à jour le dataset
  // Sauvegarde dans localStorage
  // Affiche notification de succès
}
```

**Exemple de contenu :**
```
┌─────────────────────────────────────────┐
│ ✏️ Modifier la ligne 5                 × │
├─────────────────────────────────────────┤
│ ⚠️ Les champs modifiés en jaune         │
├─────────────────────────────────────────┤
│ Nom: [Ordinateur Portable___________]   │
│ Qté: [15_____________________________]  │ ← Modifié (fond jaune)
│ Prix:[1200€__________________________]  │
├─────────────────────────────────────────┤
│ [❌ Annuler]        [✅ Sauvegarder]     │
└─────────────────────────────────────────┘
```

---

### 3. **Modale de Statistiques**

**Déclencheur :** Bouton "📊 Statistiques" dans la sidebar

**Fonctionnalités :**
- Vue d'ensemble : Total lignes, colonnes, cellules, vides
- Statistiques par colonne (valeurs uniques, vides)
- Graphique en barres empilées (Chart.js)
- Export du rapport (prochaine version)

**Métriques calculées :**
- **Total lignes** : Nombre de lignes dans le dataset
- **Total colonnes** : Nombre de colonnes visibles
- **Cellules totales** : lignes × colonnes
- **Cellules vides** : Cellules sans valeur
- **Valeurs uniques** : Par colonne (dédupliquées)

**Code d'utilisation :**
```javascript
materialManager.showStatistics();
```

**Calcul des statistiques :**
```javascript
calculateStats(data, columns) {
  return {
    totalCells: data.length * columns.length,
    emptyCells: 0,
    [column]: {
      unique: new Set(values).size,
      empty: emptyCount
    }
  };
}
```

**Graphique Chart.js :**
```javascript
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: columns,
    datasets: [
      {
        label: 'Cellules remplies',
        data: filledValues,
        backgroundColor: 'rgba(40, 167, 69, 0.7)'
      },
      {
        label: 'Cellules vides',
        data: emptyValues,
        backgroundColor: 'rgba(220, 53, 69, 0.7)'
      }
    ]
  },
  options: {
    responsive: true,
    scales: { y: { stacked: true }, x: { stacked: true } }
  }
});
```

**Exemple de contenu :**
```
┌─────────────────────────────────────────┐
│ 📊 Statistiques des données           × │
│ Analyse de 150 lignes et 12 colonnes    │
├─────────────────────────────────────────┤
│ Vue d'ensemble:                          │
│ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐        │
│ │ 150 │ │  12 │ │1800 │ │ 45  │        │
│ │Lignes│ │Cols │ │Cell.│ │Vides│        │
│ └─────┘ └─────┘ └─────┘ └─────┘        │
│                                          │
│ Statistiques par colonne:                │
│ ┌──────────┐ ┌──────────┐              │
│ │ Nom      │ │ Quantité │              │
│ │ Uniq: 89 │ │ Uniq: 23 │              │
│ │ Vide: 5  │ │ Vide: 12 │              │
│ └──────────┘ └──────────┘              │
│                                          │
│ [Graphique en barres]                   │
├─────────────────────────────────────────┤
│         [Fermer] [📥 Exporter rapport]   │
└─────────────────────────────────────────┘
```

---

### 4. **Modale de Comparaison**

**Déclencheur :** Bouton ↔️ (flèches) dans la colonne Actions

**Fonctionnalités :**
- Comparaison côte à côte de 2 lignes
- Surlignage des différences (fond jaune)
- Indicateurs visuels (✓ identique, ⚠️ différent)
- Compteur de différences
- Tableau comparatif complet

**Workflow :**
1. Clic sur bouton ↔️ de la ligne A
2. Prompt demande le numéro de la ligne B
3. Validation de l'index
4. Affichage du tableau comparatif

**Code d'utilisation :**
```javascript
materialManager.compareRow(index1);
// Demande index2 via prompt
// Affiche la comparaison
```

**Algorithme de comparaison :**
```javascript
const comparison = columns.map(col => {
  const val1 = row1[col] || '';
  const val2 = row2[col] || '';
  const isDifferent = val1 !== val2;

  return {
    field: col,
    value1: val1,
    value2: val2,
    status: isDifferent ? '⚠️' : '✓'
  };
});

const differences = comparison.filter(c => c.status === '⚠️').length;
```

**Exemple de contenu :**
```
┌─────────────────────────────────────────┐
│ ↔️ Comparer les lignes                 × │
│ Ligne 5 vs Ligne 12 - 3 différence(s)   │
├─────────────────────────────────────────┤
│ ⚠️ 3 différence(s) détectée(s)           │
├─────────────────────────────────────────┤
│ Champ      │ Ligne 5    │ Ligne 12│Stat│
│─────────────────────────────────────────│
│ Nom        │ PC Dell    │ PC Dell │ ✓  │
│ Quantité   │ 15         │ 23      │ ⚠️  │ ← Différent (fond jaune)
│ Prix       │ 1200€      │ 1200€   │ ✓  │
│ Etat       │ Neuf       │ Occasion│ ⚠️  │ ← Différent (fond jaune)
├─────────────────────────────────────────┤
│                            [Fermer]      │
└─────────────────────────────────────────┘
```

---

### 5. **Architecture du Système de Modales**

#### Classe `MatModal`

**Constructeur :**
```javascript
new MatModal({
  size: 'md',              // sm, md, lg, xl, full
  closable: true,          // Afficher bouton ×
  closeOnOverlayClick: true, // Clic extérieur ferme
  closeOnEscape: true,     // Touche Echap ferme
  headerColor: 'primary'   // primary, success, warning, danger, info
})
```

**Méthodes principales :**
```javascript
// Ouvrir la modale
modal.open(htmlContent);

// Fermer la modale
modal.close();

// Callback à la fermeture
modal.onClose(() => {
  console.log('Modale fermée');
});

// Mettre à jour le contenu
modal.updateBody(newContent);

// Afficher un loader
modal.showLoading('Chargement en cours...');
```

**Cycle de vie :**
```
Création → open() → Affichage → Interactions → close() → Destruction
   ↓         ↓          ↓            ↓            ↓          ↓
 Config   Render   Animation    Events      Animation   Cleanup
```

---

## 🎨 Styles CSS

### Classes principales

```css
/* Container */
.mat-modal-overlay        /* Overlay sombre avec blur */
.mat-modal                /* Conteneur de la modale */
.mat-modal-sm/md/lg/xl   /* Variantes de taille */

/* Structure */
.mat-modal-header         /* En-tête avec gradient */
.mat-modal-body           /* Corps avec scroll */
.mat-modal-footer         /* Pied avec boutons */

/* Éléments */
.mat-modal-title          /* Titre principal */
.mat-modal-subtitle       /* Sous-titre */
.mat-modal-close          /* Bouton × */

/* Champs */
.mat-modal-field          /* Groupe champ */
.mat-modal-field-label    /* Label du champ */
.mat-modal-field-value    /* Valeur (readonly) */
.mat-modal-field-input    /* Input éditable */

/* Onglets */
.mat-modal-tabs           /* Container onglets */
.mat-modal-tab            /* Onglet individuel */
.mat-modal-tab.active     /* Onglet actif */
.mat-modal-tab-content    /* Contenu onglet */

/* Alertes */
.mat-modal-alert          /* Alerte dans modale */
.mat-modal-alert.success  /* Alerte succès */
.mat-modal-alert.warning  /* Alerte avertissement */

/* Navigation */
.mat-modal-nav            /* Barre de navigation */
.mat-nav-controls         /* Groupe de contrôles */

/* Utilitaires */
.mat-modal-loading        /* Écran de chargement */
.mat-modal-spinner        /* Icône spinner */
.mat-modal-divider        /* Ligne de séparation */
```

### Animations

```css
/* Apparition de l'overlay */
@keyframes matModalFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Apparition de la modale */
@keyframes matModalSlideUp {
  from {
    opacity: 0;
    transform: translateY(50px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Rotation du spinner */
@keyframes matSpin {
  to { transform: rotate(360deg); }
}
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile (< 768px) */
@media (max-width: 768px) {
  .mat-modal {
    width: 100%;
    max-width: 100%;
    height: 100%;
    border-radius: 0;  /* Plein écran */
  }

  .mat-modal-field-grid {
    grid-template-columns: 1fr; /* 1 colonne */
  }

  .mat-modal-footer {
    flex-direction: column-reverse; /* Boutons empilés */
  }

  .mat-modal-footer button {
    width: 100%; /* Boutons pleine largeur */
  }
}
```

### Adaptations mobiles

- **Modale plein écran** sur mobile
- **Champs en 1 colonne** au lieu de grille
- **Boutons empilés** verticalement
- **Touch-friendly** (tailles minimales 44px)
- **Scroll optimisé** avec momentum

---

## 🚀 Utilisation avancée

### Créer une modale personnalisée

```javascript
// 1. Créer le contenu HTML
const content = `
  <div class="mat-modal-header info">
    <h3 class="mat-modal-title">
      <i class="bi bi-gear"></i>
      Ma modale personnalisée
    </h3>
    <button class="mat-modal-close">×</button>
  </div>
  <div class="mat-modal-body">
    <p>Votre contenu ici...</p>
  </div>
  <div class="mat-modal-footer">
    <button class="app-btn app-btn-secondary" onclick="currentModal.close()">
      Fermer
    </button>
  </div>
`;

// 2. Créer et afficher la modale
currentModal = new MatModal({ size: 'md' });
currentModal.open(content);
```

### Utiliser les templates prédéfinis

```javascript
// Template de visualisation détaillée
const content = MatModalTemplates.detailedView(
  rowData,
  rowIndex,
  totalRows,
  true // Afficher la navigation
);

// Template d'édition
const content = MatModalTemplates.editRow(
  rowData,
  rowIndex,
  visibleColumns
);

// Template de statistiques
const content = MatModalTemplates.statistics(
  allData,
  columns
);

// Template de comparaison
const content = MatModalTemplates.compareRows(
  row1,
  row2,
  index1,
  index2,
  columns
);
```

### Gérer les événements

```javascript
// Variable globale pour la modale active
let currentModal = null;

// Variable pour les données de contexte
let currentModalData = {
  onNavigate: (newIndex) => {
    // Navigation vers une autre ligne
  },
  onEdit: (index) => {
    // Passer en mode édition
  },
  onSave: (index, updates) => {
    // Sauvegarder les modifications
  }
};

// Fonction globale de navigation
function matModalNavigate(index) {
  if (currentModalData?.onNavigate) {
    currentModalData.onNavigate(index);
  }
}
```

---

## 🎯 Bonnes pratiques

### 1. **Fermeture propre**

```javascript
// Toujours assigner à currentModal
currentModal = new MatModal();
currentModal.open(content);

// Cleanup automatique
currentModal.onClose(() => {
  // Cleanup des event listeners
  // Réinitialisation des variables
  currentModalData = null;
});
```

### 2. **Validation avant sauvegarde**

```javascript
function matModalSaveEdit(index) {
  const inputs = document.querySelectorAll('.mat-modal-field-input');
  const hasEmpty = Array.from(inputs).some(i => !i.value && i.required);

  if (hasEmpty) {
    App.Notifications.error('Veuillez remplir tous les champs obligatoires');
    return;
  }

  // Sauvegarder...
}
```

### 3. **Gestion des erreurs**

```javascript
try {
  const modal = new MatModal();
  modal.open(content);
} catch (error) {
  console.error('Erreur modale:', error);
  App.Notifications.error('Impossible d\'ouvrir la modale');
}
```

### 4. **Performance**

```javascript
// Éviter les modales imbriquées
if (currentModal?.isOpen) {
  currentModal.close();
}

// Lazy loading des graphiques
setTimeout(() => {
  renderChart();
}, 100); // Après l'animation d'ouverture
```

---

## 📊 Intégration Chart.js

### Configuration du graphique

```javascript
renderStatsChart() {
  const canvas = document.getElementById('statsChartCanvas');
  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: columnNames,
      datasets: [{
        label: 'Cellules remplies',
        data: filledCounts,
        backgroundColor: 'rgba(40, 167, 69, 0.7)',
        borderColor: 'rgb(40, 167, 69)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        title: {
          display: true,
          text: 'Distribution des valeurs'
        }
      },
      scales: {
        y: { beginAtZero: true, stacked: true },
        x: { stacked: true }
      }
    }
  });
}
```

---

## 🔑 Variables globales

```javascript
// Modale actuellement ouverte
let currentModal = null;

// Données de contexte pour les callbacks
let currentModalData = {
  onNavigate: Function,  // Navigation entre lignes
  onEdit: Function,      // Passer en édition
  onSave: Function       // Sauvegarder modifications
};
```

---

## 🐛 Dépannage

### La modale ne s'ouvre pas

```javascript
// Vérifier les imports
<link href="assets/css/mat-modals.css" rel="stylesheet">
<script src="./assets/js/mat-modals.js"></script>

// Vérifier l'ordre (après app-common.js)
```

### Le graphique ne s'affiche pas

```javascript
// Vérifier Chart.js
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>

// Vérifier le canvas
const canvas = document.getElementById('statsChartCanvas');
console.log(canvas); // Doit exister

// Ajouter un délai
setTimeout(() => renderChart(), 100);
```

### Les modifications ne sont pas sauvegardées

```javascript
// Vérifier la fonction onSave
currentModalData = {
  onSave: (index, updates) => {
    console.log('Sauvegarde:', index, updates);
    // Implémenter la logique
  }
};
```

---

## 📈 Prochaines améliorations

- [ ] Historique des modifications par ligne
- [ ] Export PDF du rapport statistiques
- [ ] Drag & drop pour réorganiser les onglets
- [ ] Mode sombre complet
- [ ] Raccourcis clavier globaux
- [ ] Modale de recherche avancée
- [ ] Validation de formulaire avancée
- [ ] Modale de preview des fichiers

---

**Version :** 2.0.0
**Date :** Octobre 2025
**Fichiers :** `mat-modals.css`, `mat-modals.js`, `gest_mat_improved.html`
