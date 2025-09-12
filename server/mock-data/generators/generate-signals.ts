import { type Signal, type Contact, type SignalWithDetails } from "../../../shared/schema";
import { randomUUID } from "crypto";
import { mockContacts } from "./generate-contacts";

// Signal types and their descriptions
const signalTypes = {
  hiring: [
    "Nova contratação na área de tecnologia",
    "Expansão da equipe de desenvolvimento",
    "Contratação de especialista em dados",
    "Nova liderança técnica contratada",
    "Crescimento da equipe de produto",
    "Contratação para área de inovação"
  ],
  promotion: [
    "Promoção para cargo de liderança",
    "Ascensão para posição de diretoria",
    "Nova promoção interna anunciada",
    "Reconhecimento com promoção",
    "Crescimento na carreira confirmado",
    "Mudança para posição estratégica"
  ],
  departure: [
    "Saída da empresa anunciada",
    "Transição para nova oportunidade",
    "Desligamento da posição atual",
    "Mudança de carreira confirmada",
    "Aposentadoria anunciada",
    "Fim do contrato de trabalho"
  ],
  company_move: [
    "Mudança para nova empresa",
    "Transição para startup inovadora",
    "Nova posição em empresa concorrente",
    "Migração para setor diferente",
    "Oportunidade em empresa multinacional",
    "Mudança para empresa de maior porte"
  ]
};

const sources = ["LinkedIn", "API", "Manual", "Simulação"];
const priorities = ["high", "medium", "low"];

// Generate realistic signal description
function generateSignalDescription(type: keyof typeof signalTypes, contactName: string): string {
  const templates = signalTypes[type];
  const template = templates[Math.floor(Math.random() * templates.length)];
  
  switch (type) {
    case "hiring":
      return `${contactName}: ${template}`;
    case "promotion":
      return `${contactName}: ${template}`;
    case "departure":
      return `${contactName}: ${template}`;
    case "company_move":
      return `${contactName}: ${template}`;
    default:
      return `${contactName}: Movimentação profissional detectada`;
  }
}

// Generate priority based on contact role and signal type
function generatePriority(role: string, type: string): string {
  // Decisores and departures/hiring have higher priority
  if (role === "decisor") {
    return Math.random() < 0.6 ? "high" : "medium";
  }
  
  if (type === "departure" || type === "hiring") {
    return Math.random() < 0.4 ? "high" : "medium";
  }
  
  // Default distribution
  const rand = Math.random();
  if (rand < 0.2) return "high";
  if (rand < 0.7) return "medium";
  return "low";
}

// Generate metadata based on signal type
function generateMetadata(type: string, contactName: string) {
  const baseMetadata = {
    confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
    source_url: "https://linkedin.com/posts/activity-" + Math.floor(Math.random() * 100000),
    detected_at: new Date().toISOString()
  };

  switch (type) {
    case "hiring":
      return {
        ...baseMetadata,
        previous_company: "Empresa Anterior Ltda",
        new_position: "Senior Developer",
        department: "Tecnologia"
      };
    case "promotion":
      return {
        ...baseMetadata,
        previous_position: "Analista Sr",
        new_position: "Gerente",
        promotion_type: "internal"
      };
    case "departure":
      return {
        ...baseMetadata,
        departure_type: "voluntary",
        last_position: "Product Manager"
      };
    case "company_move":
      return {
        ...baseMetadata,
        previous_company: "TechCorp Anterior",
        new_company: "Inovare Solutions",
        position_change: true
      };
    default:
      return baseMetadata;
  }
}

// Generate signals for contacts
export function generateSignals(): SignalWithDetails[] {
  const signals: SignalWithDetails[] = [];
  const signalTypeKeys = Object.keys(signalTypes) as Array<keyof typeof signalTypes>;
  
  // Generate signals for about 60% of contacts
  const contactsWithSignals = mockContacts.filter(() => Math.random() < 0.6);
  
  contactsWithSignals.forEach(contact => {
    // Each contact can have 1-3 signals
    const signalCount = Math.floor(Math.random() * 3) + 1;
    
    for (let i = 0; i < signalCount; i++) {
      const type = signalTypeKeys[Math.floor(Math.random() * signalTypeKeys.length)];
      const source = sources[Math.floor(Math.random() * sources.length)];
      const priority = generatePriority(contact.role, type);
      
      // 70% of signals are not processed yet
      const isProcessed = Math.random() < 0.3;
      
      // Generate creation date (last 90 days)
      const daysAgo = Math.floor(Math.random() * 90);
      const createdAt = new Date();
      createdAt.setDate(createdAt.getDate() - daysAgo);
      
      const signal: SignalWithDetails = {
        id: randomUUID(),
        contactId: contact.id,
        accountId: contact.accountId,
        type,
        description: generateSignalDescription(type, contact.name),
        source,
        priority,
        isProcessed,
        metadata: generateMetadata(type, contact.name),
        createdAt,
        contact,
        account: contact.account
      };
      
      signals.push(signal);
    }
  });
  
  // Add some signals without specific contacts (company-level signals)
  for (let i = 0; i < 50; i++) {
    const randomAccount = mockContacts[Math.floor(Math.random() * mockContacts.length)].account;
    const type = signalTypeKeys[Math.floor(Math.random() * signalTypeKeys.length)];
    const source = sources[Math.floor(Math.random() * sources.length)];
    
    // Company-level signals descriptions
    const companySignalDesc = {
      hiring: `${randomAccount.name}: Abertura de novas vagas na área de tecnologia`,
      promotion: `${randomAccount.name}: Reestruturação organizacional em andamento`,
      departure: `${randomAccount.name}: Mudanças na liderança executiva`,
      company_move: `${randomAccount.name}: Expansão para novos mercados`
    };
    
    const daysAgo = Math.floor(Math.random() * 60);
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysAgo);
    
    const signal: SignalWithDetails = {
      id: randomUUID(),
      contactId: null,
      accountId: randomAccount.id,
      type,
      description: companySignalDesc[type],
      source,
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      isProcessed: Math.random() < 0.4,
      metadata: generateMetadata(type, randomAccount.name),
      createdAt,
      contact: undefined,
      account: randomAccount
    };
    
    signals.push(signal);
  }
  
  // Sort by creation date (newest first)
  signals.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  
  return signals;
}

// Generate and export signals
export const mockSignals = generateSignals();