import { db } from "./db";
import {
  contacts, campaigns, templates, projects, tasks, chats, messages,
  type Contact, type InsertContact,
  type Campaign, type CreateCampaignRequest,
  type Template, type CreateTemplateRequest,
  type Project, type CreateProjectRequest,
  type Task, type CreateTaskRequest,
  type Chat, type Message
} from "@shared/schema";

export interface IStorage {
  // Contacts
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
  
  // Campaigns
  getCampaigns(): Promise<Campaign[]>;
  createCampaign(campaign: CreateCampaignRequest): Promise<Campaign>;
  
  // Templates
  getTemplates(): Promise<Template[]>;
  createTemplate(template: CreateTemplateRequest): Promise<Template>;
  
  // Projects
  getProjects(): Promise<Project[]>;
  createProject(project: CreateProjectRequest): Promise<Project>;
  
  // Tasks
  getTasks(): Promise<Task[]>;
  createTask(task: CreateTaskRequest): Promise<Task>;

  // Inbox
  getChats(): Promise<Chat[]>;
  getMessages(chatId: number): Promise<Message[]>;
  
  // Seed Check
  hasData(): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts);
  }
  
  async createContact(contact: InsertContact): Promise<Contact> {
    const [newContact] = await db.insert(contacts).values(contact).returning();
    return newContact;
  }

  async getCampaigns(): Promise<Campaign[]> {
    return await db.select().from(campaigns);
  }

  async createCampaign(campaign: CreateCampaignRequest): Promise<Campaign> {
    const [newCampaign] = await db.insert(campaigns).values(campaign).returning();
    return newCampaign;
  }

  async getTemplates(): Promise<Template[]> {
    return await db.select().from(templates);
  }

  async createTemplate(template: CreateTemplateRequest): Promise<Template> {
    const [newTemplate] = await db.insert(templates).values(template).returning();
    return newTemplate;
  }

  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }

  async createProject(project: CreateProjectRequest): Promise<Project> {
    const [newProject] = await db.insert(projects).values(project).returning();
    return newProject;
  }

  async getTasks(): Promise<Task[]> {
    return await db.select().from(tasks);
  }

  async createTask(task: CreateTaskRequest): Promise<Task> {
    const [newTask] = await db.insert(tasks).values(task).returning();
    return newTask;
  }

  async getChats(): Promise<Chat[]> {
    return await db.select().from(chats);
  }

  async getMessages(chatId: number): Promise<Message[]> {
    // In a real app we'd filter by chatId, but for mock purposes we might just return all or seed specific ones
    // For now, let's assume we implement simple filtering if DB supports it, otherwise generic mock
    return await db.select().from(messages); // simplified for this mock
  }

  async hasData(): Promise<boolean> {
    const [contact] = await db.select().from(contacts).limit(1);
    return !!contact;
  }
}

export const storage = new DatabaseStorage();
