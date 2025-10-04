import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  FileText, 
  Eye, 
  Heart, 
  TrendingUp, 
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  Activity
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface DashboardProps {
  analytics?: any;
}

export default function Dashboard({ analytics }: DashboardProps) {
  // Additional dashboard data
  const { data: recentPosts = [] } = useQuery({
    queryKey: ["/api/posts", { limit: 5, status: "pending" }],
  });

  const stats = analytics ? [
    {
      title: "Total Posts",
      value: analytics.posts?.totalPosts || 0,
      change: "+12%",
      icon: FileText,
      color: "text-primary",
    },
    {
      title: "Active Users",
      value: analytics.users?.activeUsers || 0,
      change: "+8%", 
      icon: Users,
      color: "text-secondary",
    },
    {
      title: "Total Views",
      value: analytics.posts?.totalViews || 0,
      change: "+15%",
      icon: Eye,
      color: "text-accent",
    },
    {
      title: "Total Likes",
      value: analytics.posts?.totalLikes || 0,
      change: "+10%",
      icon: Heart,
      color: "text-destructive",
    },
  ] : [];

  if (!analytics) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-muted rounded w-1/2 mb-2"></div>
                <div className="h-3 bg-muted rounded w-1/4"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="admin-dashboard">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" data-testid="dashboard-stats">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">{stat.title}</span>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-secondary" />
                  {stat.change} from last month
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Content Overview */}
        <Card data-testid="content-overview">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Content Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Published Posts</span>
                <Badge variant="secondary">{analytics.posts?.publishedPosts || 0}</Badge>
              </div>
              <Progress 
                value={(analytics.posts?.publishedPosts / analytics.posts?.totalPosts) * 100 || 0} 
                className="h-2"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Pending Approval</span>
                <Badge variant="destructive">{analytics.posts?.pendingPosts || 0}</Badge>
              </div>
              <Progress 
                value={(analytics.posts?.pendingPosts / analytics.posts?.totalPosts) * 100 || 0}
                className="h-2"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Total Engagement</span>
                <Badge variant="outline">{(analytics.posts?.totalLikes + analytics.posts?.totalViews) || 0}</Badge>
              </div>
              <Progress value={85} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card data-testid="quick-actions">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" data-testid="view-pending-posts">
              <Clock className="w-4 h-4 mr-2" />
              Review Pending Posts ({analytics.posts?.pendingPosts || 0})
            </Button>
            <Button variant="outline" className="w-full justify-start" data-testid="manage-users">
              <Users className="w-4 h-4 mr-2" />
              Manage Users
            </Button>
            <Button variant="outline" className="w-full justify-start" data-testid="site-settings">
              <CheckCircle className="w-4 h-4 mr-2" />
              Site Settings
            </Button>
            <Button variant="outline" className="w-full justify-start" data-testid="view-analytics">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card data-testid="recent-activity">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Posts Awaiting Review
            </CardTitle>
            <Button variant="outline" size="sm" data-testid="view-all-pending">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {recentPosts.length > 0 ? (
            <div className="divide-y divide-border">
              {recentPosts.slice(0, 5).map((post: any) => (
                <div key={post.id} className="py-4 first:pt-0 last:pb-0" data-testid={`pending-post-${post.id}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium line-clamp-1 mb-1">{post.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>By {post.authorId}</span>
                        <span>•</span>
                        <span>{post.type}</span>
                        <span>•</span>
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                      </div>
                      {post.aiScore && (
                        <div className="mt-2">
                          <Badge variant="secondary" className="text-xs">
                            AI Score: {post.aiScore}/10
                          </Badge>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" data-testid={`approve-post-${post.id}`}>
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button variant="outline" size="sm" data-testid={`review-post-${post.id}`}>
                        Review
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No pending posts to review</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
