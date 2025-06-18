import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateChatResponse, generateSchedulingSuggestions } from "./openai";
import { insertMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Chat endpoints
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, userId } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      // Store user message
      await storage.createMessage({
        content: message,
        isUser: true,
        userId: userId || null,
        metadata: null,
      });

      // Get context for AI
      const [socialStats, knowledgeItems, recentActivity, calendarSlots] = await Promise.all([
        storage.getSocialStats(),
        storage.getKnowledgeItems(),
        storage.getRecentActivity(),
        storage.getCalendarSlots(),
      ]);

      // Generate AI response
      const aiResponse = await generateChatResponse(message, {
        socialStats,
        knowledgeItems,
        recentActivity,
        calendarSlots,
      });

      // Store AI message
      const aiMessage = await storage.createMessage({
        content: aiResponse.message,
        isUser: false,
        userId: userId || null,
        metadata: {
          intent: aiResponse.intent,
          generateUI: aiResponse.generateUI,
          uiComponent: aiResponse.uiComponent,
          metadata: aiResponse.metadata,
        },
      });

      res.json(aiMessage);
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  app.get("/api/messages", async (req, res) => {
    try {
      const { userId } = req.query;
      const messages = await storage.getMessages(userId ? parseInt(userId as string) : undefined);
      res.json(messages);
    } catch (error) {
      console.error("Messages fetch error:", error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  // Social stats endpoint
  app.get("/api/social-stats", async (req, res) => {
    try {
      const stats = await storage.getSocialStats();
      res.json(stats);
    } catch (error) {
      console.error("Social stats error:", error);
      res.status(500).json({ error: "Failed to fetch social stats" });
    }
  });

  // Knowledge base endpoints
  app.get("/api/knowledge", async (req, res) => {
    try {
      const items = await storage.getKnowledgeItems();
      res.json(items);
    } catch (error) {
      console.error("Knowledge fetch error:", error);
      res.status(500).json({ error: "Failed to fetch knowledge items" });
    }
  });

  // Recent activity endpoint
  app.get("/api/activity", async (req, res) => {
    try {
      const activity = await storage.getRecentActivity();
      res.json(activity);
    } catch (error) {
      console.error("Activity fetch error:", error);
      res.status(500).json({ error: "Failed to fetch recent activity" });
    }
  });

  // Calendar endpoints
  app.get("/api/calendar", async (req, res) => {
    try {
      const slots = await storage.getCalendarSlots();
      res.json(slots);
    } catch (error) {
      console.error("Calendar fetch error:", error);
      res.status(500).json({ error: "Failed to fetch calendar slots" });
    }
  });

  app.post("/api/calendar/schedule", async (req, res) => {
    try {
      const { preferences } = req.body;
      const availableSlots = await storage.getCalendarSlots();
      
      const suggestions = await generateSchedulingSuggestions(preferences, availableSlots);
      
      res.json(suggestions);
    } catch (error) {
      console.error("Scheduling error:", error);
      res.status(500).json({ error: "Failed to generate scheduling suggestions" });
    }
  });

  // Mock authentication endpoints (placeholders for Particle Connect/Dynamic.xyz)
  app.post("/api/auth/connect-wallet", async (req, res) => {
    try {
      // This would integrate with Particle Connect or Dynamic.xyz
      res.json({ 
        success: true, 
        message: "Wallet connection initiated",
        redirectUrl: "/auth/callback" 
      });
    } catch (error) {
      res.status(500).json({ error: "Wallet connection failed" });
    }
  });

  // Mock payment endpoints
  app.post("/api/payments/create-intent", async (req, res) => {
    try {
      const { amount, currency, paymentMethod } = req.body;
      
      // This would integrate with Stripe for card payments
      // or smart contracts for crypto payments
      res.json({
        clientSecret: "mock_client_secret",
        paymentIntentId: "mock_payment_intent",
        amount,
        currency,
        paymentMethod,
      });
    } catch (error) {
      res.status(500).json({ error: "Payment intent creation failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
