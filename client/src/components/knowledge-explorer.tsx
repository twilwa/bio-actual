import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Lightbulb, Code, Wallet, Expand } from "lucide-react";
import type { KnowledgeItem } from "@shared/schema";

function formatTimeAgo(date: Date | string | null | undefined): string {
  if (!date) return 'Unknown';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
    return 'Unknown';
  }
  
  const now = new Date();
  const diff = now.getTime() - dateObj.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  if (days < 14) return '1 week ago';
  return `${Math.floor(days / 7)} weeks ago`;
}

function getCategoryIcon(category: string) {
  switch (category.toLowerCase()) {
    case 'ai/ml':
      return <Lightbulb className="w-5 h-5 text-white" />;
    case 'web dev':
      return <Code className="w-5 h-5 text-white" />;
    case 'crypto':
      return <Wallet className="w-5 h-5 text-white" />;
    default:
      return <Lightbulb className="w-5 h-5 text-white" />;
  }
}

function getCategoryGradient(category: string) {
  switch (category.toLowerCase()) {
    case 'ai/ml':
      return 'bg-gradient-to-br from-blue-500 to-purple-600';
    case 'web dev':
      return 'bg-gradient-to-br from-green-500 to-teal-600';
    case 'crypto':
      return 'bg-gradient-to-br from-purple-500 to-pink-600';
    default:
      return 'bg-gradient-to-br from-blue-500 to-purple-600';
  }
}

export default function KnowledgeExplorer() {
  const { data: knowledgeItems = [], isLoading } = useQuery<KnowledgeItem[]>({
    queryKey: ["/api/knowledge"]
  });

  if (isLoading) {
    return (
      <Card className="p-8">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-200 rounded w-1/4 mx-auto mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-slate-100 rounded-xl p-6 h-48"></div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8">
      <div className="flex items-center justify-between mb-6">
        <CardTitle className="text-2xl font-semibold text-slate-900">Knowledge Explorer</CardTitle>
        <Button variant="ghost" size="icon" className="text-primary hover:text-blue-700 transition-colors">
          <Expand className="w-5 h-5" />
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {knowledgeItems.map((item) => (
          <div key={item.id} className="bg-slate-50 rounded-xl p-6 hover:shadow-md transition-all duration-200 cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 ${getCategoryGradient(item.category)} rounded-lg flex items-center justify-center`}>
                {getCategoryIcon(item.category)}
              </div>
              <Badge variant="secondary" className="text-xs text-slate-500 bg-slate-200">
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
              <span>Updated {formatTimeAgo(item.lastUpdated || new Date())}</span>
              <span>{item.connections} connections</span>
            </div>
            
            {item.tags && item.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {item.tags.slice(0, 3).map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {item.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{item.tags.length - 3}
                  </Badge>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
