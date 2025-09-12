import { type Account } from "../../../shared/schema";
import { randomUUID } from "crypto";

// Brazilian company data for realistic mock generation
const companySectors = [
  "Tecnologia", "Financeiro", "Saúde", "Educação", "Varejo", "Indústria",
  "Logística", "Energia", "Telecomunicações", "Agronegócio", "Consultoria",
  "Construção", "Alimentício", "Farmacêutico", "Automotivo"
];

const companyNames = [
  // Tecnologia
  "TechCorp Brasil", "Inovare Sistemas", "CodeBridge Solutions", "DataFlow Analytics",
  "CloudFirst Technologies", "DevMaster Ltda", "TechnoVision Corp", "DigitalWave SA",
  "SmartCode Brasil", "InnoTech Solutions", "CyberDyne Systems", "AlgoRitmo Tech",
  
  // Financeiro
  "FinanceCore SA", "CreditMax Brasil", "InvestSmart Ltda", "BankTech Solutions",
  "PayFlow Sistemas", "RiskManager Corp", "CapitalFlow SA", "SecureBank Tech",
  "FinTech Innovations", "WealthBuilder SA", "MoneyWise Solutions", "CashFlow Pro",
  
  // Saúde
  "MedTech Brasil", "HealthCare Solutions", "VitalSigns Corp", "ClinicalFlow SA",
  "BioMed Innovations", "PharmaTech Ltda", "LifeScience Corp", "MedConnect SA",
  "HealthSmart Systems", "CarePlus Technologies", "BioInnovate Ltda", "MedFlow SA",
  
  // Educação
  "EduTech Brasil", "LearningSoft SA", "SmartEducation Corp", "TeachFlow Systems",
  "AcademicTech Ltda", "EduInnovate SA", "ClassroomTech Corp", "StudyFlow Brasil",
  
  // Varejo
  "RetailTech SA", "ShopFlow Systems", "CommerceTech Brasil", "SalesForce Ltda",
  "MarketPlace Corp", "RetailInnovate SA", "StoreFlow Technologies", "ShopSmart SA",
  
  // Indústria
  "IndustrialTech SA", "ManufacturePro Ltda", "FactoryFlow Corp", "Production Systems SA"
];

// Generate realistic CNPJ (Brazilian tax ID)
function generateCNPJ(): string {
  const n = () => Math.floor(Math.random() * 9);
  return `${n()}${n()}.${n()}${n()}${n()}.${n()}${n()}${n()}/${n()}${n()}${n()}${n()}-${n()}${n()}`;
}

// Generate company description based on sector
function generateDescription(name: string, sector: string): string {
  const descriptions = {
    "Tecnologia": `${name} é uma empresa líder em soluções tecnológicas, especializada em desenvolvimento de software, cloud computing e transformação digital. Com foco em inovação e qualidade, atendemos clientes de diversos segmentos.`,
    "Financeiro": `${name} oferece soluções financeiras inovadoras, incluindo sistemas de pagamento, gestão de risco e análise de crédito. Nossa missão é democratizar o acesso a serviços financeiros através da tecnologia.`,
    "Saúde": `${name} desenvolve tecnologias para o setor de saúde, focando em telemedicina, prontuário eletrônico e gestão hospitalar. Nosso objetivo é melhorar a qualidade do atendimento médico através da inovação.`,
    "Educação": `${name} é especializada em tecnologia educacional, oferecendo plataformas de ensino à distância, gestão acadêmica e ferramentas de aprendizagem adaptativa para instituições de ensino.`,
    "Varejo": `${name} fornece soluções para o varejo, incluindo sistemas de gestão, e-commerce, análise de dados e experiência do cliente. Ajudamos empresas a se transformarem digitalmente.`,
    "Indústria": `${name} oferece soluções de automação industrial, IoT e indústria 4.0. Nossos produtos ajudam empresas a otimizar processos produtivos e aumentar a eficiência operacional.`
  };
  
  return descriptions[sector as keyof typeof descriptions] || 
    `${name} é uma empresa consolidada no mercado brasileiro, oferecendo soluções inovadoras no setor de ${sector.toLowerCase()}. Com anos de experiência, atendemos clientes em todo o território nacional.`;
}

// Generate website URL
function generateWebsite(name: string): string {
  const cleanName = name.toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^a-z0-9]/g, '')
    .substring(0, 15);
  return `https://www.${cleanName}.com.br`;
}

// Generate accounts with realistic distribution
export function generateAccounts(): Account[] {
  const accounts: Account[] = [];
  
  // ICP distribution: 40% alto, 35% medio, 25% baixo
  const icpDistribution = [
    { icp: "alto", count: 20 },
    { icp: "medio", count: 18 },
    { icp: "baixo", count: 12 }
  ];
  
  // Status distribution
  const statusOptions = ["active", "prospect", "inactive"];
  const statusWeights = [0.7, 0.25, 0.05]; // 70% active, 25% prospect, 5% inactive
  
  // Potential distribution
  const potentialOptions = ["A", "B", "C"];
  const potentialWeights = [0.3, 0.5, 0.2]; // 30% A, 50% B, 20% C
  
  let nameIndex = 0;
  
  for (const { icp, count } of icpDistribution) {
    for (let i = 0; i < count; i++) {
      const name = companyNames[nameIndex % companyNames.length];
      const sector = companySectors[Math.floor(Math.random() * companySectors.length)];
      
      // Weighted random selection for status
      const statusRand = Math.random();
      let statusIndex = 0;
      let cumWeight = 0;
      for (let j = 0; j < statusWeights.length; j++) {
        cumWeight += statusWeights[j];
        if (statusRand <= cumWeight) {
          statusIndex = j;
          break;
        }
      }
      
      // Weighted random selection for potential
      const potentialRand = Math.random();
      let potentialIndex = 0;
      cumWeight = 0;
      for (let j = 0; j < potentialWeights.length; j++) {
        cumWeight += potentialWeights[j];
        if (potentialRand <= cumWeight) {
          potentialIndex = j;
          break;
        }
      }
      
      // Determine company size based on ICP
      const sizeMap: Record<string, "Startup" | "SMB" | "Mid-Market" | "Enterprise"> = {
        "alto": Math.random() < 0.7 ? "Enterprise" : "Mid-Market",
        "medio": Math.random() < 0.6 ? "Mid-Market" : "SMB", 
        "baixo": Math.random() < 0.5 ? "SMB" : "Startup"
      };
      
      const companySize = sizeMap[icp];
      
      const account: Account = {
        id: randomUUID(),
        name,
        cnpj: generateCNPJ(),
        sector,
        size: companySize,
        icp: icp as "alto" | "medio" | "baixo",
        potential: potentialOptions[potentialIndex],
        status: statusOptions[statusIndex],
        description: generateDescription(name, sector),
        website: generateWebsite(name),
        createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        updatedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
      };
      
      accounts.push(account);
      nameIndex++;
    }
  }
  
  // Sort by creation date
  accounts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  
  return accounts;
}

// Generate and export accounts
export const mockAccounts = generateAccounts();