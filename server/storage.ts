import {
  users,
  messages,
  socialStats,
  knowledgeItems,
  recentActivity,
  calendarSlots,
  type User,
  type InsertUser,
  type Message,
  type InsertMessage,
  type SocialStats,
  type KnowledgeItem,
  type InsertKnowledgeItem,
  type RecentActivity,
  type CalendarSlot,
  type InsertCalendarSlot,
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Message operations
  getMessages(userId?: number): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  
  // Social stats
  getSocialStats(): Promise<SocialStats[]>;
  
  // Knowledge base
  getKnowledgeItems(): Promise<KnowledgeItem[]>;
  createKnowledgeItem(item: InsertKnowledgeItem): Promise<KnowledgeItem>;
  
  // Recent activity
  getRecentActivity(): Promise<RecentActivity[]>;
  
  // Calendar
  getCalendarSlots(): Promise<CalendarSlot[]>;
  createCalendarSlot(slot: InsertCalendarSlot): Promise<CalendarSlot>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User> = new Map();
  private messages: Map<number, Message> = new Map();
  private socialStats: Map<number, SocialStats> = new Map();
  private knowledgeItems: Map<number, KnowledgeItem> = new Map();
  private recentActivity: Map<number, RecentActivity> = new Map();
  private calendarSlots: Map<number, CalendarSlot> = new Map();
  
  private currentUserId = 1;
  private currentMessageId = 1;
  private currentSocialStatsId = 1;
  private currentKnowledgeId = 1;
  private currentActivityId = 1;
  private currentCalendarId = 1;

  constructor() {
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample social stats
    this.socialStats.set(1, {
      id: 1,
      platform: "youtube",
      followers: 12400,
      connections: 0,
      stars: 0,
      lastUpdated: new Date(),
    });
    
    this.socialStats.set(2, {
      id: 2,
      platform: "twitter",
      followers: 8200,
      connections: 0,
      stars: 0,
      lastUpdated: new Date(),
    });
    
    this.socialStats.set(3, {
      id: 3,
      platform: "linkedin",
      followers: 0,
      connections: 1100,
      stars: 0,
      lastUpdated: new Date(),
    });
    
    this.socialStats.set(4, {
      id: 4,
      platform: "github",
      followers: 0,
      connections: 0,
      stars: 234,
      lastUpdated: new Date(),
    });

    // Sample knowledge items
    this.knowledgeItems.set(1, {
      id: 1,
      title: "Server Components Architecture",
      content: "Deep dive into React Server Components and their impact on modern web architecture...",
      category: "AI/ML",
      source: "obsidian",
      connections: 12,
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    });

    this.knowledgeItems.set(2, {
      id: 2,
      title: "TanStack Router Integration",
      content: "Implementation patterns for type-safe routing with TanStack Router and RSC...",
      category: "Web Dev",
      source: "obsidian",
      connections: 8,
      updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    });

    this.knowledgeItems.set(3, {
      id: 3,
      title: "Smart Accounts & Web3 UX",
      content: "User experience patterns for smart contract wallets and crypto payments...",
      category: "Crypto",
      source: "zotero",
      connections: 15,
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    });

    // Sample recent activity
    this.recentActivity.set(1, {
      id: 1,
      description: "Starred react-server-components repo",
      type: "github_star",
      metadata: null,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    });

    this.recentActivity.set(2, {
      id: 2,
      description: "New LinkedIn connection: Sarah Chen",
      type: "linkedin_connection",
      metadata: null,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    });

    this.recentActivity.set(3, {
      id: 3,
      description: 'YouTube video: "AI in Web Development"',
      type: "youtube_video",
      metadata: null,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    });

    // Sample calendar slots
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      if (i === 1 || i === 2 || i === 4) { // Available on specific days
        this.calendarSlots.set(this.currentCalendarId++, {
          id: this.currentCalendarId,
          date: date.toISOString().split('T')[0],
          time: "10:00",
          isAvailable: true,
          title: null,
          description: null,
        });
      }
    }
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  async getMessages(userId?: number): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter(message => !userId || message.userId === userId)
      .sort((a, b) => (a.createdAt?.getTime() || 0) - (b.createdAt?.getTime() || 0));
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = this.currentMessageId++;
    const message: Message = { ...insertMessage, id, createdAt: new Date() };
    this.messages.set(id, message);
    return message;
  }

  async getSocialStats(): Promise<SocialStats[]> {
    return Array.from(this.socialStats.values());
  }

  async getKnowledgeItems(): Promise<KnowledgeItem[]> {
    return Array.from(this.knowledgeItems.values())
      .sort((a, b) => (b.updatedAt?.getTime() || 0) - (a.updatedAt?.getTime() || 0));
  }

  async createKnowledgeItem(insertItem: InsertKnowledgeItem): Promise<KnowledgeItem> {
    const id = this.currentKnowledgeId++;
    const item: KnowledgeItem = { ...insertItem, id, updatedAt: new Date() };
    this.knowledgeItems.set(id, item);
    return item;
  }

  async getRecentActivity(): Promise<RecentActivity[]> {
    return Array.from(this.recentActivity.values())
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async getCalendarSlots(): Promise<CalendarSlot[]> {
    return Array.from(this.calendarSlots.values())
      .filter(slot => slot.isAvailable)
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  async createCalendarSlot(insertSlot: InsertCalendarSlot): Promise<CalendarSlot> {
    const id = this.currentCalendarId++;
    const slot: CalendarSlot = { ...insertSlot, id };
    this.calendarSlots.set(id, slot);
    return slot;
  }
}

export const storage = new MemStorage();
