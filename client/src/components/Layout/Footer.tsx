import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Newspaper, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail,
  Shield,
  Sparkles,
  Globe
} from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      trackEvent('newsletter', 'subscribe', 'footer');
      // Handle newsletter subscription
      console.log('Newsletter subscription:', email);
      setEmail("");
    }
  };

  const quickLinks = [
    { href: "/about", label: "About Us" },
    { href: "/write-for-us", label: "Write for Us" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
    { href: "/advertise", label: "Advertise" },
  ];

  const categories = [
    { href: "/category/business", label: "Business & Finance" },
    { href: "/category/technology", label: "Technology" },
    { href: "/category/culture", label: "Culture & Arts" },
    { href: "/category/education", label: "Education" },
    { href: "/category/health", label: "Health & Wellness" },
  ];

  const resources = [
    { href: "/help", label: "Help Center" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/guidelines", label: "Content Guidelines" },
    { href: "/api", label: "API Documentation" },
  ];

  const socialLinks = [
    { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
    { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
    { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
    { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
  ];

  return (
    <footer className="bg-card border-t border-border" data-testid="site-footer">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div data-testid="footer-brand">
            <div className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Newspaper className="text-primary-foreground text-sm" />
              </div>
              <span>Achek News</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted platform for news, blogs, and inspiring biographies from across Africa.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a 
                    key={social.label}
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={social.label}
                    data-testid={`social-${social.label.toLowerCase()}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div data-testid="footer-quick-links">
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div data-testid="footer-categories">
            <h3 className="font-bold mb-4">Popular Categories</h3>
            <ul className="space-y-2 text-sm">
              {categories.map((category) => (
                <li key={category.href}>
                  <a 
                    href={category.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-category-${category.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {category.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div data-testid="footer-resources">
            <h3 className="font-bold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              {resources.map((resource) => (
                <li key={resource.href}>
                  <a 
                    href={resource.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-resource-${resource.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mb-8 p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl" data-testid="footer-newsletter">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Stay in the Loop
            </h3>
            <p className="text-muted-foreground mb-4">
              Subscribe to our newsletter for weekly updates on trending stories and featured content.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3" data-testid="footer-newsletter-form">
              <Input 
                type="email" 
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                data-testid="footer-newsletter-email"
                required
              />
              <Button type="submit" data-testid="footer-newsletter-submit">
                <Mail className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </form>
            <p className="mt-2 text-xs text-muted-foreground">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground" data-testid="footer-copyright">
              © 2024 Achek News. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2" data-testid="footer-ssl">
                <Shield className="w-4 h-4 text-primary" />
                Secured by SSL
              </span>
              <span className="flex items-center gap-2" data-testid="footer-ai">
                <Sparkles className="w-4 h-4 text-secondary" />
                AI-Powered
              </span>
              <span className="flex items-center gap-2" data-testid="footer-multilang">
                <Globe className="w-4 h-4 text-accent" />
                Multi-Language
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
