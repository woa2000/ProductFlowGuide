import { generateAccounts } from "./generators/generate-accounts";
import { generateContacts } from "./generators/generate-contacts";
import { generateSignals } from "./generators/generate-signals";
import { generateEvents } from "./generators/generate-events";
import { generateAutomations } from "./generators/generate-automations";

/**
 * Interface para todos os dados mockados
 */
export interface MockData {
  accounts: ReturnType<typeof generateAccounts>;
  contacts: ReturnType<typeof generateContacts>;
  signals: ReturnType<typeof generateSignals>;
  events: ReturnType<typeof generateEvents>;
  automations: ReturnType<typeof generateAutomations>;
}

/**
 * Gera todos os dados mockados para a plataforma
 */
export function generateAllMockData(): MockData {
  console.log("🎭 Gerando dados mockados...");
  
  // Gerar na ordem correta para manter dependências
  const accounts = generateAccounts();
  console.log(`✅ ${accounts.length} contas geradas`);
  
  const contacts = generateContacts();
  console.log(`✅ ${contacts.length} contatos gerados`);
  
  const signals = generateSignals();
  console.log(`✅ ${signals.length} sinais gerados`);
  
  const events = generateEvents();
  console.log(`✅ ${events.length} eventos gerados`);
  
  const automations = generateAutomations();
  console.log(`✅ ${automations.templates.length} templates e ${automations.sequences.length} sequências gerados`);
  
  return {
    accounts,
    contacts,
    signals,
    events,
    automations
  };
}

/**
 * Estatísticas dos dados gerados
 */
export function getMockDataStats(data: MockData) {
  return {
    accounts: {
      total: data.accounts.length,
      icp: {
        alto: data.accounts.filter(a => a.icp === "alto").length,
        medio: data.accounts.filter(a => a.icp === "medio").length,
        baixo: data.accounts.filter(a => a.icp === "baixo").length
      }
    },
    contacts: {
      total: data.contacts.length,
      withLGPDConsent: data.contacts.filter(c => c.lgpdConsent).length,
      byRole: data.contacts.reduce((acc, contact) => {
        acc[contact.role] = (acc[contact.role] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    },
    signals: {
      total: data.signals.length,
      byType: data.signals.reduce((acc, signal) => {
        acc[signal.type] = (acc[signal.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      byPriority: data.signals.reduce((acc, signal) => {
        acc[signal.priority] = (acc[signal.priority] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    },
    events: {
      total: data.events.length,
      byType: data.events.reduce((acc, event) => {
        acc[event.type] = (acc[event.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      byStatus: data.events.reduce((acc, event) => {
        acc[event.status] = (acc[event.status] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    },
    automations: {
      templates: {
        total: data.automations.templates.length,
        byType: data.automations.templates.reduce((acc: Record<string, number>, template: any) => {
          acc[template.type] = (acc[template.type] || 0) + 1;
          return acc;
        }, {} as Record<string, number>)
      },
      sequences: {
        total: data.automations.sequences.length,
        totalSteps: data.automations.sequences.reduce((acc: number, seq: any) => acc + seq.steps.length, 0)
      }
    }
  };
}

export * from "./generators/generate-accounts";
export * from "./generators/generate-contacts";
export * from "./generators/generate-signals";
export * from "./generators/generate-events";
export * from "./generators/generate-automations";