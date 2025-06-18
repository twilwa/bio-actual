import { Header } from "@/components/header";
import { ChatInterface } from "@/components/chat-interface";
import { Sidebar } from "@/components/sidebar";
import { KnowledgeExplorer } from "@/components/knowledge-explorer";
import { PaymentSection } from "@/components/payment-section";
import { Footer } from "@/components/footer";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ChatInterface />
          </div>
          <div>
            <Sidebar />
          </div>
        </div>

        <div className="mt-12 space-y-8">
          <KnowledgeExplorer />
          <PaymentSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
