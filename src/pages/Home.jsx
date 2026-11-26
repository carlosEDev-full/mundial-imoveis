import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { propertyService } from '@/services/propertyService';
import {
  Building2, Users, Award, TrendingUp,
  ArrowRight, Star, Shield, Clock, Home,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import SearchBar from '@/components/search/SearchBar';
import PropertyCard from '@/components/property/PropertyCard';

export default function HomePage() {
  const { data: featuredProperties = [], isLoading } = useQuery({
    queryKey: ['featured-properties'],
    queryFn: () => propertyService.filter({ is_featured: true }, '-created_date', 6),
  });

  const stats = [
    { icon: Building2, value: '500+', label: 'Imóveis Selecionados' },
    { icon: Users, value: '2.000+', label: 'Clientes Atendidos' },
    { icon: Award, value: '20+', label: 'Anos de Tradição' },
    { icon: TrendingUp, value: '98%', label: 'Índice de Satisfação' },
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Segurança Jurídica Total',
      description: 'Análise minuciosa de toda a documentação cartorária para uma compra e venda sem surpresas.'
    },
    {
      icon: Clock,
      title: 'Agilidade no Atendimento',
      description: 'Corretores consultores dedicados prontos para responder e agendar visitas em menos de 2 horas.'
    },
    {
      icon: Star,
      title: 'Curadoria Exclusiva',
      description: 'Portfólio com imóveis criteriosamente inspecionados para garantir o melhor custo-benefício.'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Seção Hero com Imagem de Fundo e Busca */}
      <section className="relative min-h-[90vh] flex items-center justify-center">
        {/* Imagem de Fundo de Alta Resolução */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920"
            alt="Fachada de imóvel contemporâneo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A5F]/95 via-[#1E3A5F]/85 to-[#1E3A5F]/65" />
        </div>

        {/* Conteúdo Central */}
        <div className="relative max-w-7xl mx-auto px-4 py-32 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-orange-500/30 backdrop-blur">
                <Home className="w-4 h-4 text-orange-400" />
                Sua imobiliária de confiança há mais de 20 anos
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                Encontre o imóvel <span className="text-orange-500">perfeito</span> para o seu estilo de vida
              </h1>

              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl font-light">
                Compre ou alugue com assessoria completa. Conectamos você às melhores oportunidades residenciais e comerciais da região.
              </p>
            </motion.div>

            {/* Barra de Busca Integrada */}
            <SearchBar variant="hero" />
          </div>
        </div>
      </section>

      {/* Seção de Métricas / Estatísticas */}
      <section className="py-12 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
                  <stat.icon className="w-7 h-7 text-orange-500" />
                </div>
                <p className="text-3xl font-extrabold text-[#1E3A5F] mb-1">{stat.value}</p>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Imóveis em Destaque */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <span className="text-orange-500 font-bold uppercase tracking-wider text-xs mb-2 block">
                Oportunidades Especiais
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E3A5F]">
                Imóveis em Destaque
              </h2>
            </div>
            <Link to={createPageUrl('Properties')}>
              <Button variant="outline" className="gap-2 border-[#1E3A5F] text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white font-semibold">
                Ver todos os imóveis
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md animate-pulse h-96">
                  <div className="aspect-[4/3] bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-6 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                    <div className="h-10 bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </div>
          )}

          {featuredProperties.length === 0 && !isLoading && (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-700 mb-2">
                Nenhum imóvel em destaque no momento
              </h3>
              <p className="text-gray-500 text-sm">
                Confira a listagem completa clicando em "Ver todos os imóveis".
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Diferenciais da Empresa */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-orange-500 font-bold uppercase tracking-wider text-xs mb-2 block">
              Por Que Escolher a Mundial
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E3A5F] mb-4">
              Uma Experiência Imobiliária Diferente
            </h2>
            <p className="text-gray-500 text-base leading-relaxed">
              Combinamos atendimento humano personalizado com alta tecnologia de busca e assessoria jurídica completa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-gray-50 hover:bg-[#1E3A5F] rounded-2xl p-8 transition-all duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 bg-orange-100 group-hover:bg-orange-500 rounded-2xl flex items-center justify-center mb-6 transition-colors">
                  <benefit.icon className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-[#1E3A5F] group-hover:text-white mb-3 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-300 text-sm leading-relaxed transition-colors">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chamada para Anunciar Imóvel */}
      <section className="py-20 bg-[#1E3A5F] relative overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-5">
            Deseja Vender ou Alugar seu Imóvel?
          </h2>
          <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
            Anuncie com a Mundial Imóveis. Avaliamos seu patrimônio com precisão e promovemos seu anúncio para milhares de compradores qualificados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl('Advertise')}>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white text-base font-bold px-8 py-6 gap-2 shadow-lg shadow-orange-500/30">
                Anunciar meu imóvel agora
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to={createPageUrl('Contact')}>
              <Button variant="outline" className="border-white/50 text-white hover:bg-white hover:text-[#1E3A5F] text-base font-bold px-8 py-6">
                Falar com um consultor
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
