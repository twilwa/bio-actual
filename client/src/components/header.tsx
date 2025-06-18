import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function Header() {
  const { toast } = useToast();

  const handleConnectWallet = async () => {
    try {
      const response = await fetch("/api/auth/connect-wallet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      
      const result = await response.json();
      
      if (result.success) {
        toast({
          title: "Wallet Connection",
          description: "Wallet connection initiated successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Connection Error",
        description: "Failed to connect wallet",
        variant: "destructive",
      });
    }
  };

  return (
    <header className="glass-effect border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <i className="fas fa-robot text-white text-sm"></i>
              </div>
              <span className="text-xl font-semibold text-slate-900">DigitalTwin</span>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-slate-600 hover:text-primary transition-colors duration-200 font-medium">
                Dashboard
              </a>
              <a href="#" className="text-slate-600 hover:text-primary transition-colors duration-200 font-medium">
                Schedule
              </a>
              <a href="#" className="text-slate-600 hover:text-primary transition-colors duration-200 font-medium">
                Knowledge
              </a>
              <a href="#" className="text-slate-600 hover:text-primary transition-colors duration-200 font-medium">
                Connect
              </a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Button onClick={handleConnectWallet} className="bg-primary text-white hover:bg-blue-700">
              Connect Wallet
            </Button>
            <button className="text-slate-600 hover:text-primary transition-colors duration-200">
              <i className="fas fa-user-circle text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
