import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { db } from "./db";
import { contacts, campaigns, templates, projects, tasks, chats, messages } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // === API ROUTES ===
  app.get(api.contacts.list.path, async (req, res) => {
    const data = await storage.getContacts();
    res.json(data);
  });

  app.post(api.contacts.create.path, async (req, res) => {
    try {
      const input = api.contacts.create.input.parse(req.body);
      const data = await storage.createContact(input);
      res.status(201).json(data);
    } catch (err) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.get(api.campaigns.list.path, async (req, res) => {
    const data = await storage.getCampaigns();
    res.json(data);
  });

  app.post(api.campaigns.create.path, async (req, res) => {
    const input = api.campaigns.create.input.parse(req.body);
    const data = await storage.createCampaign(input);
    res.status(201).json(data);
  });

  app.get(api.templates.list.path, async (req, res) => {
    const data = await storage.getTemplates();
    res.json(data);
  });

  app.post(api.templates.create.path, async (req, res) => {
    const input = api.templates.create.input.parse(req.body);
    const data = await storage.createTemplate(input);
    res.status(201).json(data);
  });

  app.get(api.projects.list.path, async (req, res) => {
    const data = await storage.getProjects();
    res.json(data);
  });

  app.post(api.projects.create.path, async (req, res) => {
    const input = api.projects.create.input.parse(req.body);
    const data = await storage.createProject(input);
    res.status(201).json(data);
  });

  app.get(api.tasks.list.path, async (req, res) => {
    const data = await storage.getTasks();
    res.json(data);
  });

  app.post(api.tasks.create.path, async (req, res) => {
    const input = api.tasks.create.input.parse(req.body);
    const data = await storage.createTask(input);
    res.status(201).json(data);
  });

  app.get(api.inbox.chats.path, async (req, res) => {
    const data = await storage.getChats();
    res.json(data);
  });

  app.get(api.inbox.messages.path, async (req, res) => {
    const data = await storage.getMessages(Number(req.params.id));
    res.json(data);
  });

  app.get(api.stats.dashboard.path, async (req, res) => {
    res.json({
      sent: 12540,
      received: 8432,
      contacts: 4521,
      agents: 12
    });
  });

  // === SEED DATA ===
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  if (await storage.hasData()) return;

  console.log("Seeding database with mock data...");

  // Contacts
  await db.insert(contacts).values([
    { name: "Alice Johnson", phone: "+1234567890", source: "Website", tags: ["Lead", "VIP"], status: "New", assignedTo: "John Doe" },
    { name: "Bob Smith", phone: "+9876543210", source: "Referral", tags: ["Customer"], status: "Active", assignedTo: "Jane Smith" },
    { name: "Charlie Brown", phone: "+1122334455", source: "Ad Campaign", tags: ["Lead"], status: "Contacted", assignedTo: "John Doe" },
  ]);

  // Campaigns
  await db.insert(campaigns).values([
    { name: "Summer Sale", status: "Sent", audience: "All Customers", sentCount: 1200, deliveredCount: 1150 },
    { name: "Black Friday", status: "Draft", audience: "VIP", sentCount: 0, deliveredCount: 0 },
    { name: "Welcome Series", status: "Scheduled", audience: "New Leads", sentCount: 0, deliveredCount: 0 },
  ]);

  // Templates
  await db.insert(templates).values([
    { name: "Welcome Message", category: "Utility", language: "en", status: "Approved", type: "Text", statsMessages: 500, statsCalls: 0, statsLinks: 120 },
    { name: "Promo Offer", category: "Marketing", language: "en", status: "Pending", type: "Image", statsMessages: 0, statsCalls: 0, statsLinks: 0 },
    { name: "Order Confirmation", category: "Utility", language: "en", status: "Approved", type: "Text", statsMessages: 1500, statsCalls: 0, statsLinks: 0 },
  ]);

  // Projects
  await db.insert(projects).values([
    { name: "Q3 Marketing Push", owner: "John Doe", status: "Active", startDate: "2024-07-01", endDate: "2024-09-30", duration: "3 months" },
    { name: "Website Redesign", owner: "Jane Smith", status: "In Progress", startDate: "2024-08-15", endDate: "2024-12-31", duration: "4.5 months" },
  ]);

  // Tasks
  await db.insert(tasks).values([
    { name: "Draft copy for email", projectId: 1, owner: "John Doe", status: "Pending", priority: "High", progress: 0, dueDate: "2024-07-10" },
    { name: "Review design mockups", projectId: 2, owner: "Jane Smith", status: "In Progress", priority: "Medium", progress: 50, dueDate: "2024-08-20" },
  ]);
  
  // Chats
  await db.insert(chats).values([
    { contactId: 1, contactName: "Alice Johnson", lastMessage: "Interested in the premium plan", unreadCount: 2 },
    { contactId: 2, contactName: "Bob Smith", lastMessage: "Thanks for the info!", unreadCount: 0 },
  ]);

  // Messages
  await db.insert(messages).values([
    { chatId: 1, content: "Hi Alice, how can I help?", sender: "user" },
    { chatId: 1, content: "Interested in the premium plan", sender: "contact" },
  ]);

  console.log("Seeding complete!");
}
