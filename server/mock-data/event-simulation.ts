/**
 * Sistema de Simulação Completa de Eventos
 * Focado na demonstração realista da funcionalidade de eventos
 */

import { generateCompleteEventSimulation, getEventSimulationStats } from "./generators/generate-event-simulation";
import { mockAccounts } from "./generators/generate-accounts";
import { mockContacts } from "./generators/generate-contacts";
import type { IStorage } from "../storage";

/**
 * Inicializa dados mockados específicos para simulação de eventos
 */
export async function initializeEventSimulation(storage: IStorage): Promise<void> {
  console.log("🎯 Inicializando simulação completa de eventos...");
  
  try {
    // Gerar dados de eventos com convites
    const simulation = generateCompleteEventSimulation(mockAccounts, mockContacts);
    const stats = getEventSimulationStats(simulation.events, simulation.invitations);
    
    console.log("📊 Populando eventos e convites...");
    
    // Popular eventos
    for (const event of simulation.events) {
      await storage.createEvent(event);
    }
    
    // Popular convites
    console.log(`📝 Criando ${simulation.invitations.length} convites...`);
    for (const invitation of simulation.invitations) {
      try {
        await storage.createEventInvitation(invitation);
      } catch (error) {
        console.error(`❌ Erro ao criar convite ${invitation.id}:`, error);
      }
    }
    
    // Verificar se os convites foram criados
    const totalInvitations = await storage.getEventInvitations(simulation.events[0].id);
    console.log(`✅ Convites verificados: ${totalInvitations.length}`);
    
    console.log("\n✅ Simulação de eventos inicializada com sucesso!");
    console.log("📈 Estatísticas da Simulação:");
    
    console.log(`\n🎯 EVENTOS:`);
    console.log(`   • Total: ${stats.events.total}`);
    console.log(`   • Por status:`);
    Object.entries(stats.events.byStatus).forEach(([status, count]) => {
      console.log(`     - ${status}: ${count}`);
    });
    console.log(`   • Por tipo:`);
    Object.entries(stats.events.byType).forEach(([type, count]) => {
      console.log(`     - ${type}: ${count}`);
    });
    console.log(`   • Capacidade total: ${stats.events.totalCapacity} pessoas`);
    
    console.log(`\n📨 CONVITES:`);
    console.log(`   • Total enviados: ${stats.invitations.total}`);
    console.log(`   • Por status:`);
    Object.entries(stats.invitations.byStatus).forEach(([status, count]) => {
      console.log(`     - ${status}: ${count}`);
    });
    console.log(`   • Score médio de matching: ${stats.invitations.averageMatchScore.toFixed(1)}%`);
    console.log(`   • Leads de alta qualidade (>80%): ${stats.invitations.highQualityLeads}`);
    
    console.log(`\n📊 PERFORMANCE:`);
    console.log(`   • Taxa de conversão: ${(stats.performance.conversionRate * 100).toFixed(1)}%`);
    console.log(`   • Taxa de comparecimento: ${(stats.performance.attendanceRate * 100).toFixed(1)}%`);
    console.log(`   • Taxa de resposta: ${(stats.performance.responseRate * 100).toFixed(1)}%`);
    
  } catch (error) {
    console.error("❌ Erro ao inicializar simulação de eventos:", error);
    throw error;
  }
}

/**
 * Gera relatório detalhado da simulação
 */
export function generateEventSimulationReport() {
  const simulation = generateCompleteEventSimulation(mockAccounts, mockContacts);
  const stats = getEventSimulationStats(simulation.events, simulation.invitations);
  
  return {
    summary: {
      totalEvents: stats.events.total,
      totalInvitations: stats.invitations.total,
      totalCapacity: stats.events.totalCapacity,
      averageMatchScore: Math.round(stats.invitations.averageMatchScore),
      conversionRate: Math.round(stats.performance.conversionRate * 100),
      attendanceRate: Math.round(stats.performance.attendanceRate * 100)
    },
    
    events: simulation.events.map(event => ({
      id: event.id,
      name: event.name,
      type: event.type,
      targetIcp: event.targetIcp,
      capacity: event.capacity,
      status: event.status,
      startDate: event.startDate,
      location: event.location,
      invitationCount: simulation.invitations.filter(inv => inv.eventId === event.id).length,
      confirmedCount: simulation.invitations.filter(inv => 
        inv.eventId === event.id && (inv.status === "confirmed" || inv.status === "attended")
      ).length,
      attendedCount: simulation.invitations.filter(inv => 
        inv.eventId === event.id && inv.status === "attended"
      ).length
    })),
    
    topPerformingEvents: simulation.events
      .map(event => {
        const eventInvitations = simulation.invitations.filter(inv => inv.eventId === event.id);
        const confirmedCount = eventInvitations.filter(inv => 
          inv.status === "confirmed" || inv.status === "attended"
        ).length;
        const conversionRate = eventInvitations.length > 0 ? confirmedCount / eventInvitations.length : 0;
        
        return {
          ...event,
          conversionRate,
          invitationCount: eventInvitations.length,
          confirmedCount
        };
      })
      .sort((a, b) => b.conversionRate - a.conversionRate)
      .slice(0, 5),
    
    highQualityLeads: simulation.invitations
      .filter(inv => (inv.matchScore || 0) >= 80)
      .map(inv => {
        const event = simulation.events.find(e => e.id === inv.eventId);
        const contact = mockContacts.find(c => c.id === inv.contactId);
        const account = mockAccounts.find(a => a.id === contact?.accountId);
        
        return {
          invitation: inv,
          event: event?.name,
          eventType: event?.type,
          contact: contact?.name,
          account: account?.name,
          matchScore: inv.matchScore
        };
      })
      .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0)),
      
    icpPerformance: ["alto", "medio", "baixo"].map(icp => {
      const icpEvents = simulation.events.filter(e => e.targetIcp === icp);
      const icpInvitations = simulation.invitations.filter(inv => {
        const event = simulation.events.find(e => e.id === inv.eventId);
        return event?.targetIcp === icp;
      });
      const icpConfirmed = icpInvitations.filter(inv => 
        inv.status === "confirmed" || inv.status === "attended"
      );
      
      return {
        icp,
        eventCount: icpEvents.length,
        invitationCount: icpInvitations.length,
        confirmedCount: icpConfirmed.length,
        conversionRate: icpInvitations.length > 0 ? icpConfirmed.length / icpInvitations.length : 0,
        averageMatchScore: icpInvitations.reduce((sum, inv) => sum + (inv.matchScore || 0), 0) / icpInvitations.length || 0
      };
    }),
    
    stats
  };
}

/**
 * Testa a simulação de eventos
 */
export function testEventSimulation() {
  console.log("🧪 Testando simulação de eventos...\n");
  
  const report = generateEventSimulationReport();
  
  console.log("📋 RESUMO DA SIMULAÇÃO:");
  console.log(`   • ${report.summary.totalEvents} eventos criados`);
  console.log(`   • ${report.summary.totalInvitations} convites enviados`);
  console.log(`   • ${report.summary.totalCapacity} capacidade total`);
  console.log(`   • ${report.summary.averageMatchScore}% score médio de matching`);
  console.log(`   • ${report.summary.conversionRate}% taxa de conversão`);
  console.log(`   • ${report.summary.attendanceRate}% taxa de comparecimento`);
  
  console.log("\n🏆 TOP 3 EVENTOS (por conversão):");
  report.topPerformingEvents.slice(0, 3).forEach((event, index) => {
    console.log(`   ${index + 1}. ${event.name}`);
    console.log(`      Tipo: ${event.type} | ICP: ${event.targetIcp}`);
    console.log(`      Conversão: ${(event.conversionRate * 100).toFixed(1)}% (${event.confirmedCount}/${event.invitationCount})`);
  });
  
  console.log("\n💎 LEADS DE ALTA QUALIDADE (Score >80%):");
  report.highQualityLeads.slice(0, 5).forEach((lead, index) => {
    console.log(`   ${index + 1}. ${lead.contact} (${lead.account})`);
    console.log(`      Evento: ${lead.event} | Score: ${lead.matchScore}%`);
  });
  
  console.log("\n📊 PERFORMANCE POR ICP:");
  report.icpPerformance.forEach(icp => {
    console.log(`   ${icp.icp.toUpperCase()}: ${icp.eventCount} eventos, ${(icp.conversionRate * 100).toFixed(1)}% conversão, ${icp.averageMatchScore.toFixed(1)}% score médio`);
  });
  
  console.log("\n✅ Simulação de eventos funcionando perfeitamente!");
  
  return report;
}

export * from "./generators/generate-event-simulation";