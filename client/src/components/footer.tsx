export function Footer() {
  const footerSections = [
    {
      title: "Features",
      links: [
        { name: "AI Scheduling", href: "#" },
        { name: "Knowledge Base", href: "#" },
        { name: "Social Integration", href: "#" },
        { name: "Smart Payments", href: "#" },
      ]
    },
    {
      title: "Connect",
      links: [
        { name: "GitHub", href: "#" },
        { name: "Twitter", href: "#" },
        { name: "LinkedIn", href: "#" },
        { name: "YouTube", href: "#" },
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Documentation", href: "#" },
        { name: "API Reference", href: "#" },
        { name: "Contact", href: "#" },
        { name: "Privacy", href: "#" },
      ]
    }
  ];

  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <i className="fas fa-robot text-white text-sm"></i>
              </div>
              <span className="text-xl font-semibold text-slate-900">DigitalTwin</span>
            </div>
            <p className="text-slate-600 text-sm">
              Your AI-powered digital twin for scheduling, networking, and knowledge sharing.
            </p>
          </div>
          
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-slate-900 mb-4">{section.title}</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      className="hover:text-primary transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-slate-200 mt-8 pt-8 text-center text-sm text-slate-600">
          <p>&copy; 2024 DigitalTwin. Powered by React Server Components, AI SDK, and TanStack.</p>
        </div>
      </div>
    </footer>
  );
}
