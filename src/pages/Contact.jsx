import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin, Phone, Mail, Clock, MessageCircle,
  Facebook, Instagram, Linkedin, Youtube
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import ContactForm from '@/components/contact/ContactForm';

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'Av. Paulista, 1000 - Bela Vista\nSão Paulo - SP, 01310-100',
      link: 'https://maps.google.com/?q=Av.+Paulista,+1000+-+Bela+Vista,+São+Paulo+-+SP',
    },
    {
      icon: Phone,
      title: 'Telefone e WhatsApp',
      content: '(11) 99999-9999\n(11) 3333-3333',
      link: 'tel:+5511999999999',
    },
    {
      icon: Mail,
      title: 'E-mail Comercial',
      content: 'contato@mundialimoveis.com.br\natendimento@mundialimoveis.com.br',
      link: 'mailto:contato@mundialimoveis.com.br',
    },
    {
      icon: Clock,
      title: 'Horário de Atendimento',
      content: 'Segunda a Sexta: 09h às 18h\nSábado: 09h às 13h',
    },
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', url: '#' },
    { icon: Instagram, name: 'Instagram', url: '#' },
    { icon: Linkedin, name: 'LinkedIn', url: '#' },
    { icon: Youtube, name: 'YouTube', url: '#' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero do Contato */}
      <section className="relative bg-[#1E3A5F] py-24 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 border border-orange-500/30">
              <MessageCircle className="w-4 h-4" />
              Canais de Atendimento
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
              Fale com a Mundial Imóveis
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
              Dúvidas sobre locação, compra, venda ou parcerias? Nossa equipe está pronta para lhe atender.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Conteúdo com Dados de Contato e Formulário */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Informações da Imobiliária */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-[#1E3A5F] mb-2">
                  Informações de Contato
                </h2>
                <p className="text-gray-500 text-sm">
                  Escolha o canal de sua preferência para iniciar uma conversa:
                </p>
              </div>

              {contactInfo.map((info, index) => (
                <Card key={index} className="p-5 hover:shadow-md transition-shadow bg-white border border-gray-100">
                  <div className="flex gap-4">
                    <div className="w-11 h-11 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0 text-orange-500">
                      <info.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1E3A5F] text-sm mb-1">{info.title}</h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 text-xs whitespace-pre-line hover:text-orange-500 transition-colors"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-gray-600 text-xs whitespace-pre-line">
                          {info.content}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}

              {/* Botão de Destaque WhatsApp */}
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-emerald-600 hover:bg-emerald-700 text-white p-5 rounded-2xl shadow-md shadow-emerald-600/20 transition-all"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base">Atendimento via WhatsApp</h3>
                  <p className="text-emerald-100 text-xs">Resposta rápida de um corretor de plantão</p>
                </div>
              </a>

              {/* Redes Sociais */}
              <div className="pt-2">
                <h4 className="font-bold text-[#1E3A5F] text-sm mb-3">Redes Sociais</h4>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all shadow-xs"
                      title={social.name}
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Formulário de Mensagem Direta */}
            <div className="lg:col-span-2">
              <Card className="p-8 bg-white border border-gray-100 shadow-md">
                <h2 className="text-2xl font-extrabold text-[#1E3A5F] mb-2">
                  Envie sua Mensagem
                </h2>
                <p className="text-gray-500 text-sm mb-8">
                  Preencha o formulário abaixo com seus dados e entraremos em contato com você o mais breve possível.
                </p>
                <ContactForm source="contato" />
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa do Local */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <Card className="overflow-hidden border border-gray-200 shadow-sm">
            <div className="p-5 bg-white border-b border-gray-100">
              <h3 className="font-bold text-[#1E3A5F] text-base">Nosso Endereço em São Paulo</h3>
              <p className="text-gray-500 text-xs">Av. Paulista, 1000 - Bela Vista, São Paulo - SP</p>
            </div>
            <div className="aspect-[21/9] w-full bg-gray-100">
              <iframe
                title="Localização Mundial Imóveis"
                src="https://maps.google.com/maps?q=Av.+Paulista,+1000+-+Bela+Vista,+São+Paulo+-+SP&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
