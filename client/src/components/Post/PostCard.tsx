import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  MessageCircle, 
  Bookmark, 
  Clock, 
  Eye,
  User,
  Share2
} from "lucide-react";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { trackEvent } from "@/lib/analytics";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

interface PostCardProps {
  post: any;
  layout?: "grid" | "list";
  showActions?: boolean;
}

export default function PostCard({ post, layout = "grid", showActions = true }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Like mutation
  const likeMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", `/api/posts/${post.id}/like`);
    },
    onSuccess: async (response) => {
      const data = await response.json();
      setIsLiked(data.liked);
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      trackEvent('interaction', 'post', isLiked ? 'unlike' : 'like');
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Sign in required",
          description: "Please sign in to like posts",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to update like status",
          variant: "destructive",
        });
      }
    },
  });

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      toast({
        title: "Sign in required",
        description: "Please sign in to like posts",
        variant: "destructive",
      });
      return;
    }
    likeMutation.mutate();
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const url = `${window.location.origin}/post/${post.slug}`;
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      toast({
        title: "Link copied",
        description: "Post link has been copied to clipboard",
      });
    }
    trackEvent('share', 'post', 'card');
  };

  const handlePostClick = () => {
    trackEvent('click', 'post', 'card');
    window.location.href = `/post/${post.slug}`;
  };

  if (layout === "list") {
    return (
      <Card className="group hover:shadow-lg transition-all cursor-pointer" data-testid={`post-card-${post.id}`}>
        <CardContent className="p-6" onClick={handlePostClick}>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3">
              {post.featuredImage && (
                <div className="aspect-video overflow-hidden rounded-lg">
                  <img 
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
            </div>
            <div className="md:w-2/3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="outline" data-testid={`post-type-${post.id}`}>
                    {post.type}
                  </Badge>
                  {post.readingTime && (
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readingTime} min read
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors line-clamp-2" data-testid={`post-title-${post.id}`}>
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="text-muted-foreground mb-4 line-clamp-2" data-testid={`post-excerpt-${post.id}`}>
                    {post.excerpt}
                  </p>
                )}
              </div>
              {showActions && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">Author</div>
                      <div className="text-xs text-muted-foreground">Writer</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLike}
                      className={isLiked ? "text-red-500" : ""}
                      data-testid={`like-post-${post.id}`}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                      <span className="ml-1">{post.likes || 0}</span>
                    </Button>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      {post.commentsCount || 0}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleShare}
                      data-testid={`share-post-${post.id}`}
                    >
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer" data-testid={`post-card-${post.id}`}>
      {post.featuredImage && (
        <div className="overflow-hidden rounded-t-xl">
          <img 
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            onClick={handlePostClick}
          />
        </div>
      )}
      <CardContent className="p-5" onClick={handlePostClick}>
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary" className="text-xs" data-testid={`post-type-${post.id}`}>
            {post.type}
          </Badge>
          {post.readingTime && (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {post.readingTime} min read
            </span>
          )}
          {post.views && (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {post.views}
            </span>
          )}
        </div>
        <h3 className="font-bold text-xl mb-2 line-clamp-2 group-hover:text-primary transition-colors" data-testid={`post-title-${post.id}`}>
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2" data-testid={`post-excerpt-${post.id}`}>
            {post.excerpt}
          </p>
        )}
        {showActions && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <User className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <div className="text-sm font-medium">Author</div>
                <div className="text-xs text-muted-foreground">
                  {new Date(post.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                className={isLiked ? "text-red-500" : ""}
                data-testid={`like-post-${post.id}`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span className="ml-1">{post.likes || 0}</span>
              </Button>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" />
                {post.commentsCount || 0}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleShare}
                data-testid={`share-post-${post.id}`}
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
