# Deploy para Vercel

## Estrutura do Projeto

Este projeto foi estruturado para funcionar com Vercel serverless functions:

```
/
├── api/           # Serverless functions da Vercel
│   ├── index.js   # API principal com todas as rotas
│   ├── storage.js # Storage em memória com dados seed
│   └── signal-simulator.js # Simulador de sinais
├── client/        # Frontend React
└── dist/          # Build do frontend (gerado)
```

## Como fazer deploy

1. **Instalar Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Fazer login na Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

## Configuração da Vercel

O arquivo `vercel.json` configura:
- Build do cliente React para `/dist/public`
- API serverless em `/api`
- Redirecionamento de todas as rotas para o SPA

## API Endpoints

A API estará disponível em `/api/*`:

- `GET /api/accounts` - Lista contas
- `GET /api/contacts` - Lista contatos  
- `GET /api/signals` - Lista sinais
- `POST /api/signals/simulation/start` - Inicia simulação
- `POST /api/signals/simulation/stop` - Para simulação
- `GET /api/signals/simulation/status` - Status da simulação

## Dados

Os dados são inicializados automaticamente em memória com:
- 3 contas de exemplo
- 3 contatos
- 2 sinais iniciais
- 1 template de email

## Limitações da versão Vercel

Por ser serverless, algumas funcionalidades foram simplificadas:
- Storage em memória (dados resetam a cada deploy)
- Simulação não persiste entre requisições
- Sem WebSocket (apenas polling HTTP)

Para produção real, considere usar banco de dados persistente.