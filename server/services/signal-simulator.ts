import { storage } from "../storage";
import type { InsertSignal, Account, Contact } from "@shared/schema";

interface SimulationConfig {
  minInterval: number; // milliseconds
  maxInterval: number; // milliseconds
  maxSignals: number;
  isActive: boolean;
}

class SignalSimulator {
  private config: SimulationConfig = {
    minInterval: 8000, // 8 seconds
    maxInterval: 12000, // 12 seconds
    maxSignals: 50,
    isActive: false,
  };
  
  private simulationTimeout: NodeJS.Timeout | null = null;
  private signalsGenerated = 0;
  private accounts: Account[] = [];
  private contacts: Contact[] = [];

  // Templates for realistic signal descriptions
  private signalTemplates = {
    hiring: [
      "Nova contratação para posição de {role} na área de {department}",
      "Expansão da equipe com entrada de {role} sênior",
      "Contratação estratégica para fortalecer time de {department}",
      "Novo {role} se junta à empresa para liderar projetos",
      "Recrutamento de talento especializado em {role}",
    ],
    promotion: [
      "Promoção de {role} para posição de liderança",
      "Reconhecimento interno - promoção para {role} sênior",
      "Crescimento na carreira: nova posição como {role}",
      "Avanço hierárquico para função de {role}",
      "Promoção merecida para {role} da área de {department}",
    ],
    departure: [
      "Saída de {role} após período de transição",
      "Desligamento programado de {role} da empresa",
      "Finalização de ciclo: {role} deixa a organização",
      "Transição de {role} para nova oportunidade",
      "Saída estratégica de {role} do time de {department}",
    ],
    company_move: [
      "Mudança para nova empresa: {role} inicia nova jornada",
      "Transição de carreira: {role} assume posição em nova organização",
      "Nova oportunidade: {role} se junta a empresa concorrente",
      "Movimento no mercado: {role} muda para setor de {department}",
      "Carreira em evolução: {role} aceita desafio em nova empresa",
    ],
  };

  private roles = [
    "Diretor de Tecnologia", "Gerente de Marketing", "Analista de Dados",
    "Coordenador de Vendas", "Especialista em RH", "Consultor de Negócios",
    "Gerente de Projetos", "Analista Financeiro", "Coordenador de TI",
    "Especialista em Marketing Digital", "Gerente Comercial", "Analista de BI",
    "Diretor Comercial", "Coordenador de Qualidade", "Especialista em UX",
  ];

  private departments = [
    "Tecnologia", "Marketing", "Vendas", "Recursos Humanos", "Financeiro",
    "Operações", "Qualidade", "Produto", "Inovação", "Comercial",
  ];

  async initialize() {
    try {
      this.accounts = await storage.getAccounts();
      this.contacts = await storage.getContacts();
      console.log(`Signal simulator initialized with ${this.accounts.length} accounts and ${this.contacts.length} contacts`);
    } catch (error) {
      console.error("Failed to initialize signal simulator:", error);
    }
  }

  private getRandomElement<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  private getRandomInterval(): number {
    return Math.floor(Math.random() * (this.config.maxInterval - this.config.minInterval) + this.config.minInterval);
  }

  private generateDescription(type: keyof typeof this.signalTemplates): string {
    const templates = this.signalTemplates[type];
    const template = this.getRandomElement(templates);
    const role = this.getRandomElement(this.roles);
    const department = this.getRandomElement(this.departments);
    
    return template
      .replace("{role}", role)
      .replace("{department}", department);
  }

  private generateSignalData(): InsertSignal {
    const signalTypes: Array<keyof typeof this.signalTemplates> = ["hiring", "promotion", "departure", "company_move"];
    const sources = ["LinkedIn", "API", "Manual"];
    const priorities = ["high", "medium", "low"];
    
    // Weighted selection for more realistic distribution
    const typeWeights = [0.4, 0.25, 0.2, 0.15]; // hiring, promotion, departure, company_move
    const sourceWeights = [0.6, 0.3, 0.1]; // LinkedIn, API, Manual  
    const priorityWeights = [0.2, 0.6, 0.2]; // high, medium, low

    const getWeightedRandom = <T>(items: T[], weights: number[]): T => {
      const random = Math.random();
      let weightSum = 0;
      
      for (let i = 0; i < weights.length; i++) {
        weightSum += weights[i];
        if (random <= weightSum) {
          return items[i];
        }
      }
      return items[items.length - 1];
    };

    const type = getWeightedRandom(signalTypes, typeWeights);
    const source = getWeightedRandom(sources, sourceWeights);
    const priority = getWeightedRandom(priorities, priorityWeights);
    
    const description = this.generateDescription(type);

    // Randomly assign to existing account/contact (70% chance) or leave unassigned
    let contactId: string | undefined;
    let accountId: string | undefined;

    if (Math.random() < 0.7 && this.contacts.length > 0) {
      const contact = this.getRandomElement(this.contacts);
      contactId = contact.id;
      accountId = contact.accountId;
    } else if (Math.random() < 0.5 && this.accounts.length > 0) {
      const account = this.getRandomElement(this.accounts);
      accountId = account.id;
    }

    return {
      type,
      description,
      source,
      priority,
      contactId,
      accountId,
      isProcessed: false,
      metadata: {
        simulated: true,
        generatedAt: new Date().toISOString(),
        simulationId: `sim_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      } as Record<string, any>,
    };
  }

  private async createSimulatedSignal(): Promise<void> {
    try {
      if (this.signalsGenerated >= this.config.maxSignals) {
        console.log(`Maximum signals (${this.config.maxSignals}) reached. Stopping simulation.`);
        this.stop();
        return;
      }

      const signalData = this.generateSignalData();
      await storage.createSignal(signalData);
      this.signalsGenerated++;
      
      console.log(`Simulated signal created (${this.signalsGenerated}/${this.config.maxSignals}):`, {
        type: signalData.type,
        priority: signalData.priority,
        source: signalData.source,
      });

      // Schedule next signal
      if (this.config.isActive) {
        const nextInterval = this.getRandomInterval();
        this.simulationTimeout = setTimeout(() => {
          this.createSimulatedSignal();
        }, nextInterval);
      }
    } catch (error) {
      console.error("Error creating simulated signal:", error);
      // Continue simulation even if one signal fails
      if (this.config.isActive) {
        const nextInterval = this.getRandomInterval();
        this.simulationTimeout = setTimeout(() => {
          this.createSimulatedSignal();
        }, nextInterval);
      }
    }
  }

  async start(): Promise<{ success: boolean; message: string }> {
    if (this.config.isActive) {
      return { success: false, message: "Simulation is already running" };
    }

    if (this.accounts.length === 0 || this.contacts.length === 0) {
      await this.initialize();
    }

    if (this.accounts.length === 0) {
      return { success: false, message: "No accounts available for simulation" };
    }

    this.config.isActive = true;
    this.signalsGenerated = 0;
    
    // Start first signal creation after initial delay
    const initialDelay = Math.floor(Math.random() * 3000) + 2000; // 2-5 seconds
    this.simulationTimeout = setTimeout(() => {
      this.createSimulatedSignal();
    }, initialDelay);

    console.log(`Signal simulation started. Next signal in ${initialDelay}ms`);
    return { success: true, message: "Signal simulation started successfully" };
  }

  stop(): { success: boolean; message: string } {
    if (!this.config.isActive) {
      return { success: false, message: "Simulation is not running" };
    }

    this.config.isActive = false;
    
    if (this.simulationTimeout) {
      clearTimeout(this.simulationTimeout);
      this.simulationTimeout = null;
    }

    const message = `Signal simulation stopped. Generated ${this.signalsGenerated} signals.`;
    console.log(message);
    return { success: true, message };
  }

  getStatus() {
    return {
      isActive: this.config.isActive,
      signalsGenerated: this.signalsGenerated,
      maxSignals: this.config.maxSignals,
      nextSignalIn: this.simulationTimeout ? "scheduled" : "none",
      availableAccounts: this.accounts.length,
      availableContacts: this.contacts.length,
    };
  }

  updateConfig(newConfig: Partial<SimulationConfig>) {
    this.config = { ...this.config, ...newConfig };
    console.log("Signal simulator config updated:", this.config);
  }
}

export const signalSimulator = new SignalSimulator();