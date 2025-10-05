# Dashboard Graphiques - Documentation

## 📊 Vue d'ensemble

Page dédiée à la visualisation complète des données avec de nombreux graphiques Chart.js interactifs.

---

## 🎯 Accès au Dashboard

### Depuis gest_mat_improved.html
1. Importez vos données (CSV, Excel ou JSON)
2. Cliquez sur le bouton **"📊 Dashboard Graphiques"** dans la sidebar
3. Le dashboard s'ouvre avec tous les graphiques générés automatiquement

### URL directe
```
dashboard_graphiques.html
```

---

## 📈 Types de graphiques disponibles

### 1. **Statistiques rapides (4 cartes)**
- **Total lignes** : Nombre total de lignes dans les données
- **Colonnes** : Nombre de colonnes détectées
- **Taux de remplissage** : Pourcentage global de cellules renseignées
- **Valeurs uniques** : Nombre total de valeurs uniques

### 2. **Graphique par colonne (Barres empilées)**
- Type : `bar` (changeable en `line`)
- Affiche les 10 premières colonnes
- Montre les cellules remplies vs vides
- Couleurs : Vert (rempli) / Rouge (vide)

### 3. **Distribution des valeurs (Camembert)**
- Type : `pie` (changeable en `doughnut`)
- Top 8 des valeurs les plus fréquentes
- Palette de couleurs variée
- Légende interactive à droite

### 4. **Graphique Entrées (Donut)**
- Détection automatique de la colonne "Entrées"
- Top 10 des valeurs
- Nuances de vert
- Badge avec nombre total de valeurs

### 5. **Graphique FEB (Donut)**
- Détection automatique de la colonne "FEB"
- Top 10 des valeurs
- Nuances de bleu
- Badge avec nombre total de valeurs

### 6. **Taux de remplissage (Barres)**
- 8 premières colonnes
- Couleurs conditionnelles :
  - Vert : ≥ 80%
  - Jaune : 50-79%
  - Rouge : < 50%

### 7. **Cellules vides (Ligne)**
- Évolution du nombre de cellules vides par colonne
- Courbe lissée avec remplissage
- Couleur rouge

### 8. **Analyse Radar**
- 6 premières colonnes
- Taux de remplissage en %
- Visualisation radiale

### 9. **Distribution polaire**
- Top 6 des valeurs
- Type : `polarArea`
- Palette multicolore

### 10. **Top 15 valeurs (Barres horizontales)**
- Les 15 valeurs les plus fréquentes toutes colonnes confondues
- Barres horizontales pour meilleure lisibilité
- Couleur violette

### 11. **Tendances et évolutions (Ligne)**
- Évolution des valeurs remplies sur 10 colonnes
- Courbe avec points
- Couleur cyan

### 12. **Boîtes à moustaches (simulation)**
- Distribution des données sur 6 colonnes
- Type : `bar` (simplifié)
- Couleur orange

### 13. **Tableau récapitulatif**
- Tableau HTML avec toutes les statistiques
- Colonnes :
  - Colonne
  - Total
  - Remplies
  - Vides
  - Taux (%)
  - Valeurs uniques
- Bouton d'export CSV

---

## 🎨 Fonctionnalités interactives

### Changement de type de graphique
```javascript
changeChartType('columnChart', 'bar')     // Barres
changeChartType('columnChart', 'line')    // Ligne
changeChartType('distributionChart', 'pie')      // Camembert
changeChartType('distributionChart', 'doughnut') // Donut
```

### Actualisation
Bouton "🔄 Actualiser" dans le header :
- Recharge les données depuis localStorage
- Régénère tous les graphiques
- Notification de succès

### Export des statistiques
Bouton "📥 Exporter" dans le tableau :
- Format CSV
- Toutes les colonnes avec leurs stats
- Nom du fichier : `statistiques_YYYY-MM-DD.csv`

---

## 💻 Architecture technique

### Fichiers
1. **`dashboard_graphiques.html`** : Structure HTML
2. **`assets/css/dashboard-charts.css`** : Styles du dashboard
3. **`assets/js/dashboard-charts.js`** : Logique et graphiques

### Dépendances
- **Chart.js v4.4.0** : Bibliothèque de graphiques
- **Bootstrap Icons** : Icônes
- **app-common.css** : Styles communs
- **app-common.js** : Utilitaires (notifications, etc.)

### Chargement des données

#### Depuis localStorage
```javascript
const stored = localStorage.getItem('materialData');
dashboardData = JSON.parse(stored);
```

#### Génération de données de test
Si aucune donnée n'est présente :
```javascript
dashboardData = generateSampleData();
// Génère 150 lignes avec 8 colonnes
```

---

## 🎨 Personnalisation

### Modifier les couleurs

**Entrées (vert) :**
```javascript
backgroundColor: [
  'rgba(40, 167, 69, 0.9)',
  'rgba(40, 167, 69, 0.8)',
  // ...
]
```

**FEB (bleu) :**
```javascript
backgroundColor: [
  'rgba(23, 162, 184, 0.9)',
  'rgba(23, 162, 184, 0.8)',
  // ...
]
```

### Modifier le nombre de valeurs affichées

**Top 10 → Top 15 :**
```javascript
// Dans createTopValuesChart()
.slice(0, 15) // Au lieu de .slice(0, 10)
```

### Ajouter un nouveau graphique

```javascript
function createMyCustomChart() {
  const ctx = document.getElementById('myChart');

  chartInstances.myChart = new Chart(ctx, {
    type: 'bar', // ou 'line', 'pie', 'radar', etc.
    data: {
      labels: [...],
      datasets: [{
        data: [...],
        backgroundColor: 'rgba(...)',
      }]
    },
    options: {
      responsive: true,
      // ... autres options
    }
  });
}

// Appeler dans createAllCharts()
function createAllCharts() {
  // ...
  createMyCustomChart();
}
```

---

## 📊 États du dashboard

### État normal
- Tous les graphiques affichés
- Statistiques calculées
- Interactions activées

### État vide (aucune donnée)
```html
<div class="chart-empty">
  <i class="bi bi-inbox"></i>
  <p>Aucune donnée disponible</p>
  <a href="gest_mat_improved.html">Importer des données</a>
</div>
```

### État de chargement
```html
<div class="chart-loading">
  <i class="bi bi-arrow-clockwise"></i>
  <p>Chargement...</p>
</div>
```

### Colonne non détectée (ex: Entrées/FEB)
```javascript
showChartEmpty(ctx, 'Aucune colonne "Entrées" détectée');
```

---

## 🔧 Résolution de problèmes

### Les graphiques ne s'affichent pas
**Cause :** Aucune donnée dans localStorage

**Solution :**
1. Retourner à `gest_mat_improved.html`
2. Importer un fichier CSV/Excel/JSON
3. Revenir au dashboard

### Erreur "Cannot read property 'data' of null"
**Cause :** Données mal formattées

**Solution :**
```javascript
// Le dashboard génère automatiquement des données de test
dashboardData = generateSampleData();
```

### Graphique Entrées/FEB vide
**Cause :** Colonne non détectée

**Vérification :**
- Le nom de la colonne doit contenir "entree", "entrée", "entrees", "entrées" (insensible à la casse)
- Le nom de la colonne doit contenir "feb" ou "f.e.b" (insensible à la casse)

---

## 📱 Responsive

### Desktop (> 768px)
- Grille 2 colonnes pour les graphiques
- Statistiques sur 4 colonnes
- Tableau pleine largeur

### Mobile (≤ 768px)
- Grille 1 colonne
- Statistiques sur 1 colonne
- Scroll horizontal pour le tableau

---

## 🚀 Évolutions possibles

- [ ] Export PDF du dashboard complet
- [ ] Filtrage des données depuis le dashboard
- [ ] Graphiques interactifs avec drill-down
- [ ] Comparaison de périodes
- [ ] Alertes automatiques (seuils)
- [ ] Partage du dashboard (URL avec état)
- [ ] Mode sombre
- [ ] Graphiques temps réel (WebSocket)
- [ ] Annotations sur les graphiques
- [ ] Export image des graphiques individuels

---

## 🎯 Cas d'usage

### 1. Analyse des stocks
- Visualisation rapide de la répartition des entrées
- Identification des FEB les plus utilisés
- Détection des cellules vides à compléter

### 2. Reporting
- Export du tableau de statistiques en CSV
- Captures d'écran des graphiques
- Présentation aux équipes

### 3. Contrôle qualité
- Vérification du taux de remplissage
- Identification des colonnes incomplètes
- Détection d'anomalies dans les distributions

---

## 📚 Références

- **Chart.js Documentation** : https://www.chartjs.org/docs/latest/
- **Types de graphiques** : https://www.chartjs.org/docs/latest/charts/
- **Plugins Chart.js** : https://www.chartjs.org/docs/latest/developers/plugins.html

---

**Version :** 1.0.0
**Date :** Octobre 2025
**Auteur :** Assistant Claude
