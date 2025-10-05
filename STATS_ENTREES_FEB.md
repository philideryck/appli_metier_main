# Statistiques Entrées et FEB
## Guide d'utilisation

---

## 📊 Vue d'ensemble

La modale de statistiques détecte automatiquement les colonnes **"Entrées"** et **"FEB"** dans vos données et génère des analyses détaillées.

---

## 🎯 Fonctionnalités

### 1. **Détection automatique**

Le système recherche automatiquement les colonnes contenant :

**Pour les Entrées :**
- `entree`, `entrée`, `entrees`, `entrées`
- Insensible à la casse
- Insensible aux accents

**Pour les FEB :**
- `feb`, `f.e.b`, `FEB`, `F.E.B`
- Insensible à la casse

### 2. **Statistiques calculées**

Pour chaque colonne détectée :

#### 📈 **Métriques générales**
- **Total** : Nombre total de lignes
- **Renseignées** : Nombre de cellules avec une valeur
- **Vides** : Nombre de cellules vides
- **Taux de remplissage** : Pourcentage de cellules renseignées

#### 📊 **Visualisations graphiques**
- **Graphique en camembert (pie chart)** : Top 10 des valeurs
- Couleurs différenciées (vert pour Entrées, bleu pour FEB)
- Légende interactive avec pourcentages
- Affichage du total de valeurs dans le titre
- Tooltips détaillés au survol

#### 📊 **Répartition des valeurs**
- **TOUTES les valeurs** affichées (pas de limite)
- Liste scrollable avec max-height de 400px
- Numérotation (#1, #2, #3...)
- Nombre d'occurrences pour chaque valeur
- Pourcentage de chaque valeur
- Barre de progression visuelle
- Effet hover (changement de couleur)

---

## 🎨 Affichage visuel

### Carte Entrées (vert)
```
┌─────────────────────────────────────┐
│ 📥 Entrées                          │
├─────────────────────────────────────┤
│ Total:              150             │
│ Renseignées:        142             │
│ Vides:              8               │
│ Taux remplissage:   95%             │
└─────────────────────────────────────┘
```

### Carte FEB (bleu)
```
┌─────────────────────────────────────┐
│ 📝 FEB                              │
├─────────────────────────────────────┤
│ Total:              150             │
│ Renseignées:        128             │
│ Vides:              22              │
│ Taux remplissage:   85%             │
└─────────────────────────────────────┘
```

### Répartition des Entrées (avec graphiques)
```
┌─────────────────────────────────────────────┐
│ 📊 Répartition des Entrées (25 valeurs) 🏷️│
├─────────────────────────────────────────────┤
│                                             │
│  ┌─── Graphique camembert (Top 10) ──┐    │
│  │         ████                        │    │
│  │      ███    ███   E001 (30%)       │    │
│  │    ███        ███ E002 (21%)       │    │
│  │    ██    +     ██ E003 (13%)       │    │
│  │    ███        ███ ...              │    │
│  │      ███    ███                     │    │
│  │         ████                        │    │
│  │   Légende interactive →             │    │
│  └────────────────────────────────────┘    │
│                                             │
│ Zone scrollable (max 400px de hauteur)      │
│                                             │
│ #1  ████████████████░░░░  45  E001  30%    │
│ #2  ███████████░░░░░░░░░  32  E002  21%    │
│ #3  ██████░░░░░░░░░░░░░░  20  E003  13%    │
│ #4  ████░░░░░░░░░░░░░░░░  15  E004  10%    │
│ #5  ███░░░░░░░░░░░░░░░░░  12  E005   8%    │
│ #6  ██░░░░░░░░░░░░░░░░░░   8  E006   5%    │
│ #7  ██░░░░░░░░░░░░░░░░░░   7  E007   5%    │
│ #8  █░░░░░░░░░░░░░░░░░░░   5  E008   3%    │
│ #9  █░░░░░░░░░░░░░░░░░░░   4  E009   3%    │
│ #10 █░░░░░░░░░░░░░░░░░░░   2  E010   1%    │
│ ... (scroll pour voir les 15 autres)       │
│                                             │
│ [Scrollbar verticale] ║                     │
└─────────────────────────────────────────────┘
```

---

## 💻 Code technique

### Détection des colonnes

```javascript
// Recherche insensible à la casse
const entreesCol = columns.find(col =>
  col.toLowerCase().includes('entree') ||
  col.toLowerCase().includes('entrée') ||
  col.toLowerCase() === 'entrees' ||
  col.toLowerCase() === 'entrées'
);

const febCol = columns.find(col =>
  col.toLowerCase().includes('feb') ||
  col.toLowerCase().includes('f.e.b')
);
```

### Calcul des statistiques

```javascript
const values = data.map(row => row[entreesCol]);
const filled = values.filter(v => v && v !== '');
const empty = values.filter(v => !v || v === '');

const stats = {
  total: data.length,
  filled: filled.length,
  empty: empty.length,
  fillRate: Math.round((filled.length / data.length) * 100)
};
```

### Comptage des valeurs

```javascript
const valueCounts = {};
values.forEach(val => {
  const key = val || '(vide)';
  valueCounts[key] = (valueCounts[key] || 0) + 1;
});

const sorted = Object.entries(valueCounts)
  .map(([value, count]) => ({
    value,
    count,
    percentage: Math.round((count / data.length) * 100)
  }))
  .sort((a, b) => b.count - a.count);
```

### Génération des graphiques Chart.js

```javascript
renderEntreesFebCharts() {
  const advancedStats = MatModalTemplates.calculateAdvancedStats(
    this.filteredData,
    this.selectedColumns
  );

  // Graphique Entrées (camembert vert)
  if (advancedStats.entreesValues && advancedStats.entreesValues.length > 0) {
    const entreesCanvas = document.getElementById('entreesChartCanvas');
    const topEntrees = advancedStats.entreesValues.slice(0, 10); // Top 10

    new Chart(entreesCanvas, {
      type: 'pie',
      data: {
        labels: topEntrees.map(item => item.value || '(vide)'),
        datasets: [{
          data: topEntrees.map(item => item.count),
          backgroundColor: [
            'rgba(40, 167, 69, 0.8)', // Nuances de vert
            'rgba(40, 167, 69, 0.7)',
            // ... 8 autres couleurs
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'right' },
          title: {
            display: true,
            text: `Top 10 des Entrées (sur ${advancedStats.entreesValues.length})`
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const percentage = topEntrees[context.dataIndex].percentage;
                return `${context.label}: ${context.parsed} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
  }

  // Graphique FEB (camembert bleu) - même logique
}
```

---

## 🔧 Personnalisation

### Ajouter d'autres colonnes détectables

Modifiez la fonction `calculateAdvancedStats` :

```javascript
// Ajouter "Sorties" par exemple
const sortiesCol = columns.find(col =>
  col.toLowerCase().includes('sortie') ||
  col.toLowerCase().includes('sorties')
);

if (sortiesCol) {
  // Même logique que pour Entrées
  result.sortiesStats = { ... };
}
```

### Changer la hauteur de la zone de scroll

Par défaut : 400px

```javascript
// Dans le template HTML
<div style="max-height: 400px; overflow-y: auto;">

// Changer en 600px
<div style="max-height: 600px; overflow-y: auto;">

// Ou sans limite (toutes les valeurs visibles sans scroll)
<div style="overflow-y: auto;">
```

### Modifier le type de graphique

Par défaut : Graphique en camembert (pie)

```javascript
// Changer en graphique à barres (bar)
new Chart(ctx, {
  type: 'bar', // au lieu de 'pie'
  // ... reste du code
});

// Changer en graphique en anneau (doughnut)
new Chart(ctx, {
  type: 'doughnut', // au lieu de 'pie'
  // ... reste du code
});
```

### Modifier le nombre de valeurs affichées dans le graphique

Par défaut : Top 10

```javascript
// Dans renderEntreesFebCharts()
const topEntrees = advancedStats.entreesValues.slice(0, 10); // Top 10

// Changer en Top 5
const topEntrees = advancedStats.entreesValues.slice(0, 5);

// Changer en Top 15
const topEntrees = advancedStats.entreesValues.slice(0, 15);

// Afficher toutes les valeurs (non recommandé si > 15)
const topEntrees = advancedStats.entreesValues;
```

### Modifier les couleurs des graphiques

```javascript
// Entrées (actuellement nuances de vert)
backgroundColor: [
  'rgba(40, 167, 69, 0.8)',  // Vert foncé
  'rgba(40, 167, 69, 0.7)',
  // ...
]

// FEB (actuellement nuances de bleu)
backgroundColor: [
  'rgba(23, 162, 184, 0.8)',  // Bleu cyan
  'rgba(23, 162, 184, 0.7)',
  // ...
]

// Personnaliser avec vos couleurs
backgroundColor: [
  '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
  '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384'
]
```

### Modifier la position de la légende

```javascript
plugins: {
  legend: {
    position: 'right', // Par défaut à droite
    // Autres options: 'top', 'bottom', 'left'
  }
}
```

---

## 📝 Exemples de données compatibles

### ✅ Colonnes détectées

| Nom de colonne | Détecté comme |
|----------------|---------------|
| Entrées | Entrées ✅ |
| entree | Entrées ✅ |
| ENTRÉE | Entrées ✅ |
| FEB | FEB ✅ |
| F.E.B | FEB ✅ |
| feb | FEB ✅ |

### ❌ Colonnes non détectées

| Nom de colonne | Raison |
|----------------|--------|
| Arrivées | Mot-clé différent |
| Entry | Langue différente |
| Fiche | Trop générique |

---

## 🎯 Cas d'usage

### 1. **Suivi des entrées de matériel**

**Fichier CSV :**
```csv
Reference,Nom,Entrées,Quantité
MAT001,Ordinateur,E001,10
MAT002,Souris,E001,50
MAT003,Clavier,E002,30
```

**Statistiques générées :**
- Total entrées : 3
- Renseignées : 3 (100%)
- Répartition :
  - E001 : 2 occurrences (67%)
  - E002 : 1 occurrence (33%)

### 2. **Analyse des FEB**

**Fichier Excel :**
```
Materiel | FEB     | Status
PC       | FEB2024 | Validé
Écran    | FEB2024 | En cours
Souris   |         | -
```

**Statistiques générées :**
- Total FEB : 3
- Renseignées : 2 (67%)
- Vides : 1 (33%)
- Répartition :
  - FEB2024 : 2 occurrences (67%)
  - (vide) : 1 occurrence (33%)

---

## 🚀 Utilisation

### Depuis l'interface

1. Importez un fichier avec des colonnes "Entrées" et/ou "FEB"
2. Cliquez sur le bouton **"📊 Statistiques"** dans la sidebar
3. La section "Analyse Entrées et FEB" s'affiche automatiquement si détecté

### Par code

```javascript
// Obtenir les statistiques avancées
const advancedStats = MatModalTemplates.calculateAdvancedStats(
  data,
  columns
);

// Vérifier si Entrées/FEB détectés
if (advancedStats.hasEntreesOrFeb) {
  console.log('Entrées:', advancedStats.entreesStats);
  console.log('FEB:', advancedStats.febStats);
}
```

---

## 📊 Export des statistiques

La fonction d'export (bouton "📥 Exporter le rapport") permettra de générer :

- **CSV** : Tableau des répartitions
- **PDF** : Rapport complet avec graphiques (prochaine version)
- **JSON** : Données brutes pour intégration

---

## 🔮 Évolutions prévues

- [x] **Graphiques camembert pour répartitions** ✅ (v2.3.0)
- [ ] Graphiques à barres horizontales (alternative au camembert)
- [ ] Tendances temporelles (si date présente)
- [ ] Comparaison entre périodes
- [ ] Export PDF du rapport avec graphiques
- [ ] Alertes si taux de remplissage < seuil
- [ ] Analyse des doublons
- [ ] Détection d'anomalies dans les valeurs
- [ ] Graphiques interactifs avec zoom et filtrage

---

## 🐛 Dépannage

### Les statistiques ne s'affichent pas

**Vérifications :**
1. Le fichier contient-il une colonne "Entrées" ou "FEB" ?
2. Le nom est-il correctement orthographié ?
3. Y a-t-il des données dans le fichier ?

**Solution :**
```javascript
// Vérifier dans la console
console.log('Colonnes:', columns);
console.log('Stats:', advancedStats);
```

### Les valeurs ne sont pas triées

**Cause :** Le tri se fait par nombre d'occurrences (décroissant)

**Solution :**
```javascript
// Modifier le tri dans calculateAdvancedStats
.sort((a, b) => a.value.localeCompare(b.value)) // Tri alphabétique
```

### La barre de progression ne s'affiche pas

**Cause :** Pourcentage à 0%

**Vérification :**
```javascript
console.log(item.percentage); // Doit être > 0
```

---

## 📚 Références

- Fichier source : `assets/js/mat-modals.js`
- Fonction principale : `calculateAdvancedStats()`
- Template HTML : `statistics()`
- Styles : `assets/css/mat-modals.css`

---

## 📊 Nouveautés v2.3.0 - Graphiques Chart.js

### ✅ Ajoutés
- **Graphiques en camembert (pie charts)** pour Entrées et FEB
- Affichage du **Top 10** des valeurs dans les graphiques
- **Couleurs différenciées** : vert pour Entrées, bleu pour FEB
- **Légende interactive** positionnée à droite
- **Tooltips détaillés** affichant valeur, nombre et pourcentage
- **Titre dynamique** indiquant le nombre total de valeurs
- **Canvas avec max-height 300px** pour une présentation optimale

### 🎨 Design
- Graphiques intégrés au-dessus des listes de valeurs
- Container blanc avec padding et border-radius
- Responsive et adaptatif

### 📍 Fichiers modifiés
- `assets/js/mat-modals.js` : Ajout des canvas dans le template
- `gest_mat_improved.html` : Fonction `renderEntreesFebCharts()`
- `STATS_ENTREES_FEB.md` : Documentation mise à jour

---

**Version :** 2.3.0
**Date :** Octobre 2025
**Auteur :** Assistant Claude
