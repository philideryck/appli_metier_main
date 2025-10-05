/**
 * FICHIER JAVASCRIPT COMMUN
 * Application Métier - Composants et fonctions réutilisables
 * Version: 1.0.0
 */

/* ===== CONFIGURATION GLOBALE ===== */
const AppConfig = {
  appName: 'NiceAdmin - Application Métier',
  version: '1.0.0',
  defaultLocale: 'fr-FR',
  storagePrefix: 'app_metier_',

  // Structure du menu de navigation
  navigationMenu: [
    {
      heading: 'Accueil',
      items: [
        { href: 'index.html', icon: 'bi-grid', text: 'Accueil', active: false }
      ]
    },
    {
      heading: 'Gestion des documents',
      items: [
        { href: 'gest_doc.html', icon: 'bi-file-earmark-text', text: 'Gestionnaire Documents', active: false },
        { href: 'document_manager.html', icon: 'bi-folder2-open', text: 'Document Manager', active: false }
      ]
    },
    {
      heading: 'Gestion du matériel',
      items: [
        { href: 'gest_mat.html', icon: 'bi-tools', text: 'Gestionnaire Matériel', active: false },
        { href: 'fiabilisation9.html', icon: 'bi-gear-fill', text: 'Fiabilisation', active: false },
        { href: 'ana_mat_import.html', icon: 'bi-box-seam-fill', text: 'Analyse import matériels', active: false }
      ]
    },
    {
      heading: 'Informations & Activités',
      items: [
        { href: 'information_manager.html', icon: 'bi-info-circle', text: 'Information Manager', active: false },
        { href: 'timeline_action.html', icon: 'bi-clock-history', text: 'Timeline Action', active: false },
        { href: 'liste_domaine.html', icon: 'bi-list-task', text: 'Liste domaine', active: false },
        { href: 'tao.html', icon: 'bi-bus-front-fill', text: 'TAO', active: false },
        { href: 'mel.html', icon: 'bi-envelope-at', text: 'Messagerie', active: false }
      ]
    }
  ]
};

/* ===== GESTIONNAIRE DE STOCKAGE LOCAL ===== */
const AppStorage = {
  /**
   * Sauvegarde une valeur dans localStorage avec préfixe
   */
  set(key, value) {
    try {
      const prefixedKey = AppConfig.storagePrefix + key;
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(prefixedKey, serializedValue);
      return true;
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      return false;
    }
  },

  /**
   * Récupère une valeur depuis localStorage
   */
  get(key, defaultValue = null) {
    try {
      const prefixedKey = AppConfig.storagePrefix + key;
      const item = localStorage.getItem(prefixedKey);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Erreur lors de la lecture:', error);
      return defaultValue;
    }
  },

  /**
   * Supprime une valeur du localStorage
   */
  remove(key) {
    try {
      const prefixedKey = AppConfig.storagePrefix + key;
      localStorage.removeItem(prefixedKey);
      return true;
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      return false;
    }
  },

  /**
   * Vide complètement le localStorage de l'application
   */
  clear() {
    try {
      Object.keys(localStorage)
        .filter(key => key.startsWith(AppConfig.storagePrefix))
        .forEach(key => localStorage.removeItem(key));
      return true;
    } catch (error) {
      console.error('Erreur lors du nettoyage:', error);
      return false;
    }
  }
};

/* ===== UTILITAIRES DE FORMATAGE ===== */
const AppUtils = {
  /**
   * Formate une date au format français
   */
  formatDate(date, options = {}) {
    const defaultOptions = {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      ...options
    };

    try {
      const dateObj = date instanceof Date ? date : new Date(date);
      return dateObj.toLocaleDateString(AppConfig.defaultLocale, defaultOptions);
    } catch (error) {
      console.error('Erreur de formatage de date:', error);
      return '';
    }
  },

  /**
   * Formate une date avec heure
   */
  formatDateTime(date) {
    return this.formatDate(date, {
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  /**
   * Tronque un texte à une longueur maximale
   */
  truncateText(text, maxLength = 50, suffix = '...') {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength - suffix.length) + suffix;
  },

  /**
   * Débounce une fonction
   */
  debounce(func, delay = 300) {
    let timeoutId;
    return function (...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
  },

  /**
   * Génère un ID unique
   */
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  },

  /**
   * Normalise une chaîne pour la recherche (sans accents, minuscules)
   */
  normalizeString(str) {
    if (!str) return '';
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  },

  /**
   * Copie du texte dans le presse-papiers
   */
  async copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      } else {
        // Fallback pour les navigateurs plus anciens
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        const success = document.execCommand('copy');
        document.body.removeChild(textArea);
        return success;
      }
    } catch (error) {
      console.error('Erreur lors de la copie:', error);
      return false;
    }
  }
};

/* ===== GESTIONNAIRE DE NOTIFICATIONS ===== */
const AppNotifications = {
  /**
   * Affiche une notification toast
   */
  show(message, type = 'info', duration = 3000) {
    const container = this._getOrCreateContainer();
    const notification = this._createNotification(message, type);

    container.appendChild(notification);

    // Animation d'entrée
    setTimeout(() => notification.classList.add('show'), 10);

    // Suppression automatique
    if (duration > 0) {
      setTimeout(() => this.remove(notification), duration);
    }

    return notification;
  },

  /**
   * Affiche une notification de succès
   */
  success(message, duration = 3000) {
    return this.show(message, 'success', duration);
  },

  /**
   * Affiche une notification d'erreur
   */
  error(message, duration = 5000) {
    return this.show(message, 'danger', duration);
  },

  /**
   * Affiche une notification d'avertissement
   */
  warning(message, duration = 4000) {
    return this.show(message, 'warning', duration);
  },

  /**
   * Affiche une notification d'information
   */
  info(message, duration = 3000) {
    return this.show(message, 'info', duration);
  },

  /**
   * Supprime une notification
   */
  remove(notification) {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  },

  /**
   * Crée le conteneur de notifications s'il n'existe pas
   */
  _getOrCreateContainer() {
    let container = document.getElementById('app-notifications-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'app-notifications-container';
      container.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
        max-width: 400px;
      `;
      document.body.appendChild(container);
    }
    return container;
  },

  /**
   * Crée un élément de notification
   */
  _createNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `app-alert app-alert-${type}`;
    notification.style.cssText = `
      opacity: 0;
      transform: translateX(400px);
      transition: all 0.3s ease-in-out;
      cursor: pointer;
      position: relative;
      padding-right: 40px;
    `;

    // Icône selon le type
    const icons = {
      success: '✅',
      danger: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };

    notification.innerHTML = `
      ${icons[type] || ''} ${message}
      <button style="
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        background: none;
        border: none;
        font-size: 20px;
        cursor: pointer;
        opacity: 0.7;
        color: inherit;
      " onclick="this.parentElement.style.opacity='0'; setTimeout(() => this.parentElement.remove(), 300)">×</button>
    `;

    notification.classList.add('show');
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(0)';

    notification.addEventListener('click', (e) => {
      if (e.target.tagName !== 'BUTTON') {
        this.remove(notification);
      }
    });

    return notification;
  }
};

/* ===== GESTIONNAIRE DE SIDEBAR ===== */
const AppSidebar = {
  /**
   * Initialise la sidebar avec le menu de navigation
   */
  init() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    // Détecte la page active
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Met à jour le menu de navigation
    this.updateActiveState(currentPage);
  },

  /**
   * Met à jour l'état actif des liens de navigation
   */
  updateActiveState(currentPage) {
    // Retire toutes les classes 'active'
    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
      link.classList.remove('active');
      link.classList.add('collapsed');
    });

    // Ajoute la classe 'active' au lien correspondant
    const activeLink = document.querySelector(`.sidebar .nav-link[href="${currentPage}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
      activeLink.classList.remove('collapsed');
    }
  },

  /**
   * Toggle la sidebar sur mobile
   */
  toggle() {
    document.body.classList.toggle('toggle-sidebar');
  }
};

/* ===== GESTIONNAIRE DE THÈME ===== */
const AppTheme = {
  /**
   * Initialise le thème
   */
  init() {
    const savedTheme = AppStorage.get('theme', 'light');
    this.setTheme(savedTheme);
  },

  /**
   * Définit le thème
   */
  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    AppStorage.set('theme', theme);
  },

  /**
   * Bascule entre les thèmes
   */
  toggle() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
    return newTheme;
  },

  /**
   * Obtient le thème actuel
   */
  getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }
};

/* ===== GESTIONNAIRE DE FORMULAIRES ===== */
const AppForms = {
  /**
   * Valide un formulaire
   */
  validate(formElement) {
    if (!formElement) return false;

    let isValid = true;
    const inputs = formElement.querySelectorAll('input[required], textarea[required], select[required]');

    inputs.forEach(input => {
      if (!input.value.trim()) {
        this.showError(input, 'Ce champ est requis');
        isValid = false;
      } else {
        this.clearError(input);
      }
    });

    return isValid;
  },

  /**
   * Affiche une erreur sur un champ
   */
  showError(input, message) {
    this.clearError(input);

    input.classList.add('is-invalid');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'app-form-error';
    errorDiv.textContent = message;
    input.parentElement.appendChild(errorDiv);
  },

  /**
   * Efface l'erreur d'un champ
   */
  clearError(input) {
    input.classList.remove('is-invalid');
    const errorDiv = input.parentElement.querySelector('.app-form-error');
    if (errorDiv) errorDiv.remove();
  },

  /**
   * Réinitialise un formulaire
   */
  reset(formElement) {
    if (!formElement) return;

    formElement.reset();
    formElement.querySelectorAll('.is-invalid').forEach(input => {
      this.clearError(input);
    });
  },

  /**
   * Sérialise un formulaire en objet
   */
  serialize(formElement) {
    if (!formElement) return {};

    const formData = new FormData(formElement);
    const object = {};

    formData.forEach((value, key) => {
      if (object[key]) {
        if (!Array.isArray(object[key])) {
          object[key] = [object[key]];
        }
        object[key].push(value);
      } else {
        object[key] = value;
      }
    });

    return object;
  }
};

/* ===== GESTIONNAIRE DE MODALES ===== */
const AppModal = {
  /**
   * Ouvre une modale Bootstrap
   */
  open(modalId) {
    const modalElement = document.getElementById(modalId);
    if (modalElement && typeof bootstrap !== 'undefined') {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
      return modal;
    }
    return null;
  },

  /**
   * Ferme une modale Bootstrap
   */
  close(modalId) {
    const modalElement = document.getElementById(modalId);
    if (modalElement && typeof bootstrap !== 'undefined') {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }
  },

  /**
   * Crée une modale de confirmation
   */
  confirm(title, message, onConfirm, onCancel) {
    const modalId = 'app-confirm-modal-' + AppUtils.generateId();

    const modalHtml = `
      <div class="modal fade" id="${modalId}" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">${title}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              ${message}
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
              <button type="button" class="btn btn-primary" id="${modalId}-confirm">Confirmer</button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    const modalElement = document.getElementById(modalId);
    const confirmBtn = document.getElementById(`${modalId}-confirm`);

    confirmBtn.addEventListener('click', () => {
      if (onConfirm) onConfirm();
      this.close(modalId);
      setTimeout(() => modalElement.remove(), 300);
    });

    modalElement.addEventListener('hidden.bs.modal', () => {
      if (onCancel) onCancel();
      setTimeout(() => modalElement.remove(), 300);
    });

    this.open(modalId);
  }
};

/* ===== INITIALISATION GLOBALE ===== */
document.addEventListener('DOMContentLoaded', () => {
  console.log(`${AppConfig.appName} v${AppConfig.version} - Chargement terminé`);

  // Initialisation des composants
  AppSidebar.init();
  AppTheme.init();

  // Gestion du toggle de la sidebar
  const toggleBtn = document.querySelector('.toggle-sidebar-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => AppSidebar.toggle());
  }

  // Gestion du bouton retour en haut
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        backToTop.classList.add('active');
      } else {
        backToTop.classList.remove('active');
      }
    });
  }
});

/* ===== EXPORT GLOBAL ===== */
window.App = {
  Config: AppConfig,
  Storage: AppStorage,
  Utils: AppUtils,
  Notifications: AppNotifications,
  Sidebar: AppSidebar,
  Theme: AppTheme,
  Forms: AppForms,
  Modal: AppModal
};
