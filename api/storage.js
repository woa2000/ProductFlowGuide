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
      }
    ];

    accounts.forEach(account => this.accounts.set(account.id, account));

    // Seed contacts
    const contacts = [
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
      }
    ];

    contacts.forEach(contact => this.contacts.set(contact.id, contact));

    // Seed some signals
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
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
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
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000)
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

    // Simple mock details for API
    return {
      ...contact,
      careerHistory: [],
      education: [],
      currentJob: {
        timeInCurrentRole: "N/A",
        timeInCompany: "N/A",
        department: contact.department || "N/A"
      },
      socialActivity: { linkedin: [] },
      profile: {
        bio: "Professional profile information not available.",
        skills: [],
        languages: ["Português"],
        location: "Brasil"
      }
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