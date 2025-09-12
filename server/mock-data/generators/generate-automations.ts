import { type Template, type AutomationSequence } from "../../../shared/schema";
import { randomUUID } from "crypto";

// Email templates
const emailTemplates = [
  {
    name: "Convite para Evento - Tech Summit",
    subject: "🚀 Você está convidado para o {{evento}}",
    content: `Olá {{nome}},

Temos o prazer de convidá-lo para participar do {{evento}}, um evento exclusivo para líderes de tecnologia como você.

📅 Data: {{data}}
🏢 Local: {{local}}
👥 Público: Exclusivo para {{icp}}

Durante o evento, você terá a oportunidade de:
• Conhecer as últimas tendências em tecnologia
• Fazer networking com outros líderes do setor
• Participar de workshops práticos
• Ouvir cases de sucesso de empresas como {{empresa}}

Para confirmar sua presença, basta clicar no link abaixo:
{{link_confirmacao}}

Esperamos vê-lo lá!

Atenciosamente,
Equipe de Eventos`
  },
  {
    name: "Follow-up Pós-Evento",
    subject: "Obrigado por participar do {{evento}}! 🎉",
    content: `Olá {{nome}},

Foi um prazer tê-lo conosco no {{evento}}! Esperamos que você tenha aproveitado as apresentações e o networking.

📋 Resumo do que foi abordado:
• Tendências de mercado para 2024
• Cases de sucesso em transformação digital
• Oportunidades de inovação no setor

📁 Materiais do evento:
Disponibilizamos todos os slides e materiais complementares em: {{link_materiais}}

🤝 Próximos passos:
Nossa equipe entrará em contato em breve para discutir como podemos ajudar {{empresa}} em seus projetos de inovação.

Ficou com alguma dúvida? Responda este email que teremos prazer em ajudar.

Atenciosamente,
{{nome_organizador}}`
  },
  {
    name: "Prospecção Inicial - Tecnologia",
    subject: "{{nome}}, como a {{empresa}} está lidando com transformação digital?",
    content: `Olá {{nome}},

Meu nome é {{nome_remetente}} e trabalho com empresas do setor de {{setor}} para acelerar seus processos de transformação digital.

Acompanhei alguns movimentos da {{empresa}} e fiquei impressionado com {{contexto_especifico}}.

Recentemente, ajudamos empresas similares à {{empresa}} a:
• Reduzir custos operacionais em até 30%
• Acelerar time-to-market de novos produtos
• Melhorar a experiência do cliente através de tecnologia

Gostaria de agendar uma conversa rápida de 15 minutos para entender melhor os desafios da {{empresa}} e compartilhar algumas insights relevantes?

{{link_agendamento}}

Atenciosamente,
{{nome_remetente}}`
  },
  {
    name: "Sequência de Nutrição - Conteúdo Educativo",
    subject: "{{nome}}, 5 tendências que vão impactar {{setor}} em 2024",
    content: `Olá {{nome}},

Como líder de {{departamento}} na {{empresa}}, você certamente está sempre atento às tendências que podem impactar seu setor.

Preparamos um material exclusivo com as 5 principais tendências que vão transformar o {{setor}} nos próximos meses:

1. 🤖 Inteligência Artificial Aplicada
2. ☁️ Cloud Computing e Edge Computing
3. 🔒 Cibersegurança Zero Trust
4. 📊 Data Analytics em Tempo Real
5. 🌐 Experiência do Cliente Digital

📖 Baixe o whitepaper completo: {{link_conteudo}}

Este material foi desenvolvido com base em nossa experiência ajudando empresas como {{exemplo_cliente}} a se prepararem para essas transformações.

Vale a leitura!

{{nome_remetente}}`
  }
];

// SMS templates
const smsTemplates = [
  {
    name: "Lembrete de Evento - 24h",
    content: "🎯 {{nome}}, lembrete: {{evento}} acontece amanhã às {{hora}}! Confirmado sua presença? Link: {{link}}"
  },
  {
    name: "Convite Evento Urgente",
    content: "{{nome}}, ainda há vagas para o {{evento}} da próxima semana. Inscreva-se: {{link}} - Vagas limitadas!"
  },
  {
    name: "Follow-up Rápido",
    content: "Olá {{nome}}! Gostou do nosso conteúdo sobre {{topico}}? Que tal uma conversa rápida sobre como aplicar na {{empresa}}? {{link}}"
  }
];

// LinkedIn templates
const linkedinTemplates = [
  {
    name: "Conexão Personalizada",
    content: "Olá {{nome}}! Vi que você trabalha na {{empresa}} como {{cargo}}. Tenho acompanhado o crescimento da empresa e gostaria de trocar algumas ideias sobre {{topico_relevante}}. Vamos nos conectar?"
  },
  {
    name: "Parabéns por Conquista",
    content: "Parabéns pela {{conquista}}, {{nome}}! 🎉 Acompanhei a notícia sobre {{contexto}} na {{empresa}} e fiquei impressionado. Sucesso para vocês nessa nova jornada!"
  },
  {
    name: "Compartilhamento de Conteúdo",
    content: "{{nome}}, vi que você tem interesse em {{area_interesse}}. Acabei de publicar um artigo sobre {{topico}} que pode ser relevante para os desafios da {{empresa}}. Dá uma olhada quando tiver um tempo!"
  }
];

// Generate templates
export function generateTemplates(): Template[] {
  const templates: Template[] = [];
  
  // Add email templates
  emailTemplates.forEach(template => {
    const variables = template.content.match(/\{\{(\w+)\}\}/g)?.map(match => match.replace(/\{\{|\}\}/g, '')) || [];
    if (template.subject) {
      const subjectVars = template.subject.match(/\{\{(\w+)\}\}/g)?.map(match => match.replace(/\{\{|\}\}/g, '')) || [];
      variables.push(...subjectVars);
    }
    
    templates.push({
      id: randomUUID(),
      name: template.name,
      type: "email",
      subject: template.subject,
      content: template.content,
      variables: Array.from(new Set(variables)), // Remove duplicates
      isActive: true,
      createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      updatedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
    });
  });
  
  // Add SMS templates
  smsTemplates.forEach(template => {
    const variables = template.content.match(/\{\{(\w+)\}\}/g)?.map(match => match.replace(/\{\{|\}\}/g, '')) || [];
    
    templates.push({
      id: randomUUID(),
      name: template.name,
      type: "sms",
      subject: null,
      content: template.content,
      variables: Array.from(new Set(variables)),
      isActive: true,
      createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      updatedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
    });
  });
  
  // Add LinkedIn templates
  linkedinTemplates.forEach(template => {
    const variables = template.content.match(/\{\{(\w+)\}\}/g)?.map(match => match.replace(/\{\{|\}\}/g, '')) || [];
    
    templates.push({
      id: randomUUID(),
      name: template.name,
      type: "linkedin",
      subject: null,
      content: template.content,
      variables: Array.from(new Set(variables)),
      isActive: true,
      createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      updatedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
    });
  });
  
  return templates;
}

// Generate automation sequences
export function generateAutomationSequences(templates: Template[]): AutomationSequence[] {
  const sequences: AutomationSequence[] = [];
  
  const sequenceConfigs = [
    {
      name: "Sequência de Eventos - Convite e Follow-up",
      description: "Automação completa para convites de eventos: convite inicial, lembrete e follow-up pós-evento",
      trigger: "event",
      steps: [
        { type: "email", delay: 0 },
        { type: "email", delay: 24 },
        { type: "sms", delay: 48 },
        { type: "email", delay: 168 }
      ]
    },
    {
      name: "Nutrição de Leads - Conteúdo Educativo",
      description: "Sequência de nutrição com conteúdo relevante para qualificação de leads",
      trigger: "signal_type",
      steps: [
        { type: "email", delay: 0 },
        { type: "email", delay: 72 },
        { type: "linkedin", delay: 120 },
        { type: "email", delay: 240 }
      ]
    },
    {
      name: "Prospecção Ativa - Decisores",
      description: "Sequência personalizada para alcançar decisores-chave em contas prioritárias",
      trigger: "manual",
      steps: [
        { type: "linkedin", delay: 0 },
        { type: "email", delay: 48 },
        { type: "email", delay: 120 }
      ]
    },
    {
      name: "Re-engajamento - Contatos Inativos",
      description: "Sequência para reativar contatos que não interagem há tempo",
      trigger: "manual",
      steps: [
        { type: "email", delay: 0 },
        { type: "wait", delay: 168 },
        { type: "sms", delay: 168 },
        { type: "linkedin", delay: 240 }
      ]
    },
    {
      name: "Onboarding Pós-Evento",
      description: "Sequência de onboarding para novos contatos adquiridos em eventos",
      trigger: "event",
      steps: [
        { type: "email", delay: 2 },
        { type: "email", delay: 72 },
        { type: "email", delay: 168 }
      ]
    }
  ];
  
  sequenceConfigs.forEach(config => {
    const emailTemplates = templates.filter(t => t.type === "email");
    const smsTemplates = templates.filter(t => t.type === "sms");
    const linkedinTemplates = templates.filter(t => t.type === "linkedin");
    
    const steps = config.steps.map((step, index) => {
      let templateId = undefined;
      
      if (step.type === "email" && emailTemplates.length > 0) {
        templateId = emailTemplates[index % emailTemplates.length].id;
      } else if (step.type === "sms" && smsTemplates.length > 0) {
        templateId = smsTemplates[index % smsTemplates.length].id;
      } else if (step.type === "linkedin" && linkedinTemplates.length > 0) {
        templateId = linkedinTemplates[index % linkedinTemplates.length].id;
      }
      
      return {
        id: randomUUID(),
        type: step.type as 'email' | 'sms' | 'linkedin' | 'wait',
        templateId,
        delay: step.delay,
        conditions: {}
      };
    });
    
    sequences.push({
      id: randomUUID(),
      name: config.name,
      description: config.description,
      trigger: config.trigger,
      steps,
      isActive: Math.random() > 0.2, // 80% are active
      createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      updatedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
    });
  });
  
  return sequences;
}

// Generate and export templates and sequences
export const mockTemplates = generateTemplates();
export const mockAutomationSequences = generateAutomationSequences(mockTemplates);

/**
 * Generate all automation data (templates + sequences)
 */
export function generateAutomations() {
  const templates = generateTemplates();
  const sequences = generateAutomationSequences(templates);
  
  return {
    templates,
    sequences
  };
}