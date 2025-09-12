import { randomUUID } from 'crypto';

class SignalSimulator {
  constructor(storage) {
    this.storage = storage;
    this.isRunning = false;
    this.intervalId = null;
    this.stats = {
      totalGenerated: 0,
      startedAt: null,
      lastGenerated: null
    };
  }

  generateRandomSignal() {
    const signalTypes = [
      { type: 'funding', weight: 10, templates: [
        'recebeu investimento de R$ {amount} milhões',
        'captou Série {series} de R$ {amount} milhões',
        'fechou rodada de investimento no valor de R$ {amount}M'
      ]},
      { type: 'hiring', weight: 25, templates: [
        'está contratando para {position}',
        'abriu vagas para {position} na área de {department}',
        'expandindo time com {count} novas vagas em {department}'
      ]},
      { type: 'news', weight: 20, templates: [
        'foi destaque na mídia: {headline}',
        'anunciou nova parceria estratégica',
        'lançou novo produto no mercado'
      ]},
      { type: 'expansion', weight: 15, templates: [
        'abriu nova filial em {location}',
        'expandiu operações para {location}',
        'inaugurou escritório em {region}'
      ]},
      { type: 'achievement', weight: 15, templates: [
        'ganhou prêmio de {award}',
        'foi reconhecida como {recognition}',
        'certificada em {certification}'
      ]},
      { type: 'promotion', weight: 15, templates: [
        '{name} foi promovido(a) a {newRole}',
        'nova liderança: {name} assume {position}',
        '{name} agora é {title} na empresa'
      ]}
    ];

    // Select signal type based on weights
    const totalWeight = signalTypes.reduce((sum, type) => sum + type.weight, 0);
    let random = Math.random() * totalWeight;
    let selectedType = signalTypes[0];
    
    for (const type of signalTypes) {
      random -= type.weight;
      if (random <= 0) {
        selectedType = type;
        break;
      }
    }

    // Get random template
    const template = selectedType.templates[Math.floor(Math.random() * selectedType.templates.length)];
    
    // Generate description with random values
    let description = template;
    description = description.replace('{amount}', (Math.random() * 50 + 5).toFixed(1));
    description = description.replace('{series}', ['A', 'B', 'C', 'Seed'][Math.floor(Math.random() * 4)]);
    description = description.replace('{position}', ['Desenvolvedor Senior', 'Product Manager', 'Data Scientist', 'UX Designer', 'DevOps Engineer'][Math.floor(Math.random() * 5)]);
    description = description.replace('{department}', ['TI', 'Produto', 'Marketing', 'Vendas', 'RH'][Math.floor(Math.random() * 5)]);
    description = description.replace('{count}', Math.floor(Math.random() * 10) + 1);
    description = description.replace('{location}', ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Porto Alegre', 'Recife'][Math.floor(Math.random() * 5)]);
    description = description.replace('{region}', ['Sul', 'Nordeste', 'Centro-Oeste', 'Norte'][Math.floor(Math.random() * 4)]);
    description = description.replace('{award}', ['Inovação', 'Sustentabilidade', 'Melhor Empresa', 'Excelência'][Math.floor(Math.random() * 4)]);
    description = description.replace('{recognition}', ['Top 100 Startups', 'Empresa do Ano', 'Líder do Setor'][Math.floor(Math.random() * 3)]);
    description = description.replace('{certification}', ['ISO 9001', 'ISO 27001', 'LGPD Compliance'][Math.floor(Math.random() * 3)]);
    description = description.replace('{headline}', ['Nova estratégia de mercado', 'Expansão internacional', 'Produto revolucionário'][Math.floor(Math.random() * 3)]);
    description = description.replace('{name}', ['Ana Silva', 'Carlos Santos', 'Marina Lima', 'Pedro Costa', 'Julia Oliveira'][Math.floor(Math.random() * 5)]);
    description = description.replace('{newRole}', ['Diretor', 'VP', 'Gerente Senior', 'Lead'][Math.floor(Math.random() * 4)]);
    description = description.replace('{position}', ['CTO', 'Head of Product', 'Diretor de Vendas'][Math.floor(Math.random() * 3)]);
    description = description.replace('{title}', ['Head', 'Director', 'VP', 'Senior Manager'][Math.floor(Math.random() * 4)]);

    // Get random account and contact
    const accounts = Array.from(this.storage.accounts.values());
    const contacts = Array.from(this.storage.contacts.values());
    
    const account = accounts[Math.floor(Math.random() * accounts.length)];
    const accountContacts = contacts.filter(c => c.accountId === account.id);
    const contact = accountContacts.length > 0 ? 
      accountContacts[Math.floor(Math.random() * accountContacts.length)] : null;

    const priorities = ['low', 'medium', 'high'];
    const sources = ['LinkedIn', 'Google Alerts', 'CRM', 'Website', 'News API'];

    return {
      contactId: contact?.id || null,
      accountId: account.id,
      type: selectedType.type,
      description: `${account.name} ${description}`,
      source: sources[Math.floor(Math.random() * sources.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      isProcessed: false,
      metadata: {
        simulationGenerated: true,
        generatedAt: new Date().toISOString()
      }
    };
  }

  async generateSignal() {
    try {
      const signalData = this.generateRandomSignal();
      const signal = await this.storage.createSignal(signalData);
      
      this.stats.totalGenerated++;
      this.stats.lastGenerated = new Date();
      
      return signal;
    } catch (error) {
      console.error('Error generating signal:', error);
      throw error;
    }
  }

  start(intervalSeconds = 10) {
    if (this.isRunning) {
      return { success: false, message: 'Simulação já está rodando' };
    }

    this.isRunning = true;
    this.stats.startedAt = new Date();
    
    // Generate first signal immediately
    this.generateSignal().catch(console.error);
    
    // Then generate signals at intervals
    this.intervalId = setInterval(() => {
      this.generateSignal().catch(console.error);
    }, intervalSeconds * 1000);

    return { 
      success: true, 
      message: `Simulação iniciada. Gerando sinais a cada ${intervalSeconds} segundos.` 
    };
  }

  stop() {
    if (!this.isRunning) {
      return { success: false, message: 'Simulação não está rodando' };
    }

    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    return { success: true, message: 'Simulação parada.' };
  }

  getStatus() {
    return {
      isRunning: this.isRunning,
      stats: this.stats
    };
  }
}

export { SignalSimulator };