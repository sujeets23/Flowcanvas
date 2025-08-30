"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Github,
  KeyRound,
  Mail,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

export function AuthForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAuthAction = (action: "Sign In" | "Sign Up" | "Google") => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: `Simulating ${action}`,
        description: "Redirecting to your dashboard...",
      });
      router.push("/dashboard");
    }, 1000);
  };

  const GoogleSignInButton = () => (
    <Button
      variant="outline"
      className="w-full"
      onClick={() => handleAuthAction("Google")}
      disabled={isSubmitting}
    >
      <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 381.5 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-72.2 72.2C297.1 115.7 274.6 104 248 104c-73.8 0-134.3 60.5-134.3 134.3s60.5 134.3 134.3 134.3c84.3 0 115.7-60.5 120.2-90.8H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
      Sign in with Google
    </Button>
  );

  return (
    <Tabs defaultValue="signin" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="signin">Sign In</TabsTrigger>
        <TabsTrigger value="signup">Sign Up</TabsTrigger>
      </TabsList>
      <TabsContent value="signin">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email-signin">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email-signin" type="email" placeholder="m@example.com" required className="pl-9" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password-signin">Password</Label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="password-signin" type="password" required className="pl-9" />
            </div>
          </div>
          <Button
            type="submit"
            className="w-full"
            onClick={() => handleAuthAction("Sign In")}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing In..." : "Sign In"}
          </Button>
          <div className="relative">
            <Separator className="my-4" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 bg-card text-muted-foreground text-sm">OR</div>
          </div>
          <GoogleSignInButton />
        </div>
      </TabsContent>
      <TabsContent value="signup">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name-signup">Full Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="name-signup" placeholder="Your Name" required className="pl-9" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email-signup">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email-signup" type="email" placeholder="m@example.com" required className="pl-9" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password-signup">Password</Label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="password-signup" type="password" required className="pl-9" />
            </div>
          </div>
          <Button
            type="submit"
            className="w-full"
            onClick={() => handleAuthAction("Sign Up")}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>
        </div>
      </TabsContent>
    </Tabs>
  );
}
