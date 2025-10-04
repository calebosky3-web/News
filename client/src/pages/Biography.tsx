import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import AuthModal from "@/components/Auth/AuthModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Heart, 
  Share2, 
  Bookmark, 
  ArrowLeft,
  User,
  Calendar,
  MapPin,
  Briefcase,
  DollarSign,
  Globe,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Shield,
  Eye
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { trackEvent } from "@/lib/analytics";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Biography() {
  const [, params] = useRoute("/biography/:slug");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const slug = params?.slug;

  // Fetch biography data
  const { data: biography, isLoading, error } = useQuery({
    queryKey: ["/api/biographies", slug],
    enabled: !!slug,
  });

  // Like mutation
  const likeMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", `/api/biographies/${biography.id}/like`);
    },
    onSuccess: (response) => {
      const data = response.json();
      setIsLiked(data.liked);
      queryClient.invalidateQueries({ queryKey: ["/api/biographies", slug] });
      trackEvent('interaction', 'biography', isLiked ? 'unlike' : 'like');
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Sign in required",
          description: "Please sign in to like biographies",
          variant: "destructive",
        });
        setShowAuthModal(true);
      } else {
        toast({
          title: "Error",
          description: "Failed to update like status",
          variant: "destructive",
        });
      }
    },
  });

  const handleLike = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    likeMutation.mutate();
  };

  const handleShare = () => {
    if (navigator.share && biography) {
      navigator.share({
        title: `${biography.name} - Biography`,
        text: biography.bio.substring(0, 150) + '...',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Biography link has been copied to clipboard",
      });
    }
    trackEvent('share', 'biography', 'link');
  };

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook': return <Facebook className="w-4 h-4" />;
      case 'twitter': return <Twitter className="w-4 h-4" />;
      case 'instagram': return <Instagram className="w-4 h-4" />;
      case 'linkedin': return <Linkedin className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  useEffect(() => {
    if (biography) {
      // Track page view
      trackEvent('page_view', 'biography', biography.name);
      
      // Update SEO meta tags
      document.title = `${biography.name} - Biography | Achek News`;
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', biography.bio.substring(0, 160));
      }
    }
  }, [biography]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSignIn={() => setShowAuthModal(true)} />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse space-y-6">
              <div className="h-64 bg-muted rounded-xl"></div>
              <div className="h-8 bg-muted rounded w-1/2"></div>
              <div className="h-6 bg-muted rounded w-1/3"></div>
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded"></div>
                <div className="h-4 bg-muted rounded"></div>
                <div className="h-4 bg-muted rounded w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !biography) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSignIn={() => setShowAuthModal(true)} />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Biography not found</h1>
            <p className="text-muted-foreground mb-6">
              The biography you're looking for doesn't exist or may have been removed.
            </p>
            <Button onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onSignIn={() => setShowAuthModal(true)} />
      
      <main className="container mx-auto px-4 py-8" data-testid="biography-content">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            onClick={() => window.history.back()}
            className="mb-6"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          {/* Biography Header */}
          <div className="space-y-6">
            {/* Cover Image */}
            {biography.coverImage && (
              <div className="relative h-64 lg:h-96 overflow-hidden rounded-xl" data-testid="biography-cover">
                <img 
                  src={biography.coverImage}
                  alt={`${biography.name} cover`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            )}

            {/* Profile Section */}
            <div className="flex flex-col lg:flex-row gap-6" data-testid="biography-profile">
              {/* Profile Image */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-background shadow-xl">
                    {biography.profileImage ? (
                      <img 
                        src={biography.profileImage}
                        alt={biography.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <User className="w-16 h-16 lg:w-24 lg:h-24 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  {biography.verified && (
                    <div className="absolute -bottom-2 -right-2">
                      <Badge className="bg-primary text-primary-foreground">
                        <Shield className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    </div>
                  )}
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
                  <div>
                    <h1 className="text-3xl lg:text-4xl font-bold mb-2" data-testid="biography-name">
                      {biography.name}
                    </h1>
                    <p className="text-xl text-muted-foreground mb-4" data-testid="biography-profession">
                      {biography.profession}
                    </p>

                    {/* Basic Info */}
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4" data-testid="biography-info">
                      {biography.age && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {biography.age} years old
                        </span>
                      )}
                      {biography.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {biography.location}
                        </span>
                      )}
                      {biography.netWorth && (
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {biography.netWorth}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {biography.views} views
                      </span>
                    </div>

                    {/* Social Links */}
                    {biography.socialLinks && Object.keys(biography.socialLinks).length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4" data-testid="biography-social">
                        {Object.entries(biography.socialLinks).map(([platform, url]) => (
                          <Button
                            key={platform}
                            variant="outline"
                            size="sm"
                            asChild
                            data-testid={`social-${platform}`}
                          >
                            <a href={url as string} target="_blank" rel="noopener noreferrer">
                              {getSocialIcon(platform)}
                              <span className="ml-2 capitalize">{platform}</span>
                            </a>
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2" data-testid="biography-actions">
                    <Button 
                      variant="outline" 
                      onClick={handleLike}
                      className={isLiked ? "text-red-500 border-red-200" : ""}
                      data-testid="button-like-biography"
                    >
                      <Heart className={`w-4 h-4 mr-2 ${isLiked ? 'fill-current' : ''}`} />
                      {biography.likes}
                    </Button>
                    <Button variant="outline" onClick={handleShare} data-testid="button-share-biography">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" data-testid="button-bookmark-biography">
                      <Bookmark className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Biography Content */}
            <div className="space-y-8">
              {/* Main Biography */}
              <section data-testid="biography-main">
                <h2 className="text-2xl font-bold mb-4">Biography</h2>
                <div className="prose prose-lg max-w-none dark:prose-invert">
                  <p className="text-lg leading-relaxed">
                    {biography.bio}
                  </p>
                </div>
              </section>

              {/* Custom Fields */}
              {biography.customFields && Object.keys(biography.customFields).length > 0 && (
                <section data-testid="biography-custom-fields">
                  <h2 className="text-2xl font-bold mb-4">Additional Information</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(biography.customFields).map(([field, value]) => (
                      <Card key={field}>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2 capitalize">{field.replace('_', ' ')}</h3>
                          <p className="text-muted-foreground">{value as string}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </section>
              )}

              {/* Media Gallery */}
              {biography.media && biography.media.length > 0 && (
                <section data-testid="biography-media">
                  <h2 className="text-2xl font-bold mb-4">Media Gallery</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {biography.media.map((mediaUrl: string, index: number) => (
                      <div key={index} className="aspect-square overflow-hidden rounded-lg">
                        <img 
                          src={mediaUrl}
                          alt={`${biography.name} media ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                          onClick={() => {
                            // Open media in modal or new tab
                            window.open(mediaUrl, '_blank');
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* FAQ Section */}
              {biography.faq && biography.faq.length > 0 && (
                <section data-testid="biography-faq">
                  <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {biography.faq.map((item: any, index: number) => (
                      <Card key={index}>
                        <CardContent className="p-6">
                          <h3 className="font-semibold mb-3 text-lg">{item.question}</h3>
                          <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Modals */}
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  );
}
