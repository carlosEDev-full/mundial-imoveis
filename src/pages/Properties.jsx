import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { propertyService } from '@/services/propertyService';
import {
  Grid3X3, List, SlidersHorizontal, X, Building2,
  ArrowUpDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import SearchBar from '@/components/search/SearchBar';
import PropertyCard from '@/components/property/PropertyCard';

export default function PropertiesPage() {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('recent');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const urlParams = new URLSearchParams(window.location.search);
  const [activeFilters, setActiveFilters] = useState({
    transactionType: urlParams.get('transactionType') || '',
    propertyType: urlParams.get('propertyType') || '',
    city: urlParams.get('city') || '',
    neighborhood: urlParams.get('neighborhood') || '',
    bedrooms: urlParams.get('bedrooms') || '',
    price_min: urlParams.get('price_min') ? Number(urlParams.get('price_min')) : 0,
    price_max: urlParams.get('price_max') ? Number(urlParams.get('price_max')) : 5000000,
  });

  const { data: properties = [], isLoading } = useQuery({
    queryKey: ['properties'],
    queryFn: () => propertyService.filter({ status: 'disponivel' }, '-created_date'),
  });

  // Filtragem local baseada nos filtros
  const filteredProperties = properties.filter((property) => {
    if (activeFilters.transactionType && property.transaction_type !== activeFilters.transactionType) {
      return false;
    }
    if (activeFilters.propertyType && activeFilters.propertyType !== 'all' && property.property_type !== activeFilters.propertyType) {
      return false;
    }
    if (activeFilters.city && activeFilters.city !== 'all') {
      const cityFilter = activeFilters.city.toLowerCase().replace(/-/g, ' ');
      if (!property.city.toLowerCase().includes(cityFilter)) return false;
    }
    if (activeFilters.neighborhood && activeFilters.neighborhood !== 'all') {
      const neighFilter = activeFilters.neighborhood.toLowerCase().replace(/-/g, ' ');
      if (!property.neighborhood.toLowerCase().includes(neighFilter)) return false;
    }
    if (activeFilters.bedrooms && activeFilters.bedrooms !== 'all') {
      if (property.bedrooms < parseInt(activeFilters.bedrooms)) return false;
    }
    if (activeFilters.price_min > 0 && property.price < activeFilters.price_min) {
      return false;
    }
    if (activeFilters.price_max < 5000000 && property.price > activeFilters.price_max) {
      return false;
    }
    return true;
  });

  // Ordenação
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return (a.price || 0) - (b.price || 0);
      case 'price-desc':
        return (b.price || 0) - (a.price || 0);
      case 'area-desc':
        return (b.area || 0) - (a.area || 0);
      default:
        return new Date(b.created_date) - new Date(a.created_date);
    }
  });

  const activeFilterCount = Object.entries(activeFilters).filter(
    ([key, val]) => val && val !== 'all' && !(key === 'price_min' && val === 0) && !(key === 'price_max' && val === 5000000)
  ).length;

  const clearFilters = () => {
    setActiveFilters({
      transactionType: '',
      propertyType: '',
      city: '',
      neighborhood: '',
      bedrooms: '',
      price_min: 0,
      price_max: 5000000,
    });
    window.history.replaceState({}, '', window.location.pathname);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Topo com Título e Filtro Rápido */}
      <section className="bg-[#1E3A5F] pt-24 pb-16 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
              Catálogo de Imóveis
            </h1>
            <p className="text-gray-300 text-base">
              {sortedProperties.length} {sortedProperties.length === 1 ? 'imóvel disponível' : 'imóveis disponíveis'} de acordo com seus critérios
            </p>
          </motion.div>

          <SearchBar variant="compact" initialFilters={activeFilters} />
        </div>
      </section>

      {/* Resultados e Barra de Ferramentas */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-3 flex-wrap">
              {/* Botão de Filtros no Mobile */}
              <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="md:hidden gap-2">
                    <SlidersHorizontal className="w-4 h-4" />
                    Filtros
                    {activeFilterCount > 0 && (
                      <span className="bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full sm:w-96 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filtros de Busca</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <SearchBar variant="compact" initialFilters={activeFilters} />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Tags de Filtros Ativos */}
              {activeFilterCount > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  {activeFilters.transactionType && (
                    <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                      {activeFilters.transactionType === 'venda' ? 'Venda' : 'Locação'}
                      <button onClick={() => setActiveFilters({ ...activeFilters, transactionType: '' })} aria-label="Remover filtro">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {activeFilters.propertyType && activeFilters.propertyType !== 'all' && (
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                      {activeFilters.propertyType}
                      <button onClick={() => setActiveFilters({ ...activeFilters, propertyType: '' })} aria-label="Remover filtro">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  <button
                    onClick={clearFilters}
                    className="text-gray-500 hover:text-orange-600 text-xs font-semibold underline ml-1"
                  >
                    Limpar todos os filtros
                  </button>
                </div>
              )}
            </div>

            {/* Ordenação e Alternador de Visualização */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 bg-white border-gray-200 shadow-sm text-sm">
                  <ArrowUpDown className="w-4 h-4 mr-2 text-gray-500" />
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Mais recentes</SelectItem>
                  <SelectItem value="price-asc">Menor preço</SelectItem>
                  <SelectItem value="price-desc">Maior preço</SelectItem>
                  <SelectItem value="area-desc">Maior área (m²)</SelectItem>
                </SelectContent>
              </Select>

              {/* Botões Grade / Lista no Desktop */}
              <div className="hidden md:flex items-center gap-1 bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
                <button
                  onClick={() => setViewMode('grid')}
                  title="Visualização em grade"
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-[#1E3A5F] text-white shadow' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  title="Visualização em lista"
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-[#1E3A5F] text-white shadow' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Carregando */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse h-96">
                  <div className="aspect-[4/3] bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-6 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                    <div className="h-10 bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Estado Vazio */}
          {!isLoading && sortedProperties.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm"
            >
              <Building2 className="w-20 h-20 text-gray-300 mx-auto mb-5" />
              <h3 className="text-2xl font-bold text-gray-700 mb-2">
                Nenhum imóvel encontrado
              </h3>
              <p className="text-gray-500 mb-6 max-w-md mx-auto text-sm leading-relaxed">
                Tente redefinir os filtros de busca ou alterar a faixa de preço e a localidade desejada.
              </p>
              <Button onClick={clearFilters} className="bg-orange-500 hover:bg-orange-600 font-semibold">
                Limpar todos os filtros
              </Button>
            </motion.div>
          )}

          {/* Grade ou Lista de Imóveis */}
          {!isLoading && sortedProperties.length > 0 && (
            <AnimatePresence mode="wait">
              <motion.div
                key={viewMode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                    : 'grid grid-cols-1 gap-6'
                }
              >
                {sortedProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <PropertyCard property={property} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </div>
  );
}
