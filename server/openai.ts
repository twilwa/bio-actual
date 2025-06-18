import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_KEY || "demo_key" 
});

export interface ChatResponse {
  content: string;
  generativeUI?: {
    type: 'calendar' | 'knowledge' | 'social' | 'payment';
    data: any;
  };
}

export async function generateChatResponse(
  message: string,
  context?: {
    userId: number;
    previousMessages?: Array<{ role: string; content: string }>;
    userProfile?: any;
    socialConnections?: any[];
    knowledgeItems?: any[];
  }
): Promise<ChatResponse> {
  try {
    const systemPrompt = `You are a digital twin AI assistant. You help users with:
1. Scheduling meetings and calendar management
2. Exploring their knowledge base (Obsidian vault, Zotero library, GitHub repos)
3. Connecting with their social network (YouTube, Twitter, LinkedIn, GitHub)
4. Managing projects and providing insights

Based on the user's message, provide helpful responses and determine if you need to show specialized UI components.

User context: ${context ? JSON.stringify(context) : 'No additional context'}

Respond with JSON in this format:
{
  "content": "Your helpful response text",
  "generativeUI": {
    "type": "calendar|knowledge|social|payment|null",
    "data": "relevant data object or null"
  }
}`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...(context?.previousMessages || []),
      { role: "user", content: message }
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages,
      response_format: { type: "json_object" },
      max_tokens: 500,
    });

    const result = JSON.parse(response.choices[0].message.content || '{"content": "I apologize, but I encountered an error processing your request."}');
    
    return {
      content: result.content,
      generativeUI: result.generativeUI
    };
  } catch (error) {
    console.error("OpenAI API error:", error);
    return {
      content: "I'm sorry, I'm having trouble processing your request right now. Please try again later."
    };
  }
}

export async function generateMeetingSlots(
  preferences: {
    duration?: number;
    timeRange?: string;
    excludeDays?: string[];
  } = {}
): Promise<Array<{ date: string; time: string; available: boolean }>> {
  try {
    const prompt = `Generate available meeting slots for the next week based on these preferences:
Duration: ${preferences.duration || 30} minutes
Time range: ${preferences.timeRange || '9 AM - 5 PM'}
Exclude: ${preferences.excludeDays?.join(', ') || 'weekends'}

Return JSON array of slots with format:
[{"date": "YYYY-MM-DD", "time": "HH:MM", "available": true}]`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || '{"slots": []}');
    return result.slots || [];
  } catch (error) {
    console.error("Error generating meeting slots:", error);
    return [];
  }
}
