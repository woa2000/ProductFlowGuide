import express from 'express';
import cors from 'cors';
import { storage } from './storage.js';
import { SignalSimulator } from './signal-simulator.js';

// Initialize storage and simulator
const store = storage;
const simulator = new SignalSimulator(store);

const app = express();

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://fcom-ml.vercel.app'] 
    : ['http://localhost:3000'],
  credentials: true
}));

app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

// Accounts routes
app.get('/api/accounts', async (req, res) => {
  try {
    const { icp, status, search } = req.query;
    const accounts = await store.getAccounts({ icp, status, search });
    res.json(accounts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/accounts/:id', async (req, res) => {
  try {
    const account = await store.getAccountWithContacts(req.params.id);
    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }
    res.json(account);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/accounts', async (req, res) => {
  try {
    const account = await store.createAccount(req.body);
    res.status(201).json(account);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Contacts routes
app.get('/api/contacts', async (req, res) => {
  try {
    const { accountId, search } = req.query;
    const contacts = await store.getContacts(accountId, search);
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/contacts/:id', async (req, res) => {
  try {
    const contact = await store.getContact(req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/contacts/:id/details', async (req, res) => {
  try {
    const contactDetails = await store.getContactDetails(req.params.id);
    if (!contactDetails) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    res.json(contactDetails);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/contacts', async (req, res) => {
  try {
    const duplicates = await store.findDuplicateContacts(req.body);
    if (duplicates.length > 0) {
      return res.status(409).json({ 
        error: 'Duplicate contact found',
        duplicates 
      });
    }
    
    const contact = await store.createContact(req.body);
    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Signals routes
app.get('/api/signals', async (req, res) => {
  try {
    const { contactId, accountId, type, priority } = req.query;
    const signals = await store.getSignals({ contactId, accountId, type, priority });
    res.json(signals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/signals', async (req, res) => {
  try {
    const signal = await store.createSignal(req.body);
    res.status(201).json(signal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch('/api/signals/:id', async (req, res) => {
  try {
    const signal = await store.updateSignal(req.params.id, req.body);
    res.json(signal);
  } catch (error) {
    if (error.message === 'Signal not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Signal simulation routes
app.post('/api/signals/simulation/start', async (req, res) => {
  try {
    const { interval = 10 } = req.body;
    const result = simulator.start(interval);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/signals/simulation/stop', async (req, res) => {
  try {
    const result = simulator.stop();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/signals/simulation/status', async (req, res) => {
  try {
    const status = simulator.getStatus();
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Events routes (basic)
app.get('/api/events', async (req, res) => {
  try {
    const { status, type } = req.query;
    const events = await store.getEvents({ status, type });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/events/:id', async (req, res) => {
  try {
    const event = await store.getEventWithInvitations(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/events', async (req, res) => {
  try {
    const event = await store.createEvent(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/events/:id', async (req, res) => {
  try {
    const event = await store.updateEvent(req.params.id, req.body);
    res.json(event);
  } catch (error) {
    if (error.message === 'Event not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Event invitations routes
app.get('/api/events/:eventId/invitations', async (req, res) => {
  try {
    const invitations = await store.getEventInvitations(req.params.eventId);
    res.json(invitations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/events/:eventId/invitations', async (req, res) => {
  try {
    const invitation = await store.createEventInvitation({
      ...req.body,
      eventId: req.params.eventId
    });
    res.status(201).json(invitation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/events/:eventId/invitations/:invitationId', async (req, res) => {
  try {
    const invitation = await store.updateEventInvitation(req.params.invitationId, req.body);
    res.json(invitation);
  } catch (error) {
    if (error.message === 'Event invitation not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Event matching routes
app.get('/api/events/:eventId/matching-score/:contactId', async (req, res) => {
  try {
    const score = await store.calculateMatchingScore(req.params.eventId, req.params.contactId);
    res.json({ score });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/events/:eventId/matching-contacts', async (req, res) => {
  try {
    const minScore = parseInt(req.query.minScore) || 50;
    const contacts = await store.getMatchingContacts(req.params.eventId, minScore);
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Event details with participants and scores
app.get('/api/events/:id/details', async (req, res) => {
  try {
    const event = await store.getEventWithInvitations(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // Add matching scores to participants
    const participants = await Promise.all(
      event.invitations.map(async (invitation) => {
        const score = await store.calculateMatchingScore(req.params.id, invitation.contactId);
        return {
          ...invitation,
          matchingScore: score,
        };
      })
    );
    
    res.json({
      ...event,
      participants,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Event analytics
app.get('/api/events/:id/analytics', async (req, res) => {
  try {
    const event = await store.getEventWithInvitations(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    const analytics = {
      totalInvited: event.invitations.length,
      totalConfirmed: event.invitations.filter(i => i.status === "confirmed").length,
      totalAttended: event.invitations.filter(i => i.status === "attended").length,
      conversionRate: event.invitations.length > 0 
        ? Math.round((event.invitations.filter(i => i.status === "confirmed").length / event.invitations.length) * 100)
        : 0,
      npsScore: 8.5, // Mock value
      avgMatchingScore: 75, // Mock value
      topPerformingSegment: "Enterprise", // Mock value
    };
    
    res.json(analytics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Templates routes (basic)
app.get('/api/templates', async (req, res) => {
  try {
    const templates = await store.getTemplates();
    res.json(templates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Automation sequences routes (basic)
app.get('/api/automation-sequences', async (req, res) => {
  try {
    const sequences = await store.getAutomationSequences();
    res.json(sequences);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Dashboard stats route
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    console.log('Dashboard stats request received');
    console.log('Store available:', !!store);
    
    console.log('Getting accounts...');
    const accounts = await store.getAccounts();
    console.log('Accounts loaded:', accounts.length);
    
    console.log('Getting contacts...');
    const contacts = await store.getContacts();
    console.log('Contacts loaded:', contacts.length);
    
    console.log('Getting signals...');
    const signals = await store.getSignals();
    console.log('Signals loaded:', signals.length);
    
    console.log('Getting events...');
    const events = await store.getEvents();
    console.log('Events loaded:', events.length);

    console.log(`Data loaded: ${accounts.length} accounts, ${contacts.length} contacts, ${signals.length} signals, ${events.length} events`);

    console.log('Generating stats...');
    const stats = {
      roi: 425,
      roiChange: 12,
      nps: 8.7,
      npsChange: 0.3,
      engagement: 73,
      engagementChange: 5,
      timeToD1: "2.1h",
      timeToD1Change: -15,
      totalAccounts: accounts.length,
      activeAccounts: accounts.filter(a => a.status === "active").length,
      totalContacts: contacts.length,
      recentSignals: signals.slice(0, 10),
      activeEvents: events.filter(e => e.status === "active"),
    };

    console.log('Stats generated successfully');
    res.json(stats);
  } catch (error) {
    console.error('Error in dashboard stats:', error);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

// Accounts routes
app.get('/api/accounts', async (req, res) => {
  try {
    console.log('Accounts request received');
    const { icp, status, search } = req.query;
    const accounts = await store.getAccounts({ icp, status, search });
    console.log(`Retrieved ${accounts.length} accounts`);
    res.json(accounts);
  } catch (error) {
    console.error('Error in accounts route:', error);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

app.get('/api/accounts/:id', async (req, res) => {
  try {
    const account = await store.getAccount(req.params.id);
    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }
    res.json(account);
  } catch (error) {
    console.error('Error in account details:', error);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

app.get('/api/accounts/:id/contacts', async (req, res) => {
  try {
    const account = await store.getAccountWithContacts(req.params.id);
    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }
    res.json(account);
  } catch (error) {
    console.error('Error in account contacts:', error);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

app.get('/api/accounts/:id/news', async (req, res) => {
  try {
    const news = await store.getAccountNews(req.params.id);
    res.json(news);
  } catch (error) {
    console.error('Error in account news:', error);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

app.get('/api/accounts/:id/media', async (req, res) => {
  try {
    const media = await store.getAccountMedia(req.params.id);
    res.json(media);
  } catch (error) {
    console.error('Error in account media:', error);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

app.get('/api/accounts/:id/communications', async (req, res) => {
  try {
    const communications = await store.getAccountCommunications(req.params.id);
    res.json(communications);
  } catch (error) {
    console.error('Error in account communications:', error);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

app.get('/api/accounts/:id/all-data', async (req, res) => {
  try {
    const accountData = await store.getAccountWithAllData(req.params.id);
    if (!accountData) {
      return res.status(404).json({ error: 'Account not found' });
    }
    res.json(accountData);
  } catch (error) {
    console.error('Error in account all data:', error);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

// Export for Vercel
export default app;