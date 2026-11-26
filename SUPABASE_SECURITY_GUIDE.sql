# SUPABASE — GUIA DE CONFIGURAÇÃO DE SEGURANÇA
# Mundial Imóveis — Backend Production-Ready
# =====================================================================
# Este arquivo documenta TODOS os passos para configurar o Supabase
# com máxima segurança para o projeto Mundial Imóveis.
# =====================================================================

## PASSO 1: CRIAR PROJETO NO SUPABASE
# 1. Acesse https://supabase.com e crie uma conta gratuita
# 2. Crie um novo projeto chamado "mundial-imoveis"
# 3. Escolha a região: South America (São Paulo) — sa-east-1
# 4. Anote: Project URL e anon key (Settings → API)
# 5. Coloque no .env.local:
#    VITE_SUPABASE_URL=https://xxxx.supabase.co
#    VITE_SUPABASE_ANON_KEY=eyJ...

## PASSO 2: CRIAR TABELAS NO SQL EDITOR
# Acesse: Supabase Dashboard → SQL Editor → New Query

-- TABELA: properties (imóveis)
CREATE TABLE properties (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  owner_id        UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  title           TEXT NOT NULL CHECK (char_length(title) BETWEEN 5 AND 200),
  transaction_type TEXT NOT NULL CHECK (transaction_type IN ('venda','locacao')),
  property_type   TEXT NOT NULL CHECK (property_type IN ('apartamento','casa','terreno','comercial','cobertura','kitnet','chacara','fazenda')),
  price           NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  city            TEXT NOT NULL CHECK (char_length(city) <= 100),
  neighborhood    TEXT CHECK (char_length(neighborhood) <= 100),
  address         TEXT CHECK (char_length(address) <= 300),
  bedrooms        SMALLINT DEFAULT 0 CHECK (bedrooms >= 0),
  bathrooms       SMALLINT DEFAULT 0 CHECK (bathrooms >= 0),
  parking_spots   SMALLINT DEFAULT 0 CHECK (parking_spots >= 0),
  area            NUMERIC(8,2) CHECK (area >= 0),
  description     TEXT CHECK (char_length(description) <= 5000),
  features        TEXT[] DEFAULT '{}',
  images          TEXT[] DEFAULT '{}',
  status          TEXT DEFAULT 'ativo' CHECK (status IN ('ativo','inativo','vendido')),
  featured        BOOLEAN DEFAULT false,
  lat             NUMERIC(10,7),
  lng             NUMERIC(10,7)
);

-- TABELA: leads (interessados)
CREATE TABLE leads (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  name        TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  email       TEXT CHECK (email ~* '^[^@]+@[^@]+\.[^@]+$'),
  phone       TEXT NOT NULL CHECK (char_length(phone) BETWEEN 8 AND 20),
  message     TEXT CHECK (char_length(message) <= 2000),
  property_id UUID REFERENCES properties(id) ON DELETE SET NULL,
  source      TEXT DEFAULT 'contato' CHECK (source IN ('contato','imovel','anuncio','newsletter')),
  status      TEXT DEFAULT 'novo' CHECK (status IN ('novo','em_atendimento','convertido','perdido'))
);

-- TABELA: favorites (favoritos)
CREATE TABLE favorites (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  UNIQUE (user_id, property_id)
);

## PASSO 3: ATIVAR ROW LEVEL SECURITY (RLS)
-- Por quê: RLS garante que cada usuário só acessa os PRÓPRIOS dados,
-- mesmo que o frontend faça uma query errada. É a defesa mais importante.

-- Ativar RLS em todas as tabelas
ALTER TABLE properties  ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads       ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites   ENABLE ROW LEVEL SECURITY;

-- POLÍTICAS: properties
-- Qualquer um pode VER imóveis ativos (site público)
CREATE POLICY "properties_select_public" ON properties
  FOR SELECT USING (status = 'ativo');

-- Apenas o dono pode INSERIR seus imóveis
CREATE POLICY "properties_insert_owner" ON properties
  FOR INSERT WITH CHECK (auth.uid() = owner_id);

-- Apenas o dono pode ATUALIZAR seus imóveis
CREATE POLICY "properties_update_owner" ON properties
  FOR UPDATE USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

-- Apenas o dono pode DELETAR seus imóveis
CREATE POLICY "properties_delete_owner" ON properties
  FOR DELETE USING (auth.uid() = owner_id);

-- POLÍTICAS: leads
-- Qualquer um pode INSERIR um lead (formulário de contato público)
CREATE POLICY "leads_insert_public" ON leads
  FOR INSERT WITH CHECK (true);

-- Apenas admin pode VER leads (via service_role no backend)
-- NÃO criar policy de SELECT para o anon role!

-- POLÍTICAS: favorites
-- Usuário autenticado vê apenas seus próprios favoritos
CREATE POLICY "favorites_select_own" ON favorites
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "favorites_insert_own" ON favorites
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "favorites_delete_own" ON favorites
  FOR DELETE USING (auth.uid() = user_id);

## PASSO 4: CRIPTOGRAFIA DE DADOS SENSÍVEIS
-- Por quê: campos como CPF, dados bancários nunca devem ficar em texto puro.
-- Para dados menos críticos (nome, telefone), a criptografia em trânsito
-- via HTTPS + TLS (que o Supabase já faz) é suficiente.

-- Habilitar extensão pgcrypto para criptografia adicional se necessário:
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Exemplo: armazenar um campo criptografado (use apenas se necessário)
-- INSERT INTO leads (name, phone, encrypted_cpf)
-- VALUES ('João', '11999999999', pgp_sym_encrypt('123.456.789-00', 'sua_chave_secreta'));

## PASSO 5: HASH DE SENHAS
-- Por quê: NUNCA armazene senhas em texto puro.
-- O Supabase Auth faz bcrypt automático para todos os usuários.
-- Você NÃO precisa fazer hash manual — o Supabase já faz isso.
-- Apenas use supabase.auth.signUp() e supabase.auth.signIn().

## PASSO 6: AUTH SERVER-SIDE
-- Por quê: a autenticação deve ser validada no servidor, nunca só no cliente.
-- O Supabase JWT é validado automaticamente em cada request.

-- No frontend, use o cliente Supabase:
-- import { createClient } from '@supabase/supabase-js'
-- const supabase = createClient(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)
-- await supabase.auth.signUp({ email, password })
-- await supabase.auth.signInWithPassword({ email, password })

## PASSO 7: RESTRINGIR UPLOADS DE ARQUIVOS
-- Acesse: Supabase Dashboard → Storage → Buckets → Novo Bucket

-- SQL para configurar políticas de upload:
-- 1. Criar bucket público para imagens de imóveis
INSERT INTO storage.buckets (id, name, public) VALUES ('property-images', 'property-images', true);

-- 2. Política: só usuários autenticados podem fazer upload
CREATE POLICY "storage_upload_authenticated" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'property-images'
    AND auth.role() = 'authenticated'
    AND (storage.extension(name) IN ('jpg','jpeg','png','webp'))
    AND octet_length(DECODE(encode(metadata->>'size', 'escape'), 'escape')) < 5242880  -- 5MB
  );

## PASSO 8: QUERIES PARAMETRIZADAS
-- Por quê: o cliente JS do Supabase usa queries parametrizadas
-- automaticamente, prevenindo SQL Injection nativamente.
-- Nunca construa SQL com concatenação de strings!

-- ✅ CERTO (parametrizado automaticamente pelo Supabase):
-- const { data } = await supabase
--   .from('properties')
--   .select('id, title, price')
--   .eq('city', userInput)   ← parametrizado
--   .order('created_at', { ascending: false })

-- ❌ ERRADO (nunca faça isso):
-- const { data } = await supabase.rpc('exec_sql', { sql: `SELECT * FROM properties WHERE city='${userInput}'` })

## PASSO 9: RATE LIMIT NO SERVIDOR
-- O Supabase tem rate limit embutido.
-- Para mais controle, use Supabase Edge Functions com rate limiting customizado.
-- Para formulários de contato sem auth, considere adicionar reCAPTCHA v3
-- (invisível, sem friction para o usuário).

## PASSO 10: INSTALAR O SUPABASE NO PROJETO
-- npm install @supabase/supabase-js
-- Crie: src/lib/supabase.js

-- src/lib/supabase.js:
-- import { createClient } from '@supabase/supabase-js'
-- const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
-- const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
-- if (!supabaseUrl || !supabaseKey) throw new Error('Variáveis Supabase não configuradas!')
-- export const supabase = createClient(supabaseUrl, supabaseKey)
