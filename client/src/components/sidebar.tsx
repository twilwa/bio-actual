import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { 
  Youtube, 
  Twitter,
  Linkedin,
  Github,
  Calendar,
  Search,
  Share,
  FileText,
  GraduationCap,
  Code,
  CalendarPlus
} from "lucide-react";
import type { SocialConnection, KnowledgeItem } from "@shared/schema";

function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  
  if (days > 0) {
    return `${days} day${days > 1 ? 's' : ''} ago`;
  } else if (hours > 0) {
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else {
    return 'Recently';
  }
}

export default function Sidebar() {
  const { data: socialConnections = [] } = useQuery<SocialConnection[]>({
    queryKey: ["/api/social-connections"]
  });

  const { data: knowledgeItems = [] } = useQuery<KnowledgeItem[]>({
    queryKey: ["/api/knowledge"]
  });

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'youtube': return <Youtube className="w-4 h-4 text-red-500" />;
      case 'twitter': return <Twitter className="w-4 h-4 text-blue-500" />;
      case 'linkedin': return <Linkedin className="w-4 h-4 text-blue-600" />;
      case 'github': return <Github className="w-4 h-4 text-slate-800" />;
      default: return null;
    }
  };

  const getSocialLabel = (platform: string) => {
    switch (platform) {
      case 'youtube': return 'YouTube';
      case 'twitter': return 'X (Twitter)';
      case 'linkedin': return 'LinkedIn';
      case 'github': return 'GitHub';
      default: return platform;
    }
  };

  const getSocialCount = (connection: SocialConnection) => {
    if (connection.platform === 'linkedin') {
      return `${formatNumber(connection.connectionCount || 0)} connections`;
    } else if (connection.platform === 'github') {
      return `${formatNumber(connection.followerCount || 0)} stars`;
    } else {
      return `${formatNumber(connection.followerCount || 0)} followers`;
    }
  };

  // Generate recent activity from knowledge items and social connections
  const recentActivity = [
    {
      type: 'github' as const,
      description: 'Starred react-server-components repo',
      timestamp: '2 hours ago',
      color: 'bg-accent'
    },
    {
      type: 'linkedin' as const,
      description: 'New LinkedIn connection: Sarah Chen',
      timestamp: '4 hours ago',
      color: 'bg-blue-500'
    },
    {
      type: 'youtube' as const,
      description: 'YouTube video: "AI in Web Development"',
      timestamp: '1 day ago',
      color: 'bg-red-500'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900">Activity Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {socialConnections.map((connection) => (
            <div key={connection.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getSocialIcon(connection.platform)}
                <span className="text-sm font-medium text-slate-700">
                  {getSocialLabel(connection.platform)}
                </span>
              </div>
              <span className="text-sm text-slate-600">
                {getSocialCount(connection)}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className={`w-2 h-2 ${activity.color} rounded-full mt-2 flex-shrink-0`}></div>
              <div>
                <p className="text-sm text-slate-800">{activity.description}</p>
                <p className="text-xs text-slate-500">{activity.timestamp}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Knowledge Base Quick Access */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900">Knowledge Base</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="ghost" className="w-full justify-start p-3 h-auto">
            <FileText className="w-4 h-4 text-amber-500 mr-3" />
            <div className="text-left">
              <p className="text-sm font-medium text-slate-800">Obsidian Vault</p>
              <p className="text-xs text-slate-500">1,247 notes</p>
            </div>
          </Button>
          <Button variant="ghost" className="w-full justify-start p-3 h-auto">
            <GraduationCap className="w-4 h-4 text-blue-500 mr-3" />
            <div className="text-left">
              <p className="text-sm font-medium text-slate-800">Zotero Library</p>
              <p className="text-xs text-slate-500">89 papers</p>
            </div>
          </Button>
          <Button variant="ghost" className="w-full justify-start p-3 h-auto">
            <Code className="w-4 h-4 text-accent mr-3" />
            <div className="text-left">
              <p className="text-sm font-medium text-slate-800">Code Projects</p>
              <p className="text-xs text-slate-500">{knowledgeItems.filter(item => item.source === 'github').length} repositories</p>
            </div>
          </Button>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-900">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button className="w-full bg-primary text-white hover:bg-blue-700 transition-colors duration-200">
            <CalendarPlus className="w-4 h-4 mr-2" />
            Schedule Meeting
          </Button>
          <Button className="w-full bg-accent text-white hover:bg-green-700 transition-colors duration-200">
            <Search className="w-4 h-4 mr-2" />
            Search Knowledge
          </Button>
          <Button className="w-full bg-slate-600 text-white hover:bg-slate-700 transition-colors duration-200">
            <Share className="w-4 h-4 mr-2" />
            Share Profile
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
