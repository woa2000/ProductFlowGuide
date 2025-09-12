import { type User, type InsertUser, type Account, type InsertAccount, type Contact, type InsertContact, type ContactWithAccount, type Signal, type InsertSignal, type SignalWithDetails, type Event, type InsertEvent, type EventInvitation, type InsertEventInvitation, type Template, type InsertTemplate, type AutomationSequence, type InsertAutomationSequence, type EnrichmentRequest, type InsertEnrichmentRequest, type AccountWithContacts, type EventWithInvitations, type News, type InsertNews, type Media, type InsertMedia, type Communication, type InsertCommunication, type ContactDetails } from "@shared/schema";
import { randomUUID } from "crypto";
import { initializeEventSimulation } from "./mock-data/event-simulation";

// Storage interface
export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Accounts
  getAccounts(filters?: { icp?: string; status?: string; search?: string }): Promise<Account[]>;
  getAccount(id: string): Promise<Account | undefined>;
  getAccountWithContacts(id: string): Promise<AccountWithContacts | undefined>;
  createAccount(account: InsertAccount): Promise<Account>;
  updateAccount(id: string, account: Partial<InsertAccount>): Promise<Account>;
  deleteAccount(id: string): Promise<boolean>;

  // Contacts
  getContacts(accountId?: string, search?: string): Promise<ContactWithAccount[]>;
  getContact(id: string): Promise<ContactWithAccount | undefined>;
  getContactDetails(id: string): Promise<ContactDetails | undefined>;
  createContact(contact: InsertContact): Promise<Contact>;
  updateContact(id: string, contact: Partial<InsertContact>): Promise<Contact>;
  deleteContact(id: string): Promise<boolean>;
  findDuplicateContacts(contact: InsertContact): Promise<Contact[]>;

  // Signals
  getSignals(filters?: { contactId?: string; accountId?: string; type?: string; priority?: string }): Promise<SignalWithDetails[]>;
  getSignal(id: string): Promise<SignalWithDetails | undefined>;
  createSignal(signal: InsertSignal): Promise<Signal>;
  updateSignal(id: string, signal: Partial<InsertSignal>): Promise<Signal>;
  deleteSignal(id: string): Promise<boolean>;

  // Events
  getEvents(filters?: { status?: string; type?: string }): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  getEventWithInvitations(id: string): Promise<EventWithInvitations | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event>;
  deleteEvent(id: string): Promise<boolean>;

  // Event Invitations
  getEventInvitations(eventId: string): Promise<(EventInvitation & { contact: Contact })[]>;
  createEventInvitation(invitation: InsertEventInvitation): Promise<EventInvitation>;
  updateEventInvitation(id: string, invitation: Partial<InsertEventInvitation>): Promise<EventInvitation>;
  calculateMatchingScore(eventId: string, contactId: string): Promise<number>;
  getMatchingContacts(eventId: string, minScore?: number): Promise<(Contact & { account: Account; matchScore: number })[]>;

  // Templates
  getTemplates(): Promise<Template[]>;
  getTemplate(id: string): Promise<Template | undefined>;
  createTemplate(template: InsertTemplate): Promise<Template>;
  updateTemplate(id: string, template: Partial<InsertTemplate>): Promise<Template>;
  deleteTemplate(id: string): Promise<boolean>;

  // Automation Sequences
  getAutomationSequences(): Promise<AutomationSequence[]>;
  getAutomationSequence(id: string): Promise<AutomationSequence | undefined>;
  createAutomationSequence(sequence: InsertAutomationSequence): Promise<AutomationSequence>;
  updateAutomationSequence(id: string, sequence: Partial<InsertAutomationSequence>): Promise<AutomationSequence>;
  deleteAutomationSequence(id: string): Promise<boolean>;

  // Enrichment Requests
  getEnrichmentRequests(filters?: { status?: string; contactId?: string; accountId?: string }): Promise<EnrichmentRequest[]>;
  createEnrichmentRequest(request: InsertEnrichmentRequest): Promise<EnrichmentRequest>;
  updateEnrichmentRequest(id: string, request: Partial<InsertEnrichmentRequest>): Promise<EnrichmentRequest>;

  // News
  getNews(filters?: { accountId?: string; source?: string; type?: string }): Promise<News[]>;
  getNewsItem(id: string): Promise<News | undefined>;
  createNews(news: InsertNews): Promise<News>;
  updateNews(id: string, news: Partial<InsertNews>): Promise<News>;
  deleteNews(id: string): Promise<boolean>;

  // Media
  getMedia(filters?: { accountId?: string; type?: string; platform?: string }): Promise<Media[]>;
  getMediaItem(id: string): Promise<Media | undefined>;
  createMedia(media: InsertMedia): Promise<Media>;
  updateMedia(id: string, media: Partial<InsertMedia>): Promise<Media>;
  deleteMedia(id: string): Promise<boolean>;

  // Communications
  getCommunications(filters?: { accountId?: string; contactId?: string; eventId?: string; type?: string; status?: string }): Promise<Communication[]>;
  getCommunication(id: string): Promise<Communication | undefined>;
  createCommunication(communication: InsertCommunication): Promise<Communication>;
  updateCommunication(id: string, communication: Partial<InsertCommunication>): Promise<Communication>;
  deleteCommunication(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private accounts: Map<string, Account> = new Map();
  private contacts: Map<string, Contact> = new Map();
  private signals: Map<string, Signal> = new Map();
  private events: Map<string, Event> = new Map();
  private eventInvitations: Map<string, EventInvitation> = new Map();
  private templates: Map<string, Template> = new Map();
  private automationSequences: Map<string, AutomationSequence> = new Map();
  private enrichmentRequests: Map<string, EnrichmentRequest> = new Map();
  private news: Map<string, News> = new Map();
  private media: Map<string, Media> = new Map();
  private communications: Map<string, Communication> = new Map();

  constructor() {
    this.seedData();
    // Initialize event simulation asynchronously
    this.initializeEventSimulation();
  }

  private async initializeEventSimulation() {
    try {
      await initializeEventSimulation(this);
      console.log("Event simulation initialized successfully");
    } catch (error) {
      console.error("Failed to initialize event simulation:", error);
    }
  }

  // Seed initial data
  private seedData() {
    // Create sample accounts with more variety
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
        updatedAt: new Date(),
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
        updatedAt: new Date(),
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
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Mega Varejo S.A.",
        cnpj: "22.333.444/0001-55",
        sector: "Varejo",
        size: "Enterprise",
        icp: "Enterprise",
        potential: "A",
        status: "active",
        website: "https://megavarejo.com.br",
        description: "Rede nacional de varejo",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "HealthTech Solutions",
        cnpj: "33.444.555/0001-66",
        sector: "Saúde",
        size: "Mid-Market",
        icp: "Mid-Market",
        potential: "A",
        status: "active",
        website: "https://healthtech.com.br",
        description: "Tecnologia para área da saúde",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "EduTech Inovação",
        cnpj: "44.555.666/0001-77",
        sector: "Educação",
        size: "SMB",
        icp: "SMB",
        potential: "B",
        status: "active",
        website: "https://edutech.com.br",
        description: "Plataforma de educação online",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Banco Digital Plus",
        cnpj: "55.666.777/0001-88",
        sector: "Financeiro",
        size: "Enterprise",
        icp: "Enterprise",
        potential: "A",
        status: "active",
        website: "https://bancodigitalplus.com.br",
        description: "Banco 100% digital",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "LogiMax Transportes",
        cnpj: "66.777.888/0001-99",
        sector: "Logística",
        size: "Mid-Market",
        icp: "Mid-Market",
        potential: "B",
        status: "prospect",
        website: "https://logimax.com.br",
        description: "Soluções em logística e transporte",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "GreenEnergy Corp",
        cnpj: "77.888.999/0001-00",
        sector: "Energia",
        size: "Enterprise",
        icp: "Enterprise",
        potential: "A",
        status: "active",
        website: "https://greenenergy.com.br",
        description: "Energia renovável e sustentabilidade",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "AgriTech Soluções",
        cnpj: "88.999.000/0001-11",
        sector: "Agronegócio",
        size: "Mid-Market",
        icp: "Mid-Market",
        potential: "B",
        status: "active",
        website: "https://agritech.com.br",
        description: "Tecnologia para o agronegócio",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "RetailTech Innovations",
        cnpj: "99.000.111/0001-22",
        sector: "Varejo",
        size: "SMB",
        icp: "SMB",
        potential: "C",
        status: "prospect",
        website: "https://retailtech.com.br",
        description: "Inovações para pequeno varejo",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "CloudFirst Technologies",
        cnpj: "00.111.222/0001-33",
        sector: "Tecnologia",
        size: "Enterprise",
        icp: "Enterprise",
        potential: "A",
        status: "active",
        website: "https://cloudfirst.com.br",
        description: "Soluções em cloud computing",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    accounts.forEach(account => this.accounts.set(account.id, account));

    // Extended list of contact names and roles
    const contactsData = [
      // Tech Corp Brasil
      { name: "João Silva", role: "decisor", department: "TI", seniority: "Director", email: "joao.silva", phone: "(11) 99999-9999" },
      { name: "Marina Santos", role: "decisor", department: "TI", seniority: "VP", email: "marina.santos", phone: "(11) 98888-8888" },
      { name: "Carlos Oliveira", role: "influenciador", department: "TI", seniority: "Manager", email: "carlos.oliveira", phone: "(11) 97777-7777" },
      { name: "Ana Paula Costa", role: "decisor", department: "Compras", seniority: "Director", email: "ana.costa", phone: "(11) 96666-6666" },
      
      // Mega Varejo S.A.
      { name: "Roberto Ferreira", role: "decisor", department: "Tecnologia", seniority: "CTO", email: "roberto.ferreira", phone: "(11) 95555-5555" },
      { name: "Juliana Martins", role: "decisor", department: "Digital", seniority: "VP", email: "juliana.martins", phone: "(11) 94444-4444" },
      { name: "Pedro Henrique", role: "influenciador", department: "E-commerce", seniority: "Manager", email: "pedro.henrique", phone: "(11) 93333-3333" },
      { name: "Luciana Rocha", role: "decisor", department: "Inovação", seniority: "Director", email: "luciana.rocha", phone: "(11) 92222-2222" },
      
      // HealthTech Solutions
      { name: "Dr. Fernando Lima", role: "decisor", department: "Produto", seniority: "CPO", email: "fernando.lima", phone: "(11) 91111-1111" },
      { name: "Camila Alves", role: "influenciador", department: "TI", seniority: "Tech Lead", email: "camila.alves", phone: "(11) 90000-0000" },
      { name: "Ricardo Souza", role: "decisor", department: "Negócios", seniority: "VP", email: "ricardo.souza", phone: "(11) 89999-9999" },
      
      // Banco Digital Plus
      { name: "Maria Fernanda", role: "decisor", department: "Tecnologia", seniority: "CTO", email: "maria.fernanda", phone: "(11) 88888-8888" },
      { name: "Alexandre Santos", role: "decisor", department: "Produto", seniority: "VP", email: "alexandre.santos", phone: "(11) 87777-7777" },
      { name: "Beatriz Silva", role: "influenciador", department: "Data", seniority: "Manager", email: "beatriz.silva", phone: "(11) 86666-6666" },
      { name: "Gustavo Pereira", role: "decisor", department: "Inovação", seniority: "Director", email: "gustavo.pereira", phone: "(11) 85555-5555" },
      
      // GreenEnergy Corp
      { name: "Renata Campos", role: "decisor", department: "Tecnologia", seniority: "CTO", email: "renata.campos", phone: "(11) 84444-4444" },
      { name: "Marcos Vieira", role: "influenciador", department: "Operações", seniority: "Manager", email: "marcos.vieira", phone: "(11) 83333-3333" },
      { name: "Fernanda Castro", role: "decisor", department: "Sustentabilidade", seniority: "VP", email: "fernanda.castro", phone: "(11) 82222-2222" },
      
      // CloudFirst Technologies
      { name: "Leonardo Dias", role: "decisor", department: "Engenharia", seniority: "VP", email: "leonardo.dias", phone: "(11) 81111-1111" },
      { name: "Patricia Gomes", role: "decisor", department: "Produto", seniority: "CPO", email: "patricia.gomes", phone: "(11) 80000-0000" },
      { name: "Thiago Ribeiro", role: "influenciador", department: "DevOps", seniority: "Tech Lead", email: "thiago.ribeiro", phone: "(11) 79999-9999" },
      
      // Inovare Ltd
      { name: "Daniela Moreira", role: "decisor", department: "Consultoria", seniority: "Partner", email: "daniela.moreira", phone: "(11) 78888-8888" },
      { name: "Rafael Cardoso", role: "influenciador", department: "Estratégia", seniority: "Senior", email: "rafael.cardoso", phone: "(11) 77777-7777" },
      
      // EduTech Inovação
      { name: "Carla Mendes", role: "decisor", department: "Produto", seniority: "CEO", email: "carla.mendes", phone: "(11) 76666-6666" },
      { name: "Bruno Costa", role: "influenciador", department: "Tecnologia", seniority: "Tech Lead", email: "bruno.costa", phone: "(11) 75555-5555" },
      
      // LogiMax Transportes
      { name: "André Barbosa", role: "decisor", department: "Operações", seniority: "COO", email: "andre.barbosa", phone: "(11) 74444-4444" },
      { name: "Vanessa Lima", role: "influenciador", department: "TI", seniority: "Manager", email: "vanessa.lima", phone: "(11) 73333-3333" },
      
      // AgriTech Soluções
      { name: "Sergio Nascimento", role: "decisor", department: "Produto", seniority: "VP", email: "sergio.nascimento", phone: "(11) 72222-2222" },
      { name: "Tatiana Freitas", role: "influenciador", department: "Pesquisa", seniority: "Manager", email: "tatiana.freitas", phone: "(11) 71111-1111" },
      
      // RetailTech Innovations
      { name: "Felipe Rodrigues", role: "decisor", department: "Tecnologia", seniority: "CTO", email: "felipe.rodrigues", phone: "(11) 70000-0000" },
      { name: "Aline Tavares", role: "influenciador", department: "Marketing", seniority: "Manager", email: "aline.tavares", phone: "(11) 69999-9999" },
      
      // StartupXYZ
      { name: "Rodrigo Machado", role: "decisor", department: "Produto", seniority: "CEO", email: "rodrigo.machado", phone: "(11) 68888-8888" },
      { name: "Isabella Santos", role: "influenciador", department: "Tecnologia", seniority: "Tech Lead", email: "isabella.santos", phone: "(11) 67777-7777" },
    ];

    // Create contacts distributed across accounts
    const contacts: any[] = [];
    let contactIndex = 0;
    
    accounts.forEach((account, accountIndex) => {
      const contactsPerAccount = accountIndex < 4 ? 4 : accountIndex < 8 ? 3 : 2; // More contacts for first accounts
      
      for (let i = 0; i < contactsPerAccount && contactIndex < contactsData.length; i++) {
        const contactData = contactsData[contactIndex];
        contacts.push({
          id: randomUUID(),
          accountId: account.id,
          name: contactData.name,
          email: `${contactData.email}@${account.website?.replace('https://', '') || 'company.com'}`,
          phone: contactData.phone,
          linkedin: `linkedin.com/in/${contactData.name.toLowerCase().replace(' ', '')}`,
          role: contactData.role,
          department: contactData.department,
          seniority: contactData.seniority,
          isActive: Math.random() > 0.1, // 90% active
          lgpdConsent: {
            email: Math.random() > 0.2, // 80% email consent
            sms: Math.random() > 0.5, // 50% SMS consent
            linkedin: Math.random() > 0.3, // 70% LinkedIn consent
            updatedAt: new Date().toISOString(),
          },
          createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000), // Random creation date within last year
          updatedAt: new Date(),
        });
        contactIndex++;
      }
    });

    contacts.forEach(contact => this.contacts.set(contact.id, contact));

    // Create sample signals
    const signals = [
      {
        id: randomUUID(),
        contactId: contacts[1].id,
        accountId: accounts[0].id,
        type: "hiring",
        description: "Nova contratação na Tech Corp - Marina Santos como Diretora de TI",
        source: "LinkedIn",
        priority: "high",
        isProcessed: false,
        metadata: { previousRole: "Manager", department: "TI" },
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      },
      {
        id: randomUUID(),
        contactId: contacts[2].id,
        accountId: accounts[1].id,
        type: "promotion",
        description: "Carlos Lima promovido a VP na Inovare Ltd",
        source: "LinkedIn",
        priority: "medium",
        isProcessed: false,
        metadata: { previousRole: "Manager", newRole: "VP" },
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      },
    ];

    signals.forEach(signal => this.signals.set(signal.id, signal));

    // Create sample events
    const events = [
      {
        id: randomUUID(),
        name: "Tech Summit 2024",
        type: "summit",
        description: "Maior evento de tecnologia do Brasil",
        targetIcp: "Enterprise",
        capacity: 200,
        status: "active",
        startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        endDate: new Date(Date.now() + 31 * 24 * 60 * 60 * 1000),
        location: "São Paulo - SP",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "FinTech Innovation Day",
        type: "workshop",
        description: "Workshop sobre inovação em FinTech",
        targetIcp: "SMB",
        capacity: 120,
        status: "completed",
        startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
        endDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        location: "Rio de Janeiro - RJ",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    events.forEach(event => this.events.set(event.id, event));

    // Create sample news
    const news = [
      {
        id: randomUUID(),
        accountId: accounts[0].id, // Tech Corp Brasil
        title: "Tech Corp lança nova plataforma de IA para empresas",
        content: "A Tech Corp Brasil anunciou hoje o lançamento de sua nova plataforma de inteligência artificial voltada para o mercado corporativo. A solução promete revolucionar processos internos das empresas.",
        source: "external",
        url: "https://exemplo.com/techcorp-ia",
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        type: "press_release",
        tags: ["inovação", "tecnologia", "IA"],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[0].id, // Tech Corp Brasil
        title: "Tech Corp contrata 50 novos profissionais",
        content: "Em expansão contínua, a Tech Corp anunciou a contratação de 50 novos profissionais para sua equipe de desenvolvimento.",
        source: "internal",
        url: null,
        publishedAt: null,
        type: "update",
        tags: ["expansão", "recursos humanos"],
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[1].id, // Inovare Ltd
        title: "Inovare Ltd ganha prêmio de inovação",
        content: "A Inovare Ltd foi premiada como a empresa mais inovadora do setor de serviços em 2024.",
        source: "external",
        url: "https://exemplo.com/inovare-premio",
        publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        type: "article",
        tags: ["inovação", "prêmio", "reconhecimento"],
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[2].id, // StartupXYZ
        title: "StartupXYZ recebe investimento de R$ 5 milhões",
        content: "A StartupXYZ anunciou hoje a captação de R$ 5 milhões em rodada de investimento série A.",
        source: "external",
        url: "https://exemplo.com/startupxyz-investimento",
        publishedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        type: "press_release",
        tags: ["investimento", "fintech", "startup"],
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
    ];

    news.forEach(item => this.news.set(item.id, item));

    // Create sample media
    const media = [
      {
        id: randomUUID(),
        accountId: accounts[0].id, // Tech Corp Brasil
        title: "Lançamento da nova plataforma IA",
        description: "Demonstração ao vivo da nova plataforma de IA durante evento corporativo",
        type: "video",
        url: "https://youtube.com/watch?v=example1",
        thumbnailUrl: "https://img.youtube.com/vi/example1/maxresdefault.jpg",
        platform: "youtube",
        publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        engagement: { likes: 1250, shares: 89, comments: 45 },
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[0].id, // Tech Corp Brasil
        title: "Tech Corp no LinkedIn",
        description: "Post sobre nossa cultura de inovação e os valores da empresa",
        type: "social_post",
        url: "https://linkedin.com/posts/techcorp",
        platform: "linkedin",
        publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        engagement: { likes: 89, shares: 23, comments: 12 },
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[1].id, // Inovare Ltd
        title: "Workshop de Inovação",
        description: "Fotos do workshop de inovação realizado na semana passada",
        type: "image",
        url: "https://inovare.com/gallery/workshop-2024",
        thumbnailUrl: null,
        platform: "blog",
        publishedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        engagement: { likes: 67, shares: 15, comments: 8 },
        createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[2].id, // StartupXYZ
        title: "Apresentação do produto",
        description: "Vídeo de apresentação do novo produto fintech",
        type: "video",
        url: "https://youtube.com/watch?v=startupxyz-demo",
        thumbnailUrl: "https://img.youtube.com/vi/startupxyz-demo/maxresdefault.jpg",
        platform: "youtube",
        publishedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
        engagement: { likes: 456, shares: 78, comments: 23 },
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[1].id, // Inovare Ltd
        title: "Relatório Anual 2024",
        description: "Relatório completo das atividades e resultados de 2024",
        type: "document",
        url: "https://inovare.com/relatorios/anual-2024.pdf",
        thumbnailUrl: null,
        platform: "blog",
        publishedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
        engagement: { likes: 34, shares: 12, comments: 5 },
        createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
      },
    ];

    media.forEach(item => this.media.set(item.id, item));

    // Create sample communications
    const communications = [
      {
        id: randomUUID(),
        accountId: accounts[0].id,
        contactId: contacts[0].id, // João Silva
        type: "email",
        direction: "outbound",
        subject: "Proposta de Parceria Tech Corp",
        content: "Olá João, gostaríamos de apresentar nossa proposta de parceria...",
        status: "sent",
        scheduledAt: null,
        completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        metadata: { emailProvider: "gmail", priority: "high" },
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[0].id,
        contactId: contacts[1].id, // Marina Santos
        type: "meeting",
        direction: "outbound",
        subject: "Reunião sobre implementação IA",
        content: "Reunião realizada para discutir implementação da plataforma de IA",
        status: "completed",
        scheduledAt: null,
        completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        metadata: { location: "Sala de Reuniões A", duration: 90, attendees: 4 },
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[1].id,
        contactId: contacts[2].id, // Carlos Lima
        type: "call",
        direction: "inbound",
        subject: "Carlos retornou ligação",
        content: "Carlos ligou interessado em nossos serviços de consultoria",
        status: "completed",
        scheduledAt: null,
        completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        metadata: { duration: 15, phoneNumber: "+55 11 99999-8888" },
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[0].id,
        contactId: contacts[0].id, // João Silva
        type: "linkedin_message",
        direction: "outbound",
        subject: "Conexão no LinkedIn",
        content: "Mensagem enviada no LinkedIn sobre oportunidades de colaboração",
        status: "sent",
        scheduledAt: null,
        completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        metadata: { linkedinUrl: "https://linkedin.com/in/joaosilva" },
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[2].id,
        contactId: null,
        type: "email",
        direction: "inbound",
        subject: "Interesse em investimento",
        content: "Email recebido da StartupXYZ demonstrando interesse em investimento",
        status: "received",
        scheduledAt: null,
        completedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        metadata: { emailFrom: "contato@startupxyz.com", attachments: 2 },
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        accountId: accounts[1].id,
        contactId: contacts[2].id, // Carlos Lima
        type: "meeting",
        direction: "outbound",
        subject: "Apresentação de serviços",
        content: null,
        status: "scheduled",
        scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        completedAt: null,
        metadata: { location: "Escritório Inovare", duration: 60, agenda: "Apresentação de serviços de consultoria" },
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
        updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      },
    ];

    communications.forEach(item => this.communications.set(item.id, item));

    // Create sample templates
    const templates = [
      {
        id: randomUUID(),
        name: "Convite para Evento",
        type: "email",
        subject: "Convite para {{evento}} - {{data}}",
        content: "Olá {{nome}},\n\nGostaríamos de convidá-lo para o evento {{evento}} que acontecerá em {{data}}.\n\nAtenciosamente,\nEquipe {{empresa}}",
        variables: ["nome", "evento", "data", "empresa"],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Follow-up Pós Evento",
        type: "email",
        subject: "Obrigado por participar do {{evento}}",
        content: "Olá {{nome}},\n\nObrigado por participar do {{evento}}. Esperamos que tenha aproveitado o conteúdo.\n\nAtenciosamente,\nEquipe {{empresa}}",
        variables: ["nome", "evento", "empresa"],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    templates.forEach(template => this.templates.set(template.id, template));
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      avatar: insertUser.avatar || null,
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  // Accounts
  async getAccounts(filters?: { icp?: string; status?: string; search?: string }): Promise<Account[]> {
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

  async getAccount(id: string): Promise<Account | undefined> {
    return this.accounts.get(id);
  }

  async getAccountWithContacts(id: string): Promise<AccountWithContacts | undefined> {
    const account = this.accounts.get(id);
    if (!account) return undefined;
    
    const contacts = Array.from(this.contacts.values()).filter(contact => contact.accountId === id);
    return { ...account, contacts };
  }

  async createAccount(insertAccount: InsertAccount): Promise<Account> {
    const id = randomUUID();
    const account: Account = {
      ...insertAccount,
      id,
      status: insertAccount.status || "active",
      description: insertAccount.description || null,
      website: insertAccount.website || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.accounts.set(id, account);
    return account;
  }

  async updateAccount(id: string, updateData: Partial<InsertAccount>): Promise<Account> {
    const account = this.accounts.get(id);
    if (!account) throw new Error("Account not found");
    
    const updatedAccount = {
      ...account,
      ...updateData,
      updatedAt: new Date(),
    };
    this.accounts.set(id, updatedAccount);
    return updatedAccount;
  }

  async deleteAccount(id: string): Promise<boolean> {
    return this.accounts.delete(id);
  }

  // Contacts
  async getContacts(accountId?: string, search?: string): Promise<ContactWithAccount[]> {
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
      return { ...contact, account: account! };
    }).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getContact(id: string): Promise<ContactWithAccount | undefined> {
    const contact = this.contacts.get(id);
    if (!contact) return undefined;
    
    const account = this.accounts.get(contact.accountId);
    return { ...contact, account: account! };
  }

  async getContactDetails(id: string): Promise<ContactDetails | undefined> {
    const contact = this.contacts.get(id);
    if (!contact) return undefined;
    
    const account = this.accounts.get(contact.accountId);
    if (!account) return undefined;

    // Import mock data dynamically
    const { getContactDetailsMock } = await import('./contact-details-mock');
    const mockDetails = getContactDetailsMock(id);
    
    // Combine real contact data with mock detailed data
    const contactDetails: ContactDetails = {
      ...contact,
      account,
      careerHistory: mockDetails?.careerHistory || [],
      education: mockDetails?.education || [],
      currentJob: mockDetails?.currentJob || {
        timeInCurrentRole: "N/A",
        timeInCompany: "N/A", 
        department: contact.department || "N/A"
      },
      socialActivity: mockDetails?.socialActivity || { linkedin: [] },
      profile: mockDetails?.profile || {
        bio: "Professional profile information not available.",
        skills: [],
        languages: ["Português"],
        location: "Brasil"
      }
    };

    return contactDetails;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      phone: insertContact.phone || null,
      linkedin: insertContact.linkedin || null,
      department: insertContact.department || null,
      seniority: insertContact.seniority || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async updateContact(id: string, updateData: Partial<InsertContact>): Promise<Contact> {
    const contact = this.contacts.get(id);
    if (!contact) throw new Error("Contact not found");
    
    const updatedContact = {
      ...contact,
      ...updateData,
      updatedAt: new Date(),
    };
    this.contacts.set(id, updatedContact);
    return updatedContact;
  }

  async deleteContact(id: string): Promise<boolean> {
    return this.contacts.delete(id);
  }

  async findDuplicateContacts(contact: InsertContact): Promise<Contact[]> {
    return Array.from(this.contacts.values()).filter(existing =>
      existing.email === contact.email ||
      (existing.phone && contact.phone && existing.phone === contact.phone) ||
      (existing.linkedin && contact.linkedin && existing.linkedin === contact.linkedin)
    );
  }

  // Signals
  async getSignals(filters?: { contactId?: string; accountId?: string; type?: string; priority?: string }): Promise<SignalWithDetails[]> {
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

  async getSignal(id: string): Promise<SignalWithDetails | undefined> {
    const signal = this.signals.get(id);
    if (!signal) return undefined;
    
    const contact = signal.contactId ? this.contacts.get(signal.contactId) : undefined;
    const account = signal.accountId ? this.accounts.get(signal.accountId) : undefined;
    return { ...signal, contact, account };
  }

  async createSignal(insertSignal: InsertSignal): Promise<Signal> {
    const id = randomUUID();
    const signal: Signal = {
      ...insertSignal,
      id,
      contactId: insertSignal.contactId || null,
      accountId: insertSignal.accountId || null,
      priority: insertSignal.priority || "medium",
      isProcessed: insertSignal.isProcessed || false,
      metadata: insertSignal.metadata || null,
      createdAt: new Date(),
    };
    this.signals.set(id, signal);
    return signal;
  }

  async updateSignal(id: string, updateData: Partial<InsertSignal>): Promise<Signal> {
    const signal = this.signals.get(id);
    if (!signal) throw new Error("Signal not found");
    
    const updatedSignal = { ...signal, ...updateData };
    this.signals.set(id, updatedSignal);
    return updatedSignal;
  }

  async deleteSignal(id: string): Promise<boolean> {
    return this.signals.delete(id);
  }

  // Events
  async getEvents(filters?: { status?: string; type?: string }): Promise<Event[]> {
    let events = Array.from(this.events.values());
    
    if (filters?.status) {
      events = events.filter(event => event.status === filters.status);
    }
    
    if (filters?.type) {
      events = events.filter(event => event.type === filters.type);
    }
    
    return events.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async getEventWithInvitations(id: string): Promise<EventWithInvitations | undefined> {
    const event = this.events.get(id);
    if (!event) return undefined;
    
    const invitations = Array.from(this.eventInvitations.values())
      .filter(invitation => invitation.eventId === id)
      .map(invitation => {
        const contact = this.contacts.get(invitation.contactId);
        return { ...invitation, contact: contact! };
      });
    
    return { ...event, invitations };
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = {
      ...insertEvent,
      id,
      status: insertEvent.status || "draft",
      description: insertEvent.description || null,
      location: insertEvent.location || null,
      startDate: insertEvent.startDate || null,
      endDate: insertEvent.endDate || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.events.set(id, event);
    return event;
  }

  async updateEvent(id: string, updateData: Partial<InsertEvent>): Promise<Event> {
    const event = this.events.get(id);
    if (!event) throw new Error("Event not found");
    
    const updatedEvent = {
      ...event,
      ...updateData,
      updatedAt: new Date(),
    };
    this.events.set(id, updatedEvent);
    return updatedEvent;
  }

  async deleteEvent(id: string): Promise<boolean> {
    return this.events.delete(id);
  }

  // Event Invitations
  async getEventInvitations(eventId: string): Promise<(EventInvitation & { contact: Contact })[]> {
    return Array.from(this.eventInvitations.values())
      .filter(invitation => invitation.eventId === eventId)
      .map(invitation => {
        const contact = this.contacts.get(invitation.contactId);
        return { ...invitation, contact: contact! };
      });
  }

  async createEventInvitation(insertInvitation: InsertEventInvitation): Promise<EventInvitation> {
    const id = randomUUID();
    const invitation: EventInvitation = {
      ...insertInvitation,
      id,
      status: insertInvitation.status || "pending",
      matchScore: insertInvitation.matchScore || null,
      respondedAt: insertInvitation.respondedAt || null,
      invitedAt: new Date(),
    };
    this.eventInvitations.set(id, invitation);
    return invitation;
  }

  async updateEventInvitation(id: string, updateData: Partial<InsertEventInvitation>): Promise<EventInvitation> {
    const invitation = this.eventInvitations.get(id);
    if (!invitation) throw new Error("Event invitation not found");
    
    const updatedInvitation = { ...invitation, ...updateData };
    this.eventInvitations.set(id, updatedInvitation);
    return updatedInvitation;
  }

  // Templates
  async getTemplates(): Promise<Template[]> {
    return Array.from(this.templates.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getTemplate(id: string): Promise<Template | undefined> {
    return this.templates.get(id);
  }

  async createTemplate(insertTemplate: InsertTemplate): Promise<Template> {
    const id = randomUUID();
    const template: Template = {
      ...insertTemplate,
      id,
      subject: insertTemplate.subject || null,
      variables: insertTemplate.variables || [],
      isActive: insertTemplate.isActive !== undefined ? insertTemplate.isActive : true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.templates.set(id, template);
    return template;
  }

  async updateTemplate(id: string, updateData: Partial<InsertTemplate>): Promise<Template> {
    const template = this.templates.get(id);
    if (!template) throw new Error("Template not found");
    
    const updatedTemplate = {
      ...template,
      ...updateData,
      variables: updateData.variables || template.variables,
      updatedAt: new Date(),
    };
    this.templates.set(id, updatedTemplate);
    return updatedTemplate;
  }

  async deleteTemplate(id: string): Promise<boolean> {
    return this.templates.delete(id);
  }

  // Automation Sequences
  async getAutomationSequences(): Promise<AutomationSequence[]> {
    return Array.from(this.automationSequences.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAutomationSequence(id: string): Promise<AutomationSequence | undefined> {
    return this.automationSequences.get(id);
  }

  async createAutomationSequence(insertSequence: InsertAutomationSequence): Promise<AutomationSequence> {
    const id = randomUUID();
    const sequence: AutomationSequence = {
      ...insertSequence,
      id,
      description: insertSequence.description || null,
      steps: insertSequence.steps || [],
      isActive: insertSequence.isActive !== undefined ? insertSequence.isActive : true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.automationSequences.set(id, sequence);
    return sequence;
  }

  async updateAutomationSequence(id: string, updateData: Partial<InsertAutomationSequence>): Promise<AutomationSequence> {
    const sequence = this.automationSequences.get(id);
    if (!sequence) throw new Error("Automation sequence not found");
    
    const updatedSequence = {
      ...sequence,
      ...updateData,
      steps: updateData.steps || sequence.steps,
      updatedAt: new Date(),
    };
    this.automationSequences.set(id, updatedSequence);
    return updatedSequence;
  }

  async deleteAutomationSequence(id: string): Promise<boolean> {
    return this.automationSequences.delete(id);
  }

  // Enrichment Requests
  async getEnrichmentRequests(filters?: { status?: string; contactId?: string; accountId?: string }): Promise<EnrichmentRequest[]> {
    let requests = Array.from(this.enrichmentRequests.values());
    
    if (filters?.status) {
      requests = requests.filter(request => request.status === filters.status);
    }
    
    if (filters?.contactId) {
      requests = requests.filter(request => request.contactId === filters.contactId);
    }
    
    if (filters?.accountId) {
      requests = requests.filter(request => request.accountId === filters.accountId);
    }
    
    return requests.sort((a, b) => b.requestedAt.getTime() - a.requestedAt.getTime());
  }

  async createEnrichmentRequest(insertRequest: InsertEnrichmentRequest): Promise<EnrichmentRequest> {
    const id = randomUUID();
    const request: EnrichmentRequest = {
      ...insertRequest,
      id,
      contactId: insertRequest.contactId || null,
      accountId: insertRequest.accountId || null,
      status: insertRequest.status || "pending",
      originalData: insertRequest.originalData || null,
      enrichedData: insertRequest.enrichedData || null,
      cost: insertRequest.cost || null,
      completedAt: insertRequest.completedAt || null,
      requestedAt: new Date(),
    };
    this.enrichmentRequests.set(id, request);
    return request;
  }

  async updateEnrichmentRequest(id: string, updateData: Partial<InsertEnrichmentRequest>): Promise<EnrichmentRequest> {
    const request = this.enrichmentRequests.get(id);
    if (!request) throw new Error("Enrichment request not found");

    const updatedRequest = { ...request, ...updateData };
    this.enrichmentRequests.set(id, updatedRequest);
    return updatedRequest;
  }

  // News
  async getNews(filters?: { accountId?: string; source?: string; type?: string }): Promise<News[]> {
    let news = Array.from(this.news.values());

    if (filters?.accountId) {
      news = news.filter(item => item.accountId === filters.accountId);
    }

    if (filters?.source) {
      news = news.filter(item => item.source === filters.source);
    }

    if (filters?.type) {
      news = news.filter(item => item.type === filters.type);
    }

    return news.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getNewsItem(id: string): Promise<News | undefined> {
    return this.news.get(id);
  }

  async createNews(insertNews: InsertNews): Promise<News> {
    const id = randomUUID();
    const news: News = {
      ...insertNews,
      id,
      content: insertNews.content || null,
      url: insertNews.url || null,
      publishedAt: insertNews.publishedAt || null,
      tags: insertNews.tags || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.news.set(id, news);
    return news;
  }

  async updateNews(id: string, updateData: Partial<InsertNews>): Promise<News> {
    const news = this.news.get(id);
    if (!news) throw new Error("News not found");

    const updatedNews = {
      ...news,
      ...updateData,
      updatedAt: new Date(),
    };
    this.news.set(id, updatedNews);
    return updatedNews;
  }

  async deleteNews(id: string): Promise<boolean> {
    return this.news.delete(id);
  }

  // Media
  async getMedia(filters?: { accountId?: string; type?: string; platform?: string }): Promise<Media[]> {
    let media = Array.from(this.media.values());

    if (filters?.accountId) {
      media = media.filter(item => item.accountId === filters.accountId);
    }

    if (filters?.type) {
      media = media.filter(item => item.type === filters.type);
    }

    if (filters?.platform) {
      media = media.filter(item => item.platform === filters.platform);
    }

    return media.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getMediaItem(id: string): Promise<Media | undefined> {
    return this.media.get(id);
  }

  async createMedia(insertMedia: InsertMedia): Promise<Media> {
    const id = randomUUID();
    const media: Media = {
      ...insertMedia,
      id,
      description: insertMedia.description || null,
      thumbnailUrl: insertMedia.thumbnailUrl || null,
      publishedAt: insertMedia.publishedAt || null,
      engagement: insertMedia.engagement || { likes: 0, shares: 0, comments: 0 },
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.media.set(id, media);
    return media;
  }

  async updateMedia(id: string, updateData: Partial<InsertMedia>): Promise<Media> {
    const media = this.media.get(id);
    if (!media) throw new Error("Media not found");

    const updatedMedia = {
      ...media,
      ...updateData,
      updatedAt: new Date(),
    };
    this.media.set(id, updatedMedia);
    return updatedMedia;
  }

  async deleteMedia(id: string): Promise<boolean> {
    return this.media.delete(id);
  }

  // Communications
  async getCommunications(filters?: { accountId?: string; contactId?: string; eventId?: string; type?: string; status?: string }): Promise<Communication[]> {
    let communications = Array.from(this.communications.values());

    if (filters?.accountId) {
      communications = communications.filter(item => item.accountId === filters.accountId);
    }

    if (filters?.contactId) {
      communications = communications.filter(item => item.contactId === filters.contactId);
    }

    if (filters?.eventId) {
      // For now, we'll filter communications that might be related to the event
      // This would typically be done by having an eventId field in the communication
      // or by filtering contacts who are invited to the event
      const eventInvitations = Array.from(this.eventInvitations.values())
        .filter(invitation => invitation.eventId === filters.eventId);
      const contactIds = eventInvitations.map(invitation => invitation.contactId);
      communications = communications.filter(item => contactIds.includes(item.contactId || ""));
    }

    if (filters?.type) {
      communications = communications.filter(item => item.type === filters.type);
    }

    if (filters?.status) {
      communications = communications.filter(item => item.status === filters.status);
    }

    return communications.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getCommunication(id: string): Promise<Communication | undefined> {
    return this.communications.get(id);
  }

  async createCommunication(insertCommunication: InsertCommunication): Promise<Communication> {
    const id = randomUUID();
    const communication: Communication = {
      ...insertCommunication,
      id,
      accountId: insertCommunication.accountId || null,
      contactId: insertCommunication.contactId || null,
      subject: insertCommunication.subject || null,
      content: insertCommunication.content || null,
      scheduledAt: insertCommunication.scheduledAt || null,
      completedAt: insertCommunication.completedAt || null,
      metadata: insertCommunication.metadata || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.communications.set(id, communication);
    return communication;
  }

  async updateCommunication(id: string, updateData: Partial<InsertCommunication>): Promise<Communication> {
    const communication = this.communications.get(id);
    if (!communication) throw new Error("Communication not found");

    const updatedCommunication = {
      ...communication,
      ...updateData,
      updatedAt: new Date(),
    };
    this.communications.set(id, updatedCommunication);
    return updatedCommunication;
  }

  async deleteCommunication(id: string): Promise<boolean> {
    return this.communications.delete(id);
  }

  // Advanced Matching Methods
  async calculateMatchingScore(eventId: string, contactId: string): Promise<number> {
    const event = this.events.get(eventId);
    const contact = this.contacts.get(contactId);

    if (!event || !contact) return 0;

    const account = this.accounts.get(contact.accountId);
    if (!account) return 0;

    let score = 0;

    // ICP Match (40% weight)
    if (account.icp === event.targetIcp) {
      score += 40;
    } else if (account.icp === 'Mid-Market' && event.targetIcp === 'Enterprise') {
      score += 25; // Partial match
    }

    // Role Match (25% weight)
    if (contact.role === 'decisor') {
      score += 25;
    } else if (contact.role === 'influenciador') {
      score += 15;
    }

    // Recent Signals (20% weight)
    const recentSignals = Array.from(this.signals.values()).filter(signal =>
      signal.contactId === contactId &&
      signal.createdAt > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
    );

    if (recentSignals.length > 0) {
      score += Math.min(recentSignals.length * 5, 20); // Max 20 points for signals
    }

    // Account Potential (10% weight)
    if (account.potential === 'A') {
      score += 10;
    } else if (account.potential === 'B') {
      score += 6;
    } else if (account.potential === 'C') {
      score += 3;
    }

    // Consent Check (5% weight)
    if (contact.lgpdConsent?.email) {
      score += 5;
    }

    return Math.min(Math.round(score), 100);
  }

  async getMatchingContacts(eventId: string, minScore: number = 50): Promise<(Contact & { account: Account; matchScore: number })[]> {
    const event = this.events.get(eventId);
    if (!event) return [];

    const contacts = Array.from(this.contacts.values());
    const results: (Contact & { account: Account; matchScore: number })[] = [];

    for (const contact of contacts) {
      if (!contact.isActive) continue;

      const account = this.accounts.get(contact.accountId);
      if (!account || account.status !== 'active') continue;

      const matchScore = await this.calculateMatchingScore(eventId, contact.id);

      if (matchScore >= minScore) {
        results.push({
          ...contact,
          account,
          matchScore
        });
      }
    }

    // Sort by match score descending
    return results.sort((a, b) => b.matchScore - a.matchScore);
  }
}

export const storage = new MemStorage();
