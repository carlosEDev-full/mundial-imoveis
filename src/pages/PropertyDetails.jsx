import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { propertyService } from '@/services/propertyService';
import { favoriteService } from '@/services/favoriteService';
import {
  MapPin, Bed, Bath, Car, Maximize, Heart, Share2,
  ChevronLeft, Check, MessageCircle, Building2,
  Shield, Home, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PropertyGallery from '@/components/property/PropertyGallery';
import ContactForm from '@/components/contact/ContactForm';
import FinancingSimulator from '@/components/property/FinancingSimulator';

export default function PropertyDetailsPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const propertyId = urlParams.get('id');
  const [isFavorite, setIsFavorite] = useState(() => propertyId ? favoriteService.isFavorite(propertyId) : false);

  const { data: property, isLoading } = useQuery({
    queryKey: ['property', propertyId],
    queryFn: () => propertyService.getById(propertyId),
    enabled: !!propertyId,
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price || 0);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: property?.title,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copiado para a área de transferência!');
    }
  };

  const handleToggleFavorite = () => {
    if (!propertyId) return;
    const newState = favoriteService.toggleFavorite(propertyId);
    setIsFavorite(newState);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="h-[450px] bg-gray-200 rounded-2xl animate-pulse mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-8 bg-gray-200 rounded w-3/4 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
              <div className="h-32 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100 max-w-md">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Imóvel não encontrado</h2>
          <p className="text-gray-500 text-sm mb-6">
            O imóvel pesquisado pode ter sido vendido, alugado ou o endereço digitado está incorreto.
          </p>
          <Link to={createPageUrl('Properties')}>
            <Button className="bg-orange-500 hover:bg-orange-600 font-semibold">
              Ver outros imóveis disponíveis
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const features = property.features || [
    'Ar-condicionado', 'Piscina', 'Churrasqueira gourmet', 'Área de serviço',
    'Varanda envidraçada', 'Armários embutidos', 'Depósito privativo', 'Academia'
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Barra de Navegação e Ações Rápidas */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex justify-between items-center">
          <Link to={createPageUrl('Properties')} className="flex items-center gap-2 text-gray-600 hover:text-orange-500 font-medium text-sm transition-colors">
            <ChevronLeft className="w-4 h-4" />
            <span>Voltar para listagem de imóveis</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleToggleFavorite}
              className={`gap-1.5 ${isFavorite ? 'text-red-500 border-red-200 bg-red-50' : 'text-gray-600'}`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">{isFavorite ? 'Salvo' : 'Favoritar'}</span>
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare} className="gap-1.5 text-gray-600">
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Compartilhar</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Galeria de Fotos */}
      <div className="pt-6">
        <div className="max-w-7xl mx-auto px-4">
          <PropertyGallery images={property.images} />
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna Esquerda: Detalhes, Características e Descrição */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge className={`${property.transaction_type === 'venda' ? 'bg-[#1E3A5F]' : 'bg-orange-500'} text-white text-xs px-3 py-1`}>
                  {property.transaction_type === 'venda' ? 'Venda' : 'Locação'}
                </Badge>
                {property.tag && (
                  <Badge variant="outline" className="border-orange-500 text-orange-500 text-xs px-3 py-1 font-semibold uppercase">
                    {property.tag}
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E3A5F] mb-3">
                {property.title}
              </h1>

              <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>{property.address || `${property.neighborhood}, ${property.city}`}</span>
              </div>

              {/* Ficha Resumida */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                {property.bedrooms > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-orange-100 rounded-xl flex items-center justify-center">
                      <Bed className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-[#1E3A5F]">{property.bedrooms}</p>
                      <p className="text-xs text-gray-500">Quartos</p>
                    </div>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Bath className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-[#1E3A5F]">{property.bathrooms}</p>
                      <p className="text-xs text-gray-500">Banheiros</p>
                    </div>
                  </div>
                )}
                {property.parking_spots > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <Car className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-[#1E3A5F]">{property.parking_spots}</p>
                      <p className="text-xs text-gray-500">Vagas</p>
                    </div>
                  </div>
                )}
                {property.area > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-purple-100 rounded-xl flex items-center justify-center">
                      <Maximize className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-[#1E3A5F]">{property.area} m²</p>
                      <p className="text-xs text-gray-500">Área Útil</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Abas Informativas */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full bg-white border border-gray-200 rounded-xl p-1 h-auto flex">
                <TabsTrigger value="description" className="flex-1 py-3 font-semibold text-sm">Descrição</TabsTrigger>
                <TabsTrigger value="features" className="flex-1 py-3 font-semibold text-sm">Características</TabsTrigger>
                <TabsTrigger value="location" className="flex-1 py-3 font-semibold text-sm">Localização</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-5">
                <Card className="p-6">
                  <h3 className="text-xl font-bold text-[#1E3A5F] mb-4">Sobre o Imóvel</h3>
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                    {property.description}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="features" className="mt-5">
                <Card className="p-6">
                  <h3 className="text-xl font-bold text-[#1E3A5F] mb-4">Diferenciais e Infraestrutura</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 text-sm"
                      >
                        <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-orange-600" />
                        </div>
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="location" className="mt-5">
                <Card className="p-6">
                  <h3 className="text-xl font-bold text-[#1E3A5F] mb-2">Localização Privilegiada</h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    {property.address || `${property.neighborhood}, ${property.city}`}
                  </p>
                  <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center border border-gray-200">
                    <div className="text-center p-6">
                      <MapPin className="w-10 h-10 text-orange-500 mx-auto mb-2" />
                      <p className="font-bold text-[#1E3A5F]">{property.neighborhood}, {property.city}</p>
                      <p className="text-xs text-gray-500 mt-1">Coordenadas: {property.latitude}, {property.longitude}</p>
                      <Link to={createPageUrl('MapView')}>
                        <Button variant="outline" className="mt-4 text-xs font-semibold">
                          Ver no Mapa Interativo
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Coluna Direita: Preço, Contato e Simulador */}
          <div className="space-y-6">
            <Card className="p-6 sticky top-28 shadow-lg border border-gray-100">
              <div className="text-center mb-6 pb-6 border-b border-gray-100">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {property.transaction_type === 'venda' ? 'Valor de Venda' : 'Aluguel Mensal'}
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold text-orange-500">
                  {formatPrice(property.price)}
                  {property.transaction_type === 'locacao' && <span className="text-sm font-normal text-gray-500"> /mês</span>}
                </p>
              </div>

              {/* Botão de Contato Rápido WhatsApp */}
              <div className="mb-6">
                <a
                  href={`https://wa.me/5511999999999?text=${encodeURIComponent(`Olá! Tenho interesse no imóvel: ${property.title} (${formatPrice(property.price)})`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-md shadow-emerald-600/20 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  Atendimento via WhatsApp
                </a>
              </div>

              {/* Formulário de Proposta / Contato */}
              <div className="pt-2">
                <h4 className="font-bold text-[#1E3A5F] mb-3 text-sm">Envie uma Mensagem ao Corretor</h4>
                <ContactForm
                  propertyId={property.id}
                  propertyTitle={property.title}
                  source="imovel"
                />
              </div>
            </Card>

            {/* Simulador de Financiamento se for Venda */}
            {property.transaction_type === 'venda' && (
              <FinancingSimulator propertyPrice={property.price} />
            )}

            {/* Selos de Confiança */}
            <Card className="p-6 bg-white border border-gray-100">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-[#1E3A5F]">Assessoria Jurídica Inclusa</p>
                    <p className="text-xs text-gray-500">Análise de certidões e apoio contratual completo.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Home className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-[#1E3A5F]">Visitas Acompanhadas</p>
                    <p className="text-xs text-gray-500">Agende sua visita com corretor credenciado no CRECI.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-[#1E3A5F]">Negociação Direta e Transparente</p>
                    <p className="text-xs text-gray-500">Condições claras sem taxas ocultas.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
