import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Heart, Bed, Bath, Car, Maximize, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { favoriteService } from '@/services/favoriteService';

export default function PropertyCard({ property, onFavoriteToggle }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [favorited, setFavorited] = useState(() => favoriteService.isFavorite(property.id));

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price || 0);
  };

  const tagColors = {
    novo: 'bg-emerald-600',
    exclusivo: 'bg-purple-600',
    oportunidade: 'bg-rose-600',
    destaque: 'bg-orange-500',
  };

  const tagLabels = {
    novo: 'Lançamento',
    exclusivo: 'Exclusivo',
    oportunidade: 'Oportunidade',
    destaque: 'Destaque',
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = favoriteService.toggleFavorite(property.id);
    setFavorited(newState);
    onFavoriteToggle?.(property.id, newState);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
    >
      <Link to={createPageUrl(`PropertyDetails?id=${property.id}`)} className="relative block">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse" />
          )}

          <img
            src={property.main_image || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'}
            alt={property.title}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
              isHovered ? 'scale-105' : 'scale-100'
            } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Tags */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {property.tag && (
              <Badge className={`${tagColors[property.tag] || 'bg-orange-500'} text-white border-0 px-2.5 py-0.5 text-xs font-semibold shadow`}>
                {tagLabels[property.tag] || property.tag}
              </Badge>
            )}
            <Badge className={`${property.transaction_type === 'venda' ? 'bg-[#1E3A5F]' : 'bg-orange-500'} text-white border-0 px-2.5 py-0.5 text-xs font-semibold shadow`}>
              {property.transaction_type === 'venda' ? 'Venda' : 'Locação'}
            </Badge>
          </div>

          {/* Botão de Favorito */}
          <button
            onClick={handleFavoriteClick}
            aria-label={favorited ? "Remover dos favoritos" : "Salvar como favorito"}
            className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 z-10 shadow-md ${
              favorited
                ? 'bg-red-500 text-white'
                : 'bg-white/90 text-gray-700 hover:bg-red-500 hover:text-white'
            }`}
          >
            <Heart className={`w-5 h-5 ${favorited ? 'fill-current' : ''}`} />
          </button>

          {/* Preço sobre a imagem */}
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-white text-2xl font-extrabold drop-shadow-md">
              {formatPrice(property.price)}
              {property.transaction_type === 'locacao' && (
                <span className="text-sm font-normal text-gray-200">/mês</span>
              )}
            </p>
          </div>
        </div>
      </Link>

      {/* Conteúdo textual */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <Link to={createPageUrl(`PropertyDetails?id=${property.id}`)}>
            <h3 className="font-bold text-lg text-[#1E3A5F] mb-1.5 line-clamp-1 group-hover:text-orange-500 transition-colors">
              {property.title}
            </h3>
          </Link>

          <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
            <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0" />
            <span className="line-clamp-1">
              {property.neighborhood}, {property.city}
            </span>
          </div>
        </div>

        {/* Atributos do Imóvel */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-sm text-gray-600">
          <div className="flex items-center gap-3">
            {property.bedrooms > 0 && (
              <div className="flex items-center gap-1" title={`${property.bedrooms} quartos`}>
                <Bed className="w-4 h-4 text-orange-500" />
                <span className="font-medium">{property.bedrooms}</span>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div className="flex items-center gap-1" title={`${property.bathrooms} banheiros`}>
                <Bath className="w-4 h-4 text-orange-500" />
                <span className="font-medium">{property.bathrooms}</span>
              </div>
            )}
            {property.parking_spots > 0 && (
              <div className="flex items-center gap-1" title={`${property.parking_spots} vagas de garagem`}>
                <Car className="w-4 h-4 text-orange-500" />
                <span className="font-medium">{property.parking_spots}</span>
              </div>
            )}
          </div>
          {property.area > 0 && (
            <div className="flex items-center gap-1 text-gray-700 font-semibold">
              <Maximize className="w-4 h-4 text-orange-500" />
              <span>{property.area} m²</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
