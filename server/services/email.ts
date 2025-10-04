import { User } from '@shared/schema';
import nodemailer from 'nodemailer';

export class EmailService {
  private transporter: nodemailer.Transporter | null = null;

  private getTransporter(): nodemailer.Transporter {
    if (!this.transporter) {
      if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.warn('⚠️  Warning: Email credentials not configured. Email functionality will be disabled.');
        throw new Error('Email service not configured');
      }
      this.transporter = nodemailer.createTransporter({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    }
    return this.transporter;
  }

  async sendVerificationEmail(user: User, verificationToken: string): Promise<void> {
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;

    const mailOptions = {
      from: process.env.FROM_EMAIL || 'noreply@acheknews.com',
      to: user.email,
      subject: 'Verify Your Email - Achek News',
      html: this.getVerificationEmailTemplate(user.firstName || 'User', verificationUrl),
    };

    try {
      await this.getTransporter().sendMail(mailOptions);
      console.log(`Verification email sent to ${user.email}`);
    } catch (error) {
      console.error('Email sending error:', error);
      throw error;
    }
  }

  async sendPostApprovalEmail(user: User, postTitle: string, postUrl: string): Promise<void> {
    const mailOptions = {
      from: process.env.FROM_EMAIL || 'noreply@acheknews.com',
      to: user.email,
      subject: 'Your Post Has Been Approved - Achek News',
      html: this.getPostApprovalTemplate(user.firstName || 'User', postTitle, postUrl),
    };

    try {
      await this.getTransporter().sendMail(mailOptions);
    } catch (error) {
      console.error('Post approval email error:', error);
    }
  }

  async sendPostRejectionEmail(user: User, postTitle: string, reason: string): Promise<void> {
    const mailOptions = {
      from: process.env.FROM_EMAIL || 'noreply@acheknews.com',
      to: user.email,
      subject: 'Post Submission Update - Achek News',
      html: this.getPostRejectionTemplate(user.firstName || 'User', postTitle, reason),
    };

    try {
      await this.getTransporter().sendMail(mailOptions);
    } catch (error) {
      console.error('Post rejection email error:', error);
    }
  }

  async sendDigestEmail(user: User, posts: any[]): Promise<void> {
    const mailOptions = {
      from: process.env.FROM_EMAIL || 'noreply@acheknews.com',
      to: user.email,
      subject: 'Your Weekly Digest - Achek News',
      html: this.getDigestTemplate(user.firstName || 'User', posts),
    };

    try {
      await this.getTransporter().sendMail(mailOptions);
    } catch (error) {
      console.error('Digest email error:', error);
    }
  }

  private getVerificationEmailTemplate(name: string, verificationUrl: string): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #2563eb, #10b981); color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .button { display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .footer { padding: 20px; text-align: center; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to Achek News!</h1>
            </div>
            <div class="content">
              <h2>Hello ${name},</h2>
              <p>Thank you for joining Achek News! To complete your registration and start sharing your stories, please verify your email address.</p>
              <div style="text-align: center;">
                <a href="${verificationUrl}" class="button">Verify Email Address</a>
              </div>
              <p>Once verified, you'll be able to:</p>
              <ul>
                <li>Submit your first post for free</li>
                <li>Like and comment on posts</li>
                <li>Access all platform features</li>
              </ul>
              <p>If you didn't create an account with Achek News, you can safely ignore this email.</p>
            </div>
            <div class="footer">
              <p>&copy; 2024 Achek News. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  private getPostApprovalTemplate(name: string, postTitle: string, postUrl: string): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #10b981; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .button { display: inline-block; background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 Your Post is Live!</h1>
            </div>
            <div class="content">
              <h2>Congratulations ${name}!</h2>
              <p>Your post "<strong>${postTitle}</strong>" has been approved and is now live on Achek News.</p>
              <div style="text-align: center;">
                <a href="${postUrl}" class="button">View Your Post</a>
              </div>
              <p>Your story is now reaching readers across Africa and beyond. Thank you for contributing to our community!</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  private getPostRejectionTemplate(name: string, postTitle: string, reason: string): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #dc2626; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .button { display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Post Submission Update</h1>
            </div>
            <div class="content">
              <h2>Hello ${name},</h2>
              <p>We've reviewed your post "<strong>${postTitle}</strong>" and unfortunately cannot approve it at this time.</p>
              <p><strong>Reason:</strong> ${reason}</p>
              <p>We encourage you to revise your post based on our content guidelines and submit it again.</p>
              <div style="text-align: center;">
                <a href="${process.env.FRONTEND_URL}/submit" class="button">Submit New Post</a>
              </div>
              <p>Thank you for being part of the Achek News community.</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  private getDigestTemplate(name: string, posts: any[]): string {
    const postItems = posts.map(post => `
      <div style="border-bottom: 1px solid #ddd; padding: 15px 0;">
        <h3><a href="${process.env.FRONTEND_URL}/post/${post.slug}" style="color: #2563eb; text-decoration: none;">${post.title}</a></h3>
        <p style="color: #666; font-size: 14px;">${post.excerpt || 'Read more...'}</p>
        <small style="color: #999;">By ${post.author} • ${post.views} views • ${post.likes} likes</small>
      </div>
    `).join('');

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #2563eb, #10b981); color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📰 Your Weekly Digest</h1>
            </div>
            <div class="content">
              <h2>Hello ${name}!</h2>
              <p>Here are the trending stories from Achek News this week:</p>
              ${postItems}
              <p style="text-align: center; margin-top: 30px;">
                <a href="${process.env.FRONTEND_URL}" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">Visit Achek News</a>
              </p>
            </div>
          </div>
        </body>
      </html>
    `;
  }
}

export const emailService = new EmailService();
