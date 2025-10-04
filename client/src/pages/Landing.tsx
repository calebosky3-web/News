import { useState } from "react";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import AuthModal from "@/components/Auth/AuthModal";
import PostSubmission from "@/components/Post/PostSubmission";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  TrendingUp, 
  Clock, 
  Users, 
  BookOpen, 
  Briefcase, 
  Laptop, 
  Heart,
  GraduationCap,
  Zap,
  Globe,
  Shield,
  Sparkles
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { trackEvent } from "@/lib/analytics";

export default function Landing() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [email, setEmail] = useState("");

  // Fetch featured posts
  const { data: featuredPosts = [] } = useQuery({
    queryKey: ["/api/posts", { featured: true, limit: 3, status: "approved" }],
    queryFn: async () => {
      const params = new URLSearchParams({
        featured: "true",
        limit: "3",
        status: "approved"
      });
      const res = await fetch(`/api/posts?${params}`, { credentials: 'include' });
      const data = await res.json();
      return data.posts || [];
    }
  });

  // Fetch trending posts
  const { data: trendingPosts = [] } = useQuery({
    queryKey: ["/api/posts", { trending: true, limit: 4, status: "approved" }],
    queryFn: async () => {
      const params = new URLSearchParams({
        trending: "true",
        limit: "4",
        status: "approved"
      });
      const res = await fetch(`/api/posts?${params}`, { credentials: 'include' });
      const data = await res.json();
      return data.posts || [];
    }
  });

  // Fetch categories
  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
  });

  // Fetch featured biographies
  const { data: biographies = [] } = useQuery({
    queryKey: ["/api/biographies", { featured: true, limit: 4 }],
    queryFn: async () => {
      const params = new URLSearchParams({
        featured: "true",
        limit: "4"
      });
      const res = await fetch(`/api/biographies?${params}`, { credentials: 'include' });
      return await res.json();
    }
  });

  // Fetch recent posts
  const { data: recentPosts = [] } = useQuery({
    queryKey: ["/api/posts", { limit: 6, status: "approved" }],
    queryFn: async () => {
      const params = new URLSearchParams({
        limit: "6",
        status: "approved"
      });
      const res = await fetch(`/api/posts?${params}`, { credentials: 'include' });
      const data = await res.json();
      return data.posts || [];
    }
  });

  const handleSignIn = () => {
    trackEvent('click', 'auth', 'sign_in_button');
    setShowAuthModal(true);
  };

  const handleWritePost = () => {
    trackEvent('click', 'engagement', 'write_post_hero');
    setShowPostModal(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      trackEvent('submit', 'newsletter', 'subscribe');
      // Handle newsletter subscription
      console.log('Newsletter subscription:', email);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 text-foreground">
      <Header onSignIn={handleSignIn} onWritePost={handleWritePost} />

      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-primary/5 to-secondary/5 py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-6">
              <Badge className="inline-flex items-center gap-2" variant="secondary" data-testid="hero-badge">
                <Zap className="w-4 h-4" />
                <span>Featured Story</span>
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-balance" data-testid="hero-title">
                Discover Stories That Matter
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl" data-testid="hero-description">
                Join thousands of readers exploring news, blogs, and biographies from voices around the world. Share your story with the community.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={() => trackEvent('click', 'navigation', 'explore_stories')} data-testid="button-explore">
                  <Globe className="w-5 h-5 mr-2" />
                  Explore Stories
                </Button>
                <Button variant="outline" size="lg" data-testid="button-learn-more">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Learn More
                </Button>
              </div>
              {/* Stats */}
              <div className="flex flex-wrap gap-8 pt-4" data-testid="stats-section">
                <div>
                  <div className="text-2xl font-bold">10K+</div>
                  <div className="text-sm text-muted-foreground">Stories Published</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">5K+</div>
                  <div className="text-sm text-muted-foreground">Active Writers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">50K+</div>
                  <div className="text-sm text-muted-foreground">Monthly Readers</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800" 
                alt="People collaborating and sharing stories"
                className="rounded-2xl shadow-2xl w-full"
                data-testid="hero-image"
              />
              {/* Floating card overlay */}
              <div className="absolute -bottom-6 -left-6 lg:left-0 bg-card border border-border rounded-xl p-4 shadow-xl max-w-xs" data-testid="ai-card">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">AI-Powered Platform</div>
                    <div className="text-xs text-muted-foreground">Smart content suggestions & moderation</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      {featuredPosts.length > 0 && (
        <section className="py-12 lg:py-16" data-testid="featured-posts-section">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold flex items-center gap-3" data-testid="featured-posts-title">
                  <Star className="text-accent" />
                  Featured Posts
                </h2>
                <p className="text-muted-foreground mt-1">Handpicked stories from our community</p>
              </div>
              <Button variant="ghost" className="hidden sm:inline-flex" data-testid="button-view-all-featured">
                View All
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPosts.map((post: any) => (
                <Card key={post.id} className="group hover:shadow-lg transition-all duration-300" data-testid={`featured-post-${post.id}`}>
                  {post.featuredImage && (
                    <div className="overflow-hidden rounded-t-xl">
                      <img 
                        src={post.featuredImage}
                        alt={post.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary" className="text-xs">
                        <Briefcase className="w-3 h-3 mr-1" />
                        {post.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{post.readingTime} min read</span>
                    </div>
                    <h3 className="font-bold text-xl mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
                        <div>
                          <div className="text-sm font-medium">Author</div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(post.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          {post.commentsCount}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trending Posts Section */}
      {trendingPosts.length > 0 && (
        <section className="py-12 lg:py-16 bg-muted/30" data-testid="trending-posts-section">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold flex items-center gap-3" data-testid="trending-posts-title">
                  <TrendingUp className="text-destructive" />
                  Trending Now
                </h2>
                <p className="text-muted-foreground mt-1">Most popular stories this week</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {trendingPosts.map((post: any, index: number) => (
                <Card key={post.id} className="group p-4 hover:shadow-md transition-all" data-testid={`trending-post-${post.id}`}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-lg overflow-hidden">
                        {post.featuredImage && (
                          <img 
                            src={post.featuredImage}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        )}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="destructive" className="w-6 h-6 rounded-full p-0 flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{post.type}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{post.views} views</span>
                      </div>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3" />
                          {post.commentsCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="py-12 lg:py-16" data-testid="categories-section">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold flex items-center gap-3 mb-2" data-testid="categories-title">
                <BookOpen className="text-primary" />
                Explore by Category
              </h2>
              <p className="text-muted-foreground">Discover content tailored to your interests</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.slice(0, 6).map((category: any) => (
                <Card key={category.id} className="group p-4 text-center hover:shadow-lg hover:border-primary transition-all cursor-pointer" data-testid={`category-${category.id}`}>
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.postCount} posts</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Biographies Section */}
      {biographies.length > 0 && (
        <section className="py-12 lg:py-16 bg-muted/30" data-testid="biographies-section">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold flex items-center gap-3" data-testid="biographies-title">
                  <Users className="text-secondary" />
                  Featured Biographies
                </h2>
                <p className="text-muted-foreground mt-1">Inspiring stories of remarkable individuals</p>
              </div>
              <Button variant="ghost" className="hidden sm:inline-flex" data-testid="button-view-all-biographies">
                View All
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {biographies.map((bio: any) => (
                <Card key={bio.id} className="group overflow-hidden hover:shadow-lg transition-all" data-testid={`biography-${bio.id}`}>
                  <div className="relative">
                    {bio.profileImage && (
                      <img 
                        src={bio.profileImage}
                        alt={bio.name}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                    {bio.verified && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-background/80 backdrop-blur">
                          <Shield className="w-3 h-3 mr-1 text-primary" />
                          Verified
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-bold text-xl mb-1">{bio.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{bio.profession}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {bio.age} years
                      </span>
                      {bio.location && (
                        <span className="flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          {bio.location}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {bio.bio}
                    </p>
                    <Button variant="outline" className="w-full" data-testid={`button-view-biography-${bio.id}`}>
                      View Biography
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Posts Section */}
      {recentPosts.length > 0 && (
        <section className="py-12 lg:py-16" data-testid="recent-posts-section">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold flex items-center gap-3" data-testid="recent-posts-title">
                  <Clock className="text-primary" />
                  Latest Posts
                </h2>
                <p className="text-muted-foreground mt-1">Fresh content from our community</p>
              </div>
            </div>

            <div className="space-y-6">
              {recentPosts.map((post: any) => (
                <Card key={post.id} className="group hover:shadow-lg transition-all" data-testid={`recent-post-${post.id}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-1/3">
                        {post.featuredImage && (
                          <img 
                            src={post.featuredImage}
                            alt={post.title}
                            className="w-full h-48 md:h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                      </div>
                      <div className="md:w-2/3 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <Badge variant="outline">
                              <Briefcase className="w-3 h-3 mr-1" />
                              {post.type}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{post.readingTime} min read</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">
                              {new Date(post.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <h3 className="font-bold text-2xl mb-3 group-hover:text-primary transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
                            <div>
                              <div className="font-semibold">Author</div>
                              <div className="text-xs text-muted-foreground">Writer</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Heart className="w-4 h-4" />
                              {post.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-4 h-4" />
                              {post.commentsCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-secondary" data-testid="cta-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center text-primary-foreground">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6" data-testid="cta-title">
              Share Your Story with the World
            </h2>
            <p className="text-lg lg:text-xl mb-8 opacity-90" data-testid="cta-description">
              Join thousands of writers sharing impactful stories. Get your first post free, reach global audiences, and make your voice heard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-background text-foreground hover:bg-background/90"
                onClick={handleWritePost}
                data-testid="button-start-writing"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Start Writing Now
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
                data-testid="button-learn-pricing"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Learn About Pricing
              </Button>
            </div>
            <p className="mt-6 text-sm opacity-75" data-testid="cta-benefits">
              <Shield className="inline w-4 h-4 mr-1" />
              Free first post • AI-powered suggestions • Multi-language support
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 lg:py-16 border-t border-border" data-testid="newsletter-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <BookOpen className="text-primary text-2xl" />
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold mb-4" data-testid="newsletter-title">
              Stay Updated with Latest Stories
            </h2>
            <p className="text-muted-foreground mb-8" data-testid="newsletter-description">
              Subscribe to our newsletter and receive weekly digest of trending posts and featured biographies.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" data-testid="newsletter-form">
              <Input 
                type="email" 
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                data-testid="input-newsletter-email"
                required
              />
              <Button type="submit" data-testid="button-newsletter-subscribe">
                <BookOpen className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </form>
            <p className="mt-4 text-xs text-muted-foreground" data-testid="newsletter-privacy">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      <Footer />

      {/* Modals */}
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
      {showPostModal && (
        <PostSubmission onClose={() => setShowPostModal(false)} />
      )}

      {/* Floating Action Button (Mobile) */}
      <Button 
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg hover:shadow-xl z-40"
        onClick={handleWritePost}
        data-testid="fab-write-post"
      >
        <Sparkles className="w-6 h-6" />
      </Button>
    </div>
  );
}