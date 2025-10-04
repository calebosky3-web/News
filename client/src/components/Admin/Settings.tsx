import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Settings as SettingsIcon, 
  Globe, 
  CreditCard, 
  Bot,
  Palette,
  Mail,
  Shield,
  Search,
  Save,
  CheckCircle,
  AlertTriangle,
  Sparkles
} from "lucide-react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";
import { apiRequest } from "@/lib/queryClient";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch current settings
  const { data: settings = [] } = useQuery({
    queryKey: ["/api/settings"],
  });

  // Fetch languages
  const { data: languages = [] } = useQuery({
    queryKey: ["/api/languages"],
  });

  const settingsMap = settings.reduce((acc: any, setting: any) => {
    acc[setting.key] = setting.value;
    return acc;
  }, {});

  // Settings update mutation
  const updateSettingMutation = useMutation({
    mutationFn: async ({ key, value, type, description }: any) => {
      return await apiRequest("POST", "/api/admin/settings", { key, value, type, description });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({
        title: "Settings updated",
        description: "Your changes have been saved successfully",
      });
      trackEvent('admin', 'settings_update', 'success');
    },
    onError: () => {
      toast({
        title: "Update failed",
        description: "Failed to update settings",
        variant: "destructive",
      });
    },
  });

  // Ping search engines mutation  
  const pingSearchEnginesMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/admin/ping-search-engines");
    },
    onSuccess: () => {
      toast({
        title: "Search engines pinged",
        description: "Sitemap has been submitted to search engines",
      });
    },
    onError: () => {
      toast({
        title: "Ping failed",
        description: "Failed to ping search engines",
        variant: "destructive",
      });
    },
  });

  const handleSettingUpdate = (key: string, value: string, type = "text", description?: string) => {
    updateSettingMutation.mutate({ key, value, type, description });
  };

  return (
    <div className="space-y-6" data-testid="admin-settings">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Site Settings</h2>
        <p className="text-muted-foreground">Manage your platform configuration</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        {/* Tab Navigation */}
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6" data-testid="settings-tabs">
          <TabsTrigger value="general" className="flex items-center gap-2" data-testid="tab-general">
            <SettingsIcon className="w-4 h-4" />
            <span className="hidden sm:inline">General</span>
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center gap-2" data-testid="tab-ai">
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">AI</span>
          </TabsTrigger>
          <TabsTrigger value="payments" className="flex items-center gap-2" data-testid="tab-payments">
            <CreditCard className="w-4 h-4" />
            <span className="hidden sm:inline">Payments</span>
          </TabsTrigger>
          <TabsTrigger value="languages" className="flex items-center gap-2" data-testid="tab-languages">
            <Globe className="w-4 h-4" />
            <span className="hidden sm:inline">Languages</span>
          </TabsTrigger>
          <TabsTrigger value="seo" className="flex items-center gap-2" data-testid="tab-seo">
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">SEO</span>
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center gap-2" data-testid="tab-appearance">
            <Palette className="w-4 h-4" />
            <span className="hidden sm:inline">Theme</span>
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6" data-testid="general-settings">
          <Card>
            <CardHeader>
              <CardTitle>Site Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Site Name</Label>
                  <Input 
                    defaultValue={settingsMap.site_name || "Achek News"}
                    onBlur={(e) => handleSettingUpdate('site_name', e.target.value)}
                    data-testid="site-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Site URL</Label>
                  <Input 
                    defaultValue={settingsMap.site_url || "https://acheknews.com"}
                    onBlur={(e) => handleSettingUpdate('site_url', e.target.value)}
                    data-testid="site-url"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Site Description</Label>
                <Textarea 
                  defaultValue={settingsMap.site_description || "Your trusted platform for news, blogs, and inspiring biographies from across Africa"}
                  onBlur={(e) => handleSettingUpdate('site_description', e.target.value)}
                  data-testid="site-description"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input 
                    type="email"
                    defaultValue={settingsMap.contact_email || "contact@acheknews.com"}
                    onBlur={(e) => handleSettingUpdate('contact_email', e.target.value)}
                    data-testid="contact-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Support Email</Label>
                  <Input 
                    type="email"
                    defaultValue={settingsMap.support_email || "support@acheknews.com"}
                    onBlur={(e) => handleSettingUpdate('support_email', e.target.value)}
                    data-testid="support-email"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Settings */}
        <TabsContent value="ai" className="space-y-6" data-testid="ai-settings">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                AI Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>AI Engine</Label>
                <Select defaultValue={settingsMap.ai_engine || "openai"}>
                  <SelectTrigger data-testid="ai-engine-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="openai">OpenAI GPT-4</SelectItem>
                    <SelectItem value="gemini">Google Gemini</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>OpenAI API Key</Label>
                <Input 
                  type="password"
                  placeholder="sk-..."
                  defaultValue={settingsMap.openai_api_key ? "••••••••••••••••" : ""}
                  onBlur={(e) => e.target.value && handleSettingUpdate('openai_api_key', e.target.value)}
                  data-testid="openai-api-key"
                />
              </div>
              <div className="space-y-2">
                <Label>Gemini API Key</Label>
                <Input 
                  type="password"
                  placeholder="AIza..."
                  defaultValue={settingsMap.gemini_api_key ? "••••••••••••••••" : ""}
                  onBlur={(e) => e.target.value && handleSettingUpdate('gemini_api_key', e.target.value)}
                  data-testid="gemini-api-key"
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary/5 rounded-lg">
                <div>
                  <h4 className="font-medium">AI Content Moderation</h4>
                  <p className="text-sm text-muted-foreground">Automatically flag inappropriate content</p>
                </div>
                <Switch defaultChecked={settingsMap.ai_moderation === 'true'} data-testid="ai-moderation-toggle" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Settings */}
        <TabsContent value="payments" className="space-y-6" data-testid="payment-settings">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Integration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Flutterwave Public Key</Label>
                  <Input 
                    type="password"
                    placeholder="FLWPUBK-..."
                    defaultValue={settingsMap.flutterwave_public_key ? "••••••••••••••••" : ""}
                    onBlur={(e) => e.target.value && handleSettingUpdate('flutterwave_public_key', e.target.value)}
                    data-testid="flutterwave-public-key"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Flutterwave Secret Key</Label>
                  <Input 
                    type="password"
                    placeholder="FLWSECK-..."
                    defaultValue={settingsMap.flutterwave_secret_key ? "••••••••••••••••" : ""}
                    onBlur={(e) => e.target.value && handleSettingUpdate('flutterwave_secret_key', e.target.value)}
                    data-testid="flutterwave-secret-key"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Post Submission Fee (NGN)</Label>
                  <Input 
                    type="number"
                    defaultValue={settingsMap.post_fee || "500"}
                    onBlur={(e) => handleSettingUpdate('post_fee', e.target.value)}
                    data-testid="post-fee"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Featured Post Fee (NGN)</Label>
                  <Input 
                    type="number"
                    defaultValue={settingsMap.featured_fee || "1000"}
                    onBlur={(e) => handleSettingUpdate('featured_fee', e.target.value)}
                    data-testid="featured-fee"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Biography Fee (NGN)</Label>
                  <Input 
                    type="number"
                    defaultValue={settingsMap.biography_fee || "750"}
                    onBlur={(e) => handleSettingUpdate('biography_fee', e.target.value)}
                    data-testid="biography-fee"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Language Settings */}
        <TabsContent value="languages" className="space-y-6" data-testid="language-settings">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Language Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                {languages.map((language: any) => (
                  <div key={language.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`language-${language.code}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-medium">{language.name}</span>
                      <Badge variant="outline">{language.code.toUpperCase()}</Badge>
                      {language.isDefault && (
                        <Badge className="bg-primary text-primary-foreground">Default</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch defaultChecked={language.active} data-testid={`language-active-${language.code}`} />
                      <span className="text-sm text-muted-foreground">
                        {language.active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full" data-testid="add-language">
                <Globe className="w-4 h-4 mr-2" />
                Add New Language
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SEO Settings */}
        <TabsContent value="seo" className="space-y-6" data-testid="seo-settings">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                SEO & Analytics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Google Analytics Measurement ID</Label>
                <Input 
                  placeholder="G-XXXXXXXXXX"
                  defaultValue={settingsMap.google_analytics_id || ""}
                  onBlur={(e) => handleSettingUpdate('google_analytics_id', e.target.value)}
                  data-testid="google-analytics-id"
                />
              </div>
              <div className="space-y-2">
                <Label>Google Search Console Verification</Label>
                <Input 
                  placeholder="google-site-verification=..."
                  defaultValue={settingsMap.google_verification || ""}
                  onBlur={(e) => handleSettingUpdate('google_verification', e.target.value)}
                  data-testid="google-verification"
                />
              </div>
              <div className="space-y-2">
                <Label>Default Meta Description</Label>
                <Textarea 
                  placeholder="Your trusted platform for news, blogs, and biographies..."
                  defaultValue={settingsMap.meta_description || ""}
                  onBlur={(e) => handleSettingUpdate('meta_description', e.target.value)}
                  data-testid="meta-description"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Sitemap Management</h4>
                  <p className="text-sm text-muted-foreground">Automatically update search engines</p>
                </div>
                <Button 
                  onClick={() => pingSearchEnginesMutation.mutate()}
                  disabled={pingSearchEnginesMutation.isPending}
                  data-testid="ping-search-engines"
                >
                  <Search className="w-4 h-4 mr-2" />
                  {pingSearchEnginesMutation.isPending ? 'Pinging...' : 'Ping Search Engines'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Google AdSense Integration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>AdSense Publisher ID</Label>
                <Input 
                  placeholder="ca-pub-..."
                  defaultValue={settingsMap.adsense_publisher_id || ""}
                  onBlur={(e) => handleSettingUpdate('adsense_publisher_id', e.target.value)}
                  data-testid="adsense-publisher-id"
                />
              </div>
              <div className="space-y-2">
                <Label>Auto Ads Code</Label>
                <Textarea 
                  placeholder="<script>..."
                  defaultValue={settingsMap.adsense_auto_ads || ""}
                  onBlur={(e) => handleSettingUpdate('adsense_auto_ads', e.target.value)}
                  rows={4}
                  data-testid="adsense-auto-ads"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Settings */}
        <TabsContent value="appearance" className="space-y-6" data-testid="appearance-settings">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Theme & Branding
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Logo URL</Label>
                  <Input 
                    placeholder="https://example.com/logo.png"
                    defaultValue={settingsMap.logo_url || ""}
                    onBlur={(e) => handleSettingUpdate('logo_url', e.target.value)}
                    data-testid="logo-url"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Favicon URL</Label>
                  <Input 
                    placeholder="https://example.com/favicon.ico"
                    defaultValue={settingsMap.favicon_url || ""}
                    onBlur={(e) => handleSettingUpdate('favicon_url', e.target.value)}
                    data-testid="favicon-url"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Primary Color</Label>
                  <Input 
                    type="color"
                    defaultValue={settingsMap.primary_color || "#2563eb"}
                    onBlur={(e) => handleSettingUpdate('primary_color', e.target.value)}
                    data-testid="primary-color"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Secondary Color</Label>
                  <Input 
                    type="color"
                    defaultValue={settingsMap.secondary_color || "#10b981"}
                    onBlur={(e) => handleSettingUpdate('secondary_color', e.target.value)}
                    data-testid="secondary-color"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Accent Color</Label>
                  <Input 
                    type="color"
                    defaultValue={settingsMap.accent_color || "#f59e0b"}
                    onBlur={(e) => handleSettingUpdate('accent_color', e.target.value)}
                    data-testid="accent-color"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div>
                  <h4 className="font-medium">Dark Mode Support</h4>
                  <p className="text-sm text-muted-foreground">Enable dark theme for users</p>
                </div>
                <Switch defaultChecked={settingsMap.dark_mode_enabled !== 'false'} data-testid="dark-mode-toggle" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
