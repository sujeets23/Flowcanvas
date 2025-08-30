import Image from "next/image";
import { AuthForm } from "@/components/auth/auth-form";
import { Icons } from "@/components/icons";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function Home() {
  const features = [
    "Block-based editor",
    "Realtime collaboration",
    "Workspace management",
    "AI-powered invitations",
    "Light & Dark modes",
    "Fully responsive",
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">Flowcanvas</span>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="space-y-6">
              <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                Where ideas take shape and collaboration flows.
              </h1>
              <p className="text-lg text-muted-foreground">
                Flowcanvas is your team’s new hub. A Notion-like collaborative
                workspace for creating and organizing content in editable blocks,
                with realtime sync and AI-powered features.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card className="max-w-md justify-self-center lg:justify-self-end">
              <CardHeader className="text-center">
                <CardTitle>Get Started</CardTitle>
                <CardDescription>
                  Sign in or create an account to begin.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AuthForm />
              </CardContent>
            </Card>
          </div>

          <div className="mt-24">
            <div className="relative overflow-hidden rounded-lg border bg-card shadow-lg">
              <Image
                src="https://picsum.photos/1200/600"
                alt="Flowcanvas dashboard preview"
                width={1200}
                height={600}
                className="object-cover"
                data-ai-hint="dashboard preview"
              />
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </div>
        </div>
      </main>

      <footer className="container mx-auto mt-auto border-t py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Flowcanvas. All rights reserved.</p>
      </footer>
    </div>
  );
}
