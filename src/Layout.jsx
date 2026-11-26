import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, Phone, Mail, MapPin, Clock,
  Facebook, Instagram, Linkedin, Youtube,
  ChevronUp, MessageCircle, Home, Building2,
  Map, Info, PhoneCall, Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Layout({ children, currentPageName }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Início', page: 'Home', icon: Home },
    { name: 'Imóveis', page: 'Properties', icon: Building2 },
    { name: 'Imóveis no Mapa', page: 'MapView', icon: Map },
    { name: 'Sobre Nós', page: 'About', icon: Info },
    { name: 'Contato', page: 'Contact', icon: PhoneCall },
  ];

  const isHeroPage = currentPageName === 'Home';

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Barra Superior de Contato */}
      <div className={`hidden lg:block transition-all duration-300 ${isScrolled ? 'h-0 overflow-hidden opacity-0' : 'h-auto opacity-100'}`}>
        <div className="bg-[#1E3A5F] text-white py-2 text-xs">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
            <div className="flex items-center gap-6">
              <a href="tel:+5511999999999" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Phone className="w-3.5 h-3.5 text-orange-400" />
                (11) 99999-9999
              </a>
              <a href="mailto:contato@mundialimoveis.com.br" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Mail className="w-3.5 h-3.5 text-orange-400" />
                contato@mundialimoveis.com.br
              </a>
            </div>
            <div className="flex items-center gap-4 text-gray-300">
              <Clock className="w-3.5 h-3.5 text-orange-400" />
              <span>Segunda a Sexta: 09h às 18h | Sábado: 09h às 13h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cabeçalho de Navegação */}
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled || !isHeroPage
            ? 'bg-white/95 shadow-md py-3.5 backdrop-blur-md'
            : 'bg-transparent py-5'
        }`}
        style={{ top: isScrolled ? 0 : undefined }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logotipo */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={`font-extrabold text-xl leading-tight transition-colors ${
                  isScrolled || !isHeroPage ? 'text-[#1E3A5F]' : 'text-white'
                }`}>
                  Mundial
                </h1>
                <p className={`text-[10px] font-bold tracking-widest uppercase transition-colors ${
                  isScrolled || !isHeroPage ? 'text-orange-500' : 'text-orange-400'
                }`}>
                  IMÓVEIS
                </p>
              </div>
            </Link>

            {/* Menu Desktop */}
            <nav className="hidden lg:flex items-center gap-7">
              {navItems.map((item) => (
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  className={`text-sm font-semibold transition-all duration-200 hover:text-orange-500 relative py-1 ${
                    currentPageName === item.page
                      ? 'text-orange-500'
                      : isScrolled || !isHeroPage ? 'text-[#1E3A5F]' : 'text-white'
                  }`}
                >
                  {item.name}
                  {currentPageName === item.page && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-orange-500 rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Ações / Botões */}
            <div className="hidden lg:flex items-center gap-3">
              <Link to={createPageUrl('Advertise')}>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2 font-semibold shadow-md shadow-orange-500/30">
                  <Plus className="w-4 h-4" />
                  Anunciar Imóvel
                </Button>
              </Link>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-emerald-600/20"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            {/* Botão Menu Mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Abrir menu de navegação"
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled || !isHeroPage ? 'text-[#1E3A5F]' : 'text-white'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile Retrátil */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t shadow-xl overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 py-6 space-y-3">
                {navItems.map((item) => (
                  <Link
                    key={item.page}
                    to={createPageUrl(item.page)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-xl font-medium transition-colors ${
                      currentPageName === item.page
                        ? 'bg-orange-50 text-orange-600'
                        : 'text-[#1E3A5F] hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="w-5 h-5 text-orange-500" />
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 space-y-2 border-t">
                  <Link to={createPageUrl('Advertise')} onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white gap-2 font-semibold h-11">
                      <Plus className="w-4 h-4" />
                      Anunciar Imóvel
                    </Button>
                  </Link>
                  <a
                    href="https://wa.me/5511999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-semibold w-full"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Falar no WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Conteúdo Principal da Página */}
      <main className={`flex-1 ${!isHeroPage ? 'pt-20' : ''}`}>
        {children}
      </main>

      {/* Rodapé Institucional */}
      <footer className="bg-[#1E3A5F] text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Informações da Empresa */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center shadow">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-extrabold text-xl text-white">Mundial</h3>
                  <p className="text-[10px] text-orange-400 font-bold tracking-widest uppercase">IMÓVEIS</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Mais de 20 anos transformando o sonho da casa própria em realidade, com máxima segurança jurídica, transparência e agilidade.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors" title="Facebook">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors" title="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors" title="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors" title="YouTube">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Links Rápidos */}
            <div>
              <h4 className="font-bold text-base text-white mb-4 border-l-2 border-orange-500 pl-2">Links Rápidos</h4>
              <ul className="space-y-2.5 text-sm">
                {navItems.map((item) => (
                  <li key={item.page}>
                    <Link
                      to={createPageUrl(item.page)}
                      className="text-gray-300 hover:text-orange-400 transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to={createPageUrl('Advertise')}
                    className="text-gray-300 hover:text-orange-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                    Anunciar Imóvel
                  </Link>
                </li>
              </ul>
            </div>

            {/* Atendimento e Contato */}
            <div>
              <h4 className="font-bold text-base text-white mb-4 border-l-2 border-orange-500 pl-2">Atendimento</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-orange-400 flex-shrink-0 mt-1" />
                  <span className="text-gray-300">
                    Av. Paulista, 1000 - Bela Vista<br />
                    São Paulo - SP, 01310-100
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <a href="tel:+5511999999999" className="text-gray-300 hover:text-orange-400 transition-colors">
                    (11) 99999-9999
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <a href="mailto:contato@mundialimoveis.com.br" className="text-gray-300 hover:text-orange-400 transition-colors">
                    contato@mundialimoveis.com.br
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <span className="text-gray-300">
                    Seg - Sex: 09h às 18h | Sáb: 09h às 13h
                  </span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-bold text-base text-white mb-4 border-l-2 border-orange-500 pl-2">Newsletter</h4>
              <p className="text-gray-300 text-sm mb-4">
                Receba em primeira mão novidades, lançamentos exclusivos e oportunidades de investimento.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Inscrição confirmada com sucesso!'); }} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Digite seu e-mail"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
                />
                <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm">
                  Receber Oportunidades
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Rodapé Copyright */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-400">
            <p>© {new Date().getFullYear()} Mundial Imóveis. Todos os direitos reservados.</p>
            <p>CRECI: 12345-J | Intermediação Imobiliária Ética e Segura</p>
          </div>
        </div>
      </footer>

      {/* Botão Flutuante de WhatsApp */}
      <a
        href="https://wa.me/5511999999999"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar conosco no WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all animate-pulse-glow"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* Botão Voltar ao Topo */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Voltar ao topo"
            className="fixed bottom-6 left-6 z-50 bg-[#1E3A5F] hover:bg-[#2a4d73] text-white p-3.5 rounded-full shadow-xl hover:scale-105 transition-all"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
