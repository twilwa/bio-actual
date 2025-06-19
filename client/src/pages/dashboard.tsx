import { CyberpunkBackground, MatrixRain } from "@/components/cyberpunk-background";
import { ChatInterface } from "@/components/chat-interface";
import { CyberHeader } from "@/components/cyber-header";
import { DataStream } from "@/components/data-stream";

export default function Dashboard() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <CyberpunkBackground />
      <MatrixRain />
      
      <div className="relative z-10">
        <CyberHeader />
        
        <main className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main chat terminal */}
            <div className="lg:col-span-3">
              <ChatInterface />
            </div>
            
            {/* Data stream sidebar */}
            <div className="lg:col-span-1">
              <DataStream />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
