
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
  Mail, 
  Lock, 
  AlertCircle,
  CheckCircle,
  User as UserIcon
} from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { trackEvent } from "@/lib/analytics";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface AuthModalProps {
  onClose: () => void;
  defaultTab?: "signin" | "signup";
}

const signinSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  remember: z.boolean().optional(),
});

const signupSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  username: z.string().min(3, "Username must be at least 3 characters"),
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
  const { toast } = useToast();

  const signinForm = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      username: "",
      password: "",
      remember: false,
    },
  });

  const signupForm = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const signinMutation = useMutation({
    mutationFn: async (data: SigninFormData) => {
      return await apiRequest("POST", "/api/login", data);
    },
    onSuccess: () => {
      toast({
        title: "Sign in successful",
        description: "Welcome back to Achek News!",
      });
      trackEvent('auth', 'email_signin', 'success');
      window.location.reload();
    },
    onError: () => {
      toast({
        title: "Sign in failed",
        description: "Invalid credentials. Please try again.",
        variant: "destructive",
      });
      trackEvent('auth', 'email_signin', 'error');
    },
  });

  const signupMutation = useMutation({
    mutationFn: async (data: SignupFormData) => {
      return await apiRequest("POST", "/api/register", data);
    },
    onSuccess: () => {
      toast({
        title: "Account created",
        description: "Please check your email to verify your account.",
      });
      trackEvent('auth', 'email_signup', 'success');
      window.location.reload();
    },
    onError: (error: any) => {
      toast({
        title: "Sign up failed",
        description: error.message || "Failed to create account. Please try again.",
        variant: "destructive",
      });
      trackEvent('auth', 'email_signup', 'error');
    },
  });

  const handleGoogleAuth = () => {
    trackEvent('auth', 'google_auth', activeTab);
    window.location.href = "/api/auth/google";
  };

  const handleSignin = (data: SigninFormData) => {
    signinMutation.mutate(data);
  };

  const handleSignup = (data: SignupFormData) => {
    signupMutation.mutate(data);
  };

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-md bg-card border-2 border-primary/20" data-testid="auth-modal">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl text-foreground">Welcome Back</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="close-auth-modal">
              <X className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">Sign in to access all features</p>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-muted" data-testid="auth-tabs">
            <TabsTrigger value="signin" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="signin-tab">Sign In</TabsTrigger>
            <TabsTrigger value="signup" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="signup-tab">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="space-y-4" data-testid="signin-content">
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full border-2 border-primary/30 hover:bg-primary/10"
                onClick={handleGoogleAuth}
                type="button"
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
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <form onSubmit={signinForm.handleSubmit(handleSignin)} className="space-y-4" data-testid="signin-form">
              <div className="space-y-2">
                <Label htmlFor="signin-username" className="text-foreground font-medium">Username</Label>
                <Input
                  id="signin-username"
                  placeholder="calebosky"
                  {...signinForm.register("username")}
                  className="bg-card border-2 border-input text-foreground placeholder:text-muted-foreground"
                  data-testid="signin-username"
                />
                {signinForm.formState.errors.username && (
                  <p className="text-sm text-destructive">{signinForm.formState.errors.username.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="signin-password" className="text-foreground">Password</Label>
                  <Button variant="link" size="sm" className="px-0 h-auto text-primary" data-testid="forgot-password">
                    Forgot?
                  </Button>
                </div>
                <Input
                  id="signin-password"
                  type="password"
                  placeholder="Enter your password"
                  {...signinForm.register("password")}
                  className="bg-card border-2 border-input text-foreground"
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
                <Label htmlFor="remember" className="text-sm text-foreground">Remember me</Label>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90"
                disabled={signinMutation.isPending}
                data-testid="signin-submit"
              >
                {signinMutation.isPending ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup" className="space-y-4" data-testid="signup-content">
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full border-2 border-primary/30 hover:bg-primary/10"
                onClick={handleGoogleAuth}
                type="button"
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
                <span className="bg-card px-2 text-muted-foreground">Or create account</span>
              </div>
            </div>

            <form onSubmit={signupForm.handleSubmit(handleSignup)} className="space-y-4" data-testid="signup-form">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-foreground">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    {...signupForm.register("firstName")}
                    className="bg-background border-2 border-muted text-foreground"
                    data-testid="signup-firstname"
                  />
                  {signupForm.formState.errors.firstName && (
                    <p className="text-sm text-destructive">{signupForm.formState.errors.firstName.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-foreground">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    {...signupForm.register("lastName")}
                    className="bg-background border-2 border-muted text-foreground"
                    data-testid="signup-lastname"
                  />
                  {signupForm.formState.errors.lastName && (
                    <p className="text-sm text-destructive">{signupForm.formState.errors.lastName.message}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-username" className="text-foreground">Username</Label>
                <Input
                  id="signup-username"
                  placeholder="johndoe"
                  {...signupForm.register("username")}
                  className="bg-background border-2 border-muted text-foreground"
                  data-testid="signup-username"
                />
                {signupForm.formState.errors.username && (
                  <p className="text-sm text-destructive">{signupForm.formState.errors.username.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-email" className="text-foreground">Email Address</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  {...signupForm.register("email")}
                  className="bg-background border-2 border-muted text-foreground"
                  data-testid="signup-email"
                />
                {signupForm.formState.errors.email && (
                  <p className="text-sm text-destructive">{signupForm.formState.errors.email.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password" className="text-foreground">Password</Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="Create a strong password"
                  {...signupForm.register("password")}
                  className="bg-background border-2 border-muted text-foreground"
                  data-testid="signup-password"
                />
                {signupForm.formState.errors.password && (
                  <p className="text-sm text-destructive">{signupForm.formState.errors.password.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password" className="text-foreground">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="Confirm your password"
                  {...signupForm.register("confirmPassword")}
                  className="bg-background border-2 border-muted text-foreground"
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
                <Label htmlFor="terms" className="text-sm leading-relaxed text-foreground">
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
                className="w-full bg-primary hover:bg-primary/90"
                disabled={signupMutation.isPending}
                data-testid="signup-submit"
              >
                {signupMutation.isPending ? "Creating account..." : "Create Account"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="p-3 rounded-lg bg-accent/10 border border-accent/20" data-testid="email-verification-notice">
          <div className="flex gap-2">
            <AlertCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
            <p className="text-xs text-foreground">
              Email verification required to post content. You can browse without verification.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
