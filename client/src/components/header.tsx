import { Button } from "@/components/ui/button";
import { Bot, User } from "lucide-react";

export default function Header() {
  const handleConnectWallet = () => {
    // TODO: Implement Particle Connect/Dynamic.xyz integration
    console.log("Connect wallet clicked");
  };

  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Bot className="text-white text-sm" />
              </div>
              <span className="text-xl font-semibold text-slate-900">DigitalTwin</span>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-slate-600 hover:text-primary transition-colors duration-200 font-medium">Dashboard</a>
              <a href="#" className="text-slate-600 hover:text-primary transition-colors duration-200 font-medium">Schedule</a>
              <a href="#" className="text-slate-600 hover:text-primary transition-colors duration-200 font-medium">Knowledge</a>
              <a href="#" className="text-slate-600 hover:text-primary transition-colors duration-200 font-medium">Connect</a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Button onClick={handleConnectWallet} className="bg-primary text-white hover:bg-blue-700 transition-colors duration-200">
              Connect Wallet
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-600 hover:text-primary transition-colors duration-200">
              <User className="text-xl" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
