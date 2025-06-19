import { useQuery } from "@tanstack/react-query";
import type { SocialStats, RecentActivity, KnowledgeItem } from "@shared/schema";

function TerminalLine({ prefix, children, color = "text-primary" }: { 
  prefix: string; 
  children: React.ReactNode; 
  color?: string;
}) {
  return (
    <div className="flex items-start space-x-2 py-1 font-mono text-xs">
      <span className={`${color} flex-shrink-0`}>{prefix}</span>
      <span className="text-muted-foreground">{children}</span>
    </div>
  );
}

function DataBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="terminal-window p-4 mb-4">
      <div className="flex items-center space-x-2 mb-3 border-b border-primary/20 pb-2">
        <span className="text-primary text-xs font-bold">▸</span>
        <span className="text-primary text-xs uppercase tracking-wider">{title}</span>
      </div>
      <div className="data-stream">
        {children}
      </div>
    </div>
  );
}

export function DataStream() {
  const { data: socialStats = [], isLoading: statsLoading } = useQuery<SocialStats[]>({
    queryKey: ["/api/social-stats"],
  });

  const { data: recentActivity = [], isLoading: activityLoading } = useQuery<RecentActivity[]>({
    queryKey: ["/api/activity"],
  });

  const { data: knowledgeItems = [], isLoading: knowledgeLoading } = useQuery<KnowledgeItem[]>({
    queryKey: ["/api/knowledge"],
  });

  return (
    <div className="space-y-4">
      {/* System Status */}
      <DataBlock title="SYS_STATUS">
        <TerminalLine prefix="[CORE]" color="text-accent">
          Neural networks: ACTIVE
        </TerminalLine>
        <TerminalLine prefix="[MEM]" color="text-warning-orange">
          Knowledge base: {knowledgeItems.length} nodes
        </TerminalLine>
        <TerminalLine prefix="[NET]" color="text-primary">
          Social feeds: SYNCED
        </TerminalLine>
        <TerminalLine prefix="[AUTH]" color="text-neon-purple">
          Security: ENCRYPTED
        </TerminalLine>
      </DataBlock>

      {/* Social Network Stats */}
      <DataBlock title="SOCIAL_NET">
        {statsLoading ? (
          <TerminalLine prefix="[LOAD]">Syncing data streams...</TerminalLine>
        ) : (
          socialStats.map((stat) => {
            const value = stat.platform === "youtube" || stat.platform === "twitter" 
              ? `${(stat.followers! / 1000).toFixed(1)}K followers`
              : stat.platform === "linkedin"
              ? `${(stat.connections! / 1000).toFixed(1)}K connections`
              : `${stat.stars} stars`;
            
            return (
              <TerminalLine 
                key={stat.id} 
                prefix={`[${stat.platform.toUpperCase().substring(0, 3)}]`}
                color="text-accent"
              >
                {value}
              </TerminalLine>
            );
          })
        )}
      </DataBlock>

      {/* Activity Feed */}
      <DataBlock title="ACTIVITY_LOG">
        {activityLoading ? (
          <TerminalLine prefix="[LOAD]">Scanning activity...</TerminalLine>
        ) : (
          recentActivity.slice(0, 5).map((activity) => {
            const timeAgo = activity.createdAt 
              ? Math.floor((Date.now() - new Date(activity.createdAt).getTime()) / (1000 * 60 * 60))
              : 0;
            
            return (
              <TerminalLine 
                key={activity.id} 
                prefix={`[${timeAgo}H]`}
                color="text-neon-cyan"
              >
                {activity.description}
              </TerminalLine>
            );
          })
        )}
      </DataBlock>

      {/* Knowledge Network */}
      <DataBlock title="KNOWLEDGE_NET">
        {knowledgeLoading ? (
          <TerminalLine prefix="[SCAN]">Indexing knowledge...</TerminalLine>
        ) : (
          knowledgeItems.slice(0, 4).map((item) => (
            <TerminalLine 
              key={item.id} 
              prefix={`[${item.category?.substring(0, 3).toUpperCase() || "GEN"}]`}
              color="text-neon-purple"
            >
              {item.title.substring(0, 30)}...
            </TerminalLine>
          ))
        )}
      </DataBlock>

      {/* Quick Actions */}
      <DataBlock title="QUICK_ACCESS">
        <div className="space-y-2">
          <button className="w-full text-left p-2 border border-primary/20 hover:border-primary/50 transition-colors">
            <TerminalLine prefix="[CMD]" color="text-primary">
              Schedule neural sync
            </TerminalLine>
          </button>
          <button className="w-full text-left p-2 border border-accent/20 hover:border-accent/50 transition-colors">
            <TerminalLine prefix="[SRCH]" color="text-accent">
              Query knowledge base
            </TerminalLine>
          </button>
          <button className="w-full text-left p-2 border border-neon-cyan/20 hover:border-neon-cyan/50 transition-colors">
            <TerminalLine prefix="[CONN]" color="text-neon-cyan">
              Connect to network
            </TerminalLine>
          </button>
        </div>
      </DataBlock>
    </div>
  );
}