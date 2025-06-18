import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { SocialStats, RecentActivity } from "@shared/schema";

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return "Just now";
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
}

function ActivityIcon({ type }: { type: string }) {
  const iconMap: Record<string, { icon: string; color: string }> = {
    github_star: { icon: "fas fa-star", color: "text-accent" },
    linkedin_connection: { icon: "fas fa-user-plus", color: "text-blue-500" },
    youtube_video: { icon: "fas fa-video", color: "text-red-500" },
    default: { icon: "fas fa-circle", color: "text-slate-400" }
  };
  
  const { icon, color } = iconMap[type] || iconMap.default;
  
  return <i className={`${icon} ${color}`}></i>;
}

export function Sidebar() {
  const { data: socialStats = [], isLoading: statsLoading } = useQuery<SocialStats[]>({
    queryKey: ["/api/social-stats"],
  });

  const { data: recentActivity = [], isLoading: activityLoading } = useQuery<RecentActivity[]>({
    queryKey: ["/api/activity"],
  });

  const formatSocialStat = (stat: SocialStats) => {
    if (stat.platform === "youtube" || stat.platform === "twitter") {
      return `${(stat.followers! / 1000).toFixed(1)}K followers`;
    }
    if (stat.platform === "linkedin") {
      return `${(stat.connections! / 1000).toFixed(1)}K connections`;
    }
    if (stat.platform === "github") {
      return `${stat.stars} stars`;
    }
    return "0";
  };

  const getSocialIcon = (platform: string) => {
    const iconMap: Record<string, { icon: string; color: string }> = {
      youtube: { icon: "fab fa-youtube", color: "text-red-500" },
      twitter: { icon: "fab fa-twitter", color: "text-blue-500" },
      linkedin: { icon: "fab fa-linkedin", color: "text-blue-600" },
      github: { icon: "fab fa-github", color: "text-slate-800" }
    };
    
    return iconMap[platform] || { icon: "fas fa-globe", color: "text-slate-500" };
  };

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <Card className="shadow-sm">
        <CardHeader>
          <h3 className="text-lg font-semibold text-slate-900">Activity Overview</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          {statsLoading ? (
            <div className="text-sm text-slate-600">Loading stats...</div>
          ) : (
            socialStats.map((stat) => {
              const { icon, color } = getSocialIcon(stat.platform);
              return (
                <div key={stat.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <i className={`${icon} ${color}`}></i>
                    <span className="text-sm font-medium text-slate-700 capitalize">
                      {stat.platform === "twitter" ? "X (Twitter)" : stat.platform}
                    </span>
                  </div>
                  <span className="text-sm text-slate-600">
                    {formatSocialStat(stat)}
                  </span>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="shadow-sm">
        <CardHeader>
          <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
        </CardHeader>
        <CardContent className="space-y-3">
          {activityLoading ? (
            <div className="text-sm text-slate-600">Loading activity...</div>
          ) : (
            recentActivity.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0">
                  <ActivityIcon type={activity.type} />
                </div>
                <div>
                  <p className="text-sm text-slate-800">{activity.description}</p>
                  <p className="text-xs text-slate-500">
                    {activity.createdAt ? formatRelativeTime(new Date(activity.createdAt)) : "Unknown"}
                  </p>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Knowledge Base Quick Access */}
      <Card className="shadow-sm">
        <CardHeader>
          <h3 className="text-lg font-semibold text-slate-900">Knowledge Base</h3>
        </CardHeader>
        <CardContent className="space-y-2">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-50 transition-colors group">
            <div className="flex items-center space-x-3">
              <i className="fas fa-sticky-note text-amber-500 group-hover:text-amber-600"></i>
              <div>
                <p className="text-sm font-medium text-slate-800">Obsidian Vault</p>
                <p className="text-xs text-slate-500">1,247 notes</p>
              </div>
            </div>
          </button>
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-50 transition-colors group">
            <div className="flex items-center space-x-3">
              <i className="fas fa-graduation-cap text-blue-500 group-hover:text-blue-600"></i>
              <div>
                <p className="text-sm font-medium text-slate-800">Zotero Library</p>
                <p className="text-xs text-slate-500">89 papers</p>
              </div>
            </div>
          </button>
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-50 transition-colors group">
            <div className="flex items-center space-x-3">
              <i className="fas fa-code text-accent group-hover:text-green-600"></i>
              <div>
                <p className="text-sm font-medium text-slate-800">Code Projects</p>
                <p className="text-xs text-slate-500">23 repositories</p>
              </div>
            </div>
          </button>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="shadow-sm">
        <CardHeader>
          <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button className="w-full bg-primary text-white hover:bg-blue-700">
            <i className="fas fa-calendar-plus mr-2"></i>
            Schedule Meeting
          </Button>
          <Button className="w-full bg-accent text-white hover:bg-green-700">
            <i className="fas fa-search mr-2"></i>
            Search Knowledge
          </Button>
          <Button className="w-full bg-slate-600 text-white hover:bg-slate-700">
            <i className="fas fa-share-alt mr-2"></i>
            Share Profile
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
