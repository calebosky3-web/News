import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Dashboard from "@/components/Admin/Dashboard";
import PostManagement from "@/components/Admin/PostManagement";
import Settings from "@/components/Admin/Settings";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  LayoutDashboard,
  FileText,
  Users,
  MessageSquare,
  Settings as SettingsIcon,
  BarChart3,
  Shield,
  Globe,
  CreditCard,
  ArrowLeft,
  AlertTriangle
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  // Check admin access
  const isAdmin = user?.role === "admin";

  // Fetch admin analytics
  const { data: analytics, error } = useQuery({
    queryKey: ["/api/admin/analytics"],
    enabled: isAuthenticated && isAdmin,
  });

  useEffect(() => {
    if (error && isUnauthorizedError(error as Error)) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access the admin panel",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    }
  }, [error, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    const [showLoginForm, setShowLoginForm] = useState(false);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoggingIn(true);
      
      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(loginData),
          credentials: 'include',
        });

        if (response.ok) {
          toast({
            title: "Login successful",
            description: "Redirecting to admin panel...",
          });
          window.location.reload();
        } else {
          toast({
            title: "Login failed",
            description: "Invalid username or password",
            variant: "destructive",
          });
        }
      } catch (error) {
        toast({
          title: "Login error",
          description: "Failed to connect to server",
          variant: "destructive",
        });
      } finally {
        setIsLoggingIn(false);
      }
    };

    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 space-y-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-destructive" />
              </div>
              <h1 className="text-2xl font-bold">Admin Access Required</h1>
              <p className="text-muted-foreground">
                You need admin privileges to access this area.
              </p>
            </div>

            {!showLoginForm ? (
              <div className="space-y-3">
                <Button 
                  onClick={() => setShowLoginForm(true)} 
                  className="w-full"
                  data-testid="show-login-form"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Login as Admin
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => window.location.href = "/"} 
                  className="w-full"
                  data-testid="button-return-home"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Return to Home
                </Button>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Username</label>
                  <Input
                    type="text"
                    value={loginData.username}
                    onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                    placeholder="Enter admin username"
                    required
                    data-testid="admin-username"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input
                    type="password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    placeholder="Enter admin password"
                    required
                    data-testid="admin-password"
                  />
                </div>
                <div className="flex gap-3">
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={() => setShowLoginForm(false)}
                    className="flex-1"
                    data-testid="cancel-login"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit"
                    disabled={isLoggingIn}
                    className="flex-1"
                    data-testid="submit-login"
                  >
                    {isLoggingIn ? "Logging in..." : "Login"}
                  </Button>
                </div>
              </form>
            )}

            <div className="text-xs text-center text-muted-foreground border-t pt-4">
              Default credentials: calebosky / 112112
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid="admin-panel">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Shield className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-bold text-xl" data-testid="admin-title">Admin Panel</h1>
                  <p className="text-xs text-muted-foreground">Achek News Management</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right text-sm">
                <p className="font-medium">Welcome, {user.firstName || user.email}</p>
                <p className="text-muted-foreground">Administrator</p>
              </div>
              <Button 
                variant="outline" 
                onClick={() => window.location.href = "/"}
                data-testid="button-view-site"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                View Site
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Admin Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Tab Navigation */}
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6" data-testid="admin-tabs">
            <TabsTrigger value="dashboard" className="flex items-center gap-2" data-testid="tab-dashboard">
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="posts" className="flex items-center gap-2" data-testid="tab-posts">
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Posts</span>
              {analytics?.posts.pendingPosts > 0 && (
                <Badge variant="destructive" className="ml-1">
                  {analytics.posts.pendingPosts}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2" data-testid="tab-users">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Users</span>
            </TabsTrigger>
            <TabsTrigger value="comments" className="flex items-center gap-2" data-testid="tab-comments">
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Comments</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2" data-testid="tab-analytics">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2" data-testid="tab-settings">
              <SettingsIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value="dashboard" className="space-y-6" data-testid="dashboard-content">
            <Dashboard analytics={analytics} />
          </TabsContent>

          <TabsContent value="posts" className="space-y-6" data-testid="posts-content">
            <PostManagement />
          </TabsContent>

          <TabsContent value="users" className="space-y-6" data-testid="users-content">
            <div className="grid gap-6">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">User Management</h2>
                  <p className="text-muted-foreground mb-4">
                    Manage user accounts, roles, and permissions.
                  </p>
                  <div className="flex items-center gap-2 p-4 bg-muted/50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                    <p className="text-sm">User management features coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="comments" className="space-y-6" data-testid="comments-content">
            <div className="grid gap-6">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Comment Moderation</h2>
                  <p className="text-muted-foreground mb-4">
                    Review and moderate user comments with AI assistance.
                  </p>
                  <div className="flex items-center gap-2 p-4 bg-muted/50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                    <p className="text-sm">Comment moderation features coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6" data-testid="analytics-content">
            <div className="grid gap-6">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Advanced Analytics</h2>
                  <p className="text-muted-foreground mb-4">
                    Detailed insights into platform performance and user behavior.
                  </p>
                  <div className="flex items-center gap-2 p-4 bg-muted/50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                    <p className="text-sm">Advanced analytics features coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6" data-testid="settings-content">
            <Settings />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
