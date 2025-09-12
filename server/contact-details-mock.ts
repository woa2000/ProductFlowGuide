import { type ContactDetails, type ContactCareer, type ContactEducation, type ContactCurrentJob, type ContactSocialActivity, type ContactProfile } from "@shared/schema";
import { randomUUID } from "crypto";

// Mock data for detailed contact information
export const mockContactDetails: Map<string, Partial<ContactDetails>> = new Map();

// Helper function to generate realistic mock data
export function generateContactDetailsMock(contactId: string, contactName: string, accountName: string): Partial<ContactDetails> {
  const firstName = contactName.split(' ')[0];
  const lastName = contactName.split(' ').slice(-1)[0];
  
  // Generate career history
  const careerHistory: ContactCareer[] = [
    {
      company: accountName,
      position: "Senior Product Manager",
      startDate: "2022-03-01",
      endDate: null,
      description: "Lidero o desenvolvimento de produtos digitais com foco em experiência do usuário e crescimento de receita. Responsável por roadmap de produto e coordenação entre equipes de desenvolvimento e design.",
      isCurrentJob: true
    },
    {
      company: "TechStart Inc",
      position: "Product Manager",
      startDate: "2020-01-15",
      endDate: "2022-02-28",
      description: "Gerenciei produtos B2B com foco em automação de processos. Aumentei a satisfação do cliente em 35% e reduzi churn em 20%.",
      isCurrentJob: false
    },
    {
      company: "Consultoria Digital",
      position: "Business Analyst",
      startDate: "2018-06-01",
      endDate: "2019-12-31",
      description: "Análise de requisitos de negócio e especificação de soluções digitais para clientes enterprise. Participei de 15+ projetos de transformação digital.",
      isCurrentJob: false
    }
  ];

  // Generate education
  const education: ContactEducation[] = [
    {
      institution: "Universidade de São Paulo (USP)",
      degree: "MBA",
      field: "Gestão Estratégica de Negócios",
      startYear: "2019",
      endYear: "2021"
    },
    {
      institution: "Universidade Estadual de Campinas (UNICAMP)",
      degree: "Bacharelado",
      field: "Engenharia de Computação",
      startYear: "2014",
      endYear: "2018"
    }
  ];

  // Generate current job info
  const currentJob: ContactCurrentJob = {
    timeInCurrentRole: "2 anos e 6 meses",
    timeInCompany: "2 anos e 6 meses",
    department: "Produto",
    teamSize: 8
  };

  // Generate social activity
  const socialActivity: ContactSocialActivity = {
    linkedin: [
      {
        type: "post",
        content: "Excited to announce our new AI-powered features! The future of product management is here. 🚀 #ProductManagement #AI #Innovation",
        date: "2024-09-10T14:30:00Z",
        engagement: { likes: 89, comments: 12, shares: 6 },
        url: "https://linkedin.com/posts/activity-12345"
      },
      {
        type: "article",
        content: "5 Trends Shaping the Future of B2B Product Management - In this article, I explore the key trends that every product manager should be aware of...",
        date: "2024-09-05T09:15:00Z",
        engagement: { likes: 156, comments: 23, shares: 34 },
        url: "https://linkedin.com/pulse/article-67890"
      },
      {
        type: "post",
        content: "Great networking event yesterday! Met amazing product leaders from different industries. Always learning from the community 💡 #Networking #ProductCommunity",
        date: "2024-09-02T16:45:00Z",
        engagement: { likes: 45, comments: 8, shares: 2 }
      },
      {
        type: "comment",
        content: "Completely agree! The key is balancing user needs with business objectives. Thanks for sharing your insights.",
        date: "2024-08-28T11:20:00Z",
        engagement: { likes: 23, comments: 3 }
      }
    ],
    instagram: [
      {
        type: "post",
        content: "Coffee and product roadmaps ☕️ Perfect Saturday morning! #ProductLife #Weekend",
        date: "2024-09-07T10:30:00Z",
        engagement: { likes: 67, comments: 5 }
      },
      {
        type: "story",
        content: "At the Tech Conference 2024! Amazing speakers today 🎯",
        date: "2024-09-01T15:00:00Z",
        engagement: { likes: 34, comments: 2 }
      }
    ]
  };

  // Generate profile
  const profile: ContactProfile = {
    bio: "Senior Product Manager passionate about building products that solve real problems. 5+ years experience in B2B SaaS, with expertise in user research, data analysis, and agile methodologies. Always eager to learn and share knowledge with the product community.",
    skills: ["Product Management", "User Research", "Data Analysis", "Agile/Scrum", "SQL", "Figma", "Product Strategy", "A/B Testing", "Customer Development"],
    languages: ["Português (Nativo)", "Inglês (Fluente)", "Espanhol (Básico)"],
    location: "São Paulo, SP - Brasil",
    profilePicture: `/images/contacts/${firstName.toLowerCase()}.jpg`
  };

  return {
    careerHistory,
    education,
    currentJob,
    socialActivity,
    profile
  };
}

// Seed mock data for existing contacts
export function seedContactDetailsMocks() {
  // João Silva - Tech Corp Brasil
  mockContactDetails.set("joao-silva-tech-corp", generateContactDetailsMock(
    "joao-silva-tech-corp", 
    "João Silva", 
    "Tech Corp Brasil"
  ));

  // Marina Santos - Tech Corp Brasil  
  const marinaMock = generateContactDetailsMock("marina-santos-tech-corp", "Marina Santos", "Tech Corp Brasil");
  // Customize Marina's data
  if (marinaMock.careerHistory) {
    marinaMock.careerHistory[0] = {
      company: "Tech Corp Brasil",
      position: "VP of Technology",
      startDate: "2023-01-15",
      endDate: null,
      description: "Liderança estratégica da área de tecnologia, definindo arquitetura e roadmap técnico. Responsável por equipe de 50+ desenvolvedores e implementação de práticas DevOps.",
      isCurrentJob: true
    };
  }
  if (marinaMock.currentJob) {
    marinaMock.currentJob = {
      timeInCurrentRole: "1 ano e 8 meses",
      timeInCompany: "3 anos e 2 meses",
      department: "Tecnologia",
      teamSize: 52
    };
  }
  if (marinaMock.profile) {
    marinaMock.profile.skills = ["Leadership", "Software Architecture", "DevOps", "Team Management", "Strategic Planning", "Cloud Computing", "Microservices", "AI/ML Implementation"];
    marinaMock.profile.bio = "VP of Technology with 10+ years leading high-performance engineering teams. Passionate about scalable architectures and emerging technologies. Focused on building products that transform businesses through technology.";
  }
  mockContactDetails.set("marina-santos-tech-corp", marinaMock);

  // Carlos Lima - Inovare Ltd
  const carlosMock = generateContactDetailsMock("carlos-lima-inovare", "Carlos Lima", "Inovare Ltd");
  // Customize Carlos's data
  if (carlosMock.careerHistory) {
    carlosMock.careerHistory[0] = {
      company: "Inovare Ltd",
      position: "Marketing Director",
      startDate: "2021-08-01",
      endDate: null,
      description: "Direção estratégica de marketing digital e brand management. Implementei estratégias de growth marketing que resultaram em 150% de aumento em leads qualificados.",
      isCurrentJob: true
    };
  }
  if (carlosMock.currentJob) {
    carlosMock.currentJob = {
      timeInCurrentRole: "3 anos e 1 mês",
      timeInCompany: "3 anos e 1 mês",
      department: "Marketing",
      teamSize: 12
    };
  }
  if (carlosMock.profile) {
    carlosMock.profile.skills = ["Digital Marketing", "Growth Hacking", "Brand Management", "Content Strategy", "Marketing Analytics", "Lead Generation", "Social Media Marketing", "Performance Marketing"];
    carlosMock.profile.bio = "Marketing Director specializing in growth strategies for B2B companies. Expert in digital marketing, lead generation, and brand building. Love connecting with marketing professionals and sharing growth insights.";
  }
  if (carlosMock.socialActivity?.linkedin) {
    carlosMock.socialActivity.linkedin = [
      {
        type: "post",
        content: "Just achieved 150% increase in qualified leads this quarter! 📈 The key was implementing a data-driven approach to content marketing. #GrowthMarketing #B2BMarketing",
        date: "2024-09-11T13:20:00Z",
        engagement: { likes: 142, comments: 18, shares: 12 }
      },
      {
        type: "article",
        content: "The Ultimate Guide to B2B Lead Generation in 2024 - Sharing my top strategies that generated 500+ qualified leads...",
        date: "2024-09-03T08:45:00Z",
        engagement: { likes: 234, comments: 31, shares: 45 }
      },
      {
        type: "post",
        content: "Marketing automation isn't just about tools - it's about creating meaningful customer journeys. What's your biggest automation challenge? 🤔",
        date: "2024-08-30T16:10:00Z",
        engagement: { likes: 78, comments: 24, shares: 5 }
      }
    ];
  }
  mockContactDetails.set("carlos-lima-inovare", carlosMock);

  // Add more realistic contacts
  const additionalContacts = [
    {
      id: "ana-costa-techcorp",
      name: "Ana Costa",
      company: "Tech Corp Brasil",
      position: "UX Design Lead",
      department: "Design",
      teamSize: 6,
      timeInRole: "1 ano e 4 meses",
      timeInCompany: "2 anos e 8 meses"
    },
    {
      id: "pedro-oliveira-inovare", 
      name: "Pedro Oliveira",
      company: "Inovare Ltd",
      position: "Sales Manager",
      department: "Vendas",
      teamSize: 15,
      timeInRole: "2 anos e 3 meses",
      timeInCompany: "4 anos e 1 mês"
    }
  ];

  additionalContacts.forEach(contact => {
    const mock = generateContactDetailsMock(contact.id, contact.name, contact.company);
    
    // Customize based on role
    if (mock.careerHistory) {
      mock.careerHistory[0] = {
        company: contact.company,
        position: contact.position,
        startDate: "2023-05-15",
        endDate: null,
        description: `${contact.position} with focus on team leadership and strategic planning.`,
        isCurrentJob: true
      };
    }
    
    if (mock.currentJob) {
      mock.currentJob = {
        timeInCurrentRole: contact.timeInRole,
        timeInCompany: contact.timeInCompany,
        department: contact.department,
        teamSize: contact.teamSize
      };
    }

    mockContactDetails.set(contact.id, mock);
  });
}

// Initialize mock data
seedContactDetailsMocks();

// Function to get contact details by ID
export function getContactDetailsMock(contactId: string): Partial<ContactDetails> | undefined {
  // Try to find by exact ID first
  let details = mockContactDetails.get(contactId);
  
  if (!details) {
    // Try to generate dynamic data based on contact name pattern
    // This is a fallback for contacts that don't have explicit mock data
    details = generateContactDetailsMock(contactId, "Professional User", "Sample Company");
  }
  
  return details;
}