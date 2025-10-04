import { useState } from "react";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import PostCard from "@/components/Post/PostCard";
import AuthModal from "@/components/Auth/AuthModal";
import PostSubmission from "@/components/Post/PostSubmission";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  TrendingUp, 
  Clock, 
  Users, 
  BookOpen, 
  Briefcase,
  Heart,
  Globe,
  Shield,
  Sparkles,
  Filter,
  Search
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { trackEvent } from "@/lib/analytics";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/input";

export default function Home() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user } = useAuth();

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
    trackEvent('click', 'engagement', 'write_post_home');
    setShowPostModal(true);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      trackEvent('search', 'content', searchQuery);
      // Implement search functionality
      console.log('Search:', searchQuery);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header onSignIn={handleSignIn} onWritePost={handleWritePost} />
      
      {/* Welcome Section for Authenticated Users */}
      <section className="border-b border-border bg-gradient-to-br from-primary/5 to-secondary/5 py-8 lg:py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-left">
                <h1 className="text-3xl lg:text-4xl font-bold mb-2" data-testid="welcome-title">
                  Welcome back{user?.firstName ? `, ${user.firstName}` : ''}!
                </h1>
                <p className="text-muted-foreground text-lg">
                  Discover the latest stories and share your own voice with the community.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button onClick={handleWritePost} data-testid="button-write-story">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Write Your Story
                </Button>
                <Button variant="outline" data-testid="button-browse-stories">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Browse Stories
                </Button>
              </div>
            </div>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mt-8 max-w-2xl mx-auto lg:mx-0" data-testid="search-form">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search stories, biographies, topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-20"
                  data-testid="input-search"
                />
                <Button type="submit" size="sm" className="absolute right-2 top-2" data-testid="button-search">
                  Search
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* AdSense - Top Banner (728x90 or responsive) */}
      <section className="py-4 bg-muted/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="w-full max-w-[728px] h-[90px] border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center bg-background">
              <span className="text-xs text-muted-foreground">AdSense: Top Banner (728x90)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      {featuredPosts.length > 0 && (
        <section id="featured" className="py-12 lg:py-16" data-testid="featured-posts-section">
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
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* AdSense - In-feed Ad (Responsive) */}
      <section className="py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="w-full max-w-[970px] h-[250px] border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center bg-background">
              <span className="text-xs text-muted-foreground">AdSense: In-feed Ad (970x250)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Posts Section */}
      {trendingPosts.length > 0 && (
        <section id="trending" className="py-12 lg:py-16 bg-muted/30" data-testid="trending-posts-section">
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
        <section id="categories" className="py-12 lg:py-16" data-testid="categories-section">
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

      {/* AdSense - Mid Content (300x250 or responsive) */}
      <section className="py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="w-[300px] h-[250px] border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center bg-background">
              <span className="text-xs text-muted-foreground">AdSense: Mid Content (300x250)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Biographies Section */}
      {biographies.length > 0 && (
        <section id="biographies" className="py-12 lg:py-16 bg-muted/30" data-testid="biographies-section">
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
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="outline" size="sm" data-testid="button-filter-posts">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post: any) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button variant="outline" size="lg" data-testid="button-load-more-posts">
                Load More Posts
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* AdSense - Bottom Banner (728x90 or responsive) */}
      <section className="py-6 bg-muted/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="w-full max-w-[728px] h-[90px] border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center bg-background">
              <span className="text-xs text-muted-foreground">AdSense: Bottom Banner (728x90)</span>
            </div>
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
