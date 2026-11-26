import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Search, Home, MapPin, DollarSign, Bed, Car, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

const propertyTypes = [
  { value: 'all', label: 'Todos os tipos' },
  { value: 'apartamento', label: 'Apartamento' },
  { value: 'casa', label: 'Casa' },
  { value: 'cobertura', label: 'Cobertura' },
  { value: 'terreno', label: 'Terreno' },
  { value: 'comercial', label: 'Comercial' },
  { value: 'kitnet', label: 'Kitnet / Studio' },
  { value: 'chacara', label: 'Chácara' },
  { value: 'fazenda', label: 'Fazenda' },
];

const cities = [
  { value: 'all', label: 'Todas as cidades' },
  { value: 'sao-paulo', label: 'São Paulo' },
  { value: 'campinas', label: 'Campinas' },
  { value: 'guarulhos', label: 'Guarulhos' },
  { value: 'santos', label: 'Santos' },
  { value: 'ribeirao-preto', label: 'Ribeirão Preto' },
];

const neighborhoods = [
  { value: 'all', label: 'Todos os bairros' },
  { value: 'jardins', label: 'Jardins' },
  { value: 'moema', label: 'Moema' },
  { value: 'pinheiros', label: 'Pinheiros' },
  { value: 'vila-mariana', label: 'Vila Mariana' },
  { value: 'itaim-bibi', label: 'Itaim Bibi' },
  { value: 'gonzaga', label: 'Gonzaga' },
];

export default function SearchBar({ variant = 'hero', initialFilters = {} }) {
  const navigate = useNavigate();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filters, setFilters] = useState({
    transactionType: initialFilters.transactionType || 'venda',
    propertyType: initialFilters.propertyType || 'all',
    city: initialFilters.city || 'all',
    neighborhood: initialFilters.neighborhood || 'all',
    priceRange: initialFilters.priceRange || [0, 5000000],
    bedrooms: initialFilters.bedrooms || 'all',
    parkingSpots: initialFilters.parkingSpots || 'all',
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== 'all' && value !== '' && !(Array.isArray(value) && value[0] === 0 && value[1] === 5000000)) {
        if (Array.isArray(value)) {
          params.set('price_min', value[0]);
          params.set('price_max', value[1]);
        } else {
          params.set(key, value);
        }
      }
    });
    navigate(createPageUrl(`Properties?${params.toString()}`));
  };

  const formatPrice = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const isHero = variant === 'hero';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`${
        isHero
          ? 'bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8 border border-white/40'
          : 'bg-white rounded-xl shadow-lg p-4 md:p-6 border border-gray-100'
      }`}
    >
      {/* Abas de Venda e Locação */}
      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => setFilters({ ...filters, transactionType: 'venda' })}
          className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-300 ${
            filters.transactionType === 'venda'
              ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Comprar
        </button>
        <button
          type="button"
          onClick={() => setFilters({ ...filters, transactionType: 'locacao' })}
          className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-300 ${
            filters.transactionType === 'locacao'
              ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Alugar
        </button>
      </div>

      {/* Grid de Filtros Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {/* Tipo de Imóvel */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-2">
            <Home className="w-4 h-4 text-orange-500" />
            Tipo de Imóvel
          </label>
          <Select
            value={filters.propertyType}
            onValueChange={(value) => setFilters({ ...filters, propertyType: value })}
          >
            <SelectTrigger className="h-12 border-gray-200 focus:border-orange-500 focus:ring-orange-500">
              <SelectValue placeholder="Selecione o tipo" />
            </SelectTrigger>
            <SelectContent>
              {propertyTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Cidade */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-orange-500" />
            Cidade
          </label>
          <Select
            value={filters.city}
            onValueChange={(value) => setFilters({ ...filters, city: value })}
          >
            <SelectTrigger className="h-12 border-gray-200 focus:border-orange-500 focus:ring-orange-500">
              <SelectValue placeholder="Selecione a cidade" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city.value} value={city.value}>
                  {city.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Bairro */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-orange-500" />
            Bairro
          </label>
          <Select
            value={filters.neighborhood}
            onValueChange={(value) => setFilters({ ...filters, neighborhood: value })}
          >
            <SelectTrigger className="h-12 border-gray-200 focus:border-orange-500 focus:ring-orange-500">
              <SelectValue placeholder="Selecione o bairro" />
            </SelectTrigger>
            <SelectContent>
              {neighborhoods.map((n) => (
                <SelectItem key={n.value} value={n.value}>
                  {n.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Botão de Busca */}
        <div className="flex items-end">
          <Button
            onClick={handleSearch}
            className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white text-base font-bold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all gap-2"
          >
            <Search className="w-5 h-5" />
            Buscar Imóveis
          </Button>
        </div>
      </div>

      {/* Alternância de Filtros Avançados */}
      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="flex items-center gap-2 text-[#1E3A5F] hover:text-orange-500 font-semibold transition-colors mx-auto mt-2 text-sm"
      >
        <span>{showAdvanced ? 'Ocultar filtros avançados' : 'Filtros avançados (Preço, Quartos, Vagas)'}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
      </button>

      {/* Filtros Avançados Expansíveis */}
      <motion.div
        initial={false}
        animate={{ height: showAdvanced ? 'auto' : 0, opacity: showAdvanced ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="pt-6 mt-4 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Faixa de Preço */}
            <div className="md:col-span-2">
              <label className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-orange-500" />
                Faixa de Preço Estimada
              </label>
              <div className="px-2">
                <Slider
                  value={filters.priceRange}
                  onValueChange={(val) => setFilters({ ...filters, priceRange: val })}
                  max={5000000}
                  min={0}
                  step={50000}
                  className="mb-3"
                />
                <div className="flex justify-between text-xs text-gray-600 font-medium">
                  <span>Mínimo: {formatPrice(filters.priceRange[0])}</span>
                  <span>Máximo: {formatPrice(filters.priceRange[1])}</span>
                </div>
              </div>
            </div>

            {/* Quartos e Vagas */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <Bed className="w-4 h-4 text-orange-500" />
                  Quartos
                </label>
                <Select
                  value={filters.bedrooms}
                  onValueChange={(val) => setFilters({ ...filters, bedrooms: val })}
                >
                  <SelectTrigger className="h-11 border-gray-200">
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="1">1+ quarto</SelectItem>
                    <SelectItem value="2">2+ quartos</SelectItem>
                    <SelectItem value="3">3+ quartos</SelectItem>
                    <SelectItem value="4">4+ quartos</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-orange-500" />
                  Vagas
                </label>
                <Select
                  value={filters.parkingSpots}
                  onValueChange={(val) => setFilters({ ...filters, parkingSpots: val })}
                >
                  <SelectTrigger className="h-11 border-gray-200">
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="1">1+ vaga</SelectItem>
                    <SelectItem value="2">2+ vagas</SelectItem>
                    <SelectItem value="3">3+ vagas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
