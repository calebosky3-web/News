import { useMutation, useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { trackEvent } from '@/lib/analytics';

interface PaymentRequest {
  amount: number;
  type: 'post' | 'featured' | 'biography';
  email: string;
  relatedId?: string;
  metadata?: any;
}

interface PaymentResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    link: string;
    reference: string;
  };
}

export function usePayment() {
  const { toast } = useToast();

  const initializePayment = useMutation({
    mutationFn: async (request: PaymentRequest): Promise<PaymentResponse> => {
      const response = await apiRequest('POST', '/api/payments/initialize', request);
      return await response.json();
    },
    onSuccess: (data) => {
      if (data.status === 'success') {
        trackEvent('payment', 'initialize', 'success');
        toast({
          title: 'Payment initialized',
          description: 'You will be redirected to complete the payment',
        });
      } else {
        throw new Error(data.message);
      }
    },
    onError: (error) => {
      trackEvent('payment', 'initialize', 'error');
      toast({
        title: 'Payment failed',
        description: error instanceof Error ? error.message : 'Failed to initialize payment',
        variant: 'destructive',
      });
    },
  });

  const verifyPayment = useMutation({
    mutationFn: async (reference: string) => {
      const response = await apiRequest('GET', `/api/payments/verify/${reference}`);
      return await response.json();
    },
    onSuccess: (data) => {
      if (data.success) {
        trackEvent('payment', 'verify', 'success');
        toast({
          title: 'Payment successful',
          description: 'Your payment has been processed successfully',
        });
      } else {
        trackEvent('payment', 'verify', 'failed');
        toast({
          title: 'Payment verification failed',
          description: 'Payment could not be verified',
          variant: 'destructive',
        });
      }
    },
    onError: () => {
      trackEvent('payment', 'verify', 'error');
      toast({
        title: 'Verification error',
        description: 'Failed to verify payment',
        variant: 'destructive',
      });
    },
  });

  return {
    initializePayment: async (request: PaymentRequest) => {
      return initializePayment.mutateAsync(request);
    },
    verifyPayment: async (reference: string) => {
      return verifyPayment.mutateAsync(reference);
    },
    isInitializing: initializePayment.isPending,
    isVerifying: verifyPayment.isPending,
  };
}

export function useUserPayments() {
  return useQuery({
    queryKey: ['/api/payments'],
    queryFn: async () => {
      const response = await fetch('/api/payments', {
        credentials: 'include',
      });
      
      if (!response.ok) {
        if (response.status === 401) {
          return null;
        }
        throw new Error('Failed to fetch payments');
      }
      
      return response.json();
    },
  });
}

export function usePaymentHistory(userId?: string) {
  return useQuery({
    queryKey: ['/api/payments', 'history', userId],
    enabled: !!userId,
    queryFn: async () => {
      const response = await fetch(`/api/payments/history/${userId}`, {
        credentials: 'include',
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch payment history');
      }
      
      return response.json();
    },
  });
}

// Payment callback handler
export function usePaymentCallback() {
  const { toast } = useToast();

  const handleCallback = async (reference: string, status: 'successful' | 'failed' | 'cancelled') => {
    trackEvent('payment', 'callback', status);

    switch (status) {
      case 'successful':
        toast({
          title: 'Payment successful!',
          description: 'Your payment has been processed. You can now submit additional posts.',
        });
        break;
      case 'failed':
        toast({
          title: 'Payment failed',
          description: 'Your payment could not be processed. Please try again.',
          variant: 'destructive',
        });
        break;
      case 'cancelled':
        toast({
          title: 'Payment cancelled',
          description: 'You cancelled the payment process.',
          variant: 'destructive',
        });
        break;
    }

    // Redirect to home or appropriate page
    window.location.href = '/';
  };

  return { handleCallback };
}

// Payment utilities
export const PAYMENT_TYPES = {
  POST: 'post',
  FEATURED: 'featured',
  BIOGRAPHY: 'biography',
} as const;

export const PAYMENT_AMOUNTS = {
  POST: 500,
  FEATURED: 1000,
  BIOGRAPHY: 750,
} as const;

export function getPaymentAmount(type: keyof typeof PAYMENT_TYPES): number {
  switch (type) {
    case 'POST':
      return PAYMENT_AMOUNTS.POST;
    case 'FEATURED':
      return PAYMENT_AMOUNTS.FEATURED;
    case 'BIOGRAPHY':
      return PAYMENT_AMOUNTS.BIOGRAPHY;
    default:
      return 0;
  }
}
