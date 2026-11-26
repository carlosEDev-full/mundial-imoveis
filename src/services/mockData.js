/**
 * Base de dados inicial de imóveis para demonstração do portal Mundial Imóveis.
 * Coordenadas e bairros reais da Grande São Paulo e região.
 */
export const INITIAL_PROPERTIES = [
  {
    id: 'prop-1',
    title: 'Apartamento de Alto Padrão nos Jardins',
    transaction_type: 'venda',
    property_type: 'apartamento',
    price: 3450000,
    city: 'São Paulo',
    neighborhood: 'Jardins',
    address: 'Alameda Lorena, 1420 - Jardins, São Paulo',
    bedrooms: 4,
    bathrooms: 5,
    parking_spots: 3,
    area: 280,
    description: `Magnífico apartamento reformado por arquiteto renomado no coração dos Jardins. 
    
Amplo living para 3 ambientes integrado à varanda gourmet envidraçada, suíte master com closet walk-in e hidromassagem. Acabamento impecável com piso em madeira nobre, marcenaria planejada em todos os cômodos e sistema de automação de iluminação e ar-condicionado.

Edifício moderno com lazer completo: piscina aquecida com raia, academia completa com equipamentos modernos, salão de festas decorado, gerador full e segurança 24 horas.`,
    features: [
      'Varanda gourmet',
      'Ar condicionado central',
      'Piscina aquecida',
      'Academia completa',
      'Segurança 24h',
      'Gerador',
      'Armários embutidos',
      'Depósito privativo'
    ],
    main_image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200'
    ],
    tag: 'exclusivo',
    is_featured: true,
    latitude: -23.5682,
    longitude: -46.6654,
    status: 'disponivel',
    created_date: '2026-02-15T10:00:00.000Z'
  },
  {
    id: 'prop-2',
    title: 'Cobertura Duplex com Vista Panorâmica em Moema',
    transaction_type: 'venda',
    property_type: 'cobertura',
    price: 4900000,
    city: 'São Paulo',
    neighborhood: 'Moema',
    address: 'Av. Rouxinol, 650 - Moema Pássaros, São Paulo',
    bedrooms: 4,
    bathrooms: 6,
    parking_spots: 4,
    area: 410,
    description: `Espetacular cobertura duplex em Moema Pássaros, a poucos passos do Parque Ibirapuera.
    
No piso inferior: 4 suítes espaçosas com varanda privativa e copa íntima.
No piso superior: solarium com piscina privativa, deck de madeira, espaço gourmet completo com churrasqueira a carvão e vista de 360 graus para a cidade.`,
    features: [
      'Piscina privativa',
      'Churrasqueira gourmet',
      'Vista panorâmica',
      'Próximo ao Parque Ibirapuera',
      '4 vagas demarcadas',
      'Depósito no subsolo',
      'Condomínio clube'
    ],
    main_image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200'
    ],
    tag: 'destaque',
    is_featured: true,
    latitude: -23.6034,
    longitude: -46.6669,
    status: 'disponivel',
    created_date: '2026-02-18T14:30:00.000Z'
  },
  {
    id: 'prop-3',
    title: 'Apartamento Moderno e Mobiliado em Pinheiros',
    transaction_type: 'locacao',
    property_type: 'apartamento',
    price: 6500,
    city: 'São Paulo',
    neighborhood: 'Pinheiros',
    address: 'Rua Fradique Coutinho, 890 - Pinheiros, São Paulo',
    bedrooms: 2,
    bathrooms: 2,
    parking_spots: 1,
    area: 78,
    description: `Lindo apartamento totalmente mobiliado e decorado em Pinheiros, a 300 metros da estação de metrô.
    
Planta inteligente com living integrado à cozinha americana equipada com cooktop, forno embutido, geladeira inox e micro-ondas. Varanda envidraçada com linda vista para a copa das árvores. Perfeito para executivos e casais que buscam praticidade e estilo de vida cosmopolita.`,
    features: [
      'Totalmente mobiliado',
      'Metrô a 300m',
      'Varanda fechada com vidro',
      'Cozinha americana',
      'Coworking no prédio',
      'Lavanderia coletiva',
      'Pet friendly'
    ],
    main_image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200'
    ],
    tag: 'oportunidade',
    is_featured: true,
    latitude: -23.5627,
    longitude: -46.6881,
    status: 'disponivel',
    created_date: '2026-02-20T09:15:00.000Z'
  },
  {
    id: 'prop-4',
    title: 'Casa Contemporânea em Condomínio Fechado',
    transaction_type: 'venda',
    property_type: 'casa',
    price: 2750000,
    city: 'Campinas',
    neighborhood: 'Alphaville Campinas',
    address: 'Alameda dos Jacarandás, 210 - Alphaville, Campinas',
    bedrooms: 4,
    bathrooms: 5,
    parking_spots: 4,
    area: 360,
    description: `Projeto moderno assinado com arquitetura bioclimática e muita iluminação natural.
    
Ampla sala de estar com pé-direito duplo, lareira ecológica, espaço gourmet com churrasqueira integrada ao jardim e piscina com borda infinita. Todas as 4 suítes possuem ar-condicionado e persianas elétricas automatizadas.`,
    features: [
      'Condomínio fechado com clube',
      'Piscina com borda infinita',
      'Pé-direito duplo',
      'Energia solar fotovoltaica',
      'Segurança armada 24h',
      'Quadra de tênis no condomínio'
    ],
    main_image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200'
    ],
    tag: 'novo',
    is_featured: true,
    latitude: -22.8465,
    longitude: -47.0392,
    status: 'disponivel',
    created_date: '2026-02-22T16:00:00.000Z'
  },
  {
    id: 'prop-5',
    title: 'Studio Design ao Lado do Metrô Vila Mariana',
    transaction_type: 'locacao',
    property_type: 'kitnet',
    price: 3200,
    city: 'São Paulo',
    neighborhood: 'Vila Mariana',
    address: 'Rua Domingos de Morais, 1850 - Vila Mariana, São Paulo',
    bedrooms: 1,
    bathrooms: 1,
    parking_spots: 0,
    area: 38,
    description: `Studio inteligente pensado no conceito coliving e conforto. 
    
Totalmente mobiliado com móveis multifuncionais, ar-condicionado split, cama queen com baú e cozinha completa. Prédio com rooftop contendo piscina, academia panorâmica, mercado autônomo 24h e espaço de coworking integrado.`,
    features: [
      'Mobiliado',
      'Rooftop com piscina',
      'Metrô na porta',
      'Academia com vista panorâmica',
      'Mercado Grab & Go 24h',
      'Wi-Fi nas áreas comuns'
    ],
    main_image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1200',
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1200',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200'
    ],
    tag: 'oportunidade',
    is_featured: false,
    latitude: -23.5898,
    longitude: -46.6358,
    status: 'disponivel',
    created_date: '2026-02-23T11:20:00.000Z'
  },
  {
    id: 'prop-6',
    title: 'Conjunto Comercial Pronto para Escritório no Itaim Bibi',
    transaction_type: 'locacao',
    property_type: 'comercial',
    price: 14000,
    city: 'São Paulo',
    neighborhood: 'Itaim Bibi',
    address: 'Rua Joaquim Floriano, 466 - Itaim Bibi, São Paulo',
    bedrooms: 0,
    bathrooms: 3,
    parking_spots: 3,
    area: 145,
    description: `Conjunto comercial corporativo pronto para ocupação imediata no principal polo empresarial de São Paulo.
    
Piso elevado com cabeamento estruturado, forro modular termoacústico com luminárias LED, 3 salas de reunião envidraçadas, copa e recepção decorada. Prédio corporativo AAA com controle de acesso biométrico e heliponto homologado.`,
    features: [
      'Piso elevado',
      'Ar-condicionado VRF',
      'Recepção corporativa',
      'Heliponto no edifício',
      'Estacionamento rotativo para clientes',
      'Segurança e portaria 24h'
    ],
    main_image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200'
    ],
    tag: 'destaque',
    is_featured: true,
    latitude: -23.5843,
    longitude: -46.6775,
    status: 'disponivel',
    created_date: '2026-02-24T15:00:00.000Z'
  },
  {
    id: 'prop-7',
    title: 'Chácara com Haras e Lazer Completo no Interior',
    transaction_type: 'venda',
    property_type: 'chacara',
    price: 1850000,
    city: 'Campinas',
    neighborhood: 'Barão Geraldo',
    address: 'Estrada das Palmeiras, Km 4 - Campinas',
    bedrooms: 5,
    bathrooms: 4,
    parking_spots: 8,
    area: 5000,
    description: `Oásis verde a 15 minutos do centro de Campinas. Casa sede ampla com varanda em toda a volta, quiosque gourmet com forno de pizza e churrasqueira, piscina semiolímpica, campo de futebol gramado e pomar com árvores frutíferas produtivas.`,
    features: [
      'Piscina semiolímpica',
      'Campo de futebol',
      'Pomar produtivo',
      'Poço artesiano',
      'Casa de caseiro',
      'Estacionamento para 8+ veículos'
    ],
    main_image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200'
    ],
    tag: 'oportunidade',
    is_featured: false,
    latitude: -22.8188,
    longitude: -47.0984,
    status: 'disponivel',
    created_date: '2026-02-25T13:40:00.000Z'
  },
  {
    id: 'prop-8',
    title: 'Apartamento Frente ao Mar com Varanda Gourmet em Santos',
    transaction_type: 'venda',
    property_type: 'apartamento',
    price: 1950000,
    city: 'Santos',
    neighborhood: 'Gonzaga',
    address: 'Av. Presidente Wilson, 52 - Gonzaga, Santos',
    bedrooms: 3,
    bathrooms: 4,
    parking_spots: 2,
    area: 190,
    description: `Acorde todos os dias com o mar aos seus pés! 
    
Apartamento espetacular pé na areia na praia do Gonzaga. 3 amplas suítes com varanda, living espaçoso com vista cinematográfica para a orla de Santos e varanda gourmet fechada em vidro. Edifício icônico com lazer total.`,
    features: [
      'Frente ao mar',
      'Varanda gourmet',
      '3 suítes',
      'Piscina com vista para a praia',
      'Salão de jogos',
      'Serviço de praia incluso'
    ],
    main_image: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?w=1200',
    images: [
      'https://images.unsplash.com/photo-1515263487990-61b07816b324?w=1200',
      'https://images.unsplash.com/photo-1502005229762-ee1b2b8ba98f?w=1200'
    ],
    tag: 'exclusivo',
    is_featured: true,
    latitude: -23.9691,
    longitude: -46.3331,
    status: 'disponivel',
    created_date: '2026-02-26T17:10:00.000Z'
  }
];
