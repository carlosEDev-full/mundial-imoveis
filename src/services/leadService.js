const LEADS_STORAGE_KEY = 'mundial_imoveis_leads';

function getStoredLeads() {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(LEADS_STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error('Erro ao ler leads:', e);
    return [];
  }
}

function saveLeads(leads) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
  }
}

export const leadService = {
  /**
   * Salva um novo lead gerado pelo site (contato, interesse em imóvel ou anúncio)
   * @param {Object} leadData 
   */
  async create(leadData) {
    const leads = getStoredLeads();
    const newLead = {
      id: `lead-${Date.now()}`,
      created_at: new Date().toISOString(),
      status: 'novo',
      ...leadData,
    };
    leads.unshift(newLead);
    saveLeads(leads);
    console.log('[Mundial Imóveis] Novo lead registrado com sucesso:', newLead);
    return newLead;
  },

  /**
   * Lista todos os leads gravados localmente
   */
  async list() {
    return getStoredLeads();
  }
};
