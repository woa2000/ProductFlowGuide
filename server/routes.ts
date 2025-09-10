import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAccountSchema, insertContactSchema, insertSignalSchema, insertEventSchema, insertTemplateSchema, insertAutomationSequenceSchema, insertEnrichmentRequestSchema } from "@shared/schema";
import { z } from "zod";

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
    const contact = await storage.getContact(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.json(contact);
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
