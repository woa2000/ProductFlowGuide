import { randomUUID } from 'crypto';

class MemStorage {
  constructor() {
    this.users = new Map();
    this.accounts = new Map();
    this.contacts = new Map();
    this.signals = new Map();
    this.events = new Map();
    this.eventInvitations = new Map();
    this.templates = new Map();
    this.automationSequences = new Map();
    this.enrichmentRequests = new Map();
    this.news = new Map();
    this.media = new Map();
    this.communications = new Map();
    this.seedData();
  }

  seedData() {
    // Seed accounts
    const accounts = [
      {
        id: randomUUID(),
        name: "Tech Corp Brasil",
        cnpj: "12.345.678/0001-90",
        sector: "Tecnologia",
        size: "Enterprise",
        icp: "Enterprise",
        potential: "A",
        status: "active",
        website: "https://techcorp.com.br",
        description: "Empresa líder em soluções tecnológicas",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Inovare Ltd",
        cnpj: "98.765.432/0001-10",
        sector: "Serviços",
        size: "Mid-Market",
        icp: "Mid-Market",
        potential: "B",
        status: "prospect",
        website: "https://inovare.com",
        description: "Consultoria em inovação",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "StartupXYZ",
        cnpj: "11.222.333/0001-44",
        sector: "Fintech",
        size: "SMB",
        icp: "SMB",
        potential: "C",
        status: "inactive",
        website: "https://startupxyz.com",
        description: "Startup de serviços financeiros",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "MegaCorp Indústria",
        cnpj: "33.444.555/0001-77",
        sector: "Industrial",
        size: "Enterprise",
        icp: "Enterprise",
        potential: "A",
        status: "active",
        website: "https://megacorp.ind.br",
        description: "Conglomerado industrial líder no setor automotivo",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "HealthTech Solutions",
        cnpj: "44.555.666/0001-88",
        sector: "Saúde",
        size: "Mid-Market",
        icp: "Mid-Market",
        potential: "A",
        status: "active",
        website: "https://healthtech.com.br",
        description: "Tecnologia para área da saúde",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "EduTech Brasil",
        cnpj: "55.666.777/0001-99",
        sector: "Educação",
        size: "SMB",
        icp: "SMB",
        potential: "B",
        status: "prospect",
        website: "https://edutech.edu.br",
        description: "Plataforma de educação online",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "RetailPlus",
        cnpj: "66.777.888/0001-00",
        sector: "Varejo",
        size: "Enterprise",
        icp: "Enterprise",
        potential: "B",
        status: "active",
        website: "https://retailplus.com.br",
        description: "Rede nacional de varejo",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "GreenEnergy Co",
        cnpj: "77.888.999/0001-11",
        sector: "Energia",
        size: "Mid-Market",
        icp: "Mid-Market",
        potential: "A",
        status: "active",
        website: "https://greenenergy.com.br",
        description: "Soluções em energia renovável",
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    accounts.forEach(account => this.accounts.set(account.id, account));

    // Seed contacts
    const contacts = [
      // Tech Corp Brasil
      {
        id: randomUUID(),
        accountId: accounts[0].id,
        name: "João Silva",
        email: "joao.silva@techcorp.com.br",
        phone: "(11) 99999-9999",
        linkedin: "linkedin.com/in/joaosilva",
        role: "decisor",
        department: "TI",
        seniority: "Director",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: false,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        accountId: accounts[0].id,
        name: "Marina Santos",
        email: "marina.santos@techcorp.com.br",
        phone: "(11) 98888-8888",
        linkedin: "linkedin.com/in/marinasantos",
        role: "decisor",
        department: "TI",
        seniority: "VP",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: true,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        accountId: accounts[0].id,
        name: "Ricardo Oliveira",
        email: "ricardo.oliveira@techcorp.com.br",
        phone: "(11) 97777-5555",
        linkedin: "linkedin.com/in/ricardooliveira",
        role: "influenciador",
        department: "Produto",
        seniority: "Senior Manager",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: false,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      
      // Inovare Ltd
      {
        id: randomUUID(),
        accountId: accounts[1].id,
        name: "Carlos Lima",
        email: "carlos.lima@inovare.com",
        phone: "(11) 97777-7777",
        linkedin: "linkedin.com/in/carloslima",
        role: "influenciador",
        department: "Marketing",
        seniority: "Manager",
        isActive: true,
        lgpdConsent: {
          email: false,
          sms: false,
          linkedin: false,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        accountId: accounts[1].id,
        name: "Ana Costa",
        email: "ana.costa@inovare.com",
        phone: "(11) 96666-4444",
        linkedin: "linkedin.com/in/anacosta",
        role: "decisor",
        department: "Estratégia",
        seniority: "VP",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: true,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // StartupXYZ
      {
        id: randomUUID(),
        accountId: accounts[2].id,
        name: "Pedro Fernandes",
        email: "pedro.fernandes@startupxyz.com",
        phone: "(11) 95555-3333",
        linkedin: "linkedin.com/in/pedrofernandes",
        role: "decisor",
        department: "CEO",
        seniority: "C-Level",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: false,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // MegaCorp Indústria
      {
        id: randomUUID(),
        accountId: accounts[3].id,
        name: "Fernanda Rodrigues",
        email: "fernanda.rodrigues@megacorp.ind.br",
        phone: "(11) 94444-2222",
        linkedin: "linkedin.com/in/fernandarodrigues",
        role: "decisor",
        department: "Operações",
        seniority: "Director",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: true,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        accountId: accounts[3].id,
        name: "Roberto Alves",
        email: "roberto.alves@megacorp.ind.br",
        phone: "(11) 93333-1111",
        linkedin: "linkedin.com/in/robertoalves",
        role: "influenciador",
        department: "TI",
        seniority: "Manager",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: false,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // HealthTech Solutions
      {
        id: randomUUID(),
        accountId: accounts[4].id,
        name: "Dra. Juliana Carvalho",
        email: "juliana.carvalho@healthtech.com.br",
        phone: "(11) 92222-9999",
        linkedin: "linkedin.com/in/julianacarvalho",
        role: "decisor",
        department: "Medicina",
        seniority: "VP",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: true,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        accountId: accounts[4].id,
        name: "Marcos Pereira",
        email: "marcos.pereira@healthtech.com.br",
        phone: "(11) 91111-8888",
        linkedin: "linkedin.com/in/marcospereira",
        role: "influenciador",
        department: "Produto",
        seniority: "Senior Manager",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: false,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // EduTech Brasil
      {
        id: randomUUID(),
        accountId: accounts[5].id,
        name: "Prof. Gabriel Martins",
        email: "gabriel.martins@edutech.edu.br",
        phone: "(11) 90000-7777",
        linkedin: "linkedin.com/in/gabrielmartins",
        role: "decisor",
        department: "Acadêmico",
        seniority: "Director",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: false,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // RetailPlus
      {
        id: randomUUID(),
        accountId: accounts[6].id,
        name: "Lucia Mendes",
        email: "lucia.mendes@retailplus.com.br",
        phone: "(11) 89999-6666",
        linkedin: "linkedin.com/in/luciamendes",
        role: "decisor",
        department: "Comercial",
        seniority: "VP",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: true,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        accountId: accounts[6].id,
        name: "Bruno Nascimento",
        email: "bruno.nascimento@retailplus.com.br",
        phone: "(11) 88888-5555",
        linkedin: "linkedin.com/in/brunonascimento",
        role: "influenciador",
        department: "TI",
        seniority: "Manager",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: false,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // GreenEnergy Co
      {
        id: randomUUID(),
        accountId: accounts[7].id,
        name: "Carla Souza",
        email: "carla.souza@greenenergy.com.br",
        phone: "(11) 87777-4444",
        linkedin: "linkedin.com/in/carlasouza",
        role: "decisor",
        department: "Sustentabilidade",
        seniority: "Director",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: true,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        accountId: accounts[7].id,
        name: "Eduardo Santos",
        email: "eduardo.santos@greenenergy.com.br",
        phone: "(11) 86666-3333",
        linkedin: "linkedin.com/in/eduardosantos",
        role: "influenciador",
        department: "Engenharia",
        seniority: "Senior Manager",
        isActive: true,
        lgpdConsent: {
          email: true,
          sms: false,
          linkedin: true,
          updatedAt: new Date().toISOString()
        },
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    contacts.forEach(contact => this.contacts.set(contact.id, contact));

    // Seed some signals
    const signals = [
      {
        id: randomUUID(),
        contactId: contacts[1].id, // Marina Santos
        accountId: accounts[0].id,
        type: "hiring",
        description: "Nova contratação na Tech Corp - Marina Santos como VP de TI",
        source: "LinkedIn",
        priority: "high",
        isProcessed: false,
        metadata: { previousRole: "Director", department: "TI" },
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        contactId: contacts[3].id, // Carlos Lima
        accountId: accounts[1].id,
        type: "promotion",
        description: "Carlos Lima promovido a VP na Inovare Ltd",
        source: "LinkedIn",
        priority: "medium",
        isProcessed: false,
        metadata: { previousRole: "Manager", newRole: "VP" },
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        contactId: contacts[6].id, // Fernanda Rodrigues
        accountId: accounts[3].id,
        type: "content_engagement",
        description: "Fernanda Rodrigues compartilhou artigo sobre automação industrial",
        source: "LinkedIn",
        priority: "medium",
        isProcessed: false,
        metadata: { contentType: "article", topic: "automação industrial" },
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        contactId: contacts[8].id, // Dra. Juliana Carvalho
        accountId: accounts[4].id,
        type: "funding",
        description: "HealthTech Solutions recebeu nova rodada de investimento de R$ 50M",
        source: "TechCrunch",
        priority: "high",
        isProcessed: false,
        metadata: { amount: "R$ 50M", round: "Series B" },
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        contactId: contacts[11].id, // Prof. Gabriel Martins
        accountId: accounts[5].id,
        type: "partnership",
        description: "EduTech Brasil anuncia parceria com Microsoft para educação",
        source: "Press Release",
        priority: "high",
        isProcessed: false,
        metadata: { partner: "Microsoft", area: "educação" },
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        contactId: contacts[12].id, // Lucia Mendes
        accountId: accounts[6].id,
        type: "expansion",
        description: "RetailPlus abre 50 novas lojas no interior de São Paulo",
        source: "Valor Econômico",
        priority: "medium",
        isProcessed: false,
        metadata: { newStores: 50, region: "Interior SP" },
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        contactId: contacts[14].id, // Carla Souza
        accountId: accounts[7].id,
        type: "award",
        description: "Carla Souza recebeu prêmio de Executiva do Ano em Sustentabilidade",
        source: "LinkedIn",
        priority: "medium",
        isProcessed: false,
        metadata: { award: "Executiva do Ano", category: "Sustentabilidade" },
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        contactId: contacts[5].id, // Pedro Fernandes
        accountId: accounts[2].id,
        type: "product_launch",
        description: "StartupXYZ lança nova plataforma de pagamentos instantâneos",
        source: "TechCrunch",
        priority: "high",
        isProcessed: false,
        metadata: { product: "pagamentos instantâneos", launch_date: new Date().toISOString() },
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        contactId: contacts[2].id, // Ricardo Oliveira
        accountId: accounts[0].id,
        type: "speaking",
        description: "Ricardo Oliveira será palestrante no maior evento de produto do Brasil",
        source: "Event Website",
        priority: "medium",
        isProcessed: false,
        metadata: { event: "Product Conference 2025", role: "keynote speaker" },
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        contactId: contacts[9].id, // Marcos Pereira
        accountId: accounts[4].id,
        type: "certification",
        description: "Marcos Pereira obteve certificação AWS Solutions Architect",
        source: "LinkedIn",
        priority: "low",
        isProcessed: false,
        metadata: { certification: "AWS Solutions Architect", provider: "Amazon" },
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      }
    ];

    signals.forEach(signal => this.signals.set(signal.id, signal));

    // Seed templates
    const templates = [
      {
        id: randomUUID(),
        name: "Convite para Evento",
        type: "email",
        subject: "Convite para {{evento}} - {{data}}",
        content: "Olá {{nome}},\\n\\nGostaríamos de convidá-lo para o evento {{evento}} que acontecerá em {{data}}.\\n\\nAtenciosamente,\\nEquipe {{empresa}}",
        variables: ["nome", "evento", "data", "empresa"],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    templates.forEach(template => this.templates.set(template.id, template));

    // Seed events
    const events = [
      {
        id: randomUUID(),
        name: "Summit de Transformação Digital 2025",
        description: "Evento exclusivo sobre as últimas tendências em transformação digital e inovação tecnológica",
        type: "conference",
        status: "active",
        location: "São Paulo Convention Center",
        eventDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias a partir de hoje
        registrationDeadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), // 20 dias a partir de hoje
        maxParticipants: 500,
        currentParticipants: 287,
        tags: ["transformação digital", "inovação", "tecnologia"],
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 dias atrás
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Workshop: IA Generativa para Negócios",
        description: "Workshop prático sobre como implementar soluções de IA generativa em processos empresariais",
        type: "workshop",
        status: "active",
        location: "Espaço Inovação - Vila Madalena",
        eventDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 dias a partir de hoje
        registrationDeadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 dias a partir de hoje
        maxParticipants: 50,
        currentParticipants: 42,
        tags: ["IA", "workshop", "negócios"],
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 dias atrás
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Meetup: Startups & Scale-ups",
        description: "Networking e palestras sobre crescimento de startups e estratégias de scale-up",
        type: "meetup",
        status: "active",
        location: "Google Campus São Paulo",
        eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias a partir de hoje
        registrationDeadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 dias a partir de hoje
        maxParticipants: 100,
        currentParticipants: 78,
        tags: ["startups", "networking", "empreendedorismo"],
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 dias atrás
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Conferência DevOps Brasil 2025",
        description: "Principal evento de DevOps do país com cases de sucesso e melhores práticas",
        type: "conference",
        status: "draft",
        location: "Centro de Convenções Frei Caneca",
        eventDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 dias a partir de hoje
        registrationDeadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 dias a partir de hoje
        maxParticipants: 800,
        currentParticipants: 0,
        tags: ["devops", "desenvolvimento", "infraestrutura"],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 dias atrás
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Webinar: LGPD e Proteção de Dados",
        description: "Webinar gratuito sobre compliance com LGPD e melhores práticas de proteção de dados",
        type: "webinar",
        status: "completed",
        location: "Online",
        eventDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 dias atrás
        registrationDeadline: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 dias atrás
        maxParticipants: 1000,
        currentParticipants: 654,
        tags: ["lgpd", "compliance", "dados"],
        createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), // 20 dias atrás
        updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      }
    ];

    events.forEach(event => this.events.set(event.id, event));

    // Seed event invitations
    const eventInvitations = [
      // Summit de Transformação Digital - João Silva
      {
        id: randomUUID(),
        eventId: events[0].id,
        contactId: contacts[0].id, // João Silva
        status: "confirmed",
        invitedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        notes: "Interesse especial em cases de IA"
      },
      // Summit de Transformação Digital - Marina Santos
      {
        id: randomUUID(),
        eventId: events[0].id,
        contactId: contacts[1].id, // Marina Santos
        status: "pending",
        invitedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        respondedAt: null,
        notes: null
      },
      // Summit de Transformação Digital - Fernanda Rodrigues
      {
        id: randomUUID(),
        eventId: events[0].id,
        contactId: contacts[6].id, // Fernanda Rodrigues
        status: "confirmed",
        invitedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        notes: "Foco em automação industrial"
      },
      // Summit de Transformação Digital - Lucia Mendes
      {
        id: randomUUID(),
        eventId: events[0].id,
        contactId: contacts[12].id, // Lucia Mendes
        status: "confirmed",
        invitedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        notes: "Interesse em retail tech"
      },

      // Workshop IA - Carlos Lima
      {
        id: randomUUID(),
        eventId: events[1].id,
        contactId: contacts[3].id, // Carlos Lima
        status: "confirmed",
        invitedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        notes: "Quer apresentar um case da empresa"
      },
      // Workshop IA - Ricardo Oliveira
      {
        id: randomUUID(),
        eventId: events[1].id,
        contactId: contacts[2].id, // Ricardo Oliveira
        status: "confirmed",
        invitedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        notes: "Especialista em produto com IA"
      },
      // Workshop IA - Marcos Pereira
      {
        id: randomUUID(),
        eventId: events[1].id,
        contactId: contacts[9].id, // Marcos Pereira
        status: "pending",
        invitedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        respondedAt: null,
        notes: null
      },

      // Meetup Startups - João Silva
      {
        id: randomUUID(),
        eventId: events[2].id,
        contactId: contacts[0].id, // João Silva
        status: "declined",
        invitedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        notes: "Conflito de agenda"
      },
      // Meetup Startups - Pedro Fernandes
      {
        id: randomUUID(),
        eventId: events[2].id,
        contactId: contacts[5].id, // Pedro Fernandes
        status: "confirmed",
        invitedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        notes: "CEO de startup, networking essencial"
      },
      // Meetup Startups - Ana Costa
      {
        id: randomUUID(),
        eventId: events[2].id,
        contactId: contacts[4].id, // Ana Costa
        status: "confirmed",
        invitedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        notes: "Interesse em consultoria para startups"
      },

      // DevOps Conference - Roberto Alves
      {
        id: randomUUID(),
        eventId: events[3].id,
        contactId: contacts[7].id, // Roberto Alves
        status: "pending",
        invitedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        respondedAt: null,
        notes: null
      },
      // DevOps Conference - Bruno Nascimento
      {
        id: randomUUID(),
        eventId: events[3].id,
        contactId: contacts[13].id, // Bruno Nascimento
        status: "pending",
        invitedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        respondedAt: null,
        notes: null
      },
      // DevOps Conference - Eduardo Santos
      {
        id: randomUUID(),
        eventId: events[3].id,
        contactId: contacts[15].id, // Eduardo Santos
        status: "pending",
        invitedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        respondedAt: null,
        notes: null
      },

      // Webinar LGPD - Marina Santos
      {
        id: randomUUID(),
        eventId: events[4].id,
        contactId: contacts[1].id, // Marina Santos
        status: "attended",
        invitedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
        notes: "Participou ativamente do Q&A"
      },
      // Webinar LGPD - Dra. Juliana Carvalho
      {
        id: randomUUID(),
        eventId: events[4].id,
        contactId: contacts[8].id, // Dra. Juliana Carvalho
        status: "attended",
        invitedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000),
        notes: "Foco em compliance médico"
      },
      // Webinar LGPD - Prof. Gabriel Martins
      {
        id: randomUUID(),
        eventId: events[4].id,
        contactId: contacts[10].id, // Prof. Gabriel Martins
        status: "attended",
        invitedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000),
        notes: "Interesse em LGPD para setor educacional"
      },
      // Webinar LGPD - Carla Souza
      {
        id: randomUUID(),
        eventId: events[4].id,
        contactId: contacts[14].id, // Carla Souza
        status: "attended",
        invitedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        respondedAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000),
        notes: "Compliance ESG e sustentabilidade"
      }
    ];

    eventInvitations.forEach(invitation => this.eventInvitations.set(invitation.id, invitation));
  }

  // Accounts
  async getAccounts(filters) {
    let accounts = Array.from(this.accounts.values());
    
    if (filters?.icp) {
      accounts = accounts.filter(account => account.icp === filters.icp);
    }
    
    if (filters?.status) {
      accounts = accounts.filter(account => account.status === filters.status);
    }
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      accounts = accounts.filter(account => 
        account.name.toLowerCase().includes(search) ||
        account.cnpj.includes(search) ||
        account.sector.toLowerCase().includes(search)
      );
    }
    
    return accounts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAccount(id) {
    return this.accounts.get(id);
  }

  async getAccountWithContacts(id) {
    const account = this.accounts.get(id);
    if (!account) return undefined;
    
    const contacts = Array.from(this.contacts.values())
      .filter(contact => contact.accountId === id);
    
    return { ...account, contacts };
  }

  async createAccount(insertAccount) {
    const id = randomUUID();
    const account = {
      ...insertAccount,
      id,
      status: insertAccount.status || 'active',
      description: insertAccount.description || null,
      website: insertAccount.website || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.accounts.set(id, account);
    return account;
  }

  // Contacts
  async getContacts(accountId, search) {
    let contacts = Array.from(this.contacts.values());
    
    if (accountId) {
      contacts = contacts.filter(contact => contact.accountId === accountId);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      contacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchLower) ||
        contact.email.toLowerCase().includes(searchLower) ||
        (contact.phone && contact.phone.includes(search)) ||
        (contact.linkedin && contact.linkedin.toLowerCase().includes(searchLower))
      );
    }
    
    return contacts.map(contact => {
      const account = this.accounts.get(contact.accountId);
      return { ...contact, account };
    }).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getContact(id) {
    const contact = this.contacts.get(id);
    if (!contact) return undefined;
    
    const account = this.accounts.get(contact.accountId);
    return { ...contact, account };
  }

  async getContactDetails(id) {
    const contact = await this.getContact(id);
    if (!contact) return undefined;

    // Generate detailed mock data based on contact information
    const generateCareerHistory = (contact) => {
      const currentCompany = contact.account?.name || "Empresa Atual";
      const previousCompanies = [
        "Microsoft Brasil", "Google", "Amazon", "IBM", "Oracle", "Salesforce",
        "SAP", "Accenture", "Deloitte", "PwC", "EY", "KPMG", "McKinsey",
        "Stone", "Nubank", "PagSeguro", "XP Inc", "BTG Pactual"
      ];
      
      const history = [];
      const currentYear = new Date().getFullYear();
      let yearOffset = 0;
      
      // Current position
      history.push({
        company: currentCompany,
        position: `${contact.seniority} de ${contact.department}`,
        startDate: new Date(currentYear - 2, 0, 1).toISOString(),
        endDate: null,
        duration: "2 anos",
        description: `Responsável pela estratégia e execução de ${contact.department.toLowerCase()} na ${currentCompany}`,
        isCurrent: true
      });
      
      // Previous positions (2-4 positions)
      const numPrevious = Math.floor(Math.random() * 3) + 2;
      yearOffset = 2;
      
      for (let i = 0; i < numPrevious; i++) {
        const duration = Math.floor(Math.random() * 3) + 1;
        const prevCompany = previousCompanies[Math.floor(Math.random() * previousCompanies.length)];
        const prevSeniorities = ["Analyst", "Senior Analyst", "Manager", "Senior Manager"];
        const prevSeniority = prevSeniorities[Math.min(i + 1, prevSeniorities.length - 1)];
        
        history.push({
          company: prevCompany,
          position: `${prevSeniority} de ${contact.department}`,
          startDate: new Date(currentYear - yearOffset - duration, 0, 1).toISOString(),
          endDate: new Date(currentYear - yearOffset, 0, 1).toISOString(),
          duration: `${duration} ${duration === 1 ? 'ano' : 'anos'}`,
          description: `Atuação em projetos estratégicos de ${contact.department.toLowerCase()}`,
          isCurrent: false
        });
        
        yearOffset += duration;
      }
      
      return history;
    };

    const generateEducation = (contact) => {
      const universities = [
        "USP", "UNICAMP", "UNESP", "FGV", "Insper", "PUC-SP", "Mackenzie",
        "UFMG", "UFRJ", "UFPR", "UFSC", "UnB", "UFC", "UFPE"
      ];
      
      const courses = {
        "TI": ["Ciência da Computação", "Engenharia de Software", "Sistemas de Informação"],
        "Marketing": ["Administração", "Marketing", "Comunicação Social"],
        "CEO": ["Administração", "Engenharia", "Economia"],
        "Operações": ["Engenharia Industrial", "Administração", "Engenharia de Produção"],
        "Medicina": ["Medicina", "Biomedicina", "Enfermagem"],
        "Produto": ["Design", "Engenharia", "Administração"],
        "Acadêmico": ["Pedagogia", "Educação", "Psicologia"],
        "Comercial": ["Administração", "Marketing", "Vendas"],
        "Sustentabilidade": ["Engenharia Ambiental", "Biologia", "Administração"],
        "Engenharia": ["Engenharia Elétrica", "Engenharia Mecânica", "Engenharia Civil"],
        "Estratégia": ["Administração", "Economia", "Engenharia"]
      };
      
      const education = [];
      const currentYear = new Date().getFullYear();
      
      // Graduation
      const university = universities[Math.floor(Math.random() * universities.length)];
      const coursesForDept = courses[contact.department] || ["Administração"];
      const course = coursesForDept[Math.floor(Math.random() * coursesForDept.length)];
      
      education.push({
        institution: university,
        degree: "Bacharelado",
        field: course,
        startYear: currentYear - 20,
        endYear: currentYear - 16,
        description: `Graduação em ${course}`
      });
      
      // MBA/Pós (for senior positions)
      if (contact.seniority === "VP" || contact.seniority === "Director" || contact.seniority === "C-Level") {
        education.push({
          institution: "FGV",
          degree: "MBA",
          field: "Gestão Estratégica",
          startYear: currentYear - 8,
          endYear: currentYear - 6,
          description: "MBA em Gestão Estratégica e Liderança"
        });
      }
      
      return education;
    };

    const generateSocialActivity = (contact) => {
      const activities = [
        "Participou do Summit de Transformação Digital 2024",
        "Palestrante no evento Tech Leaders São Paulo",
        "Artigo publicado: 'O Futuro da Transformação Digital'",
        "Participação no painel sobre inovação tecnológica",
        "Workshop sobre liderança em tempos de mudança",
        "Certificação em Agile Leadership",
        "Menção em ranking dos profissionais mais influentes do setor"
      ];
      
      const recentActivities = [];
      const numActivities = Math.floor(Math.random() * 4) + 2;
      
      for (let i = 0; i < numActivities; i++) {
        const activity = activities[Math.floor(Math.random() * activities.length)];
        recentActivities.push({
          date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
          content: activity,
          platform: "LinkedIn",
          engagement: Math.floor(Math.random() * 100) + 20
        });
      }
      
      return {
        linkedin: recentActivities.sort((a, b) => new Date(b.date) - new Date(a.date))
      };
    };

    const generateProfile = (contact) => {
      const skillsByDepartment = {
        "TI": ["Cloud Computing", "DevOps", "Arquitetura de Software", "Gestão de Equipes", "Transformação Digital"],
        "Marketing": ["Marketing Digital", "Growth Hacking", "Analytics", "Branding", "Customer Experience"],
        "CEO": ["Liderança Estratégica", "Gestão de Negócios", "Fusões e Aquisições", "Visão de Mercado"],
        "Operações": ["Lean Manufacturing", "Six Sigma", "Gestão de Processos", "Supply Chain", "Qualidade"],
        "Medicina": ["Telemedicina", "Gestão Hospitalar", "Pesquisa Clínica", "Saúde Digital"],
        "Produto": ["Product Management", "UX/UI Design", "Data Analytics", "Metodologias Ágeis"],
        "Acadêmico": ["Pedagogia Digital", "Gestão Educacional", "Pesquisa Acadêmica", "E-learning"],
        "Comercial": ["Vendas Consultivas", "Gestão de Clientes", "Negociação", "CRM", "Business Development"],
        "Sustentabilidade": ["Energia Renovável", "ESG", "Sustentabilidade Corporativa", "Green Technologies"],
        "Engenharia": ["Gestão de Projetos", "Inovação Tecnológica", "Sustentabilidade", "Automação"],
        "Estratégia": ["Planejamento Estratégico", "Business Intelligence", "Consultoria", "Transformação Organizacional"]
      };

      const bios = {
        "VP": `${contact.seniority} de ${contact.department} com mais de 15 anos de experiência no setor. Especialista em transformação digital e liderança de equipes de alto desempenho.`,
        "Director": `${contact.seniority} de ${contact.department} com sólida experiência em gestão estratégica e inovação. Responsável por liderar iniciativas de crescimento e modernização.`,
        "C-Level": `Executivo sênior com ampla experiência em liderança empresarial e desenvolvimento de negócios. Visionário em estratégias de mercado e inovação.`,
        "Manager": `Gestor experiente em ${contact.department} com foco em resultados e desenvolvimento de equipes. Especialista em processos e otimização operacional.`,
        "Senior Manager": `Líder sênior com expertise em ${contact.department} e gestão de projetos complexos. Reconhecido pela capacidade de entregar resultados excepcionais.`
      };

      return {
        bio: bios[contact.seniority] || `Profissional experiente em ${contact.department} com foco em inovação e resultados.`,
        skills: skillsByDepartment[contact.department] || ["Gestão", "Liderança", "Estratégia"],
        languages: ["Português", "Inglês", "Espanhol"].slice(0, Math.floor(Math.random() * 2) + 2),
        location: "São Paulo, Brasil"
      };
    };

    const timeInCurrentRole = () => {
      const months = Math.floor(Math.random() * 24) + 6;
      const years = Math.floor(months / 12);
      const remainingMonths = months % 12;
      
      if (years > 0) {
        return remainingMonths > 0 ? `${years} ano${years > 1 ? 's' : ''} e ${remainingMonths} mese${remainingMonths > 1 ? 's' : ''}` : `${years} ano${years > 1 ? 's' : ''}`;
      }
      return `${months} mese${months > 1 ? 's' : ''}`;
    };

    const timeInCompany = () => {
      const months = Math.floor(Math.random() * 60) + 12;
      const years = Math.floor(months / 12);
      const remainingMonths = months % 12;
      
      if (years > 0) {
        return remainingMonths > 0 ? `${years} ano${years > 1 ? 's' : ''} e ${remainingMonths} mese${remainingMonths > 1 ? 's' : ''}` : `${years} ano${years > 1 ? 's' : ''}`;
      }
      return `${months} mese${months > 1 ? 's' : ''}`;
    };

    return {
      ...contact,
      careerHistory: generateCareerHistory(contact),
      education: generateEducation(contact),
      currentJob: {
        timeInCurrentRole: timeInCurrentRole(),
        timeInCompany: timeInCompany(),
        department: contact.department
      },
      socialActivity: generateSocialActivity(contact),
      profile: generateProfile(contact)
    };
  }

  async createContact(insertContact) {
    const id = randomUUID();
    const contact = {
      ...insertContact,
      id,
      phone: insertContact.phone || null,
      linkedin: insertContact.linkedin || null,
      department: insertContact.department || null,
      seniority: insertContact.seniority || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async findDuplicateContacts(contact) {
    return Array.from(this.contacts.values()).filter(existing =>
      existing.email === contact.email ||
      (existing.phone && contact.phone && existing.phone === contact.phone) ||
      (existing.linkedin && contact.linkedin && existing.linkedin === contact.linkedin)
    );
  }

  // Signals
  async getSignals(filters) {
    let signals = Array.from(this.signals.values());
    
    if (filters?.contactId) {
      signals = signals.filter(signal => signal.contactId === filters.contactId);
    }
    
    if (filters?.accountId) {
      signals = signals.filter(signal => signal.accountId === filters.accountId);
    }
    
    if (filters?.type) {
      signals = signals.filter(signal => signal.type === filters.type);
    }
    
    if (filters?.priority) {
      signals = signals.filter(signal => signal.priority === filters.priority);
    }
    
    return signals.map(signal => {
      const contact = signal.contactId ? this.contacts.get(signal.contactId) : undefined;
      const account = signal.accountId ? this.accounts.get(signal.accountId) : undefined;
      return { ...signal, contact, account };
    }).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createSignal(insertSignal) {
    const id = randomUUID();
    const signal = {
      ...insertSignal,
      id,
      contactId: insertSignal.contactId || null,
      accountId: insertSignal.accountId || null,
      priority: insertSignal.priority || 'medium',
      isProcessed: insertSignal.isProcessed || false,
      metadata: insertSignal.metadata || null,
      createdAt: new Date()
    };
    this.signals.set(id, signal);
    return signal;
  }

  async updateSignal(id, updateData) {
    const signal = this.signals.get(id);
    if (!signal) throw new Error('Signal not found');
    
    const updatedSignal = { ...signal, ...updateData };
    this.signals.set(id, updatedSignal);
    return updatedSignal;
  }

  // Events
  async getEvents(filters) {
    let events = Array.from(this.events.values());
    
    if (filters?.status) {
      events = events.filter(event => event.status === filters.status);
    }
    
    if (filters?.type) {
      events = events.filter(event => event.type === filters.type);
    }
    
    return events.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getEvent(id) {
    return this.events.get(id);
  }

  async getEventWithInvitations(id) {
    const event = this.events.get(id);
    if (!event) return undefined;
    
    const invitations = Array.from(this.eventInvitations.values())
      .filter(invitation => invitation.eventId === id)
      .map(invitation => {
        const contact = this.contacts.get(invitation.contactId);
        const account = contact ? this.accounts.get(contact.accountId) : undefined;
        return { 
          ...invitation, 
          contact: contact ? { ...contact, account } : undefined 
        };
      });
    
    return { ...event, invitations };
  }

  async createEvent(insertEvent) {
    const id = randomUUID();
    const event = {
      ...insertEvent,
      id,
      status: insertEvent.status || 'draft',
      currentParticipants: insertEvent.currentParticipants || 0,
      tags: insertEvent.tags || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.events.set(id, event);
    return event;
  }

  async updateEvent(id, updateData) {
    const event = this.events.get(id);
    if (!event) throw new Error('Event not found');
    
    const updatedEvent = { 
      ...event, 
      ...updateData, 
      updatedAt: new Date() 
    };
    this.events.set(id, updatedEvent);
    return updatedEvent;
  }

  // Event Invitations
  async getEventInvitations(eventId) {
    return Array.from(this.eventInvitations.values())
      .filter(invitation => invitation.eventId === eventId)
      .map(invitation => {
        const contact = this.contacts.get(invitation.contactId);
        const account = contact ? this.accounts.get(contact.accountId) : undefined;
        return { 
          ...invitation, 
          contact: contact ? { ...contact, account } : undefined 
        };
      })
      .sort((a, b) => b.invitedAt.getTime() - a.invitedAt.getTime());
  }

  async createEventInvitation(insertInvitation) {
    const id = randomUUID();
    const invitation = {
      ...insertInvitation,
      id,
      status: insertInvitation.status || 'pending',
      invitedAt: new Date(),
      respondedAt: insertInvitation.respondedAt || null,
      notes: insertInvitation.notes || null
    };
    this.eventInvitations.set(id, invitation);
    return invitation;
  }

  async updateEventInvitation(id, updateData) {
    const invitation = this.eventInvitations.get(id);
    if (!invitation) throw new Error('Event invitation not found');
    
    const updatedInvitation = { 
      ...invitation, 
      ...updateData,
      respondedAt: updateData.status && updateData.status !== 'pending' 
        ? (invitation.respondedAt || new Date()) 
        : invitation.respondedAt
    };
    this.eventInvitations.set(id, updatedInvitation);
    return updatedInvitation;
  }

  // Matching Score Calculation (mock implementation)
  async calculateMatchingScore(eventId, contactId) {
    const event = this.events.get(eventId);
    const contact = this.contacts.get(contactId);
    
    if (!event || !contact) return 0;
    
    let score = 50; // Base score
    
    // Industry matching
    const account = this.accounts.get(contact.accountId);
    if (account) {
      if (event.tags.some(tag => account.sector.toLowerCase().includes(tag.toLowerCase()))) {
        score += 20;
      }
    }
    
    // Seniority matching
    if (contact.seniority === 'Director' || contact.seniority === 'VP') {
      score += 15;
    }
    
    // Role matching
    if (contact.role === 'decisor') {
      score += 10;
    }
    
    // Random factor for demonstration
    score += Math.floor(Math.random() * 10) - 5;
    
    return Math.max(0, Math.min(100, score));
  }

  async getMatchingContacts(eventId, minScore = 50) {
    const contacts = Array.from(this.contacts.values());
    const matchingContacts = [];
    
    for (const contact of contacts) {
      const score = await this.calculateMatchingScore(eventId, contact.id);
      if (score >= minScore) {
        const account = this.accounts.get(contact.accountId);
        matchingContacts.push({
          ...contact,
          account,
          matchingScore: score
        });
      }
    }
    
    return matchingContacts.sort((a, b) => b.matchingScore - a.matchingScore);
  }

  // Templates
  async getTemplates() {
    return Array.from(this.templates.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  // Automation Sequences
  async getAutomationSequences() {
    return Array.from(this.automationSequences.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
}

export const storage = new MemStorage();