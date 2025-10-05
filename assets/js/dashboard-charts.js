/**
 * Dashboard Graphiques
 * Gestion et affichage de multiples graphiques Chart.js
 */

// Variables globales
let chartInstances = {};
let dashboardData = null;

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  initializeDashboard();
});

/**
 * Chargement des données depuis localStorage
 */
function loadData() {
  const stored = localStorage.getItem('materialData');

  if (stored) {
    try {
      dashboardData = JSON.parse(stored);
      console.log('Données chargées:', dashboardData);
    } catch (e) {
      console.error('Erreur de parsing:', e);
      dashboardData = generateSampleData();
    }
  } else {
    console.log('Aucune donnée, génération de données de test');
    dashboardData = generateSampleData();
  }
}

/**
 * Génération de données de test
 */
function generateSampleData() {
  const entries = ['E001', 'E002', 'E003', 'E004', 'E005', 'E006', 'E007'];
  const febs = ['FEB2024', 'FEB2023', 'FEB2022', 'FEB2021', ''];
  const categories = ['Informatique', 'Mobilier', 'Électronique', 'Fournitures'];

  const data = [];
  const columns = ['Reference', 'Nom', 'Catégorie', 'Quantité', 'Entrées', 'FEB', 'Prix', 'Statut'];

  for (let i = 0; i < 150; i++) {
    data.push({
      'Reference': `MAT${String(i + 1).padStart(4, '0')}`,
      'Nom': `Article ${i + 1}`,
      'Catégorie': categories[Math.floor(Math.random() * categories.length)],
      'Quantité': Math.floor(Math.random() * 100) + 1,
      'Entrées': entries[Math.floor(Math.random() * entries.length)],
      'FEB': Math.random() > 0.2 ? febs[Math.floor(Math.random() * (febs.length - 1))] : '',
      'Prix': (Math.random() * 1000).toFixed(2),
      'Statut': Math.random() > 0.3 ? 'Actif' : 'Inactif'
    });
  }

  return { data, columns };
}

/**
 * Initialisation du dashboard
 */
function initializeDashboard() {
  if (!dashboardData || !dashboardData.data) {
    showEmptyState();
    return;
  }

  updateOverviewStats();
  createAllCharts();
  createStatsTable();
}

/**
 * Mise à jour des statistiques d'aperçu
 */
function updateOverviewStats() {
  const { data, columns } = dashboardData;

  // Total lignes
  document.getElementById('totalRows').textContent = data.length;

  // Total colonnes
  document.getElementById('totalColumns').textContent = columns.length;

  // Taux de remplissage
  let totalCells = data.length * columns.length;
  let filledCells = 0;

  data.forEach(row => {
    columns.forEach(col => {
      if (row[col] && row[col] !== '') filledCells++;
    });
  });

  const fillRate = Math.round((filledCells / totalCells) * 100);
  document.getElementById('fillRate').textContent = fillRate + '%';

  // Valeurs uniques
  let uniqueValues = new Set();
  data.forEach(row => {
    columns.forEach(col => {
      if (row[col] && row[col] !== '') uniqueValues.add(row[col]);
    });
  });

  document.getElementById('uniqueValues').textContent = uniqueValues.size;
}

/**
 * Création de tous les graphiques
 */
function createAllCharts() {
  createColumnChart();
  createDistributionChart();
  createEntreesChart();
  createFebChart();
  createFillRateChart();
  createEmptyChart();
  createRadarChart();
  createPolarChart();
  createTopValuesChart();
  createTrendChart();
  createBoxPlotChart();
}

/**
 * Graphique par colonne (barres)
 */
function createColumnChart() {
  const ctx = document.getElementById('columnChart');
  const { data, columns } = dashboardData;

  const stats = {};
  columns.slice(0, 10).forEach(col => {
    const values = data.map(row => row[col]);
    stats[col] = {
      filled: values.filter(v => v && v !== '').length,
      empty: values.filter(v => !v || v === '').length
    };
  });

  chartInstances.columnChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(stats),
      datasets: [
        {
          label: 'Remplies',
          data: Object.values(stats).map(s => s.filled),
          backgroundColor: 'rgba(40, 167, 69, 0.8)',
          borderColor: 'rgb(40, 167, 69)',
          borderWidth: 2
        },
        {
          label: 'Vides',
          data: Object.values(stats).map(s => s.empty),
          backgroundColor: 'rgba(220, 53, 69, 0.8)',
          borderColor: 'rgb(220, 53, 69)',
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: false }
      },
      scales: {
        y: { beginAtZero: true, stacked: true },
        x: { stacked: true }
      }
    }
  });
}

/**
 * Graphique de distribution (camembert)
 */
function createDistributionChart() {
  const ctx = document.getElementById('distributionChart');
  const { data, columns } = dashboardData;

  // Prendre la première colonne avec des valeurs variées
  const col = columns[2] || columns[0];
  const values = data.map(row => row[col]);
  const counts = {};

  values.forEach(val => {
    const key = val || '(vide)';
    counts[key] = (counts[key] || 0) + 1;
  });

  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  chartInstances.distributionChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: sorted.map(([k]) => k),
      datasets: [{
        data: sorted.map(([, v]) => v),
        backgroundColor: [
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 99, 132, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
          'rgba(255, 159, 64, 0.8)',
          'rgba(199, 199, 199, 0.8)',
          'rgba(83, 102, 255, 0.8)'
        ],
        borderWidth: 2,
        borderColor: 'white'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { position: 'right' },
        title: { display: false }
      }
    }
  });
}

/**
 * Graphique Entrées
 */
function createEntreesChart() {
  const ctx = document.getElementById('entreesChart');
  const { data, columns } = dashboardData;

  const entreesCol = columns.find(col =>
    col.toLowerCase().includes('entree') ||
    col.toLowerCase().includes('entrée') ||
    col.toLowerCase() === 'entrees' ||
    col.toLowerCase() === 'entrées'
  );

  if (!entreesCol) {
    showChartEmpty(ctx, 'Aucune colonne "Entrées" détectée');
    return;
  }

  const values = data.map(row => row[entreesCol]);
  const counts = {};

  values.forEach(val => {
    if (val && val !== '') {
      counts[val] = (counts[val] || 0) + 1;
    }
  });

  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  document.getElementById('entreesCount').textContent = sorted.length;

  chartInstances.entreesChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: sorted.map(([k]) => k),
      datasets: [{
        data: sorted.map(([, v]) => v),
        backgroundColor: [
          'rgba(40, 167, 69, 0.9)',
          'rgba(40, 167, 69, 0.8)',
          'rgba(40, 167, 69, 0.7)',
          'rgba(40, 167, 69, 0.6)',
          'rgba(40, 167, 69, 0.5)',
          'rgba(76, 175, 80, 0.9)',
          'rgba(76, 175, 80, 0.8)',
          'rgba(76, 175, 80, 0.7)',
          'rgba(76, 175, 80, 0.6)',
          'rgba(76, 175, 80, 0.5)'
        ],
        borderWidth: 2,
        borderColor: 'white'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

/**
 * Graphique FEB
 */
function createFebChart() {
  const ctx = document.getElementById('febChart');
  const { data, columns } = dashboardData;

  const febCol = columns.find(col =>
    col.toLowerCase().includes('feb') ||
    col.toLowerCase().includes('f.e.b')
  );

  if (!febCol) {
    showChartEmpty(ctx, 'Aucune colonne "FEB" détectée');
    return;
  }

  const values = data.map(row => row[febCol]);
  const counts = {};

  values.forEach(val => {
    if (val && val !== '') {
      counts[val] = (counts[val] || 0) + 1;
    }
  });

  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  document.getElementById('febCount').textContent = sorted.length;

  chartInstances.febChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: sorted.map(([k]) => k),
      datasets: [{
        data: sorted.map(([, v]) => v),
        backgroundColor: [
          'rgba(23, 162, 184, 0.9)',
          'rgba(23, 162, 184, 0.8)',
          'rgba(23, 162, 184, 0.7)',
          'rgba(23, 162, 184, 0.6)',
          'rgba(23, 162, 184, 0.5)',
          'rgba(0, 123, 255, 0.9)',
          'rgba(0, 123, 255, 0.8)',
          'rgba(0, 123, 255, 0.7)',
          'rgba(0, 123, 255, 0.6)',
          'rgba(0, 123, 255, 0.5)'
        ],
        borderWidth: 2,
        borderColor: 'white'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

/**
 * Graphique taux de remplissage
 */
function createFillRateChart() {
  const ctx = document.getElementById('fillRateChart');
  const { data, columns } = dashboardData;

  const rates = columns.slice(0, 8).map(col => {
    const values = data.map(row => row[col]);
    const filled = values.filter(v => v && v !== '').length;
    return Math.round((filled / data.length) * 100);
  });

  chartInstances.fillRateChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: columns.slice(0, 8),
      datasets: [{
        label: 'Taux de remplissage (%)',
        data: rates,
        backgroundColor: rates.map(r =>
          r >= 80 ? 'rgba(40, 167, 69, 0.8)' :
          r >= 50 ? 'rgba(255, 193, 7, 0.8)' :
          'rgba(220, 53, 69, 0.8)'
        ),
        borderWidth: 2,
        borderColor: 'white'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, max: 100 }
      }
    }
  });
}

/**
 * Graphique cellules vides
 */
function createEmptyChart() {
  const ctx = document.getElementById('emptyChart');
  const { data, columns } = dashboardData;

  const emptyCounts = columns.slice(0, 8).map(col => {
    const values = data.map(row => row[col]);
    return values.filter(v => !v || v === '').length;
  });

  chartInstances.emptyChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: columns.slice(0, 8),
      datasets: [{
        label: 'Cellules vides',
        data: emptyCounts,
        backgroundColor: 'rgba(220, 53, 69, 0.2)',
        borderColor: 'rgb(220, 53, 69)',
        borderWidth: 3,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

/**
 * Graphique radar
 */
function createRadarChart() {
  const ctx = document.getElementById('radarChart');
  const { data, columns } = dashboardData;

  const stats = columns.slice(0, 6).map(col => {
    const values = data.map(row => row[col]);
    const filled = values.filter(v => v && v !== '').length;
    return Math.round((filled / data.length) * 100);
  });

  chartInstances.radarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: columns.slice(0, 6),
      datasets: [{
        label: 'Taux de remplissage',
        data: stats,
        backgroundColor: 'rgba(54, 162, 235, 0.3)',
        borderColor: 'rgb(54, 162, 235)',
        borderWidth: 2,
        pointBackgroundColor: 'rgb(54, 162, 235)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(54, 162, 235)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}

/**
 * Graphique polaire
 */
function createPolarChart() {
  const ctx = document.getElementById('polarChart');
  const { data, columns } = dashboardData;

  const col = columns[2] || columns[0];
  const values = data.map(row => row[col]);
  const counts = {};

  values.forEach(val => {
    const key = val || '(vide)';
    counts[key] = (counts[key] || 0) + 1;
  });

  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  chartInstances.polarChart = new Chart(ctx, {
    type: 'polarArea',
    data: {
      labels: sorted.map(([k]) => k),
      datasets: [{
        data: sorted.map(([, v]) => v),
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)'
        ],
        borderWidth: 2,
        borderColor: 'white'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { position: 'bottom' } }
    }
  });
}

/**
 * Graphique Top 15 valeurs
 */
function createTopValuesChart() {
  const ctx = document.getElementById('topValuesChart');
  const { data, columns } = dashboardData;

  const allValues = {};
  data.forEach(row => {
    columns.forEach(col => {
      const val = row[col];
      if (val && val !== '') {
        allValues[val] = (allValues[val] || 0) + 1;
      }
    });
  });

  const sorted = Object.entries(allValues)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15);

  chartInstances.topValuesChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sorted.map(([k]) => k),
      datasets: [{
        label: 'Occurrences',
        data: sorted.map(([, v]) => v),
        backgroundColor: 'rgba(153, 102, 255, 0.8)',
        borderColor: 'rgb(153, 102, 255)',
        borderWidth: 2
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true } }
    }
  });
}

/**
 * Graphique de tendance
 */
function createTrendChart() {
  const ctx = document.getElementById('trendChart');
  const { data, columns } = dashboardData;

  // Simuler une tendance sur les 10 premières colonnes
  const trends = columns.slice(0, 10).map(col => {
    const values = data.map(row => row[col]);
    return values.filter(v => v && v !== '').length;
  });

  chartInstances.trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: columns.slice(0, 10),
      datasets: [{
        label: 'Évolution des valeurs',
        data: trends,
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgb(75, 192, 192)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

/**
 * Graphique boîtes à moustaches (simulation)
 */
function createBoxPlotChart() {
  const ctx = document.getElementById('boxPlotChart');
  const { data, columns } = dashboardData;

  // Simuler des données de boîtes
  const boxData = columns.slice(0, 6).map(col => {
    const values = data.map(row => row[col]);
    const filled = values.filter(v => v && v !== '').length;
    return filled;
  });

  chartInstances.boxPlotChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: columns.slice(0, 6),
      datasets: [{
        label: 'Distribution',
        data: boxData,
        backgroundColor: 'rgba(255, 159, 64, 0.8)',
        borderColor: 'rgb(255, 159, 64)',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

/**
 * Création du tableau de statistiques
 */
function createStatsTable() {
  const { data, columns } = dashboardData;

  let html = '<table class="stats-table"><thead><tr>';
  html += '<th>Colonne</th>';
  html += '<th>Total</th>';
  html += '<th>Remplies</th>';
  html += '<th>Vides</th>';
  html += '<th>Taux (%)</th>';
  html += '<th>Valeurs uniques</th>';
  html += '</tr></thead><tbody>';

  columns.forEach(col => {
    const values = data.map(row => row[col]);
    const filled = values.filter(v => v && v !== '').length;
    const empty = values.filter(v => !v || v === '').length;
    const rate = Math.round((filled / data.length) * 100);
    const unique = new Set(values.filter(v => v && v !== '')).size;

    html += '<tr>';
    html += `<td><strong>${col}</strong></td>`;
    html += `<td>${data.length}</td>`;
    html += `<td>${filled}</td>`;
    html += `<td>${empty}</td>`;
    html += `<td>${rate}%</td>`;
    html += `<td>${unique}</td>`;
    html += '</tr>';
  });

  html += '</tbody></table>';
  document.getElementById('statsTable').innerHTML = html;
}

/**
 * Changer le type de graphique
 */
function changeChartType(chartId, newType) {
  if (!chartInstances[chartId]) return;

  chartInstances[chartId].destroy();
  const ctx = document.getElementById(chartId);
  const oldConfig = chartInstances[chartId].config;

  oldConfig.type = newType;
  chartInstances[chartId] = new Chart(ctx, oldConfig);
}

/**
 * Actualiser le dashboard
 */
function refreshDashboard() {
  // Détruire tous les graphiques
  Object.values(chartInstances).forEach(chart => chart.destroy());
  chartInstances = {};

  // Recharger les données
  loadData();
  initializeDashboard();

  App.Notifications.success('Dashboard actualisé !');
}

/**
 * Exporter les statistiques
 */
function exportStats() {
  const { data, columns } = dashboardData;

  let csv = 'Colonne,Total,Remplies,Vides,Taux (%),Valeurs uniques\n';

  columns.forEach(col => {
    const values = data.map(row => row[col]);
    const filled = values.filter(v => v && v !== '').length;
    const empty = values.filter(v => !v || v === '').length;
    const rate = Math.round((filled / data.length) * 100);
    const unique = new Set(values.filter(v => v && v !== '')).size;

    csv += `${col},${data.length},${filled},${empty},${rate}%,${unique}\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `statistiques_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);

  App.Notifications.success('Statistiques exportées !');
}

/**
 * Afficher un état vide
 */
function showEmptyState() {
  document.querySelector('main').innerHTML = `
    <div class="chart-empty" style="min-height: 60vh;">
      <i class="bi bi-inbox"></i>
      <p>Aucune donnée disponible</p>
      <p style="margin-top: var(--spacing-md);">
        <a href="gest_mat_improved.html" class="app-btn app-btn-primary">
          <i class="bi bi-upload"></i>
          Importer des données
        </a>
      </p>
    </div>
  `;
}

/**
 * Afficher un graphique vide
 */
function showChartEmpty(canvas, message) {
  const parent = canvas.parentElement;
  parent.innerHTML = `
    <div class="chart-empty">
      <i class="bi bi-bar-chart"></i>
      <p>${message}</p>
    </div>
  `;
}
