import { Bot } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Bot className="text-white text-sm" />
              </div>
              <span className="text-xl font-semibold text-slate-900">DigitalTwin</span>
            </div>
            <p className="text-slate-600 text-sm">Your AI-powered digital twin for scheduling, networking, and knowledge sharing.</p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-primary transition-colors">AI Scheduling</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Knowledge Base</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Social Integration</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Smart Payments</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-primary transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">YouTube</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 mt-8 pt-8 text-center text-sm text-slate-600">
          <p>&copy; 2024 DigitalTwin. Powered by React Server Components, AI SDK, and TanStack.</p>
        </div>
      </div>
    </footer>
  );
}
