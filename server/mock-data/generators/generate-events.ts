import { type Event } from "../../../shared/schema";
import { randomUUID } from "crypto";

// Event types and names
const eventTypes = ["webinar", "summit", "workshop"];

const eventNames = {
  webinar: [
    "Tech Summit 2024", "Innovation Webinar Series", "Digital Transformation Live",
    "AI & Machine Learning Insights", "Cloud Computing Masterclass", "Cybersecurity Today",
    "Data Analytics Workshop", "Future of Work Conference", "SaaS Growth Summit",
    "Product Management Trends", "Leadership in Tech", "Startup Success Stories"
  ],
  summit: [
    "Annual Tech Conference", "Innovation Leadership Summit", "Digital Business Forum",
    "Technology Trends Conference", "Executive Leadership Summit", "Future Tech Expo",
    "Industry Leaders Meeting", "Strategic Technology Forum", "Digital Innovation Days",
    "Tech Leadership Conference", "Business Transformation Summit", "Next-Gen Technology Event"
  ],
  workshop: [
    "Hands-on Development Workshop", "Product Strategy Workshop", "Design Thinking Session",
    "Agile Methodology Training", "Data Science Bootcamp", "Digital Marketing Workshop",
    "Leadership Skills Training", "Innovation Methodology Workshop", "Customer Experience Lab",
    "Growth Hacking Workshop", "UX/UI Design Session", "Analytics Deep Dive"
  ]
};

const eventDescriptions = {
  webinar: [
    "Série de webinars focados em tendências tecnológicas e melhores práticas do mercado.",
    "Evento online interativo com especialistas da indústria compartilhando insights valiosos.",
    "Sessão educativa ao vivo sobre temas relevantes para líderes de tecnologia.",
    "Apresentação exclusiva com cases de sucesso e estratégias inovadoras."
  ],
  summit: [
    "Evento presencial reunindo os principais líderes da indústria para networking e aprendizado.",
    "Conferência anual com palestras inspiradoras e oportunidades de networking.",
    "Encontro estratégico para discussão de tendências e oportunidades de negócio.",
    "Summit exclusivo para executivos e tomadores de decisão do setor."
  ],
  workshop: [
    "Sessão prática e interativa para desenvolvimento de habilidades específicas.",
    "Workshop hands-on com exercícios práticos e dinâmicas de grupo.",
    "Treinamento intensivo com foco em aplicação prática de conhecimentos.",
    "Oficina colaborativa para resolver desafios reais do mercado."
  ]
};

const locations = [
  "São Paulo - SP", "Rio de Janeiro - RJ", "Belo Horizonte - MG", "Curitiba - PR",
  "Porto Alegre - RS", "Florianópolis - SC", "Brasília - DF", "Salvador - BA",
  "Recife - PE", "Fortaleza - CE", "Online", "Híbrido", "Auditório Corporate Center",
  "Hotel Maksoud Plaza", "Centro de Convenções", "Campus Universitário"
];

const icpTargets = ["Enterprise", "Mid-Market", "SMB"];

// Generate realistic event dates
function generateEventDates() {
  const today = new Date();
  const eventDate = new Date(today);
  
  // Events can be from 6 months ago to 6 months in the future
  const daysOffset = Math.floor(Math.random() * 365) - 180;
  eventDate.setDate(eventDate.getDate() + daysOffset);
  
  const startDate = new Date(eventDate);
  // Events last 1-8 hours
  const durationHours = Math.floor(Math.random() * 8) + 1;
  const endDate = new Date(startDate);
  endDate.setHours(endDate.getHours() + durationHours);
  
  return { startDate, endDate };
}

// Generate event capacity based on type
function generateCapacity(type: string): number {
  switch (type) {
    case "webinar":
      return Math.floor(Math.random() * 400) + 100; // 100-500
    case "summit":
      return Math.floor(Math.random() * 300) + 200; // 200-500
    case "workshop":
      return Math.floor(Math.random() * 80) + 20;   // 20-100
    default:
      return 100;
  }
}

// Determine event status based on dates
function determineStatus(startDate: Date, endDate: Date): string {
  const now = new Date();
  
  if (endDate < now) {
    return "completed";
  } else if (startDate <= now && endDate >= now) {
    return "active";
  } else {
    // 20% of future events are still drafts
    return Math.random() < 0.2 ? "draft" : "active";
  }
}

// Generate events
export function generateEvents(): Event[] {
  const events: Event[] = [];
  
  // Generate 25 events distributed across types
  const typeDistribution = [
    { type: "webinar", count: 10 },
    { type: "summit", count: 8 },
    { type: "workshop", count: 7 }
  ];
  
  for (const { type, count } of typeDistribution) {
    const names = eventNames[type as keyof typeof eventNames];
    const descriptions = eventDescriptions[type as keyof typeof eventDescriptions];
    
    for (let i = 0; i < count; i++) {
      const name = names[Math.floor(Math.random() * names.length)];
      const description = descriptions[Math.floor(Math.random() * descriptions.length)];
      const { startDate, endDate } = generateEventDates();
      const capacity = generateCapacity(type);
      const targetIcp = icpTargets[Math.floor(Math.random() * icpTargets.length)];
      const location = locations[Math.floor(Math.random() * locations.length)];
      const status = determineStatus(startDate, endDate);
      
      // Creation date is before start date
      const createdAt = new Date(startDate);
      createdAt.setDate(createdAt.getDate() - Math.floor(Math.random() * 60) - 7); // 1-9 weeks before
      
      const event: Event = {
        id: randomUUID(),
        name,
        type,
        description,
        targetIcp,
        capacity,
        status,
        startDate,
        endDate,
        location,
        createdAt,
        updatedAt: new Date(createdAt.getTime() + Math.random() * (Date.now() - createdAt.getTime()))
      };
      
      events.push(event);
    }
  }
  
  // Sort by creation date (newest first)
  events.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  
  return events;
}

// Generate and export events
export const mockEvents = generateEvents();