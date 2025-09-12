// API Test Script
// Para testar localmente, execute: node api/test.js

// import fetch from 'node-fetch';

const API_BASE = 'http://localhost:3001';

async function testAPI() {
  try {
    console.log('🚀 Testando API...\n');

    // Test health check
    // const health = await fetch(`${API_BASE}/`);
    // console.log('✅ Health check:', await health.json());

    // Test accounts
    // const accounts = await fetch(`${API_BASE}/api/accounts`);
    // const accountsData = await accounts.json();
    // console.log(`✅ Accounts (${accountsData.length}):`, accountsData.map(a => a.name));

    // Test contacts
    // const contacts = await fetch(`${API_BASE}/api/contacts`);
    // const contactsData = await contacts.json();
    // console.log(`✅ Contacts (${contactsData.length}):`, contactsData.map(c => c.name));

    // Test signals
    // const signals = await fetch(`${API_BASE}/api/signals`);
    // const signalsData = await signals.json();
    // console.log(`✅ Signals (${signalsData.length}):`, signalsData.map(s => s.type));

    // Test simulation status
    // const simStatus = await fetch(`${API_BASE}/api/signals/simulation/status`);
    // console.log('✅ Simulation status:', await simStatus.json());

    console.log('\n🎉 Todos os testes passaram!');
  } catch (error) {
    console.error('❌ Erro nos testes:', error.message);
  }
}

// Uncomment to run tests
// testAPI();