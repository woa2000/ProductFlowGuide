import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAccountSchema, insertContactSchema, insertSignalSchema, insertEventSchema, insertTemplateSchema, insertAutomationSequenceSchema, insertEnrichmentRequestSchema, insertNewsSchema, insertMediaSchema, insertCommunicationSchema } from "@shared/schema";
import { z } from "zod";
import { sendAutomatedMessage, triggerAutomationSequence } from "./services/automation";
import { enrichmentService } from "./services/enrichment";
import { notificationService } from "./services/notifications";
import { signalSimulator } from "./services/signal-simulator";

export async function registerRoutes(app: Express): Promise<Server> {
  // Accounts routes
  app.get("/api/accounts", async (req, res) => {
    const { icp, status, search } = req.query;
    const accounts = await storage.getAccounts({
      icp: icp as string,
      status: status as string,
      search: search as string,
    });
    res.json(accounts);
  });

  app.get("/api/accounts/:id", async (req, res) => {
    const account = await storage.getAccountWithContacts(req.params.id);
    if (!account) {
      return res.status(404).json({ message: "Account not found" });
    }
    res.json(account);
  });

  app.post("/api/accounts", async (req, res) => {
    try {
      const validatedData = insertAccountSchema.parse(req.body);
      const account = await storage.createAccount(validatedData);
      res.status(201).json(account);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put("/api/accounts/:id", async (req, res) => {
    try {
      const validatedData = insertAccountSchema.partial().parse(req.body);
      const account = await storage.updateAccount(req.params.id, validatedData);
      res.json(account);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(404).json({ message: "Account not found" });
    }
  });

  app.delete("/api/accounts/:id", async (req, res) => {
    const deleted = await storage.deleteAccount(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Account not found" });
    }
    res.status(204).send();
  });

  // Contacts routes
  app.get("/api/contacts", async (req, res) => {
    const { accountId, search } = req.query;
    const contacts = await storage.getContacts(accountId as string, search as string);
    res.json(contacts);
  });

  app.get("/api/contacts/:id", async (req, res) => {
    const contactDetails = await storage.getContactDetails(req.params.id);
    if (!contactDetails) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.json(contactDetails);
  });

  app.post("/api/contacts", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      
      // Check for duplicates
      const duplicates = await storage.findDuplicateContacts(validatedData);
      if (duplicates.length > 0) {
        return res.status(409).json({ 
          message: "Duplicate contact found", 
          duplicates 
        });
      }
      
      const contact = await storage.createContact(validatedData);
      res.status(201).json(contact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put("/api/contacts/:id", async (req, res) => {
    try {
      const validatedData = insertContactSchema.partial().parse(req.body);
      const contact = await storage.updateContact(req.params.id, validatedData);
      res.json(contact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(404).json({ message: "Contact not found" });
    }
  });

  app.delete("/api/contacts/:id", async (req, res) => {
    const deleted = await storage.deleteContact(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.status(204).send();
  });

  // Signals routes
  app.get("/api/signals", async (req, res) => {
    const { contactId, accountId, type, priority } = req.query;
    const signals = await storage.getSignals({
      contactId: contactId as string,
      accountId: accountId as string,
      type: type as string,
      priority: priority as string,
    });
    res.json(signals);
  });

  app.post("/api/signals", async (req, res) => {
    try {
      const validatedData = insertSignalSchema.parse(req.body);
      const signal = await storage.createSignal(validatedData);
      res.status(201).json(signal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put("/api/signals/:id", async (req, res) => {
    try {
      const validatedData = insertSignalSchema.partial().parse(req.body);
      const signal = await storage.updateSignal(req.params.id, validatedData);
      res.json(signal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(404).json({ message: "Signal not found" });
    }
  });

  // Signal simulation routes
  app.post("/api/signals/simulate/start", async (req, res) => {
    try {
      await signalSimulator.initialize();
      const result = await signalSimulator.start();
      
      if (result.success) {
        res.json(result);
      } else {
        res.status(400).json(result);
      }
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Error starting signal simulation: " + (error as Error).message 
      });
    }
  });

  app.post("/api/signals/simulate/stop", async (req, res) => {
    try {
      const result = signalSimulator.stop();
      res.json(result);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Error stopping signal simulation: " + (error as Error).message 
      });
    }
  });

  app.get("/api/signals/simulate/status", async (req, res) => {
    try {
      const status = signalSimulator.getStatus();
      res.json(status);
    } catch (error) {
      res.status(500).json({ 
        message: "Error getting simulation status: " + (error as Error).message 
      });
    }
  });

  // Events routes
  app.get("/api/events", async (req, res) => {
    const { status, type } = req.query;
    const events = await storage.getEvents({
      status: status as string,
      type: type as string,
    });
    res.json(events);
  });

  app.get("/api/events/:id", async (req, res) => {
    const event = await storage.getEventWithInvitations(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json(event);
  });

  app.post("/api/events", async (req, res) => {
    try {
      const validatedData = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(validatedData);
      res.status(201).json(event);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put("/api/events/:id", async (req, res) => {
    try {
      const validatedData = insertEventSchema.partial().parse(req.body);
      const event = await storage.updateEvent(req.params.id, validatedData);
      res.json(event);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(404).json({ message: "Event not found" });
    }
  });

  // Templates routes
  app.get("/api/templates", async (req, res) => {
    const templates = await storage.getTemplates();
    res.json(templates);
  });

  app.post("/api/templates", async (req, res) => {
    try {
      const validatedData = insertTemplateSchema.parse(req.body);
      const template = await storage.createTemplate(validatedData);
      res.status(201).json(template);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Automation sequences routes
  app.get("/api/automation-sequences", async (req, res) => {
    const sequences = await storage.getAutomationSequences();
    res.json(sequences);
  });

  app.post("/api/automation-sequences", async (req, res) => {
    try {
      const validatedData = insertAutomationSequenceSchema.parse(req.body);
      const sequence = await storage.createAutomationSequence(validatedData);
      res.status(201).json(sequence);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Enrichment requests routes
  app.get("/api/enrichment-requests", async (req, res) => {
    const { status, contactId, accountId } = req.query;
    const requests = await storage.getEnrichmentRequests({
      status: status as string,
      contactId: contactId as string,
      accountId: accountId as string,
    });
    res.json(requests);
  });

  app.post("/api/enrichment-requests", async (req, res) => {
    try {
      const validatedData = insertEnrichmentRequestSchema.parse(req.body);
      const request = await storage.createEnrichmentRequest(validatedData);
      res.status(201).json(request);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // News routes
  app.get("/api/news", async (req, res) => {
    const { accountId, source, type } = req.query;
    const news = await storage.getNews({
      accountId: accountId as string,
      source: source as string,
      type: type as string,
    });
    res.json(news);
  });

  app.get("/api/news/:id", async (req, res) => {
    const news = await storage.getNewsItem(req.params.id);
    if (!news) {
      return res.status(404).json({ message: "News not found" });
    }
    res.json(news);
  });

  app.post("/api/news", async (req, res) => {
    try {
      const validatedData = insertNewsSchema.parse(req.body);
      const news = await storage.createNews(validatedData);
      res.status(201).json(news);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put("/api/news/:id", async (req, res) => {
    try {
      const validatedData = insertNewsSchema.partial().parse(req.body);
      const news = await storage.updateNews(req.params.id, validatedData);
      res.json(news);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(404).json({ message: "News not found" });
    }
  });

  app.delete("/api/news/:id", async (req, res) => {
    const deleted = await storage.deleteNews(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "News not found" });
    }
    res.status(204).send();
  });

  // Media routes
  app.get("/api/media", async (req, res) => {
    const { accountId, type, platform } = req.query;
    const media = await storage.getMedia({
      accountId: accountId as string,
      type: type as string,
      platform: platform as string,
    });
    res.json(media);
  });

  app.get("/api/media/:id", async (req, res) => {
    const media = await storage.getMediaItem(req.params.id);
    if (!media) {
      return res.status(404).json({ message: "Media not found" });
    }
    res.json(media);
  });

  app.post("/api/media", async (req, res) => {
    try {
      const validatedData = insertMediaSchema.parse(req.body);
      const media = await storage.createMedia(validatedData);
      res.status(201).json(media);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put("/api/media/:id", async (req, res) => {
    try {
      const validatedData = insertMediaSchema.partial().parse(req.body);
      const media = await storage.updateMedia(req.params.id, validatedData);
      res.json(media);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(404).json({ message: "Media not found" });
    }
  });

  app.delete("/api/media/:id", async (req, res) => {
    const deleted = await storage.deleteMedia(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Media not found" });
    }
    res.status(204).send();
  });

  // Communications routes
  app.get("/api/communications", async (req, res) => {
    const { accountId, contactId, eventId, type, status } = req.query;
    const communications = await storage.getCommunications({
      accountId: accountId as string,
      contactId: contactId as string,
      eventId: eventId as string,
      type: type as string,
      status: status as string,
    });
    res.json(communications);
  });

  app.get("/api/communications/:id", async (req, res) => {
    const communication = await storage.getCommunication(req.params.id);
    if (!communication) {
      return res.status(404).json({ message: "Communication not found" });
    }
    res.json(communication);
  });

  app.post("/api/communications", async (req, res) => {
    try {
      const validatedData = insertCommunicationSchema.parse(req.body);
      const communication = await storage.createCommunication(validatedData);
      res.status(201).json(communication);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put("/api/communications/:id", async (req, res) => {
    try {
      const validatedData = insertCommunicationSchema.partial().parse(req.body);
      const communication = await storage.updateCommunication(req.params.id, validatedData);
      res.json(communication);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(404).json({ message: "Communication not found" });
    }
  });

  app.delete("/api/communications/:id", async (req, res) => {
    const deleted = await storage.deleteCommunication(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Communication not found" });
    }
    res.status(204).send();
  });

  // Advanced Matching routes
  app.get("/api/events/:eventId/matching-score/:contactId", async (req, res) => {
    try {
      const score = await storage.calculateMatchingScore(req.params.eventId, req.params.contactId);
      res.json({ score });
    } catch (error) {
      res.status(500).json({ message: "Error calculating matching score" });
    }
  });

  app.get("/api/events/:eventId/matching-contacts", async (req, res) => {
    try {
      const minScore = parseInt(req.query.minScore as string) || 50;
      const contacts = await storage.getMatchingContacts(req.params.eventId, minScore);
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ message: "Error getting matching contacts" });
    }
  });

  // Event details with participants and scores
  app.get("/api/events/:id/details", async (req, res) => {
    try {
      const event = await storage.getEventWithInvitations(req.params.id);
      if (!event) {
        return res.status(404).json({ message: "Event not found" });
      }
      
      // Add matching scores and account info to participants
      const participants = await Promise.all(
        event.invitations.map(async (invitation) => {
          const score = await storage.calculateMatchingScore(req.params.id, invitation.contactId);
          const account = await storage.getAccount(invitation.contact.accountId);
          return {
            ...invitation,
            matchingScore: score,
            contact: {
              ...invitation.contact,
              account: account || {
                name: "Conta não encontrada",
                size: "Unknown",
                sector: "Outros",
              },
            },
          };
        })
      );
      
      res.json({
        ...event,
        participants,
      });
    } catch (error) {
      res.status(500).json({ message: "Error getting event details" });
    }
  });

  // Event analytics
  app.get("/api/events/:id/analytics", async (req, res) => {
    try {
      const event = await storage.getEventWithInvitations(req.params.id);
      if (!event) {
        return res.status(404).json({ message: "Event not found" });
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
      res.status(500).json({ message: "Error getting event analytics" });
    }
  });

  // Automation routes
  app.post("/api/automations/test", async (req, res) => {
    try {
      const { contactId, templateId } = req.body;

      if (!contactId || !templateId) {
        return res.status(400).json({ message: "contactId and templateId are required" });
      }

      const contact = await storage.getContact(contactId);
      const template = await storage.getTemplate(templateId);

      if (!contact || !template) {
        return res.status(404).json({ message: "Contact or template not found" });
      }

      const success = await sendAutomatedMessage(contact, template);
      res.json({ success, message: success ? "Message sent successfully" : "Failed to send message" });
    } catch (error) {
      res.status(500).json({ message: "Error sending automated message" });
    }
  });

  app.post("/api/automations/trigger/:sequenceId/:contactId", async (req, res) => {
    try {
      await triggerAutomationSequence(req.params.sequenceId, req.params.contactId);
      res.json({ message: "Automation sequence triggered successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error triggering automation sequence" });
    }
  });

  // Enrichment routes
  app.post("/api/enrichment/contacts/:contactId", async (req, res) => {
    try {
      const { provider } = req.body;
      const result = await enrichmentService.enrichContact(req.params.contactId, provider);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Error enriching contact" });
    }
  });

  app.post("/api/enrichment/accounts/:accountId", async (req, res) => {
    try {
      const { provider } = req.body;
      const result = await enrichmentService.enrichAccount(req.params.accountId, provider);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Error enriching account" });
    }
  });

  app.get("/api/enrichment/providers", async (req, res) => {
    try {
      const providers = enrichmentService.getAvailableProviders();
      res.json(providers);
    } catch (error) {
      res.status(500).json({ message: "Error getting providers" });
    }
  });

  app.get("/api/enrichment/stats", async (req, res) => {
    try {
      const stats = await enrichmentService.getEnrichmentStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Error getting enrichment stats" });
    }
  });

  // Notification routes
  app.post("/api/notifications/test", async (req, res) => {
    try {
      const { type, title, message, priority } = req.body;
      notificationService.notifySystemAlert(title || "Test Notification", message || "This is a test notification", priority || "medium");
      res.json({ message: "Test notification sent" });
    } catch (error) {
      res.status(500).json({ message: "Error sending test notification" });
    }
  });

  app.get("/api/notifications/stats", async (req, res) => {
    try {
      const stats = notificationService.getStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Error getting notification stats" });
    }
  });

  // Dashboard stats route
  app.get("/api/dashboard/stats", async (req, res) => {
    const accounts = await storage.getAccounts();
    const contacts = await storage.getContacts();
    const signals = await storage.getSignals();
    const events = await storage.getEvents();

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

    res.json(stats);
  });

  const httpServer = createServer(app);
  return httpServer;
}
