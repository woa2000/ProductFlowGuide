import { type Contact, type ContactWithAccount } from "../../../shared/schema";
import { randomUUID } from "crypto";
import { mockAccounts } from "./generate-accounts";

// Brazilian names for realistic contacts
const firstNames = {
  male: [
    "João", "Carlos", "Pedro", "Luis", "Rafael", "Fernando", "Ricardo", "Roberto", 
    "Daniel", "Marcelo", "André", "Paulo", "Bruno", "Diego", "Thiago", "Gustavo",
    "Felipe", "Leonardo", "Gabriel", "Alexandre", "Rodrigo", "Mateus", "Lucas", "Victor"
  ],
  female: [
    "Ana", "Maria", "Carla", "Paula", "Fernanda", "Juliana", "Mariana", "Camila",
    "Priscila", "Daniela", "Renata", "Luciana", "Beatriz", "Gabriela", "Carolina",
    "Tatiana", "Vanessa", "Patrícia", "Cristina", "Amanda", "Isabela", "Larissa", "Natália", "Viviane"
  ]
};

const lastNames = [
  "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", "Pereira",
  "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Carvalho", "Almeida", "Lopes",
  "Soares", "Fernandes", "Vieira", "Barbosa", "Rocha", "Dias", "Monteiro", "Cardoso",
  "Ramos", "Nunes", "Teixeira", "Mendes", "Pinto", "Campos", "Moreira", "Araújo"
];

// Professional roles and departments
const roles = ["decisor", "influenciador"];
const departments = [
  "Tecnologia", "Marketing", "Vendas", "Produto", "RH", "Financeiro", 
  "Operações", "Jurídico", "Estratégia", "Inovação", "Design", "Dados"
];

const seniorities = [
  "Estagiário", "Analista Jr", "Analista", "Analista Sr", "Coordenador",
  "Supervisor", "Gerente", "Senior Manager", "Diretor", "VP", "C-Level"
];

// Generate realistic email based on name and company
function generateEmail(firstName: string, lastName: string, companyName: string): string {
  const domain = companyName.toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^a-z0-9]/g, '')
    .substring(0, 15);
  
  const emailFormats = [
    `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}.com.br`,
    `${firstName.toLowerCase()}${lastName.toLowerCase()}@${domain}.com.br`,
    `${firstName.toLowerCase().charAt(0)}${lastName.toLowerCase()}@${domain}.com.br`,
    `${firstName.toLowerCase()}@${domain}.com.br`
  ];
  
  return emailFormats[Math.floor(Math.random() * emailFormats.length)];
}

// Generate Brazilian phone number
function generatePhone(): string {
  const areaCodes = ["11", "21", "31", "41", "47", "48", "51", "61", "62", "71", "81", "85"];
  const areaCode = areaCodes[Math.floor(Math.random() * areaCodes.length)];
  const number = Math.floor(Math.random() * 900000000) + 100000000;
  return `(${areaCode}) 9${number.toString().substring(0, 4)}-${number.toString().substring(4)}`;
}

// Generate LinkedIn URL
function generateLinkedIn(firstName: string, lastName: string): string {
  const profile = `${firstName.toLowerCase()}-${lastName.toLowerCase()}-${Math.floor(Math.random() * 999)}`;
  return `https://linkedin.com/in/${profile}`;
}

// Generate LGPD consent data
function generateLGPDConsent() {
  const emailConsent = Math.random() > 0.15; // 85% have email consent
  const smsConsent = Math.random() > 0.55; // 45% have SMS consent
  const linkedinConsent = Math.random() > 0.30; // 70% have LinkedIn consent
  
  return {
    email: emailConsent,
    sms: smsConsent,
    linkedin: linkedinConsent,
    updatedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString()
  };
}

// Generate contacts for each account
export function generateContacts(): ContactWithAccount[] {
  const contacts: ContactWithAccount[] = [];
  
  mockAccounts.forEach(account => {
    // Each account gets 2-8 contacts based on size
    const contactCount = account.size === "Enterprise" ? 
      Math.floor(Math.random() * 5) + 4 : // 4-8 contacts
      account.size === "Mid-Market" ? 
      Math.floor(Math.random() * 4) + 3 : // 3-6 contacts
      Math.floor(Math.random() * 3) + 2;   // 2-4 contacts
    
    for (let i = 0; i < contactCount; i++) {
      // Random gender selection
      const ismale = Math.random() > 0.5;
      const firstName = ismale ? 
        firstNames.male[Math.floor(Math.random() * firstNames.male.length)] :
        firstNames.female[Math.floor(Math.random() * firstNames.female.length)];
      
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const fullName = `${firstName} ${lastName}`;
      
      // Role distribution: 30% decisores, 70% influenciadores
      const role = Math.random() < 0.3 ? "decisor" : "influenciador";
      
      // Department and seniority based on role
      const department = departments[Math.floor(Math.random() * departments.length)];
      const seniority = role === "decisor" ? 
        seniorities.slice(-5)[Math.floor(Math.random() * 5)] : // Senior roles for decisores
        seniorities[Math.floor(Math.random() * seniorities.length)];
      
      // Generate contact data
      const contact: ContactWithAccount = {
        id: randomUUID(),
        accountId: account.id,
        name: fullName,
        email: generateEmail(firstName, lastName, account.name),
        phone: Math.random() > 0.2 ? generatePhone() : null, // 80% have phone
        linkedin: Math.random() > 0.3 ? generateLinkedIn(firstName, lastName) : null, // 70% have LinkedIn
        role,
        department,
        seniority,
        isActive: Math.random() > 0.05, // 95% are active
        lgpdConsent: generateLGPDConsent(),
        createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        updatedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        account
      };
      
      contacts.push(contact);
    }
  });
  
  // Sort by creation date
  contacts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  
  return contacts;
}

// Generate and export contacts
export const mockContacts = generateContacts();