import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Mail, Phone, MessageSquare, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { leadService } from '@/services/leadService';

export default function ContactForm({ propertyId, propertyTitle, source = 'contato' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: propertyTitle ? `Olá, tenho interesse no imóvel: ${propertyTitle}` : '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await leadService.create({
        ...formData,
        property_id: propertyId || null,
        source,
        status: 'novo',
      });

      setIsSubmitting(false);
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', email: '', phone: '', message: '' });
      }, 4000);
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-green-50 rounded-2xl p-8 text-center border border-green-200"
      >
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/20">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-green-800 mb-2">Mensagem Enviada com Sucesso!</h3>
        <p className="text-green-700 text-sm">
          Agradecemos seu contato. Nossos corretores especializados responderão em breve.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
          <User className="w-4 h-4 text-orange-500" />
          Nome completo
        </label>
        <Input
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Ex: Carlos Silva"
          className="h-12 border-gray-200 focus:border-orange-500 focus:ring-orange-500"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
          <Mail className="w-4 h-4 text-orange-500" />
          E-mail
        </label>
        <Input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="seuemail@exemplo.com.br"
          className="h-12 border-gray-200 focus:border-orange-500 focus:ring-orange-500"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
          <Phone className="w-4 h-4 text-orange-500" />
          Telefone / WhatsApp
        </label>
        <Input
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="(11) 99999-9999"
          className="h-12 border-gray-200 focus:border-orange-500 focus:ring-orange-500"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-orange-500" />
          Mensagem
        </label>
        <Textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Escreva sua dúvida, proposta ou preferência de horário para atendimento..."
          rows={4}
          className="border-gray-200 focus:border-orange-500 focus:ring-orange-500 resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Enviando mensagem...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Enviar Mensagem
          </>
        )}
      </Button>
    </form>
  );
}
