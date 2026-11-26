// src/components/contact/ContactForm.jsx
// Formulário de contato com todas as medidas de segurança aplicadas:
// ✅ Validação de inputs
// ✅ Sanitização de strings (anti-XSS)
// ✅ Honeypot (anti-bot)
// ✅ Rate limiting frontend (10s entre envios)
// ✅ Trim de dados antes de salvar
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { leadService } from '@/services/leadService';
import {
  sanitizeString,
  validators,
  checkRateLimit,
  isHoneypotEmpty,
} from '@/lib/security';

export default function ContactForm({ propertyId = null, source = 'contato' }) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState(''); // campo oculto anti-bot

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Limpa o erro do campo ao digitar
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  }

  function validate() {
    const newErrors = {};
    if (!validators.name(form.name)) newErrors.name = 'Nome deve ter entre 2 e 100 caracteres.';
    if (form.email && !validators.email(form.email)) newErrors.email = 'E-mail inválido.';
    if (!validators.phone(form.phone)) newErrors.phone = 'Telefone inválido (mín. 8 dígitos).';
    if (form.message && !validators.message(form.message)) newErrors.message = 'Mensagem deve ter entre 10 e 2000 caracteres.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // ── 1. Honeypot: se preenchido, é bot. Silenciosamente descarta.
    if (!isHoneypotEmpty(honeypot)) {
      toast({ title: 'Mensagem enviada!', description: 'Obrigado pelo contato.' });
      return;
    }

    // ── 2. Rate limit: bloqueia envios repetidos em < 10s
    const rl = checkRateLimit('contact-form', 10_000);
    if (!rl.allowed) {
      toast({ title: 'Aguarde', description: rl.message, variant: 'destructive' });
      return;
    }

    // ── 3. Validação dos campos
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      // ── 4. Sanitização antes de salvar (anti-XSS)
      const safeData = {
        name:        sanitizeString(form.name),
        email:       sanitizeString(form.email),
        phone:       sanitizeString(form.phone),
        message:     sanitizeString(form.message),
        property_id: propertyId,
        source,
        status:      'novo',
      };

      await leadService.create(safeData);

      toast({
        title: 'Mensagem enviada! ✅',
        description: 'Entraremos em contato em breve.',
      });

      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error('Erro ao enviar formulário:', err);
      toast({
        title: 'Erro ao enviar',
        description: 'Tente novamente mais tarde.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* ── Honeypot: invisível para humanos, bots preenchem automaticamente */}
      <div style={{ display: 'none' }} aria-hidden="true">
        <label htmlFor="website">Deixe este campo em branco</label>
        <input
          id="website"
          name="website"
          type="text"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <Input
          name="name"
          placeholder="Seu nome completo *"
          value={form.name}
          onChange={handleChange}
          maxLength={100}
          required
          aria-invalid={!!errors.name}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      <div>
        <Input
          name="phone"
          placeholder="Telefone / WhatsApp *"
          value={form.phone}
          onChange={handleChange}
          maxLength={20}
          type="tel"
          required
          aria-invalid={!!errors.phone}
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>

      <div>
        <Input
          name="email"
          placeholder="E-mail (opcional)"
          value={form.email}
          onChange={handleChange}
          maxLength={150}
          type="email"
          aria-invalid={!!errors.email}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <Textarea
          name="message"
          placeholder="Sua mensagem..."
          value={form.message}
          onChange={handleChange}
          maxLength={2000}
          rows={4}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
        <p className="text-xs text-gray-400 mt-1 text-right">{form.message.length}/2000</p>
      </div>

      <Button
        type="submit"
        className="w-full bg-[#1E3A5F] hover:bg-[#1a325a] text-white"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
      </Button>

      <p className="text-xs text-gray-400 text-center">
        🔒 Seus dados são protegidos e não serão compartilhados.
      </p>
    </form>
  );
}
