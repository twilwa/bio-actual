import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Message } from "@shared/schema";

interface CalendarComponent {
  availableSlots: Array<{
    date: string;
    time: string;
    isAvailable: boolean;
  }>;
}

function CalendarWidget({ availableSlots }: CalendarComponent) {
  const today = new Date();
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4">
      <div className="grid grid-cols-7 gap-1 text-xs text-center mb-2">
        {weekDays.map(day => (
          <div key={day} className="font-medium text-slate-500">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 7 }, (_, i) => {
          const date = new Date(today);
          date.setDate(today.getDate() + i);
          const dayNum = date.getDate();
          const isAvailable = availableSlots.some(slot => 
            new Date(slot.date).getDate() === dayNum && slot.isAvailable
          );
          
          return (
            <div
              key={i}
              className={`h-8 flex items-center justify-center rounded text-sm cursor-pointer transition-colors ${
                isAvailable
                  ? 'bg-accent/20 text-accent hover:bg-accent hover:text-white'
                  : 'text-slate-400'
              }`}
            >
              {dayNum}
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex space-x-2">
        <Button size="sm" className="bg-primary text-white hover:bg-blue-700">
          Select Time
        </Button>
        <Button variant="ghost" size="sm" className="text-slate-600 hover:text-primary">
          View Full Calendar
        </Button>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.isUser;
  const metadata = message.metadata as any;
  
  return (
    <div className={`flex items-start space-x-3 chat-message ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
          <i className="fas fa-robot text-white text-xs"></i>
        </div>
      )}
      
      <div className={`rounded-2xl p-4 max-w-lg ${
        isUser 
          ? 'bg-primary text-white rounded-tr-md' 
          : 'bg-slate-100 text-slate-800 rounded-tl-md'
      }`}>
        <p>{message.content}</p>
        
        {/* Render generative UI components */}
        {metadata?.generateUI && metadata?.uiComponent === 'calendar' && (
          <div className="mt-4">
            <CalendarWidget availableSlots={metadata?.metadata?.availableSlots || []} />
          </div>
        )}
        
        {metadata?.intent && (
          <Badge variant="secondary" className="mt-2">
            {metadata.intent}
          </Badge>
        )}
      </div>
      
      {isUser && (
        <div className="w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center flex-shrink-0">
          <i className="fas fa-user text-slate-600 text-xs"></i>
        </div>
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-start space-x-3 chat-message">
      <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
        <i className="fas fa-robot text-white text-xs"></i>
      </div>
      <div className="bg-slate-100 rounded-2xl rounded-tl-md p-4">
        <div className="typing-indicator">
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
        </div>
      </div>
    </div>
  );
}

export function ChatInterface() {
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: messages = [], isLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", { message });
      return response.json();
    },
    onMutate: () => {
      setIsTyping(true);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      setInputMessage("");
      setIsTyping(false);
    },
    onError: (error) => {
      setIsTyping(false);
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    sendMessageMutation.mutate(inputMessage);
  };

  const handleQuickAction = (action: string) => {
    const message = `I'd like to ${action.toLowerCase()}`;
    sendMessageMutation.mutate(message);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (isLoading) {
    return <div className="bg-white rounded-2xl shadow-sm border border-slate-200 h-[600px] flex items-center justify-center">
      <div className="text-slate-600">Loading chat...</div>
    </div>;
  }

  return (
    <Card className="h-[600px] flex flex-col shadow-sm">
      <CardHeader className="border-b border-slate-200">
        <h2 className="text-xl font-semibold text-slate-900">AI Assistant</h2>
        <p className="text-slate-600 text-sm">Ask me anything about scheduling, projects, or connecting with others.</p>
      </CardHeader>
      
      <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="flex items-start space-x-3 chat-message">
            <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
              <i className="fas fa-robot text-white text-xs"></i>
            </div>
            <div className="bg-slate-100 rounded-2xl rounded-tl-md p-4 max-w-md">
              <p className="text-slate-800">
                Hello! I'm your digital twin assistant. I can help you schedule meetings, explore your knowledge base, connect with your network, or discuss your projects. What would you like to do today?
              </p>
            </div>
          </div>
        )}
        
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </CardContent>
      
      <div className="p-6 border-t border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask me anything..."
              className="bg-slate-100 border-0 rounded-xl focus:ring-2 focus:ring-primary focus:bg-white"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={sendMessageMutation.isPending}
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-primary transition-colors">
              <i className="fas fa-microphone"></i>
            </button>
          </div>
          <Button 
            onClick={handleSendMessage} 
            className="bg-primary text-white hover:bg-blue-700 rounded-xl"
            disabled={sendMessageMutation.isPending}
          >
            <i className="fas fa-paper-plane"></i>
          </Button>
        </div>
        
        <div className="mt-2 flex flex-wrap gap-2">
          <Button 
            variant="secondary" 
            size="sm"
            onClick={() => handleQuickAction("Schedule meeting")}
            className="bg-slate-200 text-slate-700 hover:bg-slate-300"
          >
            Schedule meeting
          </Button>
          <Button 
            variant="secondary" 
            size="sm"
            onClick={() => handleQuickAction("Find content")}
            className="bg-slate-200 text-slate-700 hover:bg-slate-300"
          >
            Find content
          </Button>
          <Button 
            variant="secondary" 
            size="sm"
            onClick={() => handleQuickAction("Connect users")}
            className="bg-slate-200 text-slate-700 hover:bg-slate-300"
          >
            Connect users
          </Button>
        </div>
      </div>
    </Card>
  );
}
