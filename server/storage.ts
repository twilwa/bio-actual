import { 
  users, 
  messages, 
  socialConnections, 
  knowledgeItems, 
  meetings,
  type User, 
  type InsertUser, 
  type Message, 
  type InsertMessage,
  type SocialConnection,
  type InsertSocialConnection,
  type KnowledgeItem,
  type InsertKnowledgeItem,
  type Meeting,
  type InsertMeeting
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Message operations
  getMessages(userId: number, limit?: number): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  
  // Social connection operations
  getSocialConnections(userId: number): Promise<SocialConnection[]>;
  createSocialConnection(connection: InsertSocialConnection): Promise<SocialConnection>;
  
  // Knowledge operations
  getKnowledgeItems(userId: number): Promise<KnowledgeItem[]>;
  createKnowledgeItem(item: InsertKnowledgeItem): Promise<KnowledgeItem>;
  
  // Meeting operations
  getMeetings(userId: number): Promise<Meeting[]>;
  createMeeting(meeting: InsertMeeting): Promise<Meeting>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private messages: Map<number, Message>;
  private socialConnections: Map<number, SocialConnection>;
  private knowledgeItems: Map<number, KnowledgeItem>;
  private meetings: Map<number, Meeting>;
  private currentId: number;

  constructor() {
    this.users = new Map();
    this.messages = new Map();
    this.socialConnections = new Map();
    this.knowledgeItems = new Map();
    this.meetings = new Map();
    this.currentId = 1;
    
    // Initialize with demo data
    this.initializeDemoData();
  }

  private initializeDemoData() {
    // Create demo user
    const demoUser: User = {
      id: 1,
      username: "digitaltwin",
      email: "demo@digitaltwin.ai",
      firstName: "Digital",
      lastName: "Twin",
      profileImageUrl: null,
      walletAddress: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(1, demoUser);

    // Social connections
    const connections: SocialConnection[] = [
      {
        id: 1,
        userId: 1,
        platform: "youtube",
        username: "digitaltwin",
        followerCount: 12400,
        connectionCount: null,
        lastUpdated: new Date(),
      },
      {
        id: 2,
        userId: 1,
        platform: "twitter",
        username: "digitaltwin",
        followerCount: 8200,
        connectionCount: null,
        lastUpdated: new Date(),
      },
      {
        id: 3,
        userId: 1,
        platform: "linkedin",
        username: "digitaltwin",
        followerCount: null,
        connectionCount: 1100,
        lastUpdated: new Date(),
      },
      {
        id: 4,
        userId: 1,
        platform: "github",
        username: "digitaltwin",
        followerCount: 234,
        connectionCount: null,
        lastUpdated: new Date(),
      },
    ];
    
    connections.forEach(conn => this.socialConnections.set(conn.id, conn));

    // Knowledge items
    const knowledge: KnowledgeItem[] = [
      {
        id: 1,
        userId: 1,
        title: "Server Components Architecture",
        content: "Deep dive into React Server Components and their impact on modern web architecture...",
        category: "AI/ML",
        source: "obsidian",
        tags: ["react", "server-components", "architecture"],
        connections: 12,
        lastUpdated: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
      {
        id: 2,
        userId: 1,
        title: "TanStack Router Integration",
        content: "Implementation patterns for type-safe routing with TanStack Router and RSC...",
        category: "Web Dev",
        source: "zotero",
        tags: ["tanstack", "router", "typescript"],
        connections: 8,
        lastUpdated: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      },
      {
        id: 3,
        userId: 1,
        title: "Smart Accounts & Web3 UX",
        content: "User experience patterns for smart contract wallets and crypto payments...",
        category: "Crypto",
        source: "github",
        tags: ["web3", "smart-accounts", "ux"],
        connections: 15,
        lastUpdated: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      },
    ];
    
    knowledge.forEach(item => this.knowledgeItems.set(item.id, item));
    this.currentId = 10; // Start IDs from 10
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getMessages(userId: number, limit: number = 50): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter(message => message.userId === userId)
      .sort((a, b) => (a.timestamp?.getTime() || 0) - (b.timestamp?.getTime() || 0))
      .slice(-limit);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = this.currentId++;
    const message: Message = {
      ...insertMessage,
      id,
      timestamp: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async getSocialConnections(userId: number): Promise<SocialConnection[]> {
    return Array.from(this.socialConnections.values())
      .filter(conn => conn.userId === userId);
  }

  async createSocialConnection(insertConnection: InsertSocialConnection): Promise<SocialConnection> {
    const id = this.currentId++;
    const connection: SocialConnection = {
      ...insertConnection,
      id,
      lastUpdated: new Date(),
    };
    this.socialConnections.set(id, connection);
    return connection;
  }

  async getKnowledgeItems(userId: number): Promise<KnowledgeItem[]> {
    return Array.from(this.knowledgeItems.values())
      .filter(item => item.userId === userId)
      .sort((a, b) => (b.lastUpdated?.getTime() || 0) - (a.lastUpdated?.getTime() || 0));
  }

  async createKnowledgeItem(insertItem: InsertKnowledgeItem): Promise<KnowledgeItem> {
    const id = this.currentId++;
    const item: KnowledgeItem = {
      ...insertItem,
      id,
      lastUpdated: new Date(),
    };
    this.knowledgeItems.set(id, item);
    return item;
  }

  async getMeetings(userId: number): Promise<Meeting[]> {
    return Array.from(this.meetings.values())
      .filter(meeting => meeting.userId === userId)
      .sort((a, b) => (a.scheduledTime?.getTime() || 0) - (b.scheduledTime?.getTime() || 0));
  }

  async createMeeting(insertMeeting: InsertMeeting): Promise<Meeting> {
    const id = this.currentId++;
    const meeting: Meeting = {
      ...insertMeeting,
      id,
      status: "scheduled",
      createdAt: new Date(),
    };
    this.meetings.set(id, meeting);
    return meeting;
  }
}

export const storage = new MemStorage();
