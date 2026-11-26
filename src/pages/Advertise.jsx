import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2, CheckCircle, Send, User, Mail, Phone,
  MapPin, Home, DollarSign, Bed, Car, Maximize,
  Loader2, Star, Shield, TrendingUp, FileText, Camera
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { leadService } from '@/services/leadService';

export default function AdvertisePage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    // Contato
    name: '',
    email: '',
    phone: '',
    // Imóvel
    transactionType: 'venda',
    propertyType: 'apartamento',
    city: '',
    neighborhood: '',
    address: '',
    price: '',
    bedrooms: '',
    bathrooms: '',
    parkingSpots: '',
    area: '',
    description: '',
  });

  const benefits = [
    {
      icon: Star,
      title: 'Máxima Visibilidade',
      description: 'Seu imóvel em destaque nos principais portais e campanhas patrocinadas.',
    },
    {
      icon: Camera,
      title: 'Fotos e Vídeos Profissionais',
      description: 'Fotografia de alta definição e tour em vídeo para valorizar seu espaço.',
    },
    {
      icon: TrendingUp,
      title: 'Avaliação Mercadológica',
      description: 'Precificação científica baseada nas transações reais da sua região.',
    },
    {
      icon: Shield,
      title: 'Segurança Jurídica',
      description: 'Análise de crédito rigorosa dos compradores e assessoria contratual total.',
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await leadService.create({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: `
[ANÚNCIO DE IMÓVEL SOLICITADO]
- Finalidade: ${formData.transactionType === 'venda' ? 'Venda' : 'Locação'}
- Tipo: ${formData.propertyType}
- Localização: ${formData.address || 'Não informado'}, ${formData.neighborhood}, ${formData.city}
- Valor Estimado: R$ ${formData.price}
- Quartos: ${formData.bedrooms || '0'} | Banheiros: ${formData.bathrooms || '0'} | Vagas: ${formData.parkingSpots || '0'}
- Área: ${formData.area || '0'} m²
- Detalhes: ${formData.description || 'Nenhum comentário adicional'}
        `.trim(),
        source: 'anuncio',
        status: 'novo',
      });

      setIsSubmitting(false);
      setIsSuccess(true);
    } catch (error) {
      console.error('Erro ao enviar anúncio:', error);
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-xl border border-gray-100"
        >
          <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#1E3A5F] mb-3">
            Solicitação Recebida com Sucesso!
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-8">
            Recebemos os dados do seu imóvel. Um de nossos especialistas em captação entrará em contato em até 24 horas para agendar a sessão de fotos e formalizar o anúncio.
          </p>
          <Button
            onClick={() => {
              setIsSuccess(false);
              setStep(1);
              setFormData({
                name: '', email: '', phone: '',
                transactionType: 'venda', propertyType: 'apartamento', city: '',
                neighborhood: '', address: '', price: '',
                bedrooms: '', bathrooms: '', parkingSpots: '', area: '', description: '',
              });
            }}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold h-12"
          >
            Cadastrar Outro Imóvel
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Banner Superior */}
      <section className="relative bg-[#1E3A5F] py-24 overflow-hidden text-white">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 border border-orange-500/30">
              <Building2 className="w-4 h-4" />
              Parceria Imobiliária
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
              Anuncie seu Imóvel na Mundial
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
              Venda ou alugue seu imóvel com rapidez, suporte jurídico integral e a melhor valorização do mercado.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vantagens de Anunciar */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-4">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-orange-500">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-[#1E3A5F] text-base mb-2">{benefit.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário de Cadastro Passo a Passo */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <Card className="p-8 bg-white border border-gray-100 shadow-xl rounded-3xl">
            {/* Indicador de Passos */}
            <div className="flex items-center justify-center gap-4 mb-10">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                    step >= s ? 'bg-orange-500 text-white shadow-md' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {s}
                  </div>
                  <span className={`ml-2 text-sm font-semibold transition-colors ${
                    step >= s ? 'text-[#1E3A5F]' : 'text-gray-400'
                  }`}>
                    {s === 1 ? 'Seus Dados' : 'Dados do Imóvel'}
                  </span>
                  {s < 2 && (
                    <div className={`w-16 h-1 mx-4 rounded-full ${
                      step > s ? 'bg-orange-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {/* Passo 1: Informações de Contato */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-5"
                >
                  <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                    Etapa 1: Dados do Proprietário ou Responsável
                  </h2>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                      <User className="w-4 h-4 text-orange-500" />
                      Nome completo
                    </label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex: Maria Aparecida"
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-orange-500" />
                      E-mail principal
                    </label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="seuemail@exemplo.com.br"
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-orange-500" />
                      Telefone com WhatsApp
                    </label>
                    <Input
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(11) 99999-9999"
                      className="h-12"
                    />
                  </div>

                  <Button
                    type="button"
                    onClick={() => {
                      if (!formData.name || !formData.email || !formData.phone) {
                        alert('Por favor, preencha todos os campos da Etapa 1.');
                        return;
                      }
                      setStep(2);
                    }}
                    className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-bold text-base mt-4 shadow-md"
                  >
                    Avançar para Dados do Imóvel
                  </Button>
                </motion.div>
              )}

              {/* Passo 2: Informações do Imóvel */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-5"
                >
                  <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                    Etapa 2: Características do Imóvel
                  </h2>

                  {/* Finalidade: Venda ou Locação */}
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, transactionType: 'venda' })}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                        formData.transactionType === 'venda'
                          ? 'bg-orange-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Quero Vender
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, transactionType: 'locacao' })}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                        formData.transactionType === 'locacao'
                          ? 'bg-orange-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Quero Alugar
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                        <Home className="w-4 h-4 text-orange-500" />
                        Tipo de Imóvel
                      </label>
                      <Select
                        value={formData.propertyType}
                        onValueChange={(v) => setFormData({ ...formData, propertyType: v })}
                      >
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Selecione o tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="apartamento">Apartamento</SelectItem>
                          <SelectItem value="casa">Casa de Rua</SelectItem>
                          <SelectItem value="condominio">Casa em Condomínio</SelectItem>
                          <SelectItem value="cobertura">Cobertura</SelectItem>
                          <SelectItem value="terreno">Terreno / Lote</SelectItem>
                          <SelectItem value="comercial">Ponto Comercial / Sala</SelectItem>
                          <SelectItem value="chacara">Chácara / Sítio</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-orange-500" />
                        Valor Pretendido (R$)
                      </label>
                      <Input
                        type="number"
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder="Ex: 650000"
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-orange-500" />
                        Cidade
                      </label>
                      <Input
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Ex: São Paulo"
                        className="h-12"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-orange-500" />
                        Bairro
                      </label>
                      <Input
                        required
                        value={formData.neighborhood}
                        onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                        placeholder="Ex: Pinheiros"
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-orange-500" />
                      Endereço (Rua e Número)
                    </label>
                    <Input
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Ex: Rua dos Pinheiros, 500"
                      className="h-12"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                        <Bed className="w-3.5 h-3.5 text-orange-500" />
                        Quartos
                      </label>
                      <Input
                        type="number"
                        value={formData.bedrooms}
                        onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                        placeholder="3"
                        className="h-10 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1">
                        Banheiros
                      </label>
                      <Input
                        type="number"
                        value={formData.bathrooms}
                        onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                        placeholder="2"
                        className="h-10 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                        <Car className="w-3.5 h-3.5 text-orange-500" />
                        Vagas
                      </label>
                      <Input
                        type="number"
                        value={formData.parkingSpots}
                        onChange={(e) => setFormData({ ...formData, parkingSpots: e.target.value })}
                        placeholder="2"
                        className="h-10 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                        <Maximize className="w-3.5 h-3.5 text-orange-500" />
                        Área (m²)
                      </label>
                      <Input
                        type="number"
                        value={formData.area}
                        onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                        placeholder="110"
                        className="h-10 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-orange-500" />
                      Descrição e Diferenciais do Imóvel
                    </label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Conte sobre armários, varanda, sol da manhã, reformas ou áreas de lazer do condomínio..."
                      rows={4}
                      className="resize-none"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="flex-1 h-12 font-semibold"
                    >
                      Voltar
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 h-12 bg-orange-500 hover:bg-orange-600 text-white font-bold gap-2 shadow-md"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Concluir Solicitação
                        </>
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
