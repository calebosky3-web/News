import crypto from 'crypto';
import { storage } from '../storage';

export interface PaymentRequest {
  userId: string;
  amount: number;
  email: string;
  type: 'post' | 'featured' | 'biography';
  relatedId?: string;
  metadata?: any;
}

export interface PaymentResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    link: string;
    reference: string;
  };
}

export class PaymentService {
  private baseUrl = 'https://api.flutterwave.com/v3';
  private secretKey = process.env.FLUTTERWAVE_SECRET_KEY;
  private publicKey = process.env.FLUTTERWAVE_PUBLIC_KEY;

  constructor() {
    const isDevelopment = process.env.NODE_ENV === 'development';
    const hasPlaceholderKeys = this.secretKey?.includes('xxxxxxx') || this.publicKey?.includes('xxxxxxx');
    
    if (!this.secretKey || !this.publicKey) {
      console.warn('⚠️  Warning: Flutterwave keys not configured. Payment functionality will be disabled.');
      console.warn('FLUTTERWAVE_SECRET_KEY:', this.secretKey ? 'Present' : 'Missing');
      console.warn('FLUTTERWAVE_PUBLIC_KEY:', this.publicKey ? 'Present' : 'Missing');
    } else if (hasPlaceholderKeys) {
      console.warn('⚠️  Warning: Flutterwave keys appear to be placeholders. Payment functionality may not work.');
    } else {
      console.log('✅ Flutterwave payment integration configured successfully');
      console.log('Secret Key:', this.secretKey.substring(0, 20) + '...');
      console.log('Public Key:', this.publicKey.substring(0, 20) + '...');
    }
  }

  private generateReference(): string {
    return `achek_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  }

  private async makeRequest(endpoint: string, method: string, data?: any) {
    if (!this.secretKey) {
      throw new Error('Flutterwave secret key not configured');
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method,
      headers: {
        'Authorization': `Bearer ${this.secretKey}`,
        'Content-Type': 'application/json',
      },
      body: data ? JSON.stringify(data) : undefined,
    });

    if (!response.ok) {
      throw new Error(`Flutterwave API error: ${response.statusText}`);
    }

    return await response.json();
  }

  async initializePayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const reference = this.generateReference();
      const redirectUrl = process.env.FRONTEND_URL || 'https://your-domain.com';

      // Create payment record
      await storage.createPayment({
        userId: request.userId,
        amount: request.amount.toString(),
        currency: 'NGN',
        status: 'pending',
        paymentMethod: 'flutterwave',
        reference,
        type: request.type,
        relatedId: request.relatedId,
        metadata: request.metadata,
      });

      const paymentData = {
        tx_ref: reference,
        amount: request.amount,
        currency: 'NGN',
        redirect_url: `${redirectUrl}/payment/callback`,
        customer: {
          email: request.email,
        },
        customizations: {
          title: 'Achek News - Payment',
          description: this.getPaymentDescription(request.type),
          logo: `${redirectUrl}/logo.png`,
        },
      };

      const response = await this.makeRequest('/payments', 'POST', paymentData);

      if (response.status === 'success') {
        return {
          status: 'success',
          message: 'Payment initialized successfully',
          data: {
            link: response.data.link,
            reference,
          },
        };
      } else {
        throw new Error(response.message || 'Payment initialization failed');
      }
    } catch (error) {
      console.error('Payment initialization error:', error);
      return {
        status: 'error',
        message: error instanceof Error ? error.message : 'Payment initialization failed',
      };
    }
  }

  async verifyPayment(reference: string): Promise<{ success: boolean; data?: any }> {
    try {
      const response = await this.makeRequest(`/transactions/${reference}/verify`, 'GET');

      if (response.status === 'success' && response.data.status === 'successful') {
        // Update payment record
        const payment = await storage.getPaymentByReference(reference);
        if (payment) {
          await storage.updatePayment(payment.id, {
            status: 'completed',
            transactionId: response.data.id.toString(),
          });

          // Handle post-payment actions
          await this.handleSuccessfulPayment(payment);
        }

        return { success: true, data: response.data };
      } else {
        // Mark payment as failed
        const payment = await storage.getPaymentByReference(reference);
        if (payment) {
          await storage.updatePayment(payment.id, { status: 'failed' });
        }

        return { success: false };
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      return { success: false };
    }
  }

  private async handleSuccessfulPayment(payment: any): Promise<void> {
    try {
      switch (payment.type) {
        case 'post':
          // Mark user as having used their free post if this was their first payment
          const user = await storage.getUser(payment.userId);
          if (user && !user.freePostUsed) {
            await storage.upsertUser({
              ...user,
              freePostUsed: true,
            });
          }
          break;
        case 'featured':
          // Mark the post as featured if payment is for featuring
          if (payment.relatedId) {
            await storage.updatePost(payment.relatedId, { featured: true });
          }
          break;
        case 'biography':
          // Handle biography payment
          if (payment.relatedId) {
            await storage.updateBiography(payment.relatedId, { featured: true });
          }
          break;
      }
    } catch (error) {
      console.error('Post-payment processing error:', error);
    }
  }

  private getPaymentDescription(type: string): string {
    switch (type) {
      case 'post':
        return 'Additional Post Submission';
      case 'featured':
        return 'Featured Post Promotion';
      case 'biography':
        return 'Biography Submission';
      default:
        return 'Achek News Payment';
    }
  }

  async getPaymentStats(startDate?: Date, endDate?: Date): Promise<{
    totalRevenue: number;
    totalTransactions: number;
    successfulTransactions: number;
    revenueByType: Record<string, number>;
  }> {
    try {
      // This would typically involve more complex queries
      // For now, we'll implement a basic version
      const stats = {
        totalRevenue: 0,
        totalTransactions: 0,
        successfulTransactions: 0,
        revenueByType: {
          post: 0,
          featured: 0,
          biography: 0,
        },
      };

      // In a real implementation, you would query the payments table
      // with proper date filtering and aggregation
      
      return stats;
    } catch (error) {
      console.error('Payment stats error:', error);
      return {
        totalRevenue: 0,
        totalTransactions: 0,
        successfulTransactions: 0,
        revenueByType: { post: 0, featured: 0, biography: 0 },
      };
    }
  }
}

export const paymentService = new PaymentService();
