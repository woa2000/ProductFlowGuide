/**
 * Integração dos dados mockados com o storage do servidor
 */
import { generateAllMockData, getMockDataStats } from "./index";
import type { IStorage } from "../storage";

/**
 * Inicializa o storage com dados mockados para demonstração
 */
export async function initializeMockData(storage: IStorage): Promise<void> {
  console.log("🎭 Inicializando dados mockados no storage...");
  
  try {
    const mockData = generateAllMockData();
    const stats = getMockDataStats(mockData);
    
    // Limpar dados existentes (se necessário)
    // storage.clear(); // Descomente se for necessário limpar primeiro
    
    console.log("📦 Populando storage com dados mockados...");
    
    // Popular contas
    for (const account of mockData.accounts) {
      await storage.createAccount(account);
    }
    
    // Popular contatos
    for (const contact of mockData.contacts) {
      await storage.createContact(contact);
    }
    
    // Popular sinais
    for (const signal of mockData.signals) {
      await storage.createSignal(signal);
    }
    
    // Popular eventos
    for (const event of mockData.events) {
      await storage.createEvent(event);
    }
    
    // Popular templates de automação
    for (const template of mockData.automations.templates) {
      await storage.createTemplate(template);
    }
    
    // Popular sequências de automação
    for (const sequence of mockData.automations.sequences) {
      await storage.createAutomationSequence(sequence);
    }
    
    console.log("\n✅ Dados mockados inicializados com sucesso!");
    console.log("📊 Estatísticas:");
    console.log(`   • ${stats.accounts.total} contas (${stats.accounts.icp.alto} alto, ${stats.accounts.icp.medio} médio, ${stats.accounts.icp.baixo} baixo ICP)`);
    console.log(`   • ${stats.contacts.total} contatos (${stats.contacts.withLGPDConsent} com consentimento LGPD)`);
    console.log(`   • ${stats.signals.total} sinais de mercado`);
    console.log(`   • ${stats.events.total} eventos`);
    console.log(`   • ${stats.automations.templates.total} templates de automação`);
    console.log(`   • ${stats.automations.sequences.total} sequências de automação`);
    
  } catch (error) {
    console.error("❌ Erro ao inicializar dados mockados:", error);
    throw error;
  }
}

/**
 * Verifica se o storage já possui dados
 */
export async function hasExistingData(storage: IStorage): Promise<boolean> {
  try {
    const accounts = await storage.getAccounts();
    return accounts.length > 0;
  } catch {
    return false;
  }
}

/**
 * Inicializa dados mockados apenas se não existirem dados
 */
export async function initializeMockDataIfEmpty(storage: IStorage): Promise<void> {
  const hasData = await hasExistingData(storage);
  
  if (!hasData) {
    console.log("📭 Storage vazio detectado. Inicializando com dados mockados...");
    await initializeMockData(storage);
  } else {
    console.log("📦 Storage já possui dados. Pulando inicialização mockada.");
  }
}

export * from "./index";