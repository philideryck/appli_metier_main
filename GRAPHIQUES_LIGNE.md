# Graphiques par Ligne - Documentation

## 📊 Vue d'ensemble

Visualisation graphique détaillée pour chaque ligne de données (matériel) avec analyse radar, camembert et barres.

---

## 🎯 Accès aux graphiques

### Depuis le tableau
1. Importez vos données dans `gest_mat_improved.html`
2. Dans le tableau, repérez la colonne **"Actions"**
3. Cliquez sur le bouton **📊** (bleu) pour ouvrir les graphiques de la ligne

### Icône du bouton
- **Couleur** : Bleu primaire
- **Icône** : `bi-bar-chart-fill`
- **Position** : Premier bouton dans la colonne Actions

---

## 📊 Statistiques FEB et Entrées

### Détection automatique
Si votre fichier contient des colonnes **"Entrées"** ou **"FEB"**, des cartes statistiques s'affichent automatiquement en haut de la modale.

### Carte Entrées (vert)
**Informations affichées :**
- 📦 Icône : Box-arrow-in-right
- 🏷️ Nom de la colonne détectée
- 📝 Valeur pour cette ligne
- 📏 Longueur (nombre de caractères)
- ✅ Statut : Badge "Renseigné" (vert) ou "Vide" (rouge)

**Détection :**
- Colonnes acceptées : `entree`, `entrée`, `entrees`, `entrées`
- Insensible à la casse

### Carte FEB (bleu)
**Informations affichées :**
- 📋 Icône : File-earmark-check
- 🏷️ Nom de la colonne détectée
- 📝 Valeur pour cette ligne
- 📏 Longueur (nombre de caractères)
- ✅ Statut : Badge "Renseigné" (bleu) ou "Vide" (rouge)

**Détection :**
- Colonnes acceptées : `feb`, `f.e.b`
- Insensible à la casse

### Design des cartes

**Carte Entrées :**
```
┌─────────────────────────────────────┐
│ 📦 Entrées                          │
│    Colonne: Entrées                 │
│ ┌─────────────────────────────────┐ │
│ │ Valeur                          │ │
│ │ E001                            │ │
│ │                                 │ │
│ │ Longueur    │    Statut         │ │
│ │ 4 car.      │    [Renseigné]    │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

**Carte FEB :**
```
┌─────────────────────────────────────┐
│ 📋 FEB                              │
│    Colonne: FEB                     │
│ ┌─────────────────────────────────┐ │
│ │ Valeur                          │ │
│ │ FEB2024                         │ │
│ │                                 │ │
│ │ Longueur    │    Statut         │ │
│ │ 7 car.      │    [Renseigné]    │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

---

## 📈 Graphiques disponibles

### 1. **Graphique Radar - Analyse des longueurs**
**Type :** `radar`

**Affiche :**
- Longueur des valeurs pour les 8 premières colonnes
- Visualisation radiale de la distribution

**Couleur :** Bleu (`rgba(54, 162, 235, 0.3)`)

**Utilité :**
- Identifier rapidement les champs les plus remplis
- Détecter les valeurs manquantes (longueur = 0)
- Comparer visuellement la densité d'information

```
        Colonne1
           /|\
          / | \
Colonne8 /  |  \ Colonne2
        |   •   |
Colonne7|       |Colonne3
         \     /
          \   /
        Colonne6
```

### 2. **Graphique Camembert - Types de données**
**Type :** `doughnut` (donut)

**Catégories détectées :**
- 🔴 **Vide** : Cellules sans valeur
- 🟢 **Numérique** : Valeurs composées uniquement de chiffres
- 🔵 **Texte** : Valeurs alphanumériques ou texte

**Couleurs :**
- Vide : `rgba(220, 53, 69, 0.8)` (Rouge)
- Numérique : `rgba(40, 167, 69, 0.8)` (Vert)
- Texte : `rgba(54, 162, 235, 0.8)` (Bleu)

**Utilité :**
- Comprendre la composition des données
- Identifier les champs incomplets
- Vérifier la cohérence des types

### 3. **Graphique Barres - Longueur par colonne**
**Type :** `bar`

**Affiche :**
- Nombre de caractères pour chaque colonne
- Toutes les colonnes sélectionnées

**Couleurs conditionnelles :**
- 🔴 **0 caractères** : Vide (`rgba(220, 53, 69, 0.8)`)
- 🟡 **1-10 caractères** : Court (`rgba(255, 193, 7, 0.8)`)
- 🟢 **> 10 caractères** : Normal (`rgba(40, 167, 69, 0.8)`)

**Utilité :**
- Détecter les colonnes vides
- Identifier les valeurs anormalement courtes/longues
- Vérifier la complétude des données

---

## 📋 Tableau récapitulatif

### Colonnes affichées

| Colonne | Description |
|---------|-------------|
| **Colonne** | Nom de la colonne |
| **Valeur** | Valeur de la cellule |
| **Type** | Type détecté (Nombre, Numérique, Texte, Vide) |
| **Longueur** | Nombre de caractères |

### Badges de type

- 🟢 **Nombre/Numérique** : Badge vert
- 🔴 **Vide** : Badge rouge
- 🔵 **Texte** : Badge bleu

---

## 🎨 Interface de la modale

### En-tête
```
┌─────────────────────────────────────────┐
│ 📊 Graphiques - Ligne 5              × │
│ Visualisation des données de cette ligne│
└─────────────────────────────────────────┘
```

### Navigation
```
┌─────────────────────────────────────────┐
│ [◀ Précédent]  Ligne 5 sur 150  [Suivant ▶] │
└─────────────────────────────────────────┘
```

### Corps (Statistiques FEB/Entrées + 3 graphiques + 1 tableau)
```
┌─────────────────────┐ ┌─────────────────────┐
│ 📦 Entrées          │ │ 📋 FEB              │
│ Colonne: Entrées    │ │ Colonne: FEB        │
│ ┌─────────────────┐ │ │ ┌─────────────────┐ │
│ │ Valeur: E001    │ │ │ │ Valeur: FEB2024 │ │
│ │ 4 car.          │ │ │ │ 7 car.          │ │
│ │ [Renseigné] ✅  │ │ │ │ [Renseigné] ✅  │ │
│ └─────────────────┘ │ │ └─────────────────┘ │
└─────────────────────┘ └─────────────────────┘

┌───────────────────┐ ┌───────────────────┐
│ 📡 Radar          │ │ 🥧 Camembert      │
│ Analyse longueurs │ │ Types de données  │
│                   │ │                   │
│  [Graphique]      │ │  [Graphique]      │
│                   │ │                   │
└───────────────────┘ └───────────────────┘

┌─────────────────────────────────────────┐
│ 📊 Barres - Longueur par colonne        │
│                                         │
│  [Graphique barres horizontales]        │
│                                         │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ 📋 Détails des données                  │
│                                         │
│  Colonne | Valeur | Type | Longueur    │
│  --------|--------|------|----------    │
│  Entrées | E001   | Texte| 4 car.      │
│  FEB     |FEB2024 | Texte| 7 car.      │
│  Nom     | PC001  | Texte| 5 car.      │
│  ...                                    │
└─────────────────────────────────────────┘
```

### Pied de page
```
┌─────────────────────────────────────────┐
│  [❌ Fermer]            [👁️ Voir détails] │
└─────────────────────────────────────────┘
```

---

## 💻 Code technique

### Fonction viewRowChart()
```javascript
viewRowChart(index) {
  const row = this.filteredData[index];

  currentModalData = {
    onNavigate: (newIndex) => {
      currentModal.close();
      this.viewRowChart(newIndex);
    },
    onEdit: (idx) => this.viewDetails(idx)
  };

  const content = MatModalTemplates.rowCharts(
    row,
    this.selectedColumns,
    index,
    this.filteredData.length
  );

  currentModal = new MatModal({ size: 'xl', headerColor: 'primary' });
  currentModal.open(content);

  setTimeout(() => {
    this.renderRowCharts(row, index);
  }, 100);
}
```

### Génération graphique Radar
```javascript
new Chart(radarCanvas, {
  type: 'radar',
  data: {
    labels: columns.slice(0, 8), // 8 premières colonnes
    datasets: [{
      label: 'Longueur des valeurs',
      data: columns.slice(0, 8).map(col => String(row[col] || '').length),
      backgroundColor: 'rgba(54, 162, 235, 0.3)',
      borderColor: 'rgb(54, 162, 235)',
      borderWidth: 2
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        beginAtZero: true,
        ticks: { stepSize: 5 }
      }
    }
  }
});
```

### Détection de type
```javascript
const type = value === '' ? 'Vide' :
             /^\d+$/.test(value) ? 'Numérique' :
             'Texte';
```

---

## 🎯 Cas d'usage

### 1. **Contrôle qualité d'un matériel**
**Problème :** Vérifier si toutes les informations sont complètes

**Solution :**
1. Cliquer sur 📊 de la ligne du matériel
2. **Vérifier les cartes FEB/Entrées** → Badge "Vide" si non renseigné
3. Consulter le graphique radar → Les zones proches du centre = champs vides
4. Consulter le camembert → % de champs vides
5. Consulter les barres → Colonnes exactes à compléter

### 1bis. **Vérification rapide FEB et Entrées**
**Problème :** Savoir si un matériel a son FEB et ses Entrées renseignés

**Solution :**
1. Cliquer sur 📊 de la ligne
2. Regarder en haut de la modale :
   - Carte verte (Entrées) avec badge "Renseigné" ✅ → OK
   - Carte bleue (FEB) avec badge "Renseigné" ✅ → OK
   - Badge "Vide" ❌ → À compléter
3. La valeur exacte est affichée en grand

### 2. **Identification d'anomalies**
**Problème :** Détecter des valeurs anormalement courtes

**Solution :**
1. Ouvrir les graphiques de la ligne
2. Dans le graphique barres, repérer les barres jaunes/rouges
3. Vérifier dans le tableau les valeurs concernées
4. Cliquer sur "Voir détails" pour modifier si nécessaire

### 3. **Analyse de la cohérence**
**Problème :** Vérifier que les types de données sont corrects

**Solution :**
1. Consulter le graphique camembert
2. Si trop de "Texte" alors que des nombres sont attendus → Erreur de saisie
3. Utiliser le tableau pour identifier les colonnes concernées

### 4. **Navigation rapide entre matériels**
**Problème :** Comparer plusieurs matériels visuellement

**Solution :**
1. Ouvrir les graphiques du premier matériel
2. Observer les patterns (radar, camembert, barres)
3. Cliquer sur "Suivant" pour le matériel suivant
4. Comparer visuellement les graphiques

---

## 🔧 Personnalisation

### Modifier le nombre de colonnes dans le radar
Par défaut : 8 colonnes

```javascript
// Dans renderRowCharts()
const radarData = columns.slice(0, 12).map(col => { // 12 au lieu de 8
  const value = String(row[col] || '');
  return value.length;
});
```

### Ajouter un nouveau type de détection
```javascript
// Dans le template rowCharts()
const type = typeof value === 'number' ? 'Nombre' :
             value === '' ? 'Vide' :
             /^\d+$/.test(value) ? 'Numérique' :
             /^[A-Z]{2,4}\d+$/.test(value) ? 'Référence' : // NOUVEAU
             'Texte';
```

### Modifier les seuils de couleur des barres
```javascript
// Dans renderRowCharts() - Graphique barres
backgroundColor: barData.map(val =>
  val === 0 ? 'rgba(220, 53, 69, 0.8)' :      // Vide
  val <= 5 ? 'rgba(255, 193, 7, 0.8)' :       // 5 au lieu de 10
  val <= 20 ? 'rgba(23, 162, 184, 0.8)' :     // Moyen (NOUVEAU)
  'rgba(40, 167, 69, 0.8)'                    // Long
)
```

### Ajouter un 4ème graphique
```javascript
// Dans le template rowCharts()
<div class="app-card">
  <h5>Mon graphique personnalisé</h5>
  <canvas id="rowCustomChart_${index}"></canvas>
</div>

// Dans renderRowCharts()
const customCanvas = document.getElementById(`rowCustomChart_${index}`);
if (customCanvas) {
  new Chart(customCanvas, {
    // ... configuration
  });
}
```

---

## 📱 Responsive

### Desktop (> 768px)
- Grille 2 colonnes pour Radar et Camembert
- Barres en pleine largeur
- Tableau scrollable horizontalement si nécessaire

### Mobile (≤ 768px)
- Grille 1 colonne (tous les graphiques empilés)
- Hauteur graphiques réduite (250px)
- Tableau avec scroll horizontal obligatoire

---

## 🐛 Dépannage

### Les graphiques ne s'affichent pas
**Cause :** Chart.js non chargé

**Vérification :**
```javascript
console.log(typeof Chart); // Doit retourner "function"
```

**Solution :**
Vérifier que Chart.js est bien inclus dans le HTML :
```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
```

### Le graphique radar est déformé
**Cause :** Trop de colonnes avec des valeurs très différentes

**Solution :**
Limiter à 6-8 colonnes maximum :
```javascript
const radarData = columns.slice(0, 6).map(...);
```

### Erreur "Cannot read property 'getContext' of null"
**Cause :** Canvas non trouvé dans le DOM

**Solution :**
Augmenter le délai du setTimeout :
```javascript
setTimeout(() => {
  this.renderRowCharts(row, index);
}, 200); // 200ms au lieu de 100ms
```

---

## 🚀 Évolutions possibles

- [ ] Export PNG des graphiques individuels
- [ ] Comparaison visuelle de 2 lignes (graphiques côte à côte)
- [ ] Graphique d'évolution si données temporelles
- [ ] Statistiques comparatives avec la moyenne du dataset
- [ ] Mode plein écran pour les graphiques
- [ ] Annotations sur les graphiques
- [ ] Thèmes de couleurs personnalisables
- [ ] Graphiques interactifs avec drill-down

---

## 📚 Références

- **Template modale** : `assets/js/mat-modals.js:705` (fonction `rowCharts()`)
- **Génération graphiques** : `gest_mat_improved.html:1054` (fonction `renderRowCharts()`)
- **Bouton d'accès** : `gest_mat_improved.html:919` (colonne Actions)
- **Chart.js Radar** : https://www.chartjs.org/docs/latest/charts/radar.html
- **Chart.js Doughnut** : https://www.chartjs.org/docs/latest/charts/doughnut.html

---

**Version :** 1.0.0
**Date :** Octobre 2025
**Auteur :** Assistant Claude
