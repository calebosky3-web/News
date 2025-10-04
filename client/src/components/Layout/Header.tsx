import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { 
  Newspaper, 
  Globe, 
  Sun, 
  Moon, 
  Menu,
  User,
  Settings,
  LogOut,
  PlusCircle,
  Minus,
  Plus,
  Shield
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackEvent } from "@/lib/analytics";

interface HeaderProps {
  onSignIn?: () => void;
  onWritePost?: () => void;
}

export default function Header({ onSignIn, onWritePost }: HeaderProps) {
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { currentLanguage, languages, changeLanguage } = useLanguage();
  const [fontSize, setFontSize] = useState(16);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Text size adjustment
  const adjustFontSize = (increase: boolean) => {
    const newSize = increase 
      ? Math.min(fontSize + 2, 24) 
      : Math.max(fontSize - 2, 12);
    setFontSize(newSize);
    document.documentElement.style.fontSize = `${newSize}px`;
    trackEvent('accessibility', 'font_size', increase ? 'increase' : 'decrease');
  };

  // Initialize font size
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  const handleSignOut = () => {
    trackEvent('auth', 'sign_out', 'header');
    window.location.href = "/api/logout";
  };

  const navItems = [
    { href: "#featured", label: "Featured" },
    { href: "#trending", label: "Trending" },
    { href: "#categories", label: "Categories" },
    { href: "#biographies", label: "Biographies" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" data-testid="site-header">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <a href="/" className="flex items-center gap-2 font-bold text-xl" data-testid="site-logo">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Newspaper className="text-primary-foreground text-sm" />
              </div>
              <span className="hidden sm:inline">Achek News</span>
            </a>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6" data-testid="desktop-nav">
              {navItems.map((item) => (
                <a 
                  key={item.href}
                  href={item.href} 
                  className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden sm:inline-flex" data-testid="language-switcher">
                  <Globe className="w-4 h-4 mr-2" />
                  <span>{currentLanguage.code.toUpperCase()}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code}
                    onClick={() => {
                      changeLanguage(lang.code);
                      trackEvent('language', 'change', lang.code);
                    }}
                    data-testid={`language-${lang.code}`}
                  >
                    <span className="flex items-center justify-between w-full">
                      {lang.name}
                      {lang.code === currentLanguage.code && (
                        <Badge variant="secondary" className="ml-2">Current</Badge>
                      )}
                    </span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => {
                toggleTheme();
                trackEvent('theme', 'toggle', theme === 'light' ? 'to_dark' : 'to_light');
              }}
              aria-label="Toggle theme"
              data-testid="theme-toggle"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>

            {/* Text Size Adjustment */}
            <div className="hidden lg:flex items-center gap-1 border border-border rounded-md p-1" data-testid="text-size-controls">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => adjustFontSize(false)}
                aria-label="Decrease text size"
                data-testid="decrease-font-size"
              >
                <Minus className="w-3 h-3" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => adjustFontSize(true)}
                aria-label="Increase text size"
                data-testid="increase-font-size"
              >
                <Plus className="w-3 h-3" />
              </Button>
            </div>

            {/* Auth Actions */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                {/* Write Post Button */}
                <Button 
                  onClick={onWritePost}
                  className="hidden sm:inline-flex"
                  data-testid="button-write-post"
                >
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Write Post
                </Button>
                <Button 
                  onClick={onWritePost}
                  size="sm"
                  className="sm:hidden"
                  data-testid="button-write-post-mobile"
                >
                  <PlusCircle className="w-4 h-4" />
                </Button>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" data-testid="user-menu">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                          {user.profileImageUrl ? (
                            <img 
                              src={user.profileImageUrl} 
                              alt="Profile" 
                              className="w-full h-full rounded-full object-cover"
                            />
                          ) : (
                            <User className="w-4 h-4 text-primary-foreground" />
                          )}
                        </div>
                        <span className="hidden sm:inline font-medium">
                          {user.firstName || user.email?.split('@')[0]}
                        </span>
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="p-2">
                      <p className="font-medium">{user.firstName || 'User'}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                      {user.role === 'admin' && (
                        <Badge variant="secondary" className="mt-1">
                          <Shield className="w-3 h-3 mr-1" />
                          Admin
                        </Badge>
                      )}
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem data-testid="menu-profile">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem data-testid="menu-settings">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </DropdownMenuItem>
                    {user.role === 'admin' && (
                      <DropdownMenuItem 
                        onClick={() => window.location.href = '/admin'}
                        data-testid="menu-admin"
                      >
                        <Shield className="w-4 h-4 mr-2" />
                        Admin Panel
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={handleSignOut}
                      className="text-destructive focus:text-destructive"
                      data-testid="menu-sign-out"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  onClick={onSignIn}
                  className="hidden sm:inline-flex"
                  data-testid="button-sign-in"
                >
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
                <Button 
                  onClick={onWritePost}
                  data-testid="button-write-post-guest"
                >
                  <PlusCircle className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Write Post</span>
                  <span className="sm:hidden">Write</span>
                </Button>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <Sheet open={showMobileMenu} onOpenChange={setShowMobileMenu}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden" data-testid="mobile-menu-trigger">
                  <Menu className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <Newspaper className="text-primary-foreground text-sm" />
                    </div>
                    Achek News
                  </SheetTitle>
                </SheetHeader>
                
                <div className="mt-6 space-y-6" data-testid="mobile-menu">
                  {/* Navigation */}
                  <nav className="space-y-2">
                    {navItems.map((item) => (
                      <a 
                        key={item.href}
                        href={item.href} 
                        className="block py-2 text-sm font-medium hover:text-primary transition-colors"
                        onClick={() => setShowMobileMenu(false)}
                        data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>

                  {/* Language Selector */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Language</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {languages.map((lang) => (
                        <Button
                          key={lang.code}
                          variant={lang.code === currentLanguage.code ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            changeLanguage(lang.code);
                            trackEvent('language', 'change', lang.code);
                          }}
                          data-testid={`mobile-language-${lang.code}`}
                        >
                          {lang.name}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Accessibility */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Accessibility</h4>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => adjustFontSize(false)}
                        data-testid="mobile-decrease-font"
                      >
                        <Minus className="w-4 h-4" />
                        A-
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => adjustFontSize(true)}
                        data-testid="mobile-increase-font"
                      >
                        <Plus className="w-4 h-4" />
                        A+
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          toggleTheme();
                          trackEvent('theme', 'toggle', theme);
                        }}
                        data-testid="mobile-theme-toggle"
                      >
                        {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                        {theme === 'light' ? 'Dark' : 'Light'}
                      </Button>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
