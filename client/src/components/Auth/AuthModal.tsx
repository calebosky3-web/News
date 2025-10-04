import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  X, 
  User, 
  Mail, 
  Lock, 
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { trackEvent } from "@/lib/analytics";
import { useToast } from "@/hooks/use-toast";

interface AuthModalProps {
  onClose: () => void;
  defaultTab?: "signin" | "signup";
}

const signinSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  remember: z.boolean().optional(),
});

const signupSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(6, "Please confirm your password"),
  terms: z.boolean().refine(val => val === true, "You must accept the terms"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SigninFormData = z.infer<typeof signinSchema>;
type SignupFormData = z.infer<typeof signupSchema>;

export default function AuthModal({ onClose, defaultTab = "signin" }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const signinForm = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const signupForm = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const handleGoogleAuth = () => {
    trackEvent('auth', 'google_auth', activeTab);
    setIsLoading(true);
    
    // Redirect to Google OAuth
    window.location.href = "/api/login";
  };

  const handleSignin = async (data: SigninFormData) => {
    setIsLoading(true);
    trackEvent('auth', 'email_signin', 'attempt');
    
    try {
      // This would integrate with your authentication backend
      // For now, we'll simulate the process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Sign in successful",
        description: "Welcome back to Achek News!",
      });
      
      trackEvent('auth', 'email_signin', 'success');
      onClose();
    } catch (error) {
      toast({
        title: "Sign in failed",
        description: "Invalid credentials. Please try again.",
        variant: "destructive",
      });
      trackEvent('auth', 'email_signin', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (data: SignupFormData) => {
    setIsLoading(true);
    trackEvent('auth', 'email_signup', 'attempt');
    
    try {
      // This would integrate with your authentication backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Account created",
        description: "Please check your email to verify your account.",
      });
      
      trackEvent('auth', 'email_signup', 'success');
      onClose();
    } catch (error) {
      toast({
        title: "Sign up failed",
        description: "Failed to create account. Please try again.",
        variant: "destructive",
      });
      trackEvent('auth', 'email_signup', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-md" data-testid="auth-modal">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl">Welcome Back</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="close-auth-modal">
              <X className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">Sign in to access all features</p>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
          {/* Tab Navigation */}
          <TabsList className="grid w-full grid-cols-2" data-testid="auth-tabs">
            <TabsTrigger value="signin" data-testid="signin-tab">Sign In</TabsTrigger>
            <TabsTrigger value="signup" data-testid="signup-tab">Sign Up</TabsTrigger>
          </TabsList>

          {/* Sign In Tab */}
          <TabsContent value="signin" className="space-y-4" data-testid="signin-content">
            {/* Social Login */}
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={handleGoogleAuth}
                disabled={isLoading}
                data-testid="google-signin"
              >
                <FaGoogle className="w-4 h-4 mr-3" />
                Continue with Google
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-background px-2 text-muted-foreground">Or continue with email</span>
              </div>
            </div>

            {/* Email/Password Form */}
            <form onSubmit={signinForm.handleSubmit(handleSignin)} className="space-y-4" data-testid="signin-form">
              <div className="space-y-2">
                <Label htmlFor="signin-email">Email Address</Label>
                <Input
                  id="signin-email"
                  type="email"
                  placeholder="you@example.com"
                  {...signinForm.register("email")}
                  data-testid="signin-email"
                />
                {signinForm.formState.errors.email && (
                  <p className="text-sm text-destructive">{signinForm.formState.errors.email.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="signin-password">Password</Label>
                  <Button variant="link" size="sm" className="px-0 h-auto" data-testid="forgot-password">
                    Forgot?
                  </Button>
                </div>
                <Input
                  id="signin-password"
                  type="password"
                  placeholder="Enter your password"
                  {...signinForm.register("password")}
                  data-testid="signin-password"
                />
                {signinForm.formState.errors.password && (
                  <p className="text-sm text-destructive">{signinForm.formState.errors.password.message}</p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={signinForm.watch("remember")}
                  onCheckedChange={(checked) => signinForm.setValue("remember", !!checked)}
                  data-testid="remember-checkbox"
                />
                <Label htmlFor="remember" className="text-sm">Remember me</Label>
              </div>
              <Button 
                type="submit" 
                className="w-full"
                disabled={isLoading}
                data-testid="signin-submit"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </TabsContent>

          {/* Sign Up Tab */}
          <TabsContent value="signup" className="space-y-4" data-testid="signup-content">
            {/* Social Login */}
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={handleGoogleAuth}
                disabled={isLoading}
                data-testid="google-signup"
              >
                <FaGoogle className="w-4 h-4 mr-3" />
                Continue with Google
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-background px-2 text-muted-foreground">Or create account with email</span>
              </div>
            </div>

            {/* Sign Up Form */}
            <form onSubmit={signupForm.handleSubmit(handleSignup)} className="space-y-4" data-testid="signup-form">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    {...signupForm.register("firstName")}
                    data-testid="signup-firstname"
                  />
                  {signupForm.formState.errors.firstName && (
                    <p className="text-sm text-destructive">{signupForm.formState.errors.firstName.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    {...signupForm.register("lastName")}
                    data-testid="signup-lastname"
                  />
                  {signupForm.formState.errors.lastName && (
                    <p className="text-sm text-destructive">{signupForm.formState.errors.lastName.message}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email Address</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  {...signupForm.register("email")}
                  data-testid="signup-email"
                />
                {signupForm.formState.errors.email && (
                  <p className="text-sm text-destructive">{signupForm.formState.errors.email.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="Create a strong password"
                  {...signupForm.register("password")}
                  data-testid="signup-password"
                />
                {signupForm.formState.errors.password && (
                  <p className="text-sm text-destructive">{signupForm.formState.errors.password.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="Confirm your password"
                  {...signupForm.register("confirmPassword")}
                  data-testid="signup-confirm-password"
                />
                {signupForm.formState.errors.confirmPassword && (
                  <p className="text-sm text-destructive">{signupForm.formState.errors.confirmPassword.message}</p>
                )}
              </div>
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="terms"
                  checked={signupForm.watch("terms")}
                  onCheckedChange={(checked) => signupForm.setValue("terms", !!checked)}
                  data-testid="terms-checkbox"
                  className="mt-0.5"
                />
                <Label htmlFor="terms" className="text-sm leading-relaxed">
                  I agree to the{" "}
                  <a href="/terms" className="text-primary hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </a>
                </Label>
              </div>
              {signupForm.formState.errors.terms && (
                <p className="text-sm text-destructive">{signupForm.formState.errors.terms.message}</p>
              )}
              <Button 
                type="submit" 
                className="w-full"
                disabled={isLoading}
                data-testid="signup-submit"
              >
                {isLoading ? "Creating account..." : "Create Account"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        {/* Email Verification Notice */}
        <div className="p-3 rounded-lg bg-accent/10 border border-accent/20" data-testid="email-verification-notice">
          <div className="flex gap-2">
            <AlertCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground">
              Email verification required to post content and interact with posts.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
