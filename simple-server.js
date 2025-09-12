import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// Simulate __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// Enable CORS manually
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

app.use(express.json());

// Simple storage for demo
let signals = [
  {
    id: '1',
    contactId: '1',
    type: 'email_opened',
    status: 'active',
    priority: 'high',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    contactId: '2',
    type: 'link_clicked',
    status: 'active',
    priority: 'medium',
    createdAt: new Date().toISOString()
  }
];

let signalSimulator = {
  isRunning: false,
  interval: null
};

// Generate random signal
function generateRandomSignal() {
  const types = ['email_opened', 'link_clicked', 'form_submitted', 'page_visited', 'download_completed'];
  const priorities = ['low', 'medium', 'high'];
  const statuses = ['active', 'processed', 'ignored'];
  
  return {
    id: Date.now().toString(),
    contactId: Math.floor(Math.random() * 100).toString(),
    type: types[Math.floor(Math.random() * types.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    createdAt: new Date().toISOString()
  };
}

// API Routes
app.get('/api/signals', (req, res) => {
  res.json(signals);
});

app.post('/api/signals/start-simulation', (req, res) => {
  if (signalSimulator.isRunning) {
    return res.json({ message: 'Simulation already running', isRunning: true });
  }

  signalSimulator.isRunning = true;
  signalSimulator.interval = setInterval(() => {
    const newSignal = generateRandomSignal();
    signals.unshift(newSignal); // Add to beginning
    
    // Keep only last 50 signals
    if (signals.length > 50) {
      signals = signals.slice(0, 50);
    }
    
    console.log(`Generated signal: ${newSignal.type} for contact ${newSignal.contactId}`);
  }, 2000); // Generate every 2 seconds

  res.json({ message: 'Signal simulation started', isRunning: true });
});

app.post('/api/signals/stop-simulation', (req, res) => {
  if (!signalSimulator.isRunning) {
    return res.json({ message: 'Simulation not running', isRunning: false });
  }

  clearInterval(signalSimulator.interval);
  signalSimulator.isRunning = false;
  signalSimulator.interval = null;

  res.json({ message: 'Signal simulation stopped', isRunning: false });
});

app.get('/api/signals/simulation-status', (req, res) => {
  res.json({ isRunning: signalSimulator.isRunning });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api/`);
});