# 🎭 Sistema de Dados Mockados - ProductFlowGuide

Este sistema de dados mockados foi criado para demonstrar o conteúdo completo da plataforma ProductFlowGuide. Ele gera dados realistas e brasileiros para todas as entidades do sistema.

## 📁 Estrutura dos Arquivos

```
server/mock-data/
├── generators/           # Geradores específicos para cada entidade
│   ├── generate-accounts.ts      # Contas (50 empresas brasileiras)
│   ├── generate-contacts.ts      # Contatos (200+ pessoas)
│   ├── generate-signals.ts       # Sinais (500+ movimentações)
│   ├── generate-events.ts        # Eventos (25 eventos)
│   └── generate-automations.ts   # Templates e sequências
├── index.ts              # Orquestrador principal
├── integration.ts        # Integração com storage
└── test-generation.ts    # Script de teste
```

## 🎯 Dados Gerados

### 🏢 Contas (50 empresas)
- **Distribuição ICP**: 20 alto, 18 médio, 12 baixo
- **Setores**: Fintech, HealthTech, EdTech, Agritech, etc.
- **Dados**: CNPJ válidos, websites, descrições
- **Status**: Ativo, prospect, inativo

### 👥 Contatos (200+ pessoas)
- **Nomes brasileiros** reais e representativos
- **Cargos**: Decisores e influenciadores
- **LGPD**: Consentimentos realistas
- **Contato**: Emails e telefones brasileiros

### 📡 Sinais (500+ movimentações)
- **Tipos**: Contratações, promoções, mudanças, saídas
- **Prioridades**: Alta, média, baixa
- **Metadados**: Fontes e contexto dos sinais

### 🎯 Eventos (25 eventos)
- **Tipos**: Webinars, summits, workshops
- **Datas**: Passado, presente e futuro
- **Status**: Ativo, rascunho, concluído
- **Capacidade**: Baseada no tipo de evento

### 🤖 Automações
- **10 Templates**: Email, SMS, LinkedIn
- **5 Sequências**: Fluxos completos de nurturing
- **Variáveis**: Personalização dinâmica

## 🚀 Como Usar

### 1. Gerar Dados Diretamente

```typescript
import { generateAllMockData, getMockDataStats } from "./server/mock-data";

// Gerar todos os dados
const mockData = generateAllMockData();

// Obter estatísticas
const stats = getMockDataStats(mockData);
console.log(stats);
```

### 2. Integrar com Storage

```typescript
import { initializeMockDataIfEmpty } from "./server/mock-data/integration";
import { storage } from "./server/storage";

// Inicializar apenas se não houver dados
await initializeMockDataIfEmpty(storage);
```

### 3. Forçar Inicialização

```typescript
import { initializeMockData } from "./server/mock-data/integration";

// Sempre inicializar (substitui dados existentes)
await initializeMockData(storage);
```

## 🧪 Testando

Execute o script de teste para verificar se tudo está funcionando:

```bash
npx tsx server/mock-data/test-generation.ts
```

## 🎯 Casos de Uso

### 1. **Demo da Plataforma**
- Dados realistas para demonstrações
- Cenários brasileiros autênticos
- Diversidade de casos de uso

### 2. **Desenvolvimento Local**
- Environment de desenvolvimento populado
- Testes de interface com dados reais
- Validação de funcionalidades

### 3. **QA e Staging**
- Dados consistentes para testes
- Cenários de automação predefinidos
- Validação de fluxos completos

## 📊 Estatísticas dos Dados

- **50 Contas** com distribuição ICP realista
- **200+ Contatos** com dados brasileiros
- **500+ Sinais** de movimentação profissional
- **25 Eventos** com cronograma diversificado
- **10 Templates** de comunicação
- **5 Sequências** de automação

## 🔄 Personalização

### Ajustar Volumes
Edite as constantes nos geradores:

```typescript
// Em generate-accounts.ts
const icpDistribution = [
  { icp: "alto", count: 30 },    // Aumentar contas ICP alto
  { icp: "medio", count: 15 },   // Reduzir médio
  { icp: "baixo", count: 5 }     // Reduzir baixo
];
```

### Adicionar Setores
```typescript
// Em generate-accounts.ts
const companySectors = [
  "Fintech",
  "HealthTech", 
  "EdTech",
  "Novo Setor"  // Adicionar aqui
];
```

### Personalizar Templates
Edite os arrays de templates em `generate-automations.ts`

## 🌟 Funcionalidades Especiais

### 🇧🇷 Dados Brasileiros
- Nomes e sobrenomes brasileiros
- CNPJs válidos matematicamente
- Telefones com DDD corretos
- Emails com domínios brasileiros

### 🎯 Relacionamentos Consistentes
- Contatos vinculados às contas corretas
- Sinais ligados aos contatos apropriados
- Hierarquia de dados mantida

### 📈 Distribuições Realistas
- ICPs baseados no mercado brasileiro
- Cargos com proporções reais
- Status e prioridades equilibrados

### 🔧 Flexibilidade
- Fácil customização de volumes
- Adição simples de novos dados
- Integração transparente com o sistema

## 🎉 Resultados

Após a inicialização, você terá uma plataforma completamente populada com:

✅ Dashboard com KPIs realistas  
✅ Lista de contas diversificada  
✅ Pipeline de contatos ativo  
✅ Feed de sinais dinâmico  
✅ Calendário de eventos preenchido  
✅ Automações configuradas  
✅ Relatórios com dados  

---

**Desenvolvido para demonstrações realistas da plataforma ProductFlowGuide** 🚀