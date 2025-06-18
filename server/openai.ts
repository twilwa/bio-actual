import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export interface ChatResponse {
  message: string;
  intent: 'schedule' | 'knowledge' | 'connect' | 'general' | 'payment';
  generateUI?: boolean;
  uiComponent?: string;
  metadata?: any;
}

export async function generateChatResponse(
  userMessage: string,
  context?: {
    socialStats?: any[];
    knowledgeItems?: any[];
    recentActivity?: any[];
    calendarSlots?: any[];
  }
): Promise<ChatResponse> {
  try {
    const systemPrompt = `You are a digital twin AI assistant that helps with scheduling, knowledge exploration, networking, and project discussions. 

Context available:
- Social media stats: ${context?.socialStats ? JSON.stringify(context.socialStats) : 'None'}
- Knowledge base items: ${context?.knowledgeItems ? JSON.stringify(context.knowledgeItems) : 'None'}
- Recent activity: ${context?.recentActivity ? JSON.stringify(context.recentActivity) : 'None'}
- Calendar availability: ${context?.calendarSlots ? JSON.stringify(context.calendarSlots) : 'None'}

Based on the user's message, determine their intent and provide a helpful response. If the intent requires special UI components (like calendar, knowledge explorer, or payment interface), set generateUI to true and specify the component.

Respond with JSON in this format:
{
  "message": "Your response message",
  "intent": "schedule|knowledge|connect|general|payment",
  "generateUI": true/false,
  "uiComponent": "calendar|knowledge|payment|null",
  "metadata": {...any additional data for the UI component}
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');

    return {
      message: result.message || "I'm here to help! How can I assist you today?",
      intent: result.intent || 'general',
      generateUI: result.generateUI || false,
      uiComponent: result.uiComponent || null,
      metadata: result.metadata || null,
    };
  } catch (error) {
    console.error("OpenAI API error:", error);
    return {
      message: "I apologize, but I'm having trouble processing your request right now. Please try again.",
      intent: 'general',
      generateUI: false,
    };
  }
}

export async function generateSchedulingSuggestions(
  userPreferences: string,
  availableSlots: any[]
): Promise<{
  suggestions: Array<{
    date: string;
    time: string;
    reason: string;
  }>;
}> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `Based on user preferences and available calendar slots, suggest the best meeting times with explanations. Respond with JSON in this format:
          {
            "suggestions": [
              {
                "date": "YYYY-MM-DD",
                "time": "HH:MM",
                "reason": "Explanation for why this time works well"
              }
            ]
          }`
        },
        {
          role: "user",
          content: `User preferences: ${userPreferences}
          Available slots: ${JSON.stringify(availableSlots)}`
        }
      ],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content || '{"suggestions": []}');
  } catch (error) {
    console.error("Scheduling suggestions error:", error);
    return { suggestions: [] };
  }
}
