export interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  metadata?: {
    intent?: 'schedule' | 'knowledge' | 'connect' | 'general' | 'payment';
    generateUI?: boolean;
    uiComponent?: string;
    data?: any;
  };
}

export interface SocialConnection {
  platform: string;
  username: string;
  followers?: number;
  connections?: number;
  lastActivity: Date;
}

export interface KnowledgeNode {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  connections: string[];
  source: 'obsidian' | 'zotero' | 'github' | 'manual';
  lastUpdated: Date;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  duration: number;
  type: 'meeting' | 'focus' | 'break';
  participants?: string[];
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  paymentMethod: 'card' | 'crypto';
  metadata?: any;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferences: {
    timezone: string;
    workingHours: {
      start: string;
      end: string;
    };
    notifications: boolean;
  };
  socialConnections: SocialConnection[];
  subscription?: {
    tier: 'free' | 'premium';
    expiresAt?: Date;
  };
}
