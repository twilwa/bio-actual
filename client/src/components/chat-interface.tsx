import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, User, Send, Mic } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { ChatMessage, GenerativeUIProps } from "@/lib/types";

interface CalendarUIProps {
  data: any;
}

function CalendarUI({ data }: CalendarUIProps) {
  const availableSlots = [
    { date: 16, available: true },
    { date: 17, available: true },
    { date: 19, available: true },
  ];

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 mt-4">
      <div className="grid grid-cols-7 gap-1 text-xs text-center mb-2">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => (
          <div key={day} className="font-medium text-slate-500">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {[15, 16, 17, 18, 19, 20, 21].map(date => {
          const slot = availableSlots.find(s => s.date === date);
          return (
            <div
              key={date}
              className={`h-8 flex items-center justify-center rounded text-sm cursor-pointer transition-colors ${
                slot?.available
                  ? "bg-accent/20 text-accent hover:bg-accent hover:text-white"
                  : "text-slate-400"
              }`}
            >
              {date}
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex space-x-2">
        <Button size="sm" className="bg-primary text-white hover:bg-blue-700">
          Select Time
        </Button>
        <Button variant="ghost" size="sm" className="text-slate-600 hover:text-primary text-sm">
          View Full Calendar
        </Button>
      </div>
    </div>
  );
}

function GenerativeUI({ type, data }: GenerativeUIProps) {
  switch (type) {
    case 'calendar':
      return <CalendarUI data={data} />;
    default:
      return null;
  }
}

function TypingIndicator() {
  return (
    <div className="flex items-start space-x-3 animate-fade-in">
      <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
        <Bot className="text-white text-xs" />
      </div>
      <div className="bg-slate-100 rounded-2xl rounded-tl-md p-4">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-slate-400 rounded-full animate-typing"></div>
          <div className="w-2 h-2 bg-slate-400 rounded-full animate-typing" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-slate-400 rounded-full animate-typing" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
}

export default function ChatInterface() {
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data: messages = [], isLoading } = useQuery<ChatMessage[]>({
    queryKey: ["/api/messages"]
  });

  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", { message });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, chatMutation.isPending]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;
    
    const messageText = message;
    setMessage("");
    chatMutation.mutate(messageText);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    "Schedule meeting",
    "Find content", 
    "Connect users"
  ];

  const handleQuickAction = (action: string) => {
    setMessage(`I'd like to ${action.toLowerCase()}`);
  };

  if (isLoading) {
    return (
      <Card className="h-[600px] flex items-center justify-center">
        <div className="text-center">
          <Bot className="w-8 h-8 mx-auto mb-2 text-primary animate-pulse" />
          <p className="text-slate-600">Loading chat...</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader className="border-b border-slate-200">
        <CardTitle className="text-xl font-semibold text-slate-900">AI Assistant</CardTitle>
        <p className="text-slate-600 text-sm">Ask me anything about scheduling, projects, or connecting with others.</p>
      </CardHeader>
      
      <CardContent className="flex-1 overflow-y-auto p-6 space-y-4 chat-messages">
        {/* Initial AI greeting */}
        {messages.length === 0 && (
          <div className="flex items-start space-x-3 animate-fade-in">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
              <Bot className="text-white text-xs" />
            </div>
            <div className="bg-slate-100 rounded-2xl rounded-tl-md p-4 max-w-md">
              <p className="text-slate-800">
                Hello! I'm your digital twin assistant. I can help you schedule meetings, explore your knowledge base, 
                connect with your network, or discuss your projects. What would you like to do today?
              </p>
            </div>
          </div>
        )}

        {/* Chat messages */}
        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-start space-x-3 ${msg.role === 'user' ? 'justify-end' : ''} animate-fade-in`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="text-white text-xs" />
              </div>
            )}
            <div className={`${
              msg.role === 'user' 
                ? 'bg-primary text-white rounded-tr-md' 
                : 'bg-slate-100 text-slate-800 rounded-tl-md'
            } rounded-2xl p-4 max-w-lg`}>
              <p>{msg.content}</p>
              {msg.generativeUI && (
                <GenerativeUI type={msg.generativeUI.type} data={msg.generativeUI.data} />
              )}
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="text-slate-600 text-xs" />
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {chatMutation.isPending && <TypingIndicator />}
        
        <div ref={messagesEndRef} />
      </CardContent>
      
      {/* Chat input */}
      <div className="p-6 border-t border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <Input
              type="text"
              placeholder="Ask me anything..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full bg-slate-100 border-0 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:bg-white transition-all duration-200"
              disabled={chatMutation.isPending}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
            >
              <Mic className="w-4 h-4" />
            </Button>
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!message.trim() || chatMutation.isPending}
            className="bg-primary text-white p-3 rounded-xl hover:bg-blue-700 transition-colors duration-200"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="mt-2 flex flex-wrap gap-2">
          {quickActions.map((action) => (
            <Button
              key={action}
              variant="secondary"
              size="sm"
              onClick={() => handleQuickAction(action)}
              className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-sm hover:bg-slate-300 transition-colors"
            >
              {action}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
}
