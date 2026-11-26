import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import {
  Building2, Users, Target, Eye, Award,
  CheckCircle, Star, Shield, Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function AboutPage() {
  const team = [
    {
      name: 'Carlos Silva',
      role: 'Diretor Geral e Fundador',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    },
    {
      name: 'Ana Santos',
      role: 'Gerente Comercial',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    },
    {
      name: 'Roberto Oliveira',
      role: 'Especialista em Imóveis de Luxo',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    {
      name: 'Juliana Costa',
      role: 'Consultora de Investimentos',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Paixão pelo Cliente',
      description: 'Dedicamos tempo para entender cada detalhe das necessidades de quem nos procura.',
    },
    {
      icon: Shield,
      title: 'Confiança e Ética',
      description: 'Transparência absoluta e responsabilidade jurídica em cada contrato assinado.',
    },
    {
      icon: Star,
      title: 'Excelência em Serviços',
      description: 'Buscamos superar as expectativas em atendimento, consultoria e prazos.',
    },
    {
      icon: Users,
      title: 'Parcerias Duradouras',
      description: 'Construímos relacionamentos que ultrapassam a entrega das chaves.',
    },
  ];

  const differentials = [
    'Mais de 20 anos de experiência sólida no mercado imobiliário',
    'Equipe de corretores credenciados e assessores jurídicos dedicados',
    'Atendimento humanizado, personalizado e sem burocracias',
    'Ampla carteira com imóveis exclusivos e lançamentos em primeira mão',
    'Consultoria completa de financiamento com os principais bancos parceiros',
    'Tecnologia de ponta para busca, tours virtuais e geolocalização',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner Principal */}
      <section className="relative bg-[#1E3A5F] py-24 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 border border-orange-500/30">
              <Building2 className="w-4 h-4" />
              Nossa Trajetória
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              Sobre a Mundial Imóveis
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
              Há duas décadas realizando o sonho da casa própria e conectando famílias e investidores aos melhores imóveis do estado de São Paulo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* História e Tradição */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-orange-500 font-bold text-xs uppercase tracking-wider mb-2 block">HISTÓRIA DE SUCESSO</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E3A5F] mb-6">
                Tradição, Segurança e Inovação no Mercado Imobiliário
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-base">
                <p>
                  Fundada em 2004, a <strong>Mundial Imóveis</strong> nasceu da determinação de transformar a experiência de compra, venda e locação de imóveis em uma jornada descomplicada, segura e transparente.
                </p>
                <p>
                  Com uma equipe técnica altamente capacitada e apaixonada pelo que faz, nos tornamos referência regional, mantendo sempre o compromisso ético e o foco na satisfação genuína de cada cliente.
                </p>
                <p>
                  Hoje dispomos de centenas de imóveis catalogados, parcerias sólidas com as maiores construtoras e milhares de famílias felizes em seus novos lares.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
                alt="Sede da Mundial Imóveis"
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white p-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-extrabold">20+</p>
                <p className="text-xs uppercase tracking-wider font-semibold">Anos de Mercado</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold text-xs uppercase tracking-wider mb-2 block">NOSSOS PILARES</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E3A5F]">
              Missão, Visão e Valores
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 text-center hover:shadow-xl transition-shadow bg-white border border-gray-100">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <Target className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">Missão</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Realizar sonhos através da intermediação imobiliária com excelência, ética e total transparência, proporcionando a melhor experiência a nossos clientes e parceiros.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-xl transition-shadow bg-white border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <Eye className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">Visão</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ser reconhecida como a imobiliária mais confiável, moderna e recomendada da região, referência absoluta em qualidade de atendimento e inovação digital.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-xl transition-shadow bg-white border border-gray-100">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <Award className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">Valores</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ética inegociável, transparência nas tratativas, respeito mútuo, inovação contínua e comprometimento com o futuro de cada família.
              </p>
            </Card>
          </div>

          {/* Grid de Valores Detalhados */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl text-center border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h4 className="font-bold text-[#1E3A5F] mb-2 text-base">{value.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe de Profissionais */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold text-xs uppercase tracking-wider mb-2 block">TIME DE ESPECIALISTAS</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E3A5F] mb-3">
              Profissionais Dedicados a Você
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm">
              Conheça os líderes e consultores que cuidam da sua negociação do início ao fim.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group text-center">
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square shadow-md">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                    <p className="text-white text-xs font-medium">Corretor Credenciado</p>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-[#1E3A5F]">{member.name}</h3>
                <p className="text-orange-500 text-xs font-semibold mt-0.5">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais e Indicadores */}
      <section className="py-20 bg-[#1E3A5F] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-400 font-bold text-xs uppercase tracking-wider mb-2 block">DIFERENCIAIS COMPETITIVOS</span>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-8">
                Por Que Escolher a Mundial Imóveis?
              </h2>
              <div className="space-y-4">
                {differentials.map((diff, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{diff}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border border-white/10">
                <p className="text-4xl font-extrabold text-orange-400 mb-1">500+</p>
                <p className="text-gray-300 text-sm">Imóveis Disponíveis</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border border-white/10">
                <p className="text-4xl font-extrabold text-orange-400 mb-1">2.000+</p>
                <p className="text-gray-300 text-sm">Famílias Atendidas</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border border-white/10">
                <p className="text-4xl font-extrabold text-orange-400 mb-1">98%</p>
                <p className="text-gray-300 text-sm">Taxa de Satisfação</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border border-white/10">
                <p className="text-4xl font-extrabold text-orange-400 mb-1">20+</p>
                <p className="text-gray-300 text-sm">Anos de Excelência</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chamada para Ação */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E3A5F] mb-4">
            Pronto para Encontrar seu Novo Endereço?
          </h2>
          <p className="text-gray-500 mb-8 text-base">
            Nossos consultores estão prontos para apresentar as melhores oportunidades que cabem no seu orçamento.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl('Properties')}>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-base px-8 py-6 shadow-md shadow-orange-500/20">
                Ver Imóveis Disponíveis
              </Button>
            </Link>
            <Link to={createPageUrl('Contact')}>
              <Button variant="outline" className="border-[#1E3A5F] text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white font-bold text-base px-8 py-6">
                Falar com a Equipe
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
