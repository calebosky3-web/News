import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { useAnalytics } from "@/hooks/use-analytics";
import { initGA } from "./lib/analytics";
import { useEffect } from "react";

import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import Post from "@/pages/Post";
import Biography from "@/pages/Biography";
import Category from "@/pages/Category";
import Admin from "@/pages/Admin";
import About from "@/pages/About";
import WriteForUs from "@/pages/WriteForUs";
import Pricing from "@/pages/Pricing";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  // Track page views when routes change
  useAnalytics();

  return (
    <Switch>
      <Route path="/admin" component={Admin} />
      <Route path="/about" component={About} />
      <Route path="/write-for-us" component={WriteForUs} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/contact" component={Contact} />
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/post/:slug" component={Post} />
          <Route path="/category/:slug" component={Category} />
          <Route path="/biography/:slug" component={Biography} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Initialize Google Analytics when app loads
  useEffect(() => {
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <LanguageProvider>
            <Router />
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;