import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { trackEvent } from '@/lib/analytics';

interface PostsFilters {
  status?: string;
  featured?: boolean;
  trending?: boolean;
  categoryId?: string;
  authorId?: string;
  language?: string;
  limit?: number;
  offset?: number;
}

interface CreatePostData {
  title: string;
  content: string;
  excerpt?: string;
  type: string;
  categoryId: string;
  tags?: string[];
  featuredImage?: string;
}

export function usePosts(filters: PostsFilters = {}) {
  return useQuery({
    queryKey: ['/api/posts', filters],
    queryFn: async ({ queryKey }) => {
      const [url, params] = queryKey;
      const searchParams = new URLSearchParams();
      
      Object.entries(params as PostsFilters).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
      
      const response = await fetch(`${url}?${searchParams.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      return response.json();
    },
  });
}

export function usePost(id: string) {
  return useQuery({
    queryKey: ['/api/posts', id],
    enabled: !!id,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: CreatePostData) => {
      return await apiRequest('POST', '/api/posts', data);
    },
    onSuccess: async (response) => {
      const post = await response.json();
      queryClient.invalidateQueries({ queryKey: ['/api/posts'] });
      
      toast({
        title: 'Post submitted',
        description: 'Your post has been submitted for review',
      });
      
      trackEvent('content', 'post_create', 'success');
      return post;
    },
    onError: (error) => {
      toast({
        title: 'Submission failed',
        description: error instanceof Error ? error.message : 'Failed to create post',
        variant: 'destructive',
      });
      
      trackEvent('content', 'post_create', 'error');
    },
  });
}

export function useUpdatePost() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<CreatePostData> }) => {
      return await apiRequest('PATCH', `/api/posts/${id}`, data);
    },
    onSuccess: async (response) => {
      const post = await response.json();
      queryClient.invalidateQueries({ queryKey: ['/api/posts'] });
      
      toast({
        title: 'Post updated',
        description: 'Your post has been updated successfully',
      });
      
      trackEvent('content', 'post_update', 'success');
      return post;
    },
    onError: () => {
      toast({
        title: 'Update failed',
        description: 'Failed to update post',
        variant: 'destructive',
      });
      
      trackEvent('content', 'post_update', 'error');
    },
  });
}

export function useLikePost() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (postId: string) => {
      return await apiRequest('POST', `/api/posts/${postId}/like`);
    },
    onSuccess: async (response) => {
      const data = await response.json();
      queryClient.invalidateQueries({ queryKey: ['/api/posts'] });
      
      trackEvent('interaction', 'post_like', data.liked ? 'like' : 'unlike');
      return data;
    },
    onError: (error) => {
      if (error instanceof Error && error.message.includes('401')) {
        toast({
          title: 'Sign in required',
          description: 'Please sign in to like posts',
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Error',
          description: 'Failed to update like status',
          variant: 'destructive',
        });
      }
    },
  });
}

export function usePostComments(postId: string) {
  return useQuery({
    queryKey: ['/api/posts', postId, 'comments'],
    enabled: !!postId,
  });
}

export function useCreateComment() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ postId, content }: { postId: string; content: string }) => {
      return await apiRequest('POST', `/api/posts/${postId}/comments`, { content });
    },
    onSuccess: async (response, variables) => {
      queryClient.invalidateQueries({ queryKey: ['/api/posts', variables.postId, 'comments'] });
      queryClient.invalidateQueries({ queryKey: ['/api/posts'] });
      
      toast({
        title: 'Comment posted',
        description: 'Your comment has been added successfully',
      });
      
      trackEvent('interaction', 'comment_create', 'success');
    },
    onError: (error) => {
      if (error instanceof Error && error.message.includes('401')) {
        toast({
          title: 'Sign in required',
          description: 'Please sign in to comment',
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Error',
          description: 'Failed to post comment',
          variant: 'destructive',
        });
      }
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['/api/categories'],
  });
}

export function useFeaturedPosts() {
  return usePosts({ featured: true, limit: 6 });
}

export function useTrendingPosts() {
  return usePosts({ trending: true, limit: 6 });
}

export function useRecentPosts() {
  return usePosts({ status: 'approved', limit: 12 });
}
