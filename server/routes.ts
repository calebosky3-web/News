import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { analyzeContent, analyzeComment, generateBiographyFAQ, generateSEOSlug, calculateReadingTime } from "./services/ai";
import { paymentService } from "./services/payments";
import { emailService } from "./services/email";
import { seoService } from "./services/seo";
import { insertPostSchema, insertCommentSchema, insertBiographySchema, insertCategorySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Posts routes
  app.get('/api/posts', async (req, res) => {
    try {
      const {
        status = 'approved',
        featured,
        trending,
        categoryId,
        authorId,
        language = 'en',
        limit = 10,
        offset = 0
      } = req.query;

      const filters: any = {
        status,
        language: language as string,
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
      };

      if (featured !== undefined) filters.featured = featured === 'true';
      if (trending !== undefined) filters.trending = trending === 'true';
      if (categoryId) filters.categoryId = categoryId as string;
      if (authorId) filters.authorId = authorId as string;

      const result = await storage.getPosts(filters);
      res.json(result);
    } catch (error) {
      console.error("Error fetching posts:", error);
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  app.get('/api/posts/:id', async (req, res) => {
    try {
      const { id } = req.params;
      let post;

      // Check if it's a slug or ID
      if (id.includes('-')) {
        post = await storage.getPostBySlug(id);
      } else {
        post = await storage.getPost(id);
      }

      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }

      // Increment views if post is approved
      if (post.status === 'approved') {
        await storage.incrementPostViews(post.id);
      }

      res.json(post);
    } catch (error) {
      console.error("Error fetching post:", error);
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });

  app.post('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);

      if (!user || !user.emailVerified) {
        return res.status(400).json({ message: "Email verification required" });
      }

      const validatedData = insertPostSchema.parse(req.body);

      // Check if user needs to pay
      if (user.freePostUsed) {
        return res.status(402).json({
          message: "Payment required for additional posts",
          requiresPayment: true,
          amount: 500 // NGN
        });
      }

      // Generate slug and calculate reading time
      const slug = await generateSEOSlug(validatedData.title);
      const readingTime = await calculateReadingTime(validatedData.content);

      // AI analysis
      let aiAnalysis;
      try {
        aiAnalysis = await analyzeContent(validatedData.title, validatedData.content, validatedData.categoryId);
      } catch (error) {
        console.error('AI analysis error:', error);
        aiAnalysis = null;
      }

      const postData = {
        ...validatedData,
        authorId: userId,
        slug,
        readingTime,
        aiScore: aiAnalysis?.quality_score?.toString(),
        aiSuggestions: aiAnalysis,
        seoTitle: aiAnalysis?.seo_title,
        seoDescription: aiAnalysis?.seo_description,
        seoKeywords: aiAnalysis?.seo_keywords,
        tags: aiAnalysis?.suggested_tags || validatedData.tags,
      };

      const post = await storage.createPost(postData);

      // Mark free post as used if this is the first post
      if (!user.freePostUsed) {
        await storage.upsertUser({
          ...user,
          freePostUsed: true,
        });
      }

      res.status(201).json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid post data", errors: error.errors });
      }
      console.error("Error creating post:", error);
      res.status(500).json({ message: "Failed to create post" });
    }
  });

  app.patch('/api/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const { id } = req.params;

      const post = await storage.getPost(id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }

      // Check if user is author or admin
      if (post.authorId !== userId && user?.role !== 'admin') {
        return res.status(403).json({ message: "Not authorized to edit this post" });
      }

      const updates = req.body;
      const updatedPost = await storage.updatePost(id, updates);

      res.json(updatedPost);
    } catch (error) {
      console.error("Error updating post:", error);
      res.status(500).json({ message: "Failed to update post" });
    }
  });

  app.post('/api/posts/:id/like', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;

      const result = await storage.togglePostLike(id, userId);
      res.json(result);
    } catch (error) {
      console.error("Error toggling like:", error);
      res.status(500).json({ message: "Failed to toggle like" });
    }
  });

  // Comments routes
  app.get('/api/posts/:id/comments', async (req, res) => {
    try {
      const { id } = req.params;
      const comments = await storage.getCommentsByPost(id);
      res.json(comments);
    } catch (error) {
      console.error("Error fetching comments:", error);
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  app.post('/api/posts/:id/comments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      const user = await storage.getUser(userId);

      if (!user || !user.emailVerified) {
        return res.status(400).json({ message: "Email verification required" });
      }

      const validatedData = insertCommentSchema.parse({
        ...req.body,
        postId: id,
        authorId: userId,
      });

      // AI moderation
      let aiFlags;
      try {
        const analysis = await analyzeComment(validatedData.content);
        aiFlags = analysis;
        validatedData.status = (analysis.is_spam || analysis.is_toxic || analysis.is_inappropriate) ? 'flagged' : 'approved';
      } catch (error) {
        console.error('AI comment analysis error:', error);
      }

      const comment = await storage.createComment({
        ...validatedData,
        aiFlags,
      });

      res.status(201).json(comment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid comment data", errors: error.errors });
      }
      console.error("Error creating comment:", error);
      res.status(500).json({ message: "Failed to create comment" });
    }
  });

  // Categories routes
  app.get('/api/categories', async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.post('/api/categories', isAuthenticated, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.user.claims.sub);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const validatedData = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(validatedData);
      res.status(201).json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid category data", errors: error.errors });
      }
      console.error("Error creating category:", error);
      res.status(500).json({ message: "Failed to create category" });
    }
  });

  // Biographies routes
  app.get('/api/biographies', async (req, res) => {
    try {
      const { featured, limit } = req.query;
      const filters: any = {};
      
      if (featured !== undefined) filters.featured = featured === 'true';
      if (limit) filters.limit = parseInt(limit as string);

      const biographies = await storage.getBiographies(filters);
      res.json(biographies);
    } catch (error) {
      console.error("Error fetching biographies:", error);
      res.status(500).json({ message: "Failed to fetch biographies" });
    }
  });

  app.get('/api/biographies/:id', async (req, res) => {
    try {
      const { id } = req.params;
      let biography;

      if (id.includes('-')) {
        biography = await storage.getBiographyBySlug(id);
      } else {
        biography = await storage.getBiography(id);
      }

      if (!biography) {
        return res.status(404).json({ message: "Biography not found" });
      }

      res.json(biography);
    } catch (error) {
      console.error("Error fetching biography:", error);
      res.status(500).json({ message: "Failed to fetch biography" });
    }
  });

  app.post('/api/biographies', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);

      if (!user || !user.emailVerified) {
        return res.status(400).json({ message: "Email verification required" });
      }

      const validatedData = insertBiographySchema.parse(req.body);
      
      // Generate slug and FAQ
      const slug = await generateSEOSlug(validatedData.name);
      let faq;
      try {
        faq = await generateBiographyFAQ(validatedData.bio, validatedData.profession || '');
      } catch (error) {
        console.error('FAQ generation error:', error);
        faq = [];
      }

      const biography = await storage.createBiography({
        ...validatedData,
        authorId: userId,
        slug,
        faq,
      });

      res.status(201).json(biography);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid biography data", errors: error.errors });
      }
      console.error("Error creating biography:", error);
      res.status(500).json({ message: "Failed to create biography" });
    }
  });

  // Payment routes
  app.post('/api/payments/initialize', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);

      if (!user || !user.email) {
        return res.status(400).json({ message: "User email required" });
      }

      const { amount, type, relatedId, metadata } = req.body;

      if (!amount || !type) {
        return res.status(400).json({ message: "Amount and type required" });
      }

      const paymentRequest = {
        userId,
        amount: parseFloat(amount),
        email: user.email,
        type,
        relatedId,
        metadata,
      };

      const result = await paymentService.initializePayment(paymentRequest);
      res.json(result);
    } catch (error) {
      console.error("Payment initialization error:", error);
      res.status(500).json({ message: "Failed to initialize payment" });
    }
  });

  app.get('/api/payments/verify/:reference', async (req, res) => {
    try {
      const { reference } = req.params;
      const result = await paymentService.verifyPayment(reference);
      res.json(result);
    } catch (error) {
      console.error("Payment verification error:", error);
      res.status(500).json({ message: "Failed to verify payment" });
    }
  });

  // Languages routes
  app.get('/api/languages', async (req, res) => {
    try {
      const languages = await storage.getLanguages();
      res.json(languages);
    } catch (error) {
      console.error("Error fetching languages:", error);
      res.status(500).json({ message: "Failed to fetch languages" });
    }
  });

  // Admin routes
  app.get('/api/admin/analytics', isAuthenticated, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.user.claims.sub);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const [postAnalytics, userAnalytics] = await Promise.all([
        storage.getPostAnalytics(),
        storage.getUserAnalytics(),
      ]);

      res.json({
        posts: postAnalytics,
        users: userAnalytics,
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  app.patch('/api/admin/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.user.claims.sub);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;
      const updates = req.body;

      const post = await storage.updatePost(id, updates);

      // Send notification emails based on status change
      if (updates.status === 'approved' && post.authorId) {
        const author = await storage.getUser(post.authorId);
        if (author?.email) {
          const postUrl = `${process.env.FRONTEND_URL}/post/${post.slug}`;
          await emailService.sendPostApprovalEmail(author, post.title, postUrl);
        }
      } else if (updates.status === 'rejected' && post.authorId && updates.rejectionReason) {
        const author = await storage.getUser(post.authorId);
        if (author?.email) {
          await emailService.sendPostRejectionEmail(author, post.title, updates.rejectionReason);
        }
      }

      res.json(post);
    } catch (error) {
      console.error("Error updating post:", error);
      res.status(500).json({ message: "Failed to update post" });
    }
  });

  // SEO routes
  app.get('/sitemap.xml', async (req, res) => {
    try {
      const sitemap = await seoService.generateSitemap();
      res.set('Content-Type', 'text/xml');
      res.send(sitemap);
    } catch (error) {
      console.error("Error generating sitemap:", error);
      res.status(500).json({ message: "Failed to generate sitemap" });
    }
  });

  app.post('/api/admin/ping-search-engines', isAuthenticated, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.user.claims.sub);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      await seoService.pingSearchEngines();
      res.json({ message: "Search engines pinged successfully" });
    } catch (error) {
      console.error("Error pinging search engines:", error);
      res.status(500).json({ message: "Failed to ping search engines" });
    }
  });

  // Settings routes
  app.get('/api/settings', async (req, res) => {
    try {
      const settings = await storage.getSettings();
      res.json(settings);
    } catch (error) {
      console.error("Error fetching settings:", error);
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.post('/api/admin/settings', isAuthenticated, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.user.claims.sub);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { key, value, type, description } = req.body;
      const setting = await storage.setSetting(key, value, type, description);
      res.json(setting);
    } catch (error) {
      console.error("Error updating setting:", error);
      res.status(500).json({ message: "Failed to update setting" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
