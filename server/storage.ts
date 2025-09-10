import { type User, type InsertUser, type Account, type InsertAccount, type Contact, type InsertContact, type ContactWithAccount, type Signal, type InsertSignal, type SignalWithDetails, type Event, type InsertEvent, type EventInvitation, type InsertEventInvitation, type Template, type InsertTemplate, type AutomationSequence, type InsertAutomationSequence, type EnrichmentRequest, type InsertEnrichmentRequest, type AccountWithContacts, type EventWithInvitations } from "@shared/schema";
import { randomUUID } from "crypto";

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

  constructor() {
    this.seedData();
  }

  // Seed initial data
  private seedData() {
    // Create sample accounts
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
    ];

    accounts.forEach(account => this.accounts.set(account.id, account));

    // Create sample contacts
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
          updatedAt: new Date().toISOString(),
        },
        createdAt: new Date(),
        updatedAt: new Date(),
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
          updatedAt: new Date().toISOString(),
        },
        createdAt: new Date(),
        updatedAt: new Date(),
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
          updatedAt: new Date().toISOString(),
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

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
}

export const storage = new MemStorage();
