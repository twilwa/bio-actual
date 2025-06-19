import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function CyberHeader() {
  const { toast } = useToast();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      const response = await fetch("/api/auth/connect-wallet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      
      const result = await response.json();
      
      if (result.success) {
        toast({
          title: "NEURAL LINK ESTABLISHED",
          description: "Connection authenticated",
        });
      }
    } catch (error) {
      toast({
        title: "CONNECTION FAILED",
        description: "Authentication error",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <header className="border-b border-primary/20 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Terminal logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 neon-border bg-background flex items-center justify-center">
              <span className="text-primary text-xs font-bold">◉</span>
            </div>
            <div className="flex flex-col">
              <span 
                className="glitch-text text-lg font-bold tracking-wider" 
                data-text="NEURAL.NET"
              >
                NEURAL.NET
              </span>
              <span className="text-xs text-muted-foreground">DIGITAL_TWIN_v2.1</span>
            </div>
          </div>

          {/* Status indicators */}
          <div className="hidden md:flex items-center space-x-6 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse-glow"></div>
              <span className="text-primary">ONLINE</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-muted-foreground">SECURE</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-warning-orange rounded-full"></div>
              <span className="text-muted-foreground">SYNCING</span>
            </div>
          </div>

          {/* Connect button */}
          <Button 
            onClick={handleConnect}
            className="cyber-button h-8 px-4 text-xs"
            disabled={isConnecting}
          >
            {isConnecting ? "LINKING..." : "CONNECT"}
          </Button>
        </div>
      </div>
    </header>
  );
}