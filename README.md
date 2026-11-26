# 🏢 Mundial Imóveis — Portal Imobiliário Moderno & Independente

Bem-vindo ao projeto **Mundial Imóveis**! Este é um portal imobiliário completo, moderno e de alta performance desenvolvido em **React 18 + Vite**, estilizado com **Tailwind CSS**, componentes acessíveis do ecossistema **shadcn/ui** e animações fluidas com **Framer Motion**.

O portal foi totalmente desacoplado de dependências proprietárias externas (como o *Base44*), tornando-se uma aplicação **100% autônoma, confiável, rápida e pronta para produção**.

---

## 🚀 Principais Funcionalidades

1. **Catálogo Completo de Imóveis**:
   - Listagem inteligente de imóveis para **venda** e **locação**.
   - Filtros avançados por:
     - Tipo (apartamento, casa, cobertura, terreno, comercial, kitnet, chácara, etc.)
     - Localidade (cidade e bairro com foco em São Paulo e região)
     - Faixa de preço ajustável via slider
     - Quantidade mínima de quartos e vagas de garagem
   - Ordenação dinâmica por mais recentes, menor/maior preço e maior área útil.
   - Alternância entre visualização em **grade** e **lista**.

2. **Simulador de Financiamento Habitacional**:
   - Cálculo em tempo real de parcelas estimadas no padrão da Tabela Price.
   - Ajuste interativo do valor de entrada (com porcentagem calculada automaticamente), prazo em anos e taxa de juros anual.
   - Resumo claro do total financiado e total de juros ao longo do período.

3. **Mapa Interativo (Geolocalização com Leaflet)**:
   - Visualização geográfica dos imóveis com marcadores customizados exibindo o preço de cada oportunidade.
   - Painel lateral sincronizado com o mapa: ao clicar em um imóvel ou marcador, ele se destaca instantaneamente.
   - Filtros de tipo e finalidade integrados diretamente ao mapa.

4. **Galeria de Fotos Estilo Mosaico (Airbnb)**:
   - Grade elegante para visualização rápida das melhores fotos do imóvel.
   - Modo tela cheia (*lightbox*) com navegação por teclado e miniaturas.
   - Modal com listagem completa de todas as fotos em alta resolução.

5. **Sistema de Favoritos Reativo**:
   - Permite aos visitantes salvarem imóveis favoritos com um clique.
   - Persistência no armazenamento local (`localStorage`), mantendo os favoritos salvos mesmo se o usuário fechar o navegador.

6. **Captação de Leads e Anúncio de Imóveis**:
   - Formulário de contato rápido e propostas em cada imóvel.
   - Página dedicada **Anuncie seu Imóvel** em formato passo a passo (Etapa 1: Dados do Proprietário | Etapa 2: Características do Imóvel).
   - Integração direta com canais de atendimento via WhatsApp.

7. **100% em Português do Brasil**:
   - Textos, termos imobiliários (CRECI, m², tabela Price, condomínio clube), alertas, placeholders e mensagens de erro totalmente padronizados em PT-BR.

---

## 🛠️ Tecnologias Utilizadas

- **Core**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Roteamento**: [React Router DOM v6](https://reactrouter.com/)
- **Estilização**: [Tailwind CSS v3](https://tailwindcss.com/) + [tailwindcss-animate](https://github.com/jamiebuilds/tailwindcss-animate)
- **Componentes Base**: [Radix UI](https://www.radix-ui.com/) (primitivos acessíveis do shadcn/ui)
- **Mapas**: [Leaflet](https://leafletjs.com/) + [React Leaflet](https://react-leaflet.js.org/)
- **Animações**: [Framer Motion](https://www.framer.com/motion/)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Gerenciamento de Estado & Requisições**: [TanStack Query v5](https://tanstack.com/query/latest)
- **Armazenamento de Dados**: Camada de serviços locais (`localStorage`) com dados mock de alto padrão.

---

## 📁 Estrutura de Pastas e Arquivos

```text
project/
├── index.html                   # Documento HTML principal com fontes e Leaflet CSS
├── jsconfig.json                # Configuração de caminhos e aliases (@/ -> ./src)
├── package.json                 # Dependências e scripts do projeto
├── postcss.config.js            # Configuração do PostCSS e Tailwind
├── tailwind.config.js           # Paleta de cores (#1E3A5F e #F97316), variáveis de tema e animações
├── vite.config.js               # Configuração do Vite com suporte a React e alias @
│
├── src/
│   ├── main.jsx                 # Ponto de entrada do React 18
│   ├── App.jsx                  # Roteador central e providers (Auth, QueryClient, Toaster)
│   ├── Layout.jsx               # Layout mestre com Header, Footer, TopBar e WhatsApp flutuante
│   ├── pages.config.js          # Mapeamento declarativo de páginas e rotas
│   ├── index.css                # Estilos globais e tokens de cores do design system
│   ├── utils.js                 # Utilitários de roteamento e formatação de URLs
│   │
│   ├── lib/
│   │   ├── utils.js             # Função utilitária cn (clsx + tailwind-merge)
│   │   ├── query-client.js      # Instância configurada do TanStack QueryClient
│   │   └── AuthContext.jsx      # Contexto de autenticação e sessão local
│   │
│   ├── services/
│   │   ├── mockData.js          # Imóveis realistas com coordenadas em SP e fotos de alta resolução
│   │   ├── propertyService.js   # Serviço de listagem, busca, filtros e adição de imóveis
│   │   ├── leadService.js       # Registro e persistência de mensagens de contato e anúncios
│   │   └── favoriteService.js   # Controle de imóveis favoritados no navegador
│   │
│   ├── components/
│   │   ├── contact/
│   │   │   └── ContactForm.jsx          # Formulário de contato com feedback visual
│   │   ├── property/
│   │   │   ├── PropertyCard.jsx         # Card do imóvel com tags, preços e botão de favoritar
│   │   │   ├── PropertyGallery.jsx      # Galeria de fotos com lightbox em tela cheia
│   │   │   └── FinancingSimulator.jsx   # Simulador de parcelas de financiamento
│   │   ├── search/
│   │   │   └── SearchBar.jsx            # Barra de busca por compra/aluguel, tipo, local e preço
│   │   └── ui/                          # Componentes shadcn/ui traduzidos para português
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── badge.jsx
│   │       ├── input.jsx
│   │       ├── textarea.jsx
│   │       ├── select.jsx
│   │       ├── slider.jsx
│   │       ├── tabs.jsx
│   │       ├── sheet.jsx
│   │       ├── toast.jsx
│   │       └── toaster.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx             # Página inicial (hero banner, destaques, diferenciais)
│   │   ├── Properties.jsx       # Catálogo geral de imóveis com filtros e ordenação
│   │   ├── PropertyDetails.jsx  # Ficha técnica completa do imóvel com simulador e contato
│   │   ├── MapView.jsx          # Visualização interativa no mapa com Leaflet
│   │   ├── About.jsx            # Página institucional (sobre nós, missão, visão e equipe)
│   │   ├── Contact.jsx          # Canais de atendimento, endereço físico e mapa
│   │   ├── Advertise.jsx        # Formulário guiado para proprietários anunciarem
│   │   └── PageNotFound.jsx     # Página 404 personalizada em português
│   │
│   └── hooks/
│       └── use-mobile.js        # Hook para detecção de telas móveis
```

---

## 💻 Como Rodar o Projeto Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado na máquina (versão 18 ou superior).

### Passo a Passo

1. **Abra o terminal** na pasta do projeto:
   ```bash
   cd "C:\Users\carlo\OneDrive\Área de Trabalho\project"
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

4. **Acesse no navegador**:
   O Vite abrirá automaticamente ou exibirá o link local (geralmente `http://localhost:5173/`).

5. **Para gerar a versão de produção (Build otimizado)**:
   ```bash
   npm run build
   ```
   Os arquivos finais serão gerados na pasta `./dist`.

---

## 📋 Resumo das Alterações Realizadas (Desacoplamento do Base44)

| Componente Original Base44 | O que foi feito? | Motivo da Remoção / Substituição |
| :--- | :--- | :--- |
| `@base44/sdk` | Removido do `package.json` | Evita bloqueios de requisições a servidores externos e remove dependência de tokens de API. |
| `@base44/vite-plugin` | Removido do `vite.config.js` | Substituído pelo `@vitejs/plugin-react` padrão, garantindo compilação rápida e sem telemetria externa. |
| `src/api/base44Client.js` | Removido | O portal agora utiliza uma camada limpa de serviços (`propertyService`, `leadService`, `favoriteService`). |
| `src/lib/app-params.js` | Removido | Eliminada a leitura de parâmetros de URL e cookies proprietários da plataforma Base44. |
| `OAuthConsent.jsx` | Removido | Página interna da ferramenta de IA do Base44 que não faz parte de um portal imobiliário para clientes finais. |
| `UserNotRegisteredError.jsx` | Removido | Eliminada tela de erro proprietária; substituída pela navegação pública aberta e página 404 amigável em português. |
| `base44.entities.Property` | Substituído por `propertyService` | Permite que o catálogo funcione instantaneamente com dados locais enriquecidos e persistência no `localStorage`. |
| `base44.entities.Lead` | Substituído por `leadService` | Salva mensagens e solicitações de anúncios diretamente no navegador de forma funcional. |
| `base44.entities.Favorite` | Substituído por `favoriteService` | Permite salvar e remover favoritos em tempo real sem exigir autenticação prévia em servidor externo. |
| Textos em inglês | Traduzidos para Português (PT-BR) | Todo o portal (termos, botões, filtros, metragens, simulador e páginas) está 100% localizado para o mercado brasileiro. |

---

Desenvolvido para **Mundial Imóveis** — Excelência e confiança no mercado imobiliário.
