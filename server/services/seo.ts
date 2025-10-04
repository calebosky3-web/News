import { SitemapStream, streamToPromise } from 'sitemap';
import { Readable } from 'stream';
import { storage } from '../storage';
import fetch from 'node-fetch';

export class SEOService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.FRONTEND_URL || 'https://your-domain.com';
  }

  async generateSitemap(): Promise<string> {
    try {
      const links: Array<{
        url: string;
        changefreq?: string;
        priority?: number;
        lastmod?: string;
      }> = [];

      // Add static pages
      links.push(
        { url: '/', changefreq: 'daily', priority: 1.0 },
        { url: '/categories', changefreq: 'weekly', priority: 0.8 },
        { url: '/biographies', changefreq: 'weekly', priority: 0.8 },
      );

      // Add published posts
      const { posts } = await storage.getPosts({
        status: 'approved',
        limit: 1000,
      });

      posts.forEach(post => {
        links.push({
          url: `/post/${post.slug}`,
          changefreq: 'monthly',
          priority: post.featured ? 0.9 : 0.7,
          lastmod: post.updatedAt?.toISOString(),
        });
      });

      // Add categories
      const categories = await storage.getCategories();
      categories.forEach(category => {
        links.push({
          url: `/category/${category.slug}`,
          changefreq: 'weekly',
          priority: 0.6,
        });
      });

      // Add biographies
      const biographies = await storage.getBiographies({ limit: 500 });
      biographies.forEach(bio => {
        links.push({
          url: `/biography/${bio.slug}`,
          changefreq: 'monthly',
          priority: bio.featured ? 0.8 : 0.6,
          lastmod: bio.updatedAt?.toISOString(),
        });
      });

      // Create sitemap
      const stream = new SitemapStream({
        hostname: this.baseUrl,
        cacheTime: 600000, // 600 sec - cache
      });

      const xmlString = await streamToPromise(
        Readable.from(links).pipe(stream)
      ).then(data => data.toString());

      return xmlString;
    } catch (error) {
      console.error('Sitemap generation error:', error);
      throw error;
    }
  }

  async pingSearchEngines(sitemapUrl?: string): Promise<void> {
    const sitemap = sitemapUrl || `${this.baseUrl}/sitemap.xml`;

    const pingUrls = [
      `https://www.google.com/ping?sitemap=${encodeURIComponent(sitemap)}`,
      `https://www.bing.com/ping?sitemap=${encodeURIComponent(sitemap)}`,
    ];

    const pingPromises = pingUrls.map(async (url) => {
      try {
        const response = await fetch(url, { method: 'GET' });
        console.log(`Pinged ${url}: ${response.status}`);
      } catch (error) {
        console.error(`Error pinging ${url}:`, error);
      }
    });

    await Promise.allSettled(pingPromises);
  }

  generateStructuredData(data: {
    type: 'Article' | 'Person' | 'WebSite';
    title?: string;
    description?: string;
    author?: string;
    publishDate?: Date;
    modifiedDate?: Date;
    image?: string;
    url?: string;
    name?: string;
    jobTitle?: string;
    birthDate?: Date;
  }): any {
    const baseStructure = {
      '@context': 'https://schema.org',
    };

    switch (data.type) {
      case 'Article':
        return {
          ...baseStructure,
          '@type': 'Article',
          headline: data.title,
          description: data.description,
          image: data.image,
          author: {
            '@type': 'Person',
            name: data.author,
          },
          publisher: {
            '@type': 'Organization',
            name: 'Achek News',
            logo: {
              '@type': 'ImageObject',
              url: `${this.baseUrl}/logo.png`,
            },
          },
          datePublished: data.publishDate?.toISOString(),
          dateModified: data.modifiedDate?.toISOString(),
          url: data.url,
        };

      case 'Person':
        return {
          ...baseStructure,
          '@type': 'Person',
          name: data.name,
          description: data.description,
          image: data.image,
          jobTitle: data.jobTitle,
          birthDate: data.birthDate?.toISOString(),
          url: data.url,
        };

      case 'WebSite':
        return {
          ...baseStructure,
          '@type': 'WebSite',
          name: 'Achek News',
          description: 'Your trusted platform for news, blogs, and inspiring biographies from across Africa',
          url: this.baseUrl,
          potentialAction: {
            '@type': 'SearchAction',
            target: `${this.baseUrl}/search?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        };

      default:
        return baseStructure;
    }
  }

  generateOpenGraphTags(data: {
    title: string;
    description: string;
    image?: string;
    url: string;
    type?: string;
    siteName?: string;
  }): Array<{ property: string; content: string }> {
    return [
      { property: 'og:title', content: data.title },
      { property: 'og:description', content: data.description },
      { property: 'og:image', content: data.image || `${this.baseUrl}/og-image.png` },
      { property: 'og:url', content: data.url },
      { property: 'og:type', content: data.type || 'article' },
      { property: 'og:site_name', content: data.siteName || 'Achek News' },
    ];
  }

  generateTwitterTags(data: {
    title: string;
    description: string;
    image?: string;
    card?: string;
  }): Array<{ name: string; content: string }> {
    return [
      { name: 'twitter:card', content: data.card || 'summary_large_image' },
      { name: 'twitter:title', content: data.title },
      { name: 'twitter:description', content: data.description },
      { name: 'twitter:image', content: data.image || `${this.baseUrl}/twitter-image.png` },
    ];
  }

  async updateSearchConsole(): Promise<void> {
    // This would integrate with Google Search Console API
    // For now, we'll just ping the sitemap
    await this.pingSearchEngines();
  }
}

export const seoService = new SEOService();
