import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { propertyService } from '@/services/propertyService';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Bed, Bath, Car, Maximize, MapPin,
  List, Map as MapIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

// Ajuste nos ícones padrão do Leaflet para Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createPriceIcon = (price, isSelected = false) => {
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    notation: 'compact',
  }).format(price || 0);

  return L.divIcon({
    className: 'custom-marker',
    html: `<div class="${
      isSelected ? 'bg-orange-500 scale-110 ring-2 ring-white' : 'bg-[#1E3A5F]'
    } text-white px-3 py-1.5 rounded-lg font-bold text-xs shadow-xl whitespace-nowrap cursor-pointer transition-all border border-white/30 text-center">${formattedPrice}</div>`,
    iconSize: [80, 32],
    iconAnchor: [40, 32],
  });
};

export default function MapViewPage() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [viewMode, setViewMode] = useState('map');
  const [filters, setFilters] = useState({
    transactionType: 'all',
    propertyType: 'all',
  });

  const { data: properties = [], isLoading } = useQuery({
    queryKey: ['properties-map'],
    queryFn: () => propertyService.filter({ status: 'disponivel' }),
  });

  // Imóveis que possuem latitude e longitude
  const propertiesWithCoords = properties.filter((p) => p.latitude && p.longitude);

  // Aplicação dos filtros
  const filteredProperties = propertiesWithCoords.filter((p) => {
    if (filters.transactionType !== 'all' && p.transaction_type !== filters.transactionType) return false;
    if (filters.propertyType !== 'all' && p.property_type !== filters.propertyType) return false;
    return true;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price || 0);
  };

  const defaultCenter = [-23.5682, -46.6654]; // Região dos Jardins / Paulista, SP
  const mapCenter = filteredProperties.length > 0
    ? [filteredProperties[0].latitude, filteredProperties[0].longitude]
    : defaultCenter;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Barra de Filtros e Resumo Superior */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 py-3.5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-xl font-bold text-[#1E3A5F]">Mapa Interativo de Imóveis</h1>
              <p className="text-gray-500 text-xs">
                {filteredProperties.length} {filteredProperties.length === 1 ? 'imóvel mapeado' : 'imóveis mapeados'} na região
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Select
                value={filters.transactionType}
                onValueChange={(v) => setFilters({ ...filters, transactionType: v })}
              >
                <SelectTrigger className="w-full sm:w-36 h-10 text-xs">
                  <SelectValue placeholder="Finalidade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="venda">Venda</SelectItem>
                  <SelectItem value="locacao">Locação</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={filters.propertyType}
                onValueChange={(v) => setFilters({ ...filters, propertyType: v })}
              >
                <SelectTrigger className="w-full sm:w-40 h-10 text-xs">
                  <SelectValue placeholder="Tipo de imóvel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os tipos</SelectItem>
                  <SelectItem value="apartamento">Apartamento</SelectItem>
                  <SelectItem value="casa">Casa</SelectItem>
                  <SelectItem value="cobertura">Cobertura</SelectItem>
                  <SelectItem value="comercial">Comercial</SelectItem>
                  <SelectItem value="kitnet">Kitnet / Studio</SelectItem>
                  <SelectItem value="chacara">Chácara</SelectItem>
                </SelectContent>
              </Select>

              {/* Alternador Mapa / Lista no Mobile */}
              <div className="sm:hidden flex items-center bg-gray-100 rounded-lg p-1 border">
                <button
                  onClick={() => setViewMode('map')}
                  className={`p-1.5 rounded-md ${viewMode === 'map' ? 'bg-white shadow text-[#1E3A5F]' : 'text-gray-500'}`}
                  title="Ver mapa"
                >
                  <MapIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md ${viewMode === 'list' ? 'bg-white shadow text-[#1E3A5F]' : 'text-gray-500'}`}
                  title="Ver lista"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo: Mapa + Painel Lateral */}
      <div className="flex-1 flex flex-col md:flex-row h-[calc(100vh-140px)] relative">
        {/* Mapa Leaflet */}
        <div className={`flex-1 ${viewMode === 'list' ? 'hidden md:block' : 'block'} h-full`}>
          {!isLoading && (
            <MapContainer
              center={mapCenter}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
              className="z-0"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filteredProperties.map((property) => (
                <Marker
                  key={property.id}
                  position={[property.latitude, property.longitude]}
                  icon={createPriceIcon(property.price, selectedProperty?.id === property.id)}
                  eventHandlers={{
                    click: () => setSelectedProperty(property),
                  }}
                >
                  <Popup>
                    <div className="w-64 p-1">
                      <img
                        src={property.main_image || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'}
                        alt={property.title}
                        className="w-full h-32 object-cover rounded-lg mb-2"
                      />
                      <Badge className="mb-1 text-[10px] bg-orange-500">
                        {property.transaction_type === 'venda' ? 'Venda' : 'Locação'}
                      </Badge>
                      <h4 className="font-bold text-sm text-[#1E3A5F] line-clamp-1">{property.title}</h4>
                      <p className="text-xs text-gray-500 mb-2">{property.neighborhood}, {property.city}</p>
                      <p className="text-base font-extrabold text-orange-600 mb-2">{formatPrice(property.price)}</p>
                      <Link to={createPageUrl(`PropertyDetails?id=${property.id}`)}>
                        <Button className="w-full bg-[#1E3A5F] hover:bg-orange-500 text-white text-xs py-1.5 h-8 font-semibold">
                          Ver Detalhes do Imóvel
                        </Button>
                      </Link>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          )}
        </div>

        {/* Lista Lateral de Imóveis */}
        <div className={`${viewMode === 'map' ? 'hidden md:block' : 'block'} w-full md:w-96 bg-white border-l border-gray-200 overflow-y-auto p-4 space-y-4`}>
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-[#1E3A5F] text-sm uppercase tracking-wider">
              Imóveis Encontrados ({filteredProperties.length})
            </h3>
          </div>

          {filteredProperties.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setSelectedProperty(property)}
              className={`cursor-pointer rounded-xl overflow-hidden border transition-all ${
                selectedProperty?.id === property.id
                  ? 'ring-2 ring-orange-500 shadow-md bg-orange-50/20'
                  : 'hover:shadow-md border-gray-100 bg-white'
              }`}
            >
              <div className="relative aspect-video">
                <img
                  src={property.main_image || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                <Badge className={`absolute top-2 left-2 text-[10px] ${property.transaction_type === 'venda' ? 'bg-[#1E3A5F]' : 'bg-orange-500'}`}>
                  {property.transaction_type === 'venda' ? 'Venda' : 'Locação'}
                </Badge>
              </div>

              <div className="p-3.5">
                <h4 className="font-bold text-sm text-[#1E3A5F] line-clamp-1">{property.title}</h4>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                  <span className="truncate">{property.neighborhood}, {property.city}</span>
                </p>
                <p className="text-lg font-extrabold text-orange-500 mt-2">
                  {formatPrice(property.price)}
                </p>

                <div className="flex items-center gap-3 mt-2.5 text-xs text-gray-600">
                  {property.bedrooms > 0 && (
                    <span className="flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5 text-orange-500" />
                      {property.bedrooms} qts
                    </span>
                  )}
                  {property.bathrooms > 0 && (
                    <span className="flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-orange-500" />
                      {property.bathrooms} ban
                    </span>
                  )}
                  {property.area > 0 && (
                    <span className="flex items-center gap-1 font-semibold">
                      <Maximize className="w-3.5 h-3.5 text-orange-500" />
                      {property.area} m²
                    </span>
                  )}
                </div>

                <Link to={createPageUrl(`PropertyDetails?id=${property.id}`)}>
                  <Button className="w-full mt-3 bg-orange-500 hover:bg-orange-600 text-white text-xs h-9 font-semibold">
                    Ver Detalhes
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}

          {filteredProperties.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="font-semibold text-sm">Nenhum imóvel disponível para os filtros selecionados.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
