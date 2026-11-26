const FAVORITES_STORAGE_KEY = 'mundial_imoveis_favorites';
const FAVORITES_EVENT = 'mundial_imoveis_favorites_changed';

function getStoredFavorites() {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    return [];
  }
}

function saveFavorites(favorites) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    window.dispatchEvent(new CustomEvent(FAVORITES_EVENT, { detail: favorites }));
  }
}

export const favoriteService = {
  /**
   * Verifica se um imóvel está nos favoritos
   * @param {string} propertyId 
   * @returns {boolean}
   */
  isFavorite(propertyId) {
    const list = getStoredFavorites();
    return list.includes(propertyId);
  },

  /**
   * Alterna estado de favorito (adiciona ou remove)
   * @param {string} propertyId 
   * @returns {boolean} Novo estado (true = favoritado, false = desfavoritado)
   */
  toggleFavorite(propertyId) {
    const list = getStoredFavorites();
    const exists = list.includes(propertyId);
    let updated;
    if (exists) {
      updated = list.filter(id => id !== propertyId);
    } else {
      updated = [...list, propertyId];
    }
    saveFavorites(updated);
    return !exists;
  },

  /**
   * Retorna lista de IDs favoritados
   */
  getAll() {
    return getStoredFavorites();
  },

  /**
   * Inscreve um listener para mudanças nos favoritos
   * @param {Function} callback 
   * @returns {Function} Função para desinscrever
   */
  subscribe(callback) {
    if (typeof window === 'undefined') return () => {};
    const handler = (e) => callback(e.detail);
    window.addEventListener(FAVORITES_EVENT, handler);
    return () => window.removeEventListener(FAVORITES_EVENT, handler);
  }
};
