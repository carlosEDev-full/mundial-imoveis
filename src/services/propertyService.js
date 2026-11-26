import { INITIAL_PROPERTIES } from './mockData';

const STORAGE_KEY = 'mundial_imoveis_properties';

function getStoredProperties() {
  if (typeof window === 'undefined') return INITIAL_PROPERTIES;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PROPERTIES));
    return INITIAL_PROPERTIES;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error('Erro ao ler propriedades do localStorage:', e);
    return INITIAL_PROPERTIES;
  }
}

function saveProperties(properties) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  }
}

export const propertyService = {
  /**
   * Retorna todos os imóveis cadastrados
   */
  async list() {
    return getStoredProperties();
  },

  /**
   * Busca um imóvel por ID
   * @param {string} id 
   */
  async getById(id) {
    const list = getStoredProperties();
    return list.find((p) => p.id === id) || null;
  },

  /**
   * Filtra imóveis com base em critérios, ordenação e limite
   * @param {Object} filterCriteria 
   * @param {string} sortKey 
   * @param {number} limit 
   */
  async filter(filterCriteria = {}, sortKey = '-created_date', limit = null) {
    let result = [...getStoredProperties()];

    // Aplicar filtros
    if (filterCriteria) {
      if (filterCriteria.id) {
        result = result.filter(p => p.id === filterCriteria.id);
      }
      if (filterCriteria.status) {
        result = result.filter(p => p.status === filterCriteria.status);
      }
      if (filterCriteria.is_featured !== undefined) {
        result = result.filter(p => p.is_featured === filterCriteria.is_featured);
      }
      if (filterCriteria.transaction_type && filterCriteria.transaction_type !== 'all') {
        result = result.filter(p => p.transaction_type === filterCriteria.transaction_type);
      }
      if (filterCriteria.property_type && filterCriteria.property_type !== 'all') {
        result = result.filter(p => p.property_type === filterCriteria.property_type);
      }
      if (filterCriteria.city && filterCriteria.city !== 'all') {
        const cityTerm = filterCriteria.city.toLowerCase().replace(/-/g, ' ');
        result = result.filter(p => p.city.toLowerCase().includes(cityTerm));
      }
      if (filterCriteria.neighborhood && filterCriteria.neighborhood !== 'all') {
        const neighTerm = filterCriteria.neighborhood.toLowerCase().replace(/-/g, ' ');
        result = result.filter(p => p.neighborhood.toLowerCase().includes(neighTerm));
      }
      if (filterCriteria.bedrooms && filterCriteria.bedrooms !== 'all') {
        result = result.filter(p => p.bedrooms >= parseInt(filterCriteria.bedrooms));
      }
      if (filterCriteria.parking_spots && filterCriteria.parking_spots !== 'all') {
        result = result.filter(p => p.parking_spots >= parseInt(filterCriteria.parking_spots));
      }
      if (filterCriteria.price_min !== undefined) {
        result = result.filter(p => p.price >= filterCriteria.price_min);
      }
      if (filterCriteria.price_max !== undefined) {
        result = result.filter(p => p.price <= filterCriteria.price_max);
      }
    }

    // Ordenação
    if (sortKey) {
      const isDesc = sortKey.startsWith('-');
      const field = isDesc ? sortKey.substring(1) : sortKey;
      result.sort((a, b) => {
        let valA = a[field];
        let valB = b[field];

        if (field === 'created_date') {
          valA = new Date(valA).getTime();
          valB = new Date(valB).getTime();
        }

        if (valA < valB) return isDesc ? 1 : -1;
        if (valA > valB) return isDesc ? -1 : 1;
        return 0;
      });
    }

    // Limite de registros
    if (limit && typeof limit === 'number' && limit > 0) {
      result = result.slice(0, limit);
    }

    return result;
  },

  /**
   * Adiciona um novo imóvel
   * @param {Object} propertyData 
   */
  async create(propertyData) {
    const list = getStoredProperties();
    const newProperty = {
      id: `prop-${Date.now()}`,
      created_date: new Date().toISOString(),
      status: 'disponivel',
      ...propertyData,
    };
    list.unshift(newProperty);
    saveProperties(list);
    return newProperty;
  },

  /**
   * Atualiza dados de um imóvel existente
   * @param {string} id 
   * @param {Object} updates 
   */
  async update(id, updates) {
    const list = getStoredProperties();
    const index = list.findIndex(p => p.id === id);
    if (index === -1) return null;
    list[index] = { ...list[index], ...updates };
    saveProperties(list);
    return list[index];
  }
};
