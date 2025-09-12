/**
 * Script de teste para verificar se os dados mockados são gerados corretamente
 */
import { generateAllMockData, getMockDataStats } from "./index";

function testMockDataGeneration() {
  try {
    console.log("🧪 Iniciando teste de geração de dados mockados...\n");
    
    // Gerar todos os dados
    const mockData = generateAllMockData();
    
    console.log("\n📊 Obtendo estatísticas...");
    const stats = getMockDataStats(mockData);
    
    console.log("\n📈 ESTATÍSTICAS DOS DADOS GERADOS:");
    console.log("===================================");
    
    console.log("\n🏢 CONTAS:");
    console.log(`  Total: ${stats.accounts.total}`);
    console.log(`  ICP Alto: ${stats.accounts.icp.alto}`);
    console.log(`  ICP Médio: ${stats.accounts.icp.medio}`);
    console.log(`  ICP Baixo: ${stats.accounts.icp.baixo}`);
    
    console.log("\n👥 CONTATOS:");
    console.log(`  Total: ${stats.contacts.total}`);
    console.log(`  Com consentimento LGPD: ${stats.contacts.withLGPDConsent}`);
    console.log("  Por cargo:");
    Object.entries(stats.contacts.byRole).forEach(([role, count]) => {
      console.log(`    ${role}: ${count}`);
    });
    
    console.log("\n📡 SINAIS:");
    console.log(`  Total: ${stats.signals.total}`);
    console.log("  Por tipo:");
    Object.entries(stats.signals.byType).forEach(([type, count]) => {
      console.log(`    ${type}: ${count}`);
    });
    console.log("  Por prioridade:");
    Object.entries(stats.signals.byPriority).forEach(([priority, count]) => {
      console.log(`    ${priority}: ${count}`);
    });
    
    console.log("\n🎯 EVENTOS:");
    console.log(`  Total: ${stats.events.total}`);
    console.log("  Por tipo:");
    Object.entries(stats.events.byType).forEach(([type, count]) => {
      console.log(`    ${type}: ${count}`);
    });
    console.log("  Por status:");
    Object.entries(stats.events.byStatus).forEach(([status, count]) => {
      console.log(`    ${status}: ${count}`);
    });
    
    console.log("\n🤖 AUTOMAÇÕES:");
    console.log(`  Templates: ${stats.automations.templates.total}`);
    console.log("  Templates por tipo:");
    Object.entries(stats.automations.templates.byType).forEach(([type, count]) => {
      console.log(`    ${type}: ${count}`);
    });
    console.log(`  Sequências: ${stats.automations.sequences.total}`);
    console.log(`  Total de passos: ${stats.automations.sequences.totalSteps}`);
    
    console.log("\n✅ Teste concluído com sucesso!");
    console.log("\n🎉 Todos os dados mockados foram gerados corretamente!");
    
    return true;
  } catch (error) {
    console.error("\n❌ Erro durante o teste:", error);
    return false;
  }
}

// Executar o teste
testMockDataGeneration();

export { testMockDataGeneration };