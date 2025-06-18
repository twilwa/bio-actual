export interface SocialStats {
  youtube: { followers: number };
  twitter: { followers: number };
  linkedin: { connections: number };
  github: { stars: number };
}

export interface ActivityItem {
  id: string;
  type: 'github' | 'linkedin' | 'youtube' | 'twitter';
  description: string;
  timestamp: string;
}

export interface ChatMessage {
  id: number;
  content: string;
  role: 'user' | 'assistant';
  timestamp?: Date;
  generativeUI?: {
    type: 'calendar' | 'knowledge' | 'social' | 'payment';
    data: any;
  };
}

export interface GenerativeUIProps {
  type: 'calendar' | 'knowledge' | 'social' | 'payment';
  data: any;
}
