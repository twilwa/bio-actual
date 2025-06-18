import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { KnowledgeItem } from "@shared/schema";

function getCategoryIcon(category: string) {
  const iconMap: Record<string, { icon: string; gradient: string }> = {
    "AI/ML": { icon: "fas fa-lightbulb", gradient: "from-blue-500 to-purple-600" },
    "Web Dev": { icon: "fas fa-code", gradient: "from-green-500 to-teal-600" },
    "Crypto": { icon: "fas fa-wallet", gradient: "from-purple-500 to-pink-600" },
    default: { icon: "fas fa-book", gradient: "from-slate-500 to-slate-600" }
  };
  
  return iconMap[category] || iconMap.default;
}

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffInDays === 0) return "Today";
  if (diffInDays === 1) return "Yesterday";
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
  
  return `${Math.floor(diffInDays / 30)} months ago`;
}

export function KnowledgeExplorer() {
  const { data: knowledgeItems = [], isLoading } = useQuery<KnowledgeItem[]>({
    queryKey: ["/api/knowledge"],
  });

  if (isLoading) {
    return (
      <Card className="shadow-sm">
        <CardContent className="p-8">
          <div className="text-center text-slate-600">Loading knowledge base...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <h2 className="text-2xl font-semibold text-slate-900">Knowledge Explorer</h2>
        <Button variant="ghost" className="text-primary hover:text-blue-700">
          <i className="fas fa-expand-alt"></i>
        </Button>
      </CardHeader>
      
      <CardContent className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {knowledgeItems.map((item) => {
            const { icon, gradient } = getCategoryIcon(item.category || "");
            
            return (
              <div
                key={item.id}
                className="bg-slate-50 rounded-xl p-6 hover:shadow-md transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center`}>
                    <i className={`${icon} text-white`}></i>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {item.category}
                  </Badge>
                </div>
                
                <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                  {item.content}
                </p>
                
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    Updated {item.updatedAt ? formatRelativeTime(new Date(item.updatedAt)) : "recently"}
                  </span>
                  <span>{item.connections} connections</span>
                </div>
              </div>
            );
          })}
        </div>
        
        {knowledgeItems.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-search text-slate-400 text-xl"></i>
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">No Knowledge Items Found</h3>
            <p className="text-slate-600">Your knowledge base will appear here once connected.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
