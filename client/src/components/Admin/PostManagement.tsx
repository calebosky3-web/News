import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  X, 
  Eye, 
  Star,
  TrendingUp,
  Search,
  Filter,
  Calendar,
  User,
  AlertTriangle
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";
import { apiRequest } from "@/lib/queryClient";

export default function PostManagement() {
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject' | 'feature'>('approve');
  const [rejectionReason, setRejectionReason] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("pending");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch posts based on current filters
  const { data: postsData, isLoading } = useQuery({
    queryKey: ["/api/posts", { status: statusFilter, limit: 50 }],
  });

  const posts = postsData?.posts || [];

  // Post action mutation
  const postActionMutation = useMutation({
    mutationFn: async ({ postId, action, data }: { postId: string; action: string; data?: any }) => {
      return await apiRequest("PATCH", `/api/admin/posts/${postId}`, {
        status: action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : undefined,
        featured: action === 'feature' ? true : undefined,
        rejectionReason: data?.rejectionReason,
        ...data,
      });
    },
    onSuccess: (_, { action }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/analytics"] });
      
      toast({
        title: "Success",
        description: `Post ${action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'featured'} successfully`,
      });
      
      trackEvent('admin', 'post_action', action);
      setShowReviewModal(false);
      setSelectedPost(null);
      setRejectionReason("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update post status",
        variant: "destructive",
      });
    },
  });

  const handlePostAction = (post: any, action: 'approve' | 'reject' | 'feature') => {
    setSelectedPost(post);
    setReviewAction(action);
    setShowReviewModal(true);
  };

  const confirmPostAction = () => {
    if (!selectedPost) return;

    const data: any = {};
    if (reviewAction === 'reject' && rejectionReason.trim()) {
      data.rejectionReason = rejectionReason.trim();
    }

    postActionMutation.mutate({
      postId: selectedPost.id,
      action: reviewAction,
      data,
    });
  };

  const filteredPosts = posts.filter((post: any) =>
    searchQuery === "" || 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <X className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6" data-testid="post-management">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Post Management</h2>
          <p className="text-muted-foreground">Review and manage submitted posts</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="search-posts"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full lg:w-40" data-testid="status-filter">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="all">All Posts</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Posts List */}
      <Card data-testid="posts-list">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Posts ({filteredPosts.length})
            </span>
            <Badge variant="secondary">{statusFilter}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse p-4 border border-border rounded-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 bg-muted rounded-lg"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                      <div className="h-3 bg-muted rounded w-1/4"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="divide-y divide-border">
              {filteredPosts.map((post: any) => (
                <div key={post.id} className="py-4 first:pt-0 last:pb-0" data-testid={`post-item-${post.id}`}>
                  <div className="flex items-start gap-4">
                    {/* Post Thumbnail */}
                    <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                      {post.featuredImage ? (
                        <img 
                          src={post.featuredImage} 
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <FileText className="w-8 h-8 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    {/* Post Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-lg line-clamp-1 mb-1">{post.title}</h3>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
                            <span className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              Author {post.authorId}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(post.createdAt).toLocaleDateString()}
                            </span>
                            <Badge variant="outline">{post.type}</Badge>
                          </div>
                          
                          {post.excerpt && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                              {post.excerpt}
                            </p>
                          )}

                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              {post.views || 0} views
                            </span>
                            {post.aiScore && (
                              <Badge variant="secondary" className="text-xs">
                                AI Score: {post.aiScore}/10
                              </Badge>
                            )}
                            {post.featured && (
                              <Badge className="bg-accent text-accent-foreground">
                                <Star className="w-3 h-3 mr-1" />
                                Featured
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Status & Actions */}
                        <div className="flex flex-col items-end gap-2">
                          <Badge className={getStatusColor(post.status)}>
                            {getStatusIcon(post.status)}
                            <span className="ml-1 capitalize">{post.status}</span>
                          </Badge>

                          {post.status === 'pending' && (
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                onClick={() => handlePostAction(post, 'approve')}
                                data-testid={`approve-${post.id}`}
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handlePostAction(post, 'reject')}
                                data-testid={`reject-${post.id}`}
                              >
                                <X className="w-4 h-4 mr-1" />
                                Reject
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handlePostAction(post, 'feature')}
                                data-testid={`feature-${post.id}`}
                              >
                                <Star className="w-4 h-4 mr-1" />
                                Feature
                              </Button>
                            </div>
                          )}

                          {post.status === 'approved' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handlePostAction(post, 'feature')}
                              disabled={post.featured}
                              data-testid={`feature-approved-${post.id}`}
                            >
                              <Star className="w-4 h-4 mr-1" />
                              {post.featured ? 'Featured' : 'Feature'}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="font-medium mb-2">No posts found</h3>
              <p className="text-muted-foreground">
                {searchQuery ? 'No posts match your search criteria.' : 'No posts with the selected status.'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Review Modal */}
      <Dialog open={showReviewModal} onOpenChange={setShowReviewModal}>
        <DialogContent data-testid="review-modal">
          <DialogHeader>
            <DialogTitle>
              {reviewAction === 'approve' && 'Approve Post'}
              {reviewAction === 'reject' && 'Reject Post'}
              {reviewAction === 'feature' && 'Feature Post'}
            </DialogTitle>
            <DialogDescription>
              {selectedPost && `"${selectedPost.title}"`}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {reviewAction === 'reject' && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Reason for rejection *</label>
                <Textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Please provide a clear reason for rejecting this post..."
                  rows={4}
                  data-testid="rejection-reason"
                />
              </div>
            )}

            {reviewAction === 'approve' && (
              <div className="flex items-center gap-2 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div className="text-sm">
                  <p className="font-medium text-green-800">Approve this post</p>
                  <p className="text-green-600">The post will be published and visible to all users.</p>
                </div>
              </div>
            )}

            {reviewAction === 'feature' && (
              <div className="flex items-center gap-2 p-4 bg-accent/10 rounded-lg">
                <Star className="w-5 h-5 text-accent" />
                <div className="text-sm">
                  <p className="font-medium">Feature this post</p>
                  <p className="text-muted-foreground">The post will appear in the featured section for increased visibility.</p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3">
              <Button variant="outline" onClick={() => setShowReviewModal(false)} data-testid="cancel-review">
                Cancel
              </Button>
              <Button
                onClick={confirmPostAction}
                disabled={postActionMutation.isPending || (reviewAction === 'reject' && !rejectionReason.trim())}
                data-testid="confirm-review"
              >
                {postActionMutation.isPending ? 'Processing...' : `Confirm ${reviewAction}`}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
