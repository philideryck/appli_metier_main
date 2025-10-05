/**
 * GESTIONNAIRE DE MODALES AVANCÉES
 * Pour le gestionnaire de matériel
 * Version: 2.0.0
 */

class MatModal {
  constructor(options = {}) {
    this.options = {
      size: 'md', // sm, md, lg, xl, full
      closable: true,
      closeOnOverlayClick: true,
      closeOnEscape: true,
      headerColor: 'primary', // primary, success, warning, danger, info
      ...options
    };

    this.element = null;
    this.isOpen = false;
    this.onCloseCallbacks = [];
  }

  /**
   * Crée et affiche la modale
   */
  open(content) {
    if (this.isOpen) return this;

    this.create(content);
    document.body.appendChild(this.element);

    // Force reflow pour l'animation
    this.element.offsetHeight;

    this.isOpen = true;
    document.body.style.overflow = 'hidden';

    // Event listeners
    this.setupEventListeners();

    return this;
  }

  /**
   * Crée l'élément de modale
   */
  create(content) {
    const overlay = document.createElement('div');
    overlay.className = 'mat-modal-overlay';

    if (this.options.closeOnOverlayClick) {
      overlay.onclick = (e) => {
        if (e.target === overlay) this.close();
      };
    }

    const modal = document.createElement('div');
    modal.className = `mat-modal mat-modal-${this.options.size}`;
    modal.onclick = (e) => e.stopPropagation();

    modal.innerHTML = content;

    overlay.appendChild(modal);
    this.element = overlay;
    this.modal = modal;

    return this;
  }

  /**
   * Configure les event listeners
   */
  setupEventListeners() {
    // Bouton de fermeture
    const closeBtn = this.element.querySelector('.mat-modal-close');
    if (closeBtn) {
      closeBtn.onclick = () => this.close();
    }

    // Escape key
    if (this.options.closeOnEscape) {
      this.escapeHandler = (e) => {
        if (e.key === 'Escape' && this.isOpen) {
          this.close();
        }
      };
      document.addEventListener('keydown', this.escapeHandler);
    }
  }

  /**
   * Ferme la modale
   */
  close() {
    if (!this.isOpen) return this;

    // Callbacks avant fermeture
    this.onCloseCallbacks.forEach(cb => cb());

    // Animation de sortie
    if (this.element) {
      this.element.style.opacity = '0';
      setTimeout(() => {
        if (this.element && this.element.parentNode) {
          this.element.remove();
        }
        document.body.style.overflow = '';
        this.isOpen = false;
      }, 300);
    }

    // Cleanup
    if (this.escapeHandler) {
      document.removeEventListener('keydown', this.escapeHandler);
    }

    return this;
  }

  /**
   * Ajoute un callback à la fermeture
   */
  onClose(callback) {
    this.onCloseCallbacks.push(callback);
    return this;
  }

  /**
   * Met à jour le contenu du body
   */
  updateBody(content) {
    const body = this.element.querySelector('.mat-modal-body');
    if (body) {
      body.innerHTML = content;
    }
    return this;
  }

  /**
   * Affiche un loader dans le body
   */
  showLoading(message = 'Chargement...') {
    this.updateBody(`
      <div class="mat-modal-loading">
        <div class="mat-modal-spinner"></div>
        <p style="margin-top: var(--spacing-lg);">${message}</p>
      </div>
    `);
    return this;
  }
}

/**
 * TEMPLATES DE MODALES PRÉDÉFINIS
 *
 * Templates disponibles :
 * - detailedView : Visualisation détaillée avec navigation
 * - editRow : Édition de ligne avec indicateurs de modification
 * - statistics : Statistiques et graphiques Chart.js
 * - compareRows : Comparaison côte à côte de 2 lignes
 */
const MatModalTemplates = {
  /**
   * Modale de visualisation de détails (DEPRECATED - utiliser detailedView)
   * @deprecated Utilisez detailedView() à la place
   */
  viewDetails(data, index, total, onNavigate) {
    const fields = Object.entries(data).map(([key, value]) => {
      const isEmpty = !value || value === '';
      return `
        <div class="mat-modal-field">
          <label class="mat-modal-field-label">
            <i class="bi bi-tag"></i>
            ${MatModalTemplates.escapeHtml(key)}
          </label>
          <div class="mat-modal-field-value ${isEmpty ? 'mat-modal-field-value-empty' : ''}">
            ${isEmpty ? '(vide)' : MatModalTemplates.escapeHtml(String(value))}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="mat-modal-header">
        <div>
          <h3 class="mat-modal-title">
            <i class="bi bi-info-circle"></i>
            Détails de la ligne
          </h3>
          <div class="mat-modal-subtitle">
            Ligne ${index + 1} sur ${total}
          </div>
        </div>
        <button class="mat-modal-close" title="Fermer (Echap)">×</button>
      </div>
      <div class="mat-modal-body">
        ${onNavigate ? `
        <div class="mat-modal-nav">
          <div class="mat-nav-info">
            <i class="bi bi-list-ol"></i>
            Ligne ${index + 1} / ${total}
          </div>
          <div class="mat-nav-controls">
            <button class="app-btn app-btn-sm app-btn-secondary"
                    onclick="matModalNavigate(${index - 1})"
                    ${index === 0 ? 'disabled' : ''}>
              <i class="bi bi-chevron-left"></i>
              Précédent
            </button>
            <button class="app-btn app-btn-sm app-btn-secondary"
                    onclick="matModalNavigate(${index + 1})"
                    ${index === total - 1 ? 'disabled' : ''}>
              Suivant
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
        ` : ''}

        <div class="mat-modal-field-grid">
          ${fields}
        </div>
      </div>
      <div class="mat-modal-footer">
        <button class="app-btn app-btn-secondary" onclick="currentModal.close()">
          Fermer
        </button>
      </div>
    `;
  },

  /**
   * Modale d'édition
   */
  editRow(data, index, columns, onSave) {
    const fields = columns.map(col => {
      const value = data[col] || '';
      return `
        <div class="mat-modal-field">
          <label class="mat-modal-field-label">
            <i class="bi bi-pencil"></i>
            ${MatModalTemplates.escapeHtml(col)}
          </label>
          <input type="text"
                 class="mat-modal-field-input"
                 data-column="${MatModalTemplates.escapeHtml(col)}"
                 value="${MatModalTemplates.escapeHtml(value)}"
                 onchange="this.classList.add('modified')">
        </div>
      `;
    }).join('');

    return `
      <div class="mat-modal-header warning">
        <div>
          <h3 class="mat-modal-title">
            <i class="bi bi-pencil-square"></i>
            Modifier la ligne ${index + 1}
          </h3>
          <div class="mat-modal-subtitle">
            Les modifications seront perdues si non sauvegardées
          </div>
        </div>
        <button class="mat-modal-close">×</button>
      </div>
      <div class="mat-modal-body">
        <div class="mat-modal-alert warning">
          <i class="bi bi-exclamation-triangle" style="font-size: 1.5rem;"></i>
          <div>
            <strong>Attention :</strong> Les champs modifiés apparaîtront en jaune.
            N'oubliez pas de sauvegarder vos modifications.
          </div>
        </div>

        <div class="mat-modal-field-grid">
          ${fields}
        </div>
      </div>
      <div class="mat-modal-footer mat-modal-footer-between">
        <button class="app-btn app-btn-secondary" onclick="currentModal.close()">
          <i class="bi bi-x-circle"></i>
          Annuler
        </button>
        <button class="app-btn app-btn-success" onclick="matModalSaveEdit(${index})">
          <i class="bi bi-check-circle"></i>
          Sauvegarder
        </button>
      </div>
    `;
  },

  /**
   * Modale de statistiques avec graphiques
   */
  statistics(data, columns) {
    const stats = MatModalTemplates.calculateStats(data, columns);
    const advancedStats = MatModalTemplates.calculateAdvancedStats(data, columns);

    const statsCards = columns.slice(0, 6).map(col => {
      const colStats = stats[col] || {};
      return `
        <div class="app-card" style="margin: 0;">
          <h5 style="font-size: var(--text-sm); color: var(--gray-600); margin-bottom: var(--spacing-sm);">
            ${MatModalTemplates.escapeHtml(col)}
          </h5>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-sm); font-size: var(--text-xs);">
            <div>
              <div style="color: var(--gray-500);">Valeurs uniques</div>
              <div style="font-weight: 700; color: var(--primary-color);">${colStats.unique || 0}</div>
            </div>
            <div>
              <div style="color: var(--gray-500);">Vides</div>
              <div style="font-weight: 700; color: var(--danger-color);">${colStats.empty || 0}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="mat-modal-header info">
        <div>
          <h3 class="mat-modal-title">
            <i class="bi bi-bar-chart"></i>
            Statistiques des données
          </h3>
          <div class="mat-modal-subtitle">
            Analyse de ${data.length} lignes et ${columns.length} colonnes
          </div>
        </div>
        <button class="mat-modal-close">×</button>
      </div>
      <div class="mat-modal-body">
        <!-- Vue d'ensemble générale -->
        <div class="mat-modal-field-group">
          <h4 class="mat-modal-field-group-title">
            <i class="bi bi-clipboard-data"></i>
            Vue d'ensemble
          </h4>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: var(--spacing-md);">
            <div class="mat-stat-card">
              <div class="mat-stat-number">${data.length}</div>
              <div class="mat-stat-label">Total lignes</div>
            </div>
            <div class="mat-stat-card">
              <div class="mat-stat-number">${columns.length}</div>
              <div class="mat-stat-label">Colonnes</div>
            </div>
            <div class="mat-stat-card">
              <div class="mat-stat-number">${stats.totalCells || 0}</div>
              <div class="mat-stat-label">Cellules</div>
            </div>
            <div class="mat-stat-card">
              <div class="mat-stat-number" style="color: var(--danger-color);">${stats.emptyCells || 0}</div>
              <div class="mat-stat-label">Cellules vides</div>
            </div>
          </div>
        </div>

        <div class="mat-modal-divider-thick"></div>

        <!-- Statistiques Entrées et FEB -->
        ${advancedStats.hasEntreesOrFeb ? `
        <div class="mat-modal-field-group">
          <h4 class="mat-modal-field-group-title">
            <i class="bi bi-door-open"></i>
            Analyse Entrées et FEB
          </h4>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
            ${advancedStats.entreesStats ? `
            <div class="app-card" style="margin: 0; background: linear-gradient(135deg, var(--success-light), white);">
              <h5 style="font-size: var(--text-base); color: var(--success-dark); margin-bottom: var(--spacing-md); font-weight: 700;">
                <i class="bi bi-box-arrow-in-right"></i> Entrées
              </h5>
              <div style="display: grid; gap: var(--spacing-sm);">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: var(--gray-600); font-size: var(--text-sm);">Total:</span>
                  <span style="font-weight: 700; font-size: var(--text-lg); color: var(--success-color);">${advancedStats.entreesStats.total}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: var(--gray-600); font-size: var(--text-sm);">Renseignées:</span>
                  <span style="font-weight: 600; color: var(--success-dark);">${advancedStats.entreesStats.filled}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: var(--gray-600); font-size: var(--text-sm);">Vides:</span>
                  <span style="font-weight: 600; color: var(--danger-color);">${advancedStats.entreesStats.empty}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: var(--gray-600); font-size: var(--text-sm);">Taux remplissage:</span>
                  <span style="font-weight: 700; color: var(--primary-color);">${advancedStats.entreesStats.fillRate}%</span>
                </div>
              </div>
            </div>
            ` : ''}

            ${advancedStats.febStats ? `
            <div class="app-card" style="margin: 0; background: linear-gradient(135deg, var(--info-light), white);">
              <h5 style="font-size: var(--text-base); color: var(--info-dark); margin-bottom: var(--spacing-md); font-weight: 700;">
                <i class="bi bi-file-earmark-check"></i> FEB
              </h5>
              <div style="display: grid; gap: var(--spacing-sm);">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: var(--gray-600); font-size: var(--text-sm);">Total:</span>
                  <span style="font-weight: 700; font-size: var(--text-lg); color: var(--info-color);">${advancedStats.febStats.total}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: var(--gray-600); font-size: var(--text-sm);">Renseignées:</span>
                  <span style="font-weight: 600; color: var(--info-dark);">${advancedStats.febStats.filled}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: var(--gray-600); font-size: var(--text-sm);">Vides:</span>
                  <span style="font-weight: 600; color: var(--danger-color);">${advancedStats.febStats.empty}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: var(--gray-600); font-size: var(--text-sm);">Taux remplissage:</span>
                  <span style="font-weight: 700; color: var(--primary-color);">${advancedStats.febStats.fillRate}%</span>
                </div>
              </div>
            </div>
            ` : ''}
          </div>

          ${advancedStats.entreesValues && advancedStats.entreesValues.length > 0 ? `
          <div class="app-card" style="margin-bottom: var(--spacing-lg); background: var(--gray-50);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md);">
              <h6 style="font-size: var(--text-sm); font-weight: 700; margin: 0; color: var(--gray-700);">
                <i class="bi bi-pie-chart"></i> Répartition des Entrées (${advancedStats.entreesValues.length} valeur${advancedStats.entreesValues.length > 1 ? 's' : ''})
              </h6>
              <span class="app-badge app-badge-success">${advancedStats.entreesValues.length} total</span>
            </div>

            <!-- Graphique Entrées -->
            <div style="margin-bottom: var(--spacing-lg); background: white; padding: var(--spacing-md); border-radius: var(--border-radius-lg);">
              <canvas id="entreesChartCanvas" style="max-height: 300px;"></canvas>
            </div>

            <div style="max-height: 400px; overflow-y: auto; padding-right: var(--spacing-sm);">
              <div style="display: grid; gap: var(--spacing-sm);">
                ${advancedStats.entreesValues.map((item, index) => `
                  <div style="display: flex; align-items: center; gap: var(--spacing-md); padding: var(--spacing-xs); background: white; border-radius: var(--border-radius-md); transition: all 0.2s ease;" onmouseover="this.style.background='var(--success-light)'" onmouseout="this.style.background='white'">
                    <span style="min-width: 30px; text-align: right; color: var(--gray-400); font-size: var(--text-xs); font-weight: 600;">#${index + 1}</span>
                    <div style="flex: 1; background: var(--gray-200); border-radius: var(--border-radius-full); height: 10px; overflow: hidden;">
                      <div style="background: linear-gradient(90deg, var(--success-color), var(--success-dark)); height: 100%; width: ${item.percentage}%; transition: width 0.3s ease;"></div>
                    </div>
                    <span style="min-width: 60px; text-align: right; font-weight: 700; font-size: var(--text-sm); color: var(--success-dark);">${item.count}</span>
                    <span style="min-width: 150px; color: var(--gray-700); font-size: var(--text-sm); font-weight: 500;">${MatModalTemplates.escapeHtml(item.value) || '<em style="color: var(--gray-400);">(vide)</em>'}</span>
                    <span style="min-width: 60px; text-align: right; color: var(--gray-600); font-size: var(--text-sm); font-weight: 600;">${item.percentage}%</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
          ` : ''}

          ${advancedStats.febValues && advancedStats.febValues.length > 0 ? `
          <div class="app-card" style="background: var(--gray-50);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md);">
              <h6 style="font-size: var(--text-sm); font-weight: 700; margin: 0; color: var(--gray-700);">
                <i class="bi bi-pie-chart"></i> Répartition des FEB (${advancedStats.febValues.length} valeur${advancedStats.febValues.length > 1 ? 's' : ''})
              </h6>
              <span class="app-badge app-badge-info">${advancedStats.febValues.length} total</span>
            </div>

            <!-- Graphique FEB -->
            <div style="margin-bottom: var(--spacing-lg); background: white; padding: var(--spacing-md); border-radius: var(--border-radius-lg);">
              <canvas id="febChartCanvas" style="max-height: 300px;"></canvas>
            </div>

            <div style="max-height: 400px; overflow-y: auto; padding-right: var(--spacing-sm);">
              <div style="display: grid; gap: var(--spacing-sm);">
                ${advancedStats.febValues.map((item, index) => `
                  <div style="display: flex; align-items: center; gap: var(--spacing-md); padding: var(--spacing-xs); background: white; border-radius: var(--border-radius-md); transition: all 0.2s ease;" onmouseover="this.style.background='var(--info-light)'" onmouseout="this.style.background='white'">
                    <span style="min-width: 30px; text-align: right; color: var(--gray-400); font-size: var(--text-xs); font-weight: 600;">#${index + 1}</span>
                    <div style="flex: 1; background: var(--gray-200); border-radius: var(--border-radius-full); height: 10px; overflow: hidden;">
                      <div style="background: linear-gradient(90deg, var(--info-color), var(--info-dark)); height: 100%; width: ${item.percentage}%; transition: width 0.3s ease;"></div>
                    </div>
                    <span style="min-width: 60px; text-align: right; font-weight: 700; font-size: var(--text-sm); color: var(--info-dark);">${item.count}</span>
                    <span style="min-width: 150px; color: var(--gray-700); font-size: var(--text-sm); font-weight: 500;">${MatModalTemplates.escapeHtml(item.value) || '<em style="color: var(--gray-400);">(vide)</em>'}</span>
                    <span style="min-width: 60px; text-align: right; color: var(--gray-600); font-size: var(--text-sm); font-weight: 600;">${item.percentage}%</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
          ` : ''}
        </div>

        <div class="mat-modal-divider-thick"></div>
        ` : ''}

        <!-- Statistiques par colonne -->
        <div class="mat-modal-field-group">
          <h4 class="mat-modal-field-group-title">
            <i class="bi bi-graph-up"></i>
            Statistiques par colonne
          </h4>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: var(--spacing-md);">
            ${statsCards}
          </div>
        </div>

        <!-- Graphique général -->
        <div class="mat-modal-chart-container" id="statsChart">
          <canvas id="statsChartCanvas"></canvas>
        </div>
      </div>
      <div class="mat-modal-footer">
        <button class="app-btn app-btn-secondary" onclick="currentModal.close()">
          Fermer
        </button>
        <button class="app-btn app-btn-primary" onclick="matModalExportStats()">
          <i class="bi bi-download"></i>
          Exporter le rapport
        </button>
      </div>
    `;
  },

  /**
   * Modale de comparaison de lignes
   */
  compareRows(row1, row2, index1, index2, columns) {
    const comparison = columns.map(col => {
      const val1 = row1[col] || '';
      const val2 = row2[col] || '';
      const isDifferent = val1 !== val2;

      return `
        <tr style="${isDifferent ? 'background: var(--warning-light);' : ''}">
          <td style="font-weight: 600;">${MatModalTemplates.escapeHtml(col)}</td>
          <td ${isDifferent ? 'style="color: var(--danger-color);"' : ''}>
            ${val1 || '<em style="color: var(--gray-400);">(vide)</em>'}
          </td>
          <td ${isDifferent ? 'style="color: var(--success-color);"' : ''}>
            ${val2 || '<em style="color: var(--gray-400);">(vide)</em>'}
          </td>
          <td style="text-align: center;">
            ${isDifferent ? '<i class="bi bi-exclamation-circle" style="color: var(--warning-color);"></i>' : '<i class="bi bi-check-circle" style="color: var(--success-color);"></i>'}
          </td>
        </tr>
      `;
    }).join('');

    const differences = columns.filter(col => (row1[col] || '') !== (row2[col] || '')).length;

    return `
      <div class="mat-modal-header">
        <div>
          <h3 class="mat-modal-title">
            <i class="bi bi-arrow-left-right"></i>
            Comparer les lignes
          </h3>
          <div class="mat-modal-subtitle">
            Ligne ${index1 + 1} vs Ligne ${index2 + 1} - ${differences} différence(s)
          </div>
        </div>
        <button class="mat-modal-close">×</button>
      </div>
      <div class="mat-modal-body">
        ${differences > 0 ? `
        <div class="mat-modal-alert warning">
          <i class="bi bi-exclamation-triangle" style="font-size: 1.5rem;"></i>
          <div>
            <strong>${differences} différence(s) détectée(s)</strong><br>
            Les lignes surlignées en jaune indiquent des valeurs différentes.
          </div>
        </div>
        ` : `
        <div class="mat-modal-alert success">
          <i class="bi bi-check-circle" style="font-size: 1.5rem;"></i>
          <div>
            <strong>Lignes identiques</strong><br>
            Aucune différence détectée entre ces deux lignes.
          </div>
        </div>
        `}

        <table class="mat-modal-table">
          <thead>
            <tr>
              <th>Champ</th>
              <th>Ligne ${index1 + 1}</th>
              <th>Ligne ${index2 + 1}</th>
              <th style="text-align: center;">Statut</th>
            </tr>
          </thead>
          <tbody>
            ${comparison}
          </tbody>
        </table>
      </div>
      <div class="mat-modal-footer">
        <button class="app-btn app-btn-secondary" onclick="currentModal.close()">
          Fermer
        </button>
      </div>
    `;
  },

  /**
   * Modale de visualisation détaillée
   */
  detailedView(data, index, total, onNavigate) {
    const fields = Object.entries(data).map(([key, value]) => {
      const isEmpty = !value || value === '';
      return `
        <div class="mat-modal-field">
          <label class="mat-modal-field-label">
            <i class="bi bi-tag"></i>
            ${MatModalTemplates.escapeHtml(key)}
          </label>
          <div class="mat-modal-field-value ${isEmpty ? 'mat-modal-field-value-empty' : ''}">
            ${isEmpty ? '<em style="color: var(--gray-400);">(vide)</em>' : MatModalTemplates.escapeHtml(String(value))}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="mat-modal-header">
        <div>
          <h3 class="mat-modal-title">
            <i class="bi bi-eye"></i>
            Détails de la ligne ${index + 1}
          </h3>
          <div class="mat-modal-subtitle">
            Ligne ${index + 1} sur ${total}
          </div>
        </div>
        <button class="mat-modal-close" title="Fermer (Echap)">×</button>
      </div>
      <div class="mat-modal-body">
        ${onNavigate ? `
        <div class="mat-modal-nav">
          <div class="mat-nav-info">
            <i class="bi bi-list-ol"></i>
            Ligne ${index + 1} / ${total}
          </div>
          <div class="mat-nav-controls">
            <button class="app-btn app-btn-sm app-btn-secondary"
                    onclick="matModalNavigate(${index - 1})"
                    ${index === 0 ? 'disabled' : ''}>
              <i class="bi bi-chevron-left"></i>
              Précédent
            </button>
            <button class="app-btn app-btn-sm app-btn-secondary"
                    onclick="matModalNavigate(${index + 1})"
                    ${index === total - 1 ? 'disabled' : ''}>
              Suivant
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
        ` : ''}

        <div class="mat-modal-field-grid">
          ${fields}
        </div>
      </div>
      <div class="mat-modal-footer">
        <button class="app-btn app-btn-secondary" onclick="currentModal.close()">
          <i class="bi bi-x-circle"></i>
          Fermer
        </button>
        <button class="app-btn app-btn-primary" onclick="matModalEdit(${index})">
          <i class="bi bi-pencil"></i>
          Modifier
        </button>
      </div>
    `;
  },

  /**
   * Helpers
   */
  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    const div = document.createElement('div');
    div.textContent = String(str);
    return div.innerHTML;
  },

  calculateStats(data, columns) {
    const stats = {
      totalCells: data.length * columns.length,
      emptyCells: 0
    };

    columns.forEach(col => {
      const values = data.map(row => row[col]);
      const unique = new Set(values.filter(v => v && v !== '')).size;
      const empty = values.filter(v => !v || v === '').length;

      stats[col] = { unique, empty };
      stats.emptyCells += empty;
    });

    return stats;
  },

  /**
   * Modale graphiques pour une ligne spécifique
   */
  rowCharts(row, columns, index, total) {
    return `
      <div class="mat-modal-header primary">
        <div>
          <h3 class="mat-modal-title">
            <i class="bi bi-bar-chart-fill"></i>
            Entrées / DT - Ligne ${index + 1}
          </h3>
          <div class="mat-modal-subtitle">
            Statistiques Entrées et DT de cette ligne
          </div>
        </div>
        <button class="mat-modal-close">×</button>
      </div>
      <div class="mat-modal-body">
        <!-- Navigation -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-lg); padding: var(--spacing-md); background: var(--gray-50); border-radius: var(--border-radius-md);">
          <button class="app-btn app-btn-sm app-btn-secondary"
                  onclick="matModalNavigate(${index - 1})"
                  ${index === 0 ? 'disabled' : ''}>
            <i class="bi bi-chevron-left"></i> Précédent
          </button>
          <span style="font-weight: 600; color: var(--gray-700);">
            Ligne ${index + 1} sur ${total}
          </span>
          <button class="app-btn app-btn-sm app-btn-secondary"
                  onclick="matModalNavigate(${index + 1})"
                  ${index === total - 1 ? 'disabled' : ''}>
            Suivant <i class="bi bi-chevron-right"></i>
          </button>
        </div>

        <!-- Sélecteur de colonnes -->
        <div class="app-card" style="margin-bottom: var(--spacing-lg);">
          <h5 style="font-size: var(--text-base); font-weight: 700; margin-bottom: var(--spacing-md);">
            <i class="bi bi-sliders"></i> Choisir les colonnes à analyser
          </h5>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md);">
            <div>
              <label style="display: block; font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--spacing-xs); color: var(--gray-700);">
                Colonne 1
              </label>
              <select id="rowCol1_${index}" class="app-input" style="width: 100%;">
                ${columns.map(col => `<option value="${col}">${col}</option>`).join('')}
              </select>
            </div>
            <div>
              <label style="display: block; font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--spacing-xs); color: var(--gray-700);">
                Colonne 2
              </label>
              <select id="rowCol2_${index}" class="app-input" style="width: 100%;">
                ${columns.map(col => `<option value="${col}">${col}</option>`).join('')}
              </select>
            </div>
          </div>
          <button class="app-btn app-btn-primary" onclick="updateRowCharts(${index})" style="margin-top: var(--spacing-md); width: 100%;">
            <i class="bi bi-arrow-clockwise"></i> Actualiser les graphiques
          </button>
        </div>

        <!-- Statistiques et Graphiques -->
        <div id="rowFebEntreesStats_${index}"></div>
      </div>
      <div class="mat-modal-footer mat-modal-footer-between">
        <button class="app-btn app-btn-secondary" onclick="currentModal.close()">
          <i class="bi bi-x-circle"></i>
          Fermer
        </button>
        <button class="app-btn app-btn-info" onclick="matModalEdit(${index})">
          <i class="bi bi-eye"></i>
          Voir détails
        </button>
      </div>
    `;
  },

  /**
   * Calcule les statistiques avancées pour Entrées et FEB
   */
  calculateAdvancedStats(data, columns) {
    const result = {
      hasEntreesOrFeb: false,
      entreesStats: null,
      febStats: null,
      entreesValues: null,
      febValues: null
    };

    // Rechercher les colonnes "Entrées" et "FEB" (insensible à la casse)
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

    // Analyse des Entrées
    if (entreesCol) {
      result.hasEntreesOrFeb = true;
      const values = data.map(row => row[entreesCol]);
      const filled = values.filter(v => v && v !== '');
      const empty = values.filter(v => !v || v === '');

      result.entreesStats = {
        total: data.length,
        filled: filled.length,
        empty: empty.length,
        fillRate: Math.round((filled.length / data.length) * 100)
      };

      // Comptage des valeurs
      const valueCounts = {};
      values.forEach(val => {
        const key = val || '(vide)';
        valueCounts[key] = (valueCounts[key] || 0) + 1;
      });

      // Tri par nombre d'occurrences
      result.entreesValues = Object.entries(valueCounts)
        .map(([value, count]) => ({
          value,
          count,
          percentage: Math.round((count / data.length) * 100)
        }))
        .sort((a, b) => b.count - a.count);
    }

    // Analyse des FEB
    if (febCol) {
      result.hasEntreesOrFeb = true;
      const values = data.map(row => row[febCol]);
      const filled = values.filter(v => v && v !== '');
      const empty = values.filter(v => !v || v === '');

      result.febStats = {
        total: data.length,
        filled: filled.length,
        empty: empty.length,
        fillRate: Math.round((filled.length / data.length) * 100)
      };

      // Comptage des valeurs
      const valueCounts = {};
      values.forEach(val => {
        const key = val || '(vide)';
        valueCounts[key] = (valueCounts[key] || 0) + 1;
      });

      // Tri par nombre d'occurrences
      result.febValues = Object.entries(valueCounts)
        .map(([value, count]) => ({
          value,
          count,
          percentage: Math.round((count / data.length) * 100)
        }))
        .sort((a, b) => b.count - a.count);
    }

    return result;
  }
};

/**
 * Fonctions globales pour les événements des modales
 */
let currentModal = null;
let currentModalData = null;

function matModalNavigate(index) {
  if (!currentModalData || !currentModalData.onNavigate) return;
  currentModalData.onNavigate(index);
}

function matModalEdit(index) {
  if (!currentModalData || !currentModalData.onEdit) return;
  currentModal.close();
  currentModalData.onEdit(index);
}

function matModalSaveEdit(index) {
  const inputs = document.querySelectorAll('.mat-modal-field-input');
  const updates = {};

  inputs.forEach(input => {
    const column = input.dataset.column;
    updates[column] = input.value;
  });

  if (currentModalData && currentModalData.onSave) {
    currentModalData.onSave(index, updates);
  }

  currentModal.close();
  App.Notifications.success('Modifications sauvegardées !');
}

function matModalExportStats() {
  App.Notifications.info('Export du rapport en cours...');
  // À implémenter
}

/**
 * Export global
 */
window.MatModal = MatModal;
window.MatModalTemplates = MatModalTemplates;
