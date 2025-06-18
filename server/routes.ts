import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateChatResponse, generateMeetingSlots } from "./openai";
import { insertMessageSchema, insertMeetingSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Demo user ID for now (in production this would come from authentication)
  const DEMO_USER_ID = 1;

  // Chat endpoints
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: "Message is required" });
      }

      // Get user context
      const user = await storage.getUser(DEMO_USER_ID);
      const socialConnections = await storage.getSocialConnections(DEMO_USER_ID);
      const knowledgeItems = await storage.getKnowledgeItems(DEMO_USER_ID);
      const previousMessages = await storage.getMessages(DEMO_USER_ID, 10);

      // Save user message
      await storage.createMessage({
        userId: DEMO_USER_ID,
        content: message,
        role: "user",
        metadata: null,
      });

      // Generate AI response
      const response = await generateChatResponse(message, {
        userId: DEMO_USER_ID,
        previousMessages: previousMessages.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        userProfile: user,
        socialConnections,
        knowledgeItems,
      });

      // Save AI response
      await storage.createMessage({
        userId: DEMO_USER_ID,
        content: response.content,
        role: "assistant",
        metadata: response.generativeUI ? { generativeUI: response.generativeUI } : null,
      });

      res.json({
        content: response.content,
        generativeUI: response.generativeUI
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  // Get chat history
  app.get("/api/messages", async (req, res) => {
    try {
      const messages = await storage.getMessages(DEMO_USER_ID);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  // Social connections
  app.get("/api/social-connections", async (req, res) => {
    try {
      const connections = await storage.getSocialConnections(DEMO_USER_ID);
      res.json(connections);
    } catch (error) {
      console.error("Error fetching social connections:", error);
      res.status(500).json({ error: "Failed to fetch social connections" });
    }
  });

  // Knowledge base
  app.get("/api/knowledge", async (req, res) => {
    try {
      const items = await storage.getKnowledgeItems(DEMO_USER_ID);
      res.json(items);
    } catch (error) {
      console.error("Error fetching knowledge items:", error);
      res.status(500).json({ error: "Failed to fetch knowledge items" });
    }
  });

  // Meetings
  app.get("/api/meetings", async (req, res) => {
    try {
      const meetings = await storage.getMeetings(DEMO_USER_ID);
      res.json(meetings);
    } catch (error) {
      console.error("Error fetching meetings:", error);
      res.status(500).json({ error: "Failed to fetch meetings" });
    }
  });

  app.post("/api/meetings", async (req, res) => {
    try {
      const meetingData = insertMeetingSchema.parse({
        ...req.body,
        userId: DEMO_USER_ID,
      });
      
      const meeting = await storage.createMeeting(meetingData);
      res.json(meeting);
    } catch (error) {
      console.error("Error creating meeting:", error);
      res.status(500).json({ error: "Failed to create meeting" });
    }
  });

  // Generate meeting slots
  app.post("/api/meeting-slots", async (req, res) => {
    try {
      const slots = await generateMeetingSlots(req.body);
      res.json(slots);
    } catch (error) {
      console.error("Error generating meeting slots:", error);
      res.status(500).json({ error: "Failed to generate meeting slots" });
    }
  });

  // User profile
  app.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUser(DEMO_USER_ID);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
