import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  
  return (
    <div className="terminal-window p-4 mt-4">
      <div className="text-primary text-xs mb-3 font-mono">
        ▸ SCHEDULING_MATRIX
      </div>
      <div className="grid grid-cols-7 gap-1 text-xs text-center mb-2">
        {weekDays.map(day => (
          <div key={day} className="font-mono text-muted-foreground">{day}</div>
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
              className={`h-8 flex items-center justify-center text-xs cursor-pointer transition-all font-mono ${
                isAvailable
                  ? 'text-primary border border-primary/30 hover:bg-primary hover:text-background'
                  : 'text-muted-foreground border border-muted'
              }`}
            >
              {dayNum.toString().padStart(2, '0')}
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex space-x-2">
        <button className="cyber-button flex-1 h-8 text-xs">
          SELECT_TIME
        </button>
        <button className="cyber-button flex-1 h-8 text-xs">
          VIEW_ALL
        </button>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.isUser;
  const metadata = message.metadata as any;
  
  return (
    <div className={`flex items-start space-x-3 chat-message font-mono text-sm ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="w-6 h-6 neon-border bg-background flex items-center justify-center flex-shrink-0">
          <span className="text-primary text-xs">◉</span>
        </div>
      )}
      
      <div className={`p-3 max-w-lg border ${
        isUser 
          ? 'border-accent bg-accent/10 text-accent' 
          : 'border-primary/30 bg-primary/5 text-foreground'
      }`}>
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-xs text-muted-foreground">
            {isUser ? '[USER]' : '[NEURAL]'}
          </span>
          <span className="text-xs text-muted-foreground">
            {new Date().toLocaleTimeString('en-US', { hour12: false })}
          </span>
        </div>
        <p className="leading-relaxed">{message.content}</p>
        
        {/* Render generative UI components */}
        {metadata?.generateUI && metadata?.uiComponent === 'calendar' && (
          <CalendarWidget availableSlots={metadata?.metadata?.availableSlots || []} />
        )}
        
        {metadata?.intent && (
          <div className="mt-2">
            <span className="text-xs px-2 py-1 border border-accent/30 text-accent">
              [{metadata.intent.toUpperCase()}]
            </span>
          </div>
        )}
      </div>
      
      {isUser && (
        <div className="w-6 h-6 border border-accent bg-background flex items-center justify-center flex-shrink-0">
          <span className="text-accent text-xs">▸</span>
        </div>
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-start space-x-3 chat-message font-mono text-sm">
      <div className="w-6 h-6 neon-border bg-background flex items-center justify-center flex-shrink-0">
        <span className="text-primary text-xs">◉</span>
      </div>
      <div className="border border-primary/30 bg-primary/5 p-3">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-xs text-muted-foreground">[NEURAL]</span>
          <span className="text-xs text-muted-foreground">PROCESSING...</span>
        </div>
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
    return <div className="terminal-window h-[600px] flex items-center justify-center">
      <div className="text-primary font-mono">INITIALIZING NEURAL INTERFACE...</div>
    </div>;
  }

  return (
    <div className="terminal-window h-[600px] flex flex-col">
      <div className="border-b border-primary/20 p-4">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-primary text-xs font-mono">▸</span>
          <span className="glitch-text text-sm font-bold tracking-wider" data-text="NEURAL_INTERFACE">
            NEURAL_INTERFACE
          </span>
        </div>
        <div className="text-xs text-muted-foreground font-mono">
          &gt; DIGITAL_TWIN_ACTIVE | READY_FOR_INPUT
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 cyber-grid">
        {messages.length === 0 && (
          <div className="flex items-start space-x-3 chat-message font-mono text-sm">
            <div className="w-6 h-6 neon-border bg-background flex items-center justify-center flex-shrink-0">
              <span className="text-primary text-xs">◉</span>
            </div>
            <div className="border border-primary/30 bg-primary/5 p-3 max-w-md">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs text-muted-foreground">[NEURAL]</span>
                <span className="text-xs text-muted-foreground">INIT</span>
              </div>
              <p className="leading-relaxed">
                Neural interface online. I can assist with scheduling, knowledge queries, network connections, and project discussions. Enter your command.
              </p>
            </div>
          </div>
        )}
        
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-4 border-t border-primary/20">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="&gt; enter command..."
              className="bg-background border border-primary/30 text-primary font-mono text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={sendMessageMutation.isPending}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary/50 text-xs font-mono">
              {sendMessageMutation.isPending ? "SENDING..." : "READY"}
            </div>
          </div>
          <button 
            onClick={handleSendMessage} 
            className="cyber-button h-10 px-4 text-xs"
            disabled={sendMessageMutation.isPending}
          >
            EXECUTE
          </button>
        </div>
        
        <div className="mt-3 flex flex-wrap gap-2">
          <button 
            onClick={() => handleQuickAction("Schedule meeting")}
            className="text-xs px-3 py-1 border border-accent/30 text-accent hover:bg-accent hover:text-background transition-all font-mono"
          >
            SCHEDULE
          </button>
          <button 
            onClick={() => handleQuickAction("Find content")}
            className="text-xs px-3 py-1 border border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan hover:text-background transition-all font-mono"
          >
            SEARCH
          </button>
          <button 
            onClick={() => handleQuickAction("Connect users")}
            className="text-xs px-3 py-1 border border-neon-purple/30 text-neon-purple hover:bg-neon-purple hover:text-background transition-all font-mono"
          >
            CONNECT
          </button>
        </div>
      </div>
    </div>
  );
}
