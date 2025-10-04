import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import AuthModal from "@/components/Auth/AuthModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  Clock, 
  Eye,
  User,
  Calendar,
  ArrowLeft,
  Send,
  ThumbsUp,
  Flag
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { trackEvent } from "@/lib/analytics";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Post() {
  const [, params] = useRoute("/post/:slug");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [comment, setComment] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const slug = params?.slug;

  // Fetch post data
  const { data: post, isLoading, error } = useQuery({
    queryKey: ["/api/posts", slug],
    enabled: !!slug,
  });

  // Fetch comments
  const { data: comments = [] } = useQuery({
    queryKey: ["/api/posts", slug, "comments"],
    enabled: !!slug,
  });

  // Like mutation
  const likeMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", `/api/posts/${post.id}/like`);
    },
    onSuccess: (response) => {
      const data = response.json();
      setIsLiked(data.liked);
      queryClient.invalidateQueries({ queryKey: ["/api/posts", slug] });
      trackEvent('interaction', 'post', isLiked ? 'unlike' : 'like');
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Sign in required",
          description: "Please sign in to like posts",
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

  // Comment mutation
  const commentMutation = useMutation({
    mutationFn: async (content: string) => {
      return await apiRequest("POST", `/api/posts/${post.id}/comments`, { content });
    },
    onSuccess: () => {
      setComment("");
      queryClient.invalidateQueries({ queryKey: ["/api/posts", slug, "comments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts", slug] });
      toast({
        title: "Comment posted",
        description: "Your comment has been added successfully",
      });
      trackEvent('interaction', 'post', 'comment');
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Sign in required",
          description: "Please sign in to comment",
          variant: "destructive",
        });
        setShowAuthModal(true);
      } else {
        toast({
          title: "Error",
          description: "Failed to post comment",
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

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    if (comment.trim()) {
      commentMutation.mutate(comment.trim());
    }
  };

  const handleShare = () => {
    if (navigator.share && post) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Post link has been copied to clipboard",
      });
    }
    trackEvent('share', 'post', 'link');
  };

  useEffect(() => {
    if (post) {
      // Track page view
      trackEvent('page_view', 'post', post.title);
      
      // Update SEO meta tags
      document.title = post.seoTitle || `${post.title} - Achek News`;
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription && post.seoDescription) {
        metaDescription.setAttribute('content', post.seoDescription);
      }
    }
  }, [post]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSignIn={() => setShowAuthModal(true)} />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-muted rounded w-3/4"></div>
              <div className="h-64 bg-muted rounded"></div>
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

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSignIn={() => setShowAuthModal(true)} />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Post not found</h1>
            <p className="text-muted-foreground mb-6">
              The post you're looking for doesn't exist or may have been removed.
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
      
      <main className="container mx-auto px-4 py-8" data-testid="post-content">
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

          {/* Post Header */}
          <article className="space-y-6">
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-3" data-testid="post-meta">
              <Badge variant="outline">
                {post.type}
              </Badge>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(post.publishedAt || post.createdAt).toLocaleDateString()}
              </span>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readingTime} min read
              </span>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {post.views} views
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-bold leading-tight" data-testid="post-title">
              {post.title}
            </h1>

            {/* Author Info */}
            <div className="flex items-center gap-3" data-testid="post-author">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <User className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <div className="font-semibold">Author</div>
                <div className="text-sm text-muted-foreground">Writer</div>
              </div>
            </div>

            {/* Featured Image */}
            {post.featuredImage && (
              <div className="overflow-hidden rounded-xl" data-testid="post-featured-image">
                <img 
                  src={post.featuredImage}
                  alt={post.title}
                  className="w-full h-64 lg:h-96 object-cover"
                />
              </div>
            )}

            {/* Engagement Actions */}
            <div className="flex items-center justify-between py-4 border-y border-border" data-testid="post-actions">
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={handleLike}
                  className={isLiked ? "text-red-500" : ""}
                  data-testid="button-like-post"
                >
                  <Heart className={`w-4 h-4 mr-2 ${isLiked ? 'fill-current' : ''}`} />
                  {post.likes}
                </Button>
                <Button variant="ghost" size="sm" data-testid="button-comments-count">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {post.commentsCount}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleShare} data-testid="button-share-post">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" data-testid="button-bookmark-post">
                  <Bookmark className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" data-testid="button-flag-post">
                  <Flag className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Post Content */}
            <div 
              className="prose prose-lg max-w-none dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: post.content }}
              data-testid="post-body"
            />

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="space-y-3" data-testid="post-tags">
                <h3 className="font-semibold">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag: string) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* AI Analysis (if available) */}
            {post.aiSuggestions && (
              <Card className="bg-secondary/5 border-secondary/20" data-testid="ai-analysis">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center">
                      <User className="w-4 h-4 text-secondary" />
                    </div>
                    AI Analysis
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Quality Score: {post.aiScore}/10
                  </p>
                </CardContent>
              </Card>
            )}
          </article>

          <Separator className="my-8" />

          {/* Comments Section */}
          <section className="space-y-6" data-testid="comments-section">
            <h2 className="text-2xl font-bold">
              Comments ({comments.length})
            </h2>

            {/* Comment Form */}
            {isAuthenticated ? (
              <form onSubmit={handleComment} className="space-y-4" data-testid="comment-form">
                <Textarea
                  placeholder="Share your thoughts..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  data-testid="textarea-comment"
                />
                <div className="flex justify-between items-center">
                  <p className="text-sm text-muted-foreground">
                    Be respectful and constructive in your comments.
                  </p>
                  <Button 
                    type="submit" 
                    disabled={!comment.trim() || commentMutation.isPending}
                    data-testid="button-submit-comment"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {commentMutation.isPending ? 'Posting...' : 'Post Comment'}
                  </Button>
                </div>
              </form>
            ) : (
              <Card className="p-6 text-center" data-testid="auth-prompt">
                <p className="text-muted-foreground mb-4">
                  Sign in to join the conversation and share your thoughts.
                </p>
                <Button onClick={() => setShowAuthModal(true)} data-testid="button-sign-in-comment">
                  Sign In to Comment
                </Button>
              </Card>
            )}

            {/* Comments List */}
            <div className="space-y-4" data-testid="comments-list">
              {comments.map((comment: any) => (
                <Card key={comment.id} className="p-4" data-testid={`comment-${comment.id}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">Commenter</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed">
                        {comment.content}
                      </p>
                      <div className="flex items-center gap-4 mt-3">
                        <Button variant="ghost" size="sm" data-testid={`button-like-comment-${comment.id}`}>
                          <ThumbsUp className="w-3 h-3 mr-1" />
                          Like
                        </Button>
                        <Button variant="ghost" size="sm" data-testid={`button-reply-comment-${comment.id}`}>
                          <MessageCircle className="w-3 h-3 mr-1" />
                          Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              {comments.length === 0 && (
                <div className="text-center py-8 text-muted-foreground" data-testid="no-comments">
                  <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No comments yet. Be the first to share your thoughts!</p>
                </div>
              )}
            </div>
          </section>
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
