import { type Event, type EventInvitation, type Contact, type Account } from "../../../shared/schema";
import { randomUUID } from "crypto";

/**
 * Gerador especializado para simulação completa de eventos
 * Foco em criar dados realistas para demonstração da funcionalidade
 */

// Dados base para eventos realistas
const eventTemplates = [
  {
    name: "Summit Fintech Brasil 2025",
    type: "summit",
    description: "O maior evento de tecnologia financeira do Brasil. Conecte-se com líderes do setor, descubra as últimas inovações em pagamentos digitais, blockchain e inteligência artificial aplicada ao mercado financeiro.",
    targetIcp: "alto",
    capacity: 500,
    duration: 8, // horas
    location: "Faria Lima, São Paulo - SP"
  },
  {
    name: "Webinar: Transformação Digital na Saúde",
    type: "webinar",
    description: "Como a tecnologia está revolucionando o atendimento médico no Brasil. Casos de sucesso em telemedicina, prontuário eletrônico e IA diagnóstica.",
    targetIcp: "medio", 
    capacity: 200,
    duration: 2,
    location: "Online"
  },
  {
    name: "Workshop: Automação de Marketing B2B",
    type: "workshop",
    description: "Hands-on sobre ferramentas de automação, lead scoring e nurturing. Aprenda a criar sequências eficazes e medir ROI de campanhas.",
    targetIcp: "medio",
    capacity: 50,
    duration: 4,
    location: "WeWork Vila Olímpia, São Paulo - SP"
  },
  {
    name: "TechTalk: IA Generativa para Negócios",
    type: "webinar",
    description: "Explore aplicações práticas de IA generativa em diferentes setores. ChatGPT, Claude e outras ferramentas transformando processos empresariais.",
    targetIcp: "alto",
    capacity: 300,
    duration: 1.5,
    location: "Online"
  },
  {
    name: "Conferência AgriTech 2025",
    type: "summit",
    description: "Inovação no agronegócio brasileiro. IoT, drones, análise de solo e sustentabilidade. O futuro da agricultura está aqui.",
    targetIcp: "alto",
    capacity: 800,
    duration: 12,
    location: "Centro de Convenções Anhembi, São Paulo - SP"
  },
  {
    name: "Workshop: Growth Hacking para Startups",
    type: "workshop", 
    description: "Estratégias de crescimento rápido e sustentável. Métricas, experimentos e cases de startups que escalaram no Brasil.",
    targetIcp: "baixo",
    capacity: 40,
    duration: 6,
    location: "Impact Hub, São Paulo - SP"
  },
  {
    name: "Webinar: LGPD e Proteção de Dados",
    type: "webinar",
    description: "Compliance em proteção de dados. Como implementar LGPD na prática, evitar multas e transformar privacidade em vantagem competitiva.",
    targetIcp: "medio",
    capacity: 150,
    duration: 2,
    location: "Online"
  },
  {
    name: "Summit EdTech Brasil",
    type: "summit",
    description: "Educação do futuro. Plataformas digitais, gamificação, realidade virtual e personalização do aprendizado transformando o ensino brasileiro.",
    targetIcp: "alto",
    capacity: 600,
    duration: 10,
    location: "Centro de Convenções Frei Caneca, São Paulo - SP"
  },
  {
    name: "Workshop: E-commerce Performance",
    type: "workshop",
    description: "Otimização de conversão em e-commerce. UX/UI, checkout, pagamentos e logística. Cases práticos do varejo digital brasileiro.",
    targetIcp: "medio",
    capacity: 60,
    duration: 5,
    location: "Google Campus, São Paulo - SP"
  },
  {
    name: "Webinar: Cibersegurança Empresarial",
    type: "webinar", 
    description: "Proteção contra ameaças digitais. Estratégias de segurança, backup, recuperação e cultura de segurança nas organizações.",
    targetIcp: "alto",
    capacity: 250,
    duration: 2.5,
    location: "Online"
  },
  {
    name: "Demo Day: Startups Inovadoras",
    type: "summit",
    description: "Apresentação das startups mais promissoras do ecossistema brasileiro. Pitch, networking e oportunidades de investimento.",
    targetIcp: "baixo", 
    capacity: 300,
    duration: 6,
    location: "Cubo Itaú, São Paulo - SP"
  },
  {
    name: "Workshop: Data Analytics Avançado",
    type: "workshop",
    description: "Business Intelligence na prática. Power BI, SQL, Python para análise de dados e tomada de decisão baseada em dados.",
    targetIcp: "alto",
    capacity: 30,
    duration: 8,
    location: "Microsoft Brasil, São Paulo - SP"
  }
];

/**
 * Gera datas realistas para eventos (passado, presente e futuro)
 */
function generateEventDates(now = new Date()) {
  const eventDate = new Date(now);
  
  // Distribuição temporal: 30% passado, 20% próximos 30 dias, 50% futuro
  const timeOffset = Math.random();
  
  if (timeOffset < 0.3) {
    // Eventos passados (últimos 6 meses)
    eventDate.setMonth(eventDate.getMonth() - Math.floor(Math.random() * 6));
  } else if (timeOffset < 0.5) {
    // Eventos próximos (próximos 30 dias)
    eventDate.setDate(eventDate.getDate() + Math.floor(Math.random() * 30));
  } else {
    // Eventos futuros (próximos 12 meses)
    eventDate.setMonth(eventDate.getMonth() + Math.floor(Math.random() * 12));
  }
  
  // Horários de evento (geralmente manhã ou tarde)
  const hour = Math.random() < 0.6 ? 9 + Math.floor(Math.random() * 3) : 14 + Math.floor(Math.random() * 4);
  eventDate.setHours(hour, 0, 0, 0);
  
  return eventDate;
}

/**
 * Determina status do evento baseado na data
 */
function determineEventStatus(startDate: Date, endDate: Date, now = new Date()): "draft" | "active" | "completed" {
  if (endDate < now) return "completed";
  if (startDate <= now) return "active"; 
  
  // 10% dos eventos futuros ficam em draft
  return Math.random() < 0.1 ? "draft" : "active";
}

/**
 * Calcula matching score baseado em critérios realistas
 */
function calculateMatchingScore(contact: any, account: any, event: Event): number {
  let score = 50; // Base score
  
  // ICP alignment (30 pontos)
  if (account.icp === event.targetIcp) score += 30;
  else if (
    (account.icp === "alto" && event.targetIcp === "medio") ||
    (account.icp === "medio" && event.targetIcp === "alto")
  ) score += 15;
  
  // Role relevance (25 pontos)
  if (contact.role === "decisor") score += 25;
  else score += 10;
  
  // Company size alignment (20 pontos)
  const sizeScore: Record<string, number> = {
    "Enterprise": 20,
    "Mid-Market": 15, 
    "SMB": 10,
    "Startup": 5
  };
  score += sizeScore[account.size] || 0;
  
  // Event type bonus (15 pontos)
  if (event.type === "summit" && contact.role === "decisor") score += 15;
  else if (event.type === "workshop") score += 10;
  else if (event.type === "webinar") score += 5;
  
  // Sector relevance (10 pontos)
  const eventSector = event.name.toLowerCase();
  const accountSector = account.sector.toLowerCase();
  if (eventSector.includes(accountSector) || accountSector.includes("tech")) {
    score += 10;
  }
  
  // Randomize slightly to make it realistic
  score += Math.floor(Math.random() * 10) - 5;
  
  return Math.max(0, Math.min(100, score));
}

/**
 * Determina status do convite baseado no matching score e outros fatores
 */
function determineInvitationStatus(matchScore: number, eventStatus: string): "pending" | "confirmed" | "declined" | "attended" {
  if (eventStatus === "draft") return "pending";
  
  if (eventStatus === "completed") {
    // Para eventos passados, maior chance de "attended" com score alto
    if (matchScore >= 80) {
      const rand = Math.random();
      if (rand < 0.7) return "attended";
      if (rand < 0.9) return "confirmed";
      return "declined";
    } else if (matchScore >= 60) {
      const rand = Math.random();
      if (rand < 0.5) return "attended";
      if (rand < 0.8) return "confirmed";
      return "declined";
    } else {
      const rand = Math.random();
      if (rand < 0.2) return "attended";
      if (rand < 0.5) return "confirmed";
      return "declined";
    }
  }
  
  // Para eventos ativos/futuros
  if (matchScore >= 80) {
    const rand = Math.random();
    if (rand < 0.8) return "confirmed";
    if (rand < 0.95) return "pending";
    return "declined";
  } else if (matchScore >= 60) {
    const rand = Math.random();
    if (rand < 0.6) return "confirmed";
    if (rand < 0.85) return "pending";
    return "declined";
  } else {
    const rand = Math.random();
    if (rand < 0.3) return "confirmed";
    if (rand < 0.7) return "pending";
    return "declined";
  }
}

/**
 * Gera eventos com convites detalhados para simulação completa
 */
export function generateEventSimulation() {
  // Esta função será usada apenas para referência
  // A função principal é generateCompleteEventSimulation
  return { events: [], invitations: [] };
}

/**
 * Função principal que usa dados existentes para gerar simulação completa
 */
export function generateCompleteEventSimulation(accounts: any[], contacts: any[]) {
  const events: Event[] = [];
  const invitations: EventInvitation[] = [];
  
  eventTemplates.forEach((template) => {
    const startDate = generateEventDates();
    const endDate = new Date(startDate);
    endDate.setHours(endDate.getHours() + template.duration);
    
    const event: Event = {
      id: randomUUID(),
      name: template.name,
      type: template.type as "webinar" | "summit" | "workshop",
      description: template.description,
      targetIcp: template.targetIcp,
      capacity: template.capacity,
      status: determineEventStatus(startDate, endDate),
      startDate,
      endDate,
      location: template.location,
      createdAt: new Date(startDate.getTime() - (Math.random() * 30 * 24 * 60 * 60 * 1000)),
      updatedAt: new Date()
    };
    
    events.push(event);
    
    // Filtrar accounts elegíveis
    const eligibleAccounts = accounts.filter(account => {
      if (event.targetIcp === "alto") return account.icp === "alto" || account.icp === "medio";
      if (event.targetIcp === "medio") return account.icp === "medio" || account.icp === "baixo";
      return true;
    });
    
    // Limitar o número de convites baseado na capacidade do evento
    const maxInvites = Math.min(event.capacity * 1.5, eligibleAccounts.length * 2); // 150% da capacidade
    let invitesSent = 0;
    
    eligibleAccounts.forEach(account => {
      if (invitesSent >= maxInvites) return;
      
      const accountContacts = contacts.filter(contact => contact.accountId === account.id);
      
      const inviteCount = event.type === "webinar" ? 
        Math.min(accountContacts.length, Math.floor(Math.random() * 2) + 1) :
        Math.min(accountContacts.length, Math.floor(Math.random() * 3) + 1);
      
      const selectedContacts = accountContacts
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.min(inviteCount, maxInvites - invitesSent));
      
      selectedContacts.forEach(contact => {
        const matchScore = calculateMatchingScore(contact, account, event);
        const invitationStatus = determineInvitationStatus(matchScore, event.status);
        
        const invitation: EventInvitation = {
          id: randomUUID(),
          eventId: event.id,
          contactId: contact.id,
          status: invitationStatus,
          matchScore,
          invitedAt: new Date(event.createdAt.getTime() + (Math.random() * 7 * 24 * 60 * 60 * 1000)),
          respondedAt: invitationStatus !== "pending" && event.startDate ? 
            new Date(event.startDate.getTime() - (Math.random() * 14 * 24 * 60 * 60 * 1000)) : 
            null
        };
        
        invitations.push(invitation);
        invitesSent++;
      });
    });
  });
  
  return { events, invitations };
}

/**
 * Estatísticas da simulação de eventos
 */
export function getEventSimulationStats(events: Event[], invitations: EventInvitation[]) {
  const stats = {
    events: {
      total: events.length,
      byStatus: events.reduce((acc, event) => {
        acc[event.status] = (acc[event.status] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      byType: events.reduce((acc, event) => {
        acc[event.type] = (acc[event.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      totalCapacity: events.reduce((sum, event) => sum + event.capacity, 0)
    },
    invitations: {
      total: invitations.length,
      byStatus: invitations.reduce((acc, invitation) => {
        acc[invitation.status] = (acc[invitation.status] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      averageMatchScore: invitations.reduce((sum, inv) => sum + (inv.matchScore || 0), 0) / invitations.length,
      highQualityLeads: invitations.filter(inv => (inv.matchScore || 0) >= 80).length
    },
    performance: {
      conversionRate: invitations.filter(inv => inv.status === "confirmed" || inv.status === "attended").length / invitations.length,
      attendanceRate: invitations.filter(inv => inv.status === "attended").length / invitations.filter(inv => inv.status === "confirmed" || inv.status === "attended").length,
      responseRate: invitations.filter(inv => inv.status !== "pending").length / invitations.length
    }
  };
  
  return stats;
}

// Export para usar com dados existentes
export { eventTemplates };