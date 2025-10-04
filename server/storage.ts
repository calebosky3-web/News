import {
  users,
  posts,
  comments,
  biographies,
  categories,
  languages,
  payments,
  postLikes,
  siteSettings,
  customFieldDefinitions,
  type User,
  type UpsertUser,
  type Post,
  type InsertPost,
  type Comment,
  type InsertComment,
  type Biography,
  type InsertBiography,
  type Category,
  type InsertCategory,
  type Language,
  type InsertLanguage,
  type Payment,
  type InsertPayment,
  type CustomFieldDefinition,
  type InsertCustomFieldDefinition,
  type SiteSetting,
  type PostLike,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, asc, and, or, like, sql, count, isNull } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: Partial<User>): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  verifyUserEmail(token: string): Promise<User | null>;

  // Post operations
  createPost(post: InsertPost): Promise<Post>;
  getPost(id: string): Promise<Post | undefined>;
  getPostBySlug(slug: string): Promise<Post | undefined>;
  getPosts(filters?: {
    status?: string;
    featured?: boolean;
    trending?: boolean;
    categoryId?: string;
    authorId?: string;
    language?: string;
    limit?: number;
    offset?: number;
  }): Promise<{ posts: Post[]; total: number }>;
  updatePost(id: string, updates: Partial<Post>): Promise<Post>;
  deletePost(id: string): Promise<void>;
  incrementPostViews(id: string): Promise<void>;

  // Category operations
  createCategory(category: InsertCategory): Promise<Category>;
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  updateCategory(id: string, updates: Partial<Category>): Promise<Category>;

  // Comment operations
  createComment(comment: InsertComment): Promise<Comment>;
  getCommentsByPost(postId: string): Promise<Comment[]>;
  updateComment(id: string, updates: Partial<Comment>): Promise<Comment>;
  deleteComment(id: string): Promise<void>;

  // Biography operations
  createBiography(biography: InsertBiography): Promise<Biography>;
  getBiographies(filters?: { featured?: boolean; limit?: number }): Promise<Biography[]>;
  getBiography(id: string): Promise<Biography | undefined>;
  getBiographyBySlug(slug: string): Promise<Biography | undefined>;
  updateBiography(id: string, updates: Partial<Biography>): Promise<Biography>;

  // Language operations
  getLanguages(): Promise<Language[]>;
  createLanguage(language: InsertLanguage): Promise<Language>;
  updateLanguage(id: string, updates: Partial<Language>): Promise<Language>;

  // Payment operations
  createPayment(payment: InsertPayment): Promise<Payment>;
  getPayment(id: string): Promise<Payment | undefined>;
  getPaymentByReference(reference: string): Promise<Payment | undefined>;
  updatePayment(id: string, updates: Partial<Payment>): Promise<Payment>;
  getUserPayments(userId: string): Promise<Payment[]>;

  // Like operations
  togglePostLike(postId: string, userId: string): Promise<{ liked: boolean; count: number }>;

  // Site settings operations
  getSetting(key: string): Promise<SiteSetting | undefined>;
  setSetting(key: string, value: string, type?: string, description?: string): Promise<SiteSetting>;
  getSettings(): Promise<SiteSetting[]>;

  // Custom field operations
  getCustomFieldDefinitions(entityType: string): Promise<CustomFieldDefinition[]>;
  createCustomFieldDefinition(definition: InsertCustomFieldDefinition): Promise<CustomFieldDefinition>;
  updateCustomFieldDefinition(id: string, updates: Partial<CustomFieldDefinition>): Promise<CustomFieldDefinition>;
  deleteCustomFieldDefinition(id: string): Promise<void>;

  // Analytics
  getPostAnalytics(): Promise<{
    totalPosts: number;
    pendingPosts: number;
    publishedPosts: number;
    totalViews: number;
    totalLikes: number;
  }>;

  getUserAnalytics(): Promise<{
    totalUsers: number;
    verifiedUsers: number;
    activeUsers: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    return user;
  }

  async createUser(userData: Partial<User>): Promise<User> {
    const [user] = await db.insert(users).values(userData as any).returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async verifyUserEmail(token: string): Promise<User | null> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.verificationToken, token))
      .limit(1);

    if (!user) return null;

    await db
      .update(users)
      .set({
        emailVerified: true,
        verificationToken: null,
        updatedAt: new Date()
      })
      .where(eq(users.id, user.id));

    return { ...user, emailVerified: true };
  }

  // Post operations
  async createPost(post: InsertPost): Promise<Post> {
    const [newPost] = await db.insert(posts).values(post).returning();
    return newPost;
  }

  async getPost(id: string): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    return post;
  }

  async getPostBySlug(slug: string): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.slug, slug));
    return post;
  }

  async getPosts(filters = {}): Promise<{ posts: Post[]; total: number }> {
    const {
      status,
      featured,
      trending,
      categoryId,
      authorId,
      language = "en",
      limit = 10,
      offset = 0,
    } = filters;

    let query = db.select().from(posts);
    let countQuery = db.select({ count: count() }).from(posts);

    const conditions = [eq(posts.language, language)];

    if (status) conditions.push(eq(posts.status, status));
    if (featured !== undefined) conditions.push(eq(posts.featured, featured));
    if (trending !== undefined) conditions.push(eq(posts.trending, trending));
    if (categoryId) conditions.push(eq(posts.categoryId, categoryId));
    if (authorId) conditions.push(eq(posts.authorId, authorId));

    const whereClause = and(...conditions);

    if (whereClause) {
      query = query.where(whereClause);
      countQuery = countQuery.where(whereClause);
    }

    const [postsResult, totalResult] = await Promise.all([
      query.orderBy(desc(posts.createdAt)).limit(limit).offset(offset),
      countQuery,
    ]);

    return {
      posts: postsResult,
      total: totalResult[0].count,
    };
  }

  async updatePost(id: string, updates: Partial<Post>): Promise<Post> {
    const [post] = await db
      .update(posts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(posts.id, id))
      .returning();
    return post;
  }

  async deletePost(id: string): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }

  async incrementPostViews(id: string): Promise<void> {
    await db
      .update(posts)
      .set({ views: sql`${posts.views} + 1` })
      .where(eq(posts.id, id));
  }

  // Category operations
  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).orderBy(asc(categories.name));
  }

  async getCategory(id: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category;
  }

  async updateCategory(id: string, updates: Partial<Category>): Promise<Category> {
    const [category] = await db
      .update(categories)
      .set(updates)
      .where(eq(categories.id, id))
      .returning();
    return category;
  }

  // Comment operations
  async createComment(comment: InsertComment): Promise<Comment> {
    const [newComment] = await db.insert(comments).values(comment).returning();

    // Increment comment count on post
    await db
      .update(posts)
      .set({ commentsCount: sql`${posts.commentsCount} + 1` })
      .where(eq(posts.id, comment.postId));

    return newComment;
  }

  async getCommentsByPost(postId: string): Promise<Comment[]> {
    return await db
      .select()
      .from(comments)
      .where(and(eq(comments.postId, postId), eq(comments.status, "approved")))
      .orderBy(asc(comments.createdAt));
  }

  async updateComment(id: string, updates: Partial<Comment>): Promise<Comment> {
    const [comment] = await db
      .update(comments)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(comments.id, id))
      .returning();
    return comment;
  }

  async deleteComment(id: string): Promise<void> {
    const [comment] = await db.select().from(comments).where(eq(comments.id, id));
    if (comment) {
      await db.delete(comments).where(eq(comments.id, id));

      // Decrement comment count on post
      await db
        .update(posts)
        .set({ commentsCount: sql`${posts.commentsCount} - 1` })
        .where(eq(posts.id, comment.postId));
    }
  }

  // Biography operations
  async createBiography(biography: InsertBiography): Promise<Biography> {
    const [newBiography] = await db.insert(biographies).values(biography).returning();
    return newBiography;
  }

  async getBiographies(filters = {}): Promise<Biography[]> {
    const { featured, limit = 10 } = filters;

    let query = db.select().from(biographies).where(eq(biographies.status, "approved"));

    if (featured !== undefined) {
      query = query.where(and(eq(biographies.status, "approved"), eq(biographies.featured, featured)));
    }

    return await query.orderBy(desc(biographies.createdAt)).limit(limit);
  }

  async getBiography(id: string): Promise<Biography | undefined> {
    const [biography] = await db.select().from(biographies).where(eq(biographies.id, id));
    return biography;
  }

  async getBiographyBySlug(slug: string): Promise<Biography | undefined> {
    const [biography] = await db.select().from(biographies).where(eq(biographies.slug, slug));
    return biography;
  }

  async updateBiography(id: string, updates: Partial<Biography>): Promise<Biography> {
    const [biography] = await db
      .update(biographies)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(biographies.id, id))
      .returning();
    return biography;
  }

  // Language operations
  async getLanguages(): Promise<Language[]> {
    return await db.select().from(languages).where(eq(languages.active, true));
  }

  async createLanguage(language: InsertLanguage): Promise<Language> {
    const [newLanguage] = await db.insert(languages).values(language).returning();
    return newLanguage;
  }

  async updateLanguage(id: string, updates: Partial<Language>): Promise<Language> {
    const [language] = await db
      .update(languages)
      .set(updates)
      .where(eq(languages.id, id))
      .returning();
    return language;
  }

  // Payment operations
  async createPayment(payment: InsertPayment): Promise<Payment> {
    const [newPayment] = await db.insert(payments).values(payment).returning();
    return newPayment;
  }

  async getPayment(id: string): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment;
  }

  async getPaymentByReference(reference: string): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.reference, reference));
    return payment;
  }

  async updatePayment(id: string, updates: Partial<Payment>): Promise<Payment> {
    const [payment] = await db
      .update(payments)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(payments.id, id))
      .returning();
    return payment;
  }

  async getUserPayments(userId: string): Promise<Payment[]> {
    return await db
      .select()
      .from(payments)
      .where(eq(payments.userId, userId))
      .orderBy(desc(payments.createdAt));
  }

  // Like operations
  async togglePostLike(postId: string, userId: string): Promise<{ liked: boolean; count: number }> {
    const [existingLike] = await db
      .select()
      .from(postLikes)
      .where(and(eq(postLikes.postId, postId), eq(postLikes.userId, userId)));

    if (existingLike) {
      // Unlike
      await db.delete(postLikes).where(eq(postLikes.id, existingLike.id));
      await db
        .update(posts)
        .set({ likes: sql`${posts.likes} - 1` })
        .where(eq(posts.id, postId));

      const [post] = await db.select({ likes: posts.likes }).from(posts).where(eq(posts.id, postId));
      return { liked: false, count: post.likes };
    } else {
      // Like
      await db.insert(postLikes).values({ postId, userId });
      await db
        .update(posts)
        .set({ likes: sql`${posts.likes} + 1` })
        .where(eq(posts.id, postId));

      const [post] = await db.select({ likes: posts.likes }).from(posts).where(eq(posts.id, postId));
      return { liked: true, count: post.likes };
    }
  }

  // Site settings operations
  async getSetting(key: string): Promise<SiteSetting | undefined> {
    const [setting] = await db.select().from(siteSettings).where(eq(siteSettings.key, key));
    return setting;
  }

  async setSetting(key: string, value: string, type = "text", description?: string): Promise<SiteSetting> {
    const [setting] = await db
      .insert(siteSettings)
      .values({ key, value, type, description })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value, updatedAt: new Date() },
      })
      .returning();
    return setting;
  }

  async getSettings(): Promise<SiteSetting[]> {
    return await db.select().from(siteSettings).orderBy(asc(siteSettings.key));
  }

  // Custom field operations
  async getCustomFieldDefinitions(entityType: string): Promise<CustomFieldDefinition[]> {
    return await db
      .select()
      .from(customFieldDefinitions)
      .where(and(eq(customFieldDefinitions.entityType, entityType), eq(customFieldDefinitions.active, true)))
      .orderBy(asc(customFieldDefinitions.order));
  }

  async createCustomFieldDefinition(definition: InsertCustomFieldDefinition): Promise<CustomFieldDefinition> {
    const [newDefinition] = await db.insert(customFieldDefinitions).values(definition).returning();
    return newDefinition;
  }

  async updateCustomFieldDefinition(id: string, updates: Partial<CustomFieldDefinition>): Promise<CustomFieldDefinition> {
    const [definition] = await db
      .update(customFieldDefinitions)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(customFieldDefinitions.id, id))
      .returning();
    return definition;
  }

  async deleteCustomFieldDefinition(id: string): Promise<void> {
    await db.delete(customFieldDefinitions).where(eq(customFieldDefinitions.id, id));
  }

  // Analytics
  async getPostAnalytics(): Promise<{
    totalPosts: number;
    pendingPosts: number;
    publishedPosts: number;
    totalViews: number;
    totalLikes: number;
  }> {
    const [result] = await db
      .select({
        totalPosts: count(),
        pendingPosts: sql<number>`count(case when status = 'pending' then 1 end)`,
        publishedPosts: sql<number>`count(case when status = 'approved' then 1 end)`,
        totalViews: sql<number>`coalesce(sum(views), 0)`,
        totalLikes: sql<number>`coalesce(sum(likes), 0)`,
      })
      .from(posts);

    return {
      totalPosts: Number(result.totalPosts),
      pendingPosts: Number(result.pendingPosts),
      publishedPosts: Number(result.publishedPosts),
      totalViews: Number(result.totalViews),
      totalLikes: Number(result.totalLikes),
    };
  }

  async getUserAnalytics(): Promise<{
    totalUsers: number;
    verifiedUsers: number;
    activeUsers: number;
  }> {
    const [result] = await db
      .select({
        totalUsers: count(),
        verifiedUsers: sql<number>`count(case when email_verified = true then 1 end)`,
        activeUsers: sql<number>`count(case when updated_at > now() - interval '30 days' then 1 end)`,
      })
      .from(users);

    return {
      totalUsers: Number(result.totalUsers),
      verifiedUsers: Number(result.verifiedUsers),
      activeUsers: Number(result.activeUsers),
    };
  }
}

export const storage = new DatabaseStorage();