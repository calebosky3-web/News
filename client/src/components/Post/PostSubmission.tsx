import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  FileText,
  User,
  Briefcase,
  Sparkles,
  X,
  Upload,
  AlertCircle,
  Lightbulb,
  CheckCircle,
  CreditCard,
  Save,
  Mail
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { usePayment } from "@/hooks/usePayment";
import { trackEvent } from "@/lib/analytics";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

interface PostSubmissionProps {
  onClose: () => void;
}

const postSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  content: z.string().min(100, "Content must be at least 100 characters"),
  excerpt: z.string().max(300, "Excerpt too long").optional(),
  type: z.enum(["blog", "news", "biography", "business"]),
  categoryId: z.string().min(1, "Category is required"),
  tags: z.string().optional(),
  featuredImage: z.string().url().optional().or(z.literal("")),
});

type PostFormData = z.infer<typeof postSchema>;

export default function PostSubmission({ onClose }: PostSubmissionProps) {
  const [requiresPayment, setRequiresPayment] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const { user, isAuthenticated } = useAuth();
  const isEmailVerified = user?.emailVerified;
  const { initializePayment } = usePayment();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      content: "",
      excerpt: "",
      type: "blog",
      categoryId: "",
      tags: "",
      featuredImage: "",
    },
  });

  // Fetch categories
  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
  });

  // Post submission mutation
  const submitMutation = useMutation({
    mutationFn: async (data: PostFormData) => {
      const payload = {
        ...data,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
      };
      return await apiRequest("POST", "/api/posts", payload);
    },
    onSuccess: async (response) => {
      const post = await response.json();
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      toast({
        title: "Post submitted",
        description: "Your post has been submitted for review",
      });
      trackEvent('content', 'post_submit', 'success');
      onClose();
    },
    onError: async (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Authentication required",
          description: "Please sign in to submit posts",
          variant: "destructive",
        });
        return;
      }

      // Check if payment is required
      try {
        const errorResponse = await (error as any).response?.json?.();
        if (errorResponse?.requiresPayment) {
          setRequiresPayment(true);
          return;
        }
      } catch (e) {
        // Continue with generic error handling
      }

      toast({
        title: "Submission failed",
        description: error instanceof Error ? error.message : "Failed to submit post",
        variant: "destructive",
      });
    },
  });

  // AI analysis simulation (would integrate with actual AI service)
  const analyzeContent = async (title: string, content: string) => {
    if (!title.trim() || content.length < 50) return;

    setIsAnalyzing(true);
    trackEvent('ai', 'content_analysis', 'start');

    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const mockAnalysis = {
      quality_score: Math.floor(Math.random() * 3) + 7, // 7-9
      suggested_tags: ["innovation", "africa", "technology"],
      suggested_category: "Technology",
      seo_suggestions: [
        "Add more specific keywords in the first paragraph",
        "Consider adding relevant internal links",
        "Optimize title for better search visibility"
      ],
    };

    setAiAnalysis(mockAnalysis);
    setIsAnalyzing(false);
  };

  const handlePayment = async () => {
    if (!user?.email) return;

    try {
      const paymentData = await initializePayment({
        amount: 500,
        type: "post",
        email: user.email,
      });

      if (paymentData.status === "success" && paymentData.data?.link) {
        window.open(paymentData.data.link, '_blank');
        trackEvent('payment', 'post_payment', 'initialize');
        toast({
          title: "Payment initiated",
          description: "Complete the payment to submit your post",
        });
      }
    } catch (error) {
      toast({
        title: "Payment failed",
        description: "Failed to initialize payment",
        variant: "destructive",
      });
    }
  };

  const onSubmit = (data: PostFormData) => {
    if (requiresPayment) {
      handlePayment();
      return;
    }
    submitMutation.mutate(data);
  };

  if (!isAuthenticated) {
    return (
      <Dialog open={true} onOpenChange={() => onClose()}>
        <DialogContent className="max-w-md" data-testid="auth-required-modal">
          <DialogHeader>
            <DialogTitle>Authentication Required</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <User className="w-8 h-8 text-primary" />
            </div>
            <p className="text-muted-foreground">
              Please sign in to submit posts and share your stories with the community.
            </p>
            <Button onClick={onClose} className="w-full" data-testid="sign-in-button">
              Close and Sign In
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (!isEmailVerified) {
    return (
      <Dialog open={true} onOpenChange={() => onClose()}>
        <DialogContent className="max-w-md" data-testid="verification-required-modal">
          <DialogHeader>
            <DialogTitle>Email Verification Required</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
              <Mail className="w-8 h-8 text-accent" />
            </div>
            <p className="text-muted-foreground">
              You must verify your email address before you can submit posts. Please check your email for the verification link.
            </p>
            <Button onClick={onClose} className="w-full" data-testid="close-button">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="post-submission-modal">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl flex items-center gap-2">
              <Sparkles className="w-6 h-6" />
              Create New Post
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="close-modal">
              <X className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-muted-foreground">Share your story with the community</p>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="post-form">
          {/* Post Type Selector */}
          <div className="space-y-3">
            <Label>Post Type</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: "blog", icon: FileText, label: "Blog", desc: "Personal thoughts" },
                { value: "news", icon: Sparkles, label: "News", desc: "Breaking stories" },
                { value: "biography", icon: User, label: "Biography", desc: "Life stories" },
                { value: "business", icon: Briefcase, label: "Business", desc: "Promotions" },
              ].map((type) => {
                const Icon = type.icon;
                return (
                  <Button
                    key={type.value}
                    type="button"
                    variant={form.watch("type") === type.value ? "default" : "outline"}
                    className="p-4 h-auto flex-col"
                    onClick={() => form.setValue("type", type.value as any)}
                    data-testid={`post-type-${type.value}`}
                  >
                    <Icon className="w-5 h-5 mb-2" />
                    <span className="font-medium">{type.label}</span>
                    <span className="text-xs opacity-70">{type.desc}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Post Title *</Label>
            <Input
              id="title"
              {...form.register("title")}
              placeholder="Enter a compelling title..."
              className="text-lg"
              data-testid="title-input"
            />
            {form.formState.errors.title && (
              <p className="text-sm text-destructive">{form.formState.errors.title.message}</p>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lightbulb className="w-3 h-3 text-accent" />
              <span>AI will suggest SEO-optimized titles</span>
            </div>
          </div>

          {/* Category and Tags */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select onValueChange={(value) => form.setValue("categoryId", value)}>
                <SelectTrigger data-testid="category-select">
                  <SelectValue placeholder="Select category..." />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category: any) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.categoryId && (
                <p className="text-sm text-destructive">{form.formState.errors.categoryId.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                {...form.register("tags")}
                placeholder="Add tags separated by commas"
                data-testid="tags-input"
              />
            </div>
          </div>

          {/* Featured Image */}
          <div className="space-y-2">
            <Label htmlFor="featured-image">Featured Image URL</Label>
            <Input
              id="featured-image"
              {...form.register("featuredImage")}
              placeholder="https://example.com/image.jpg"
              data-testid="featured-image-input"
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Content *</Label>
            <Textarea
              id="content"
              {...form.register("content")}
              placeholder="Write your content here... AI will help with grammar, structure, and SEO optimization."
              rows={12}
              className="resize-none"
              data-testid="content-textarea"
              onBlur={() => {
                const title = form.getValues("title");
                const content = form.getValues("content");
                analyzeContent(title, content);
              }}
            />
            {form.formState.errors.content && (
              <p className="text-sm text-destructive">{form.formState.errors.content.message}</p>
            )}
          </div>

          {/* Excerpt */}
          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt (Optional)</Label>
            <Textarea
              id="excerpt"
              {...form.register("excerpt")}
              placeholder="Brief summary of your post..."
              rows={3}
              data-testid="excerpt-textarea"
            />
          </div>

          {/* AI Analysis Panel */}
          {(isAnalyzing || aiAnalysis) && (
            <Card className="bg-secondary/5 border-secondary/20" data-testid="ai-analysis">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    {isAnalyzing ? (
                      <div className="w-4 h-4 animate-spin border-2 border-secondary border-t-transparent rounded-full" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-secondary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium mb-2">AI Analysis</h4>
                    {isAnalyzing ? (
                      <p className="text-sm text-muted-foreground">Analyzing your content...</p>
                    ) : aiAnalysis ? (
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-secondary" />
                          <span>Quality Score: {aiAnalysis.quality_score}/10</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-secondary" />
                          <span>Suggested tags: {aiAnalysis.suggested_tags.join(", ")}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-secondary" />
                          <span>Recommended category: {aiAnalysis.suggested_category}</span>
                        </div>
                        {aiAnalysis.seo_suggestions.map((suggestion: string, index: number) => (
                          <div key={index} className="flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-accent" />
                            <span>SEO tip: {suggestion}</span>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Payment Notice */}
          {requiresPayment ? (
            <Card className="bg-accent/5 border-accent/20" data-testid="payment-notice">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <CreditCard className="w-5 h-5 text-accent mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">Payment Required</h4>
                    <p className="text-sm text-muted-foreground">
                      You've used your free post. Additional posts cost ₦500.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : user && !user.freePostUsed && (
            <Card className="bg-accent/5 border-accent/20" data-testid="free-post-notice">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-accent mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">Free Post Available</h4>
                    <p className="text-sm text-muted-foreground">
                      This is your free post. Additional posts cost ₦500 via Flutterwave.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <Button type="button" variant="ghost" data-testid="save-draft">
              <Save className="w-4 h-4 mr-2" />
              Save as Draft
            </Button>
            <div className="flex items-center gap-3">
              <Button type="button" variant="outline" data-testid="preview-post">
                Preview
              </Button>
              <Button
                type="submit"
                disabled={submitMutation.isPending}
                data-testid="submit-post"
              >
                {requiresPayment ? (
                  <>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Pay & Submit (₦500)
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    {submitMutation.isPending ? 'Submitting...' : 'Submit for Review'}
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}