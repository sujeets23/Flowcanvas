import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FilePlus2, PlayCircle, Rocket } from "lucide-react";
import Image from "next/image";

const quickActions = [
  {
    title: "Create New Page",
    description: "Start with a blank canvas.",
    icon: <FilePlus2 className="h-6 w-6" />,
    href: "#",
  },
  {
    title: "Onboarding Guide",
    description: "Learn how to use Flowcanvas.",
    icon: <Rocket className="h-6 w-6" />,
    href: "#",
  },
  {
    title: "Watch Tutorial",
    description: "See Flowcanvas in action.",
    icon: <PlayCircle className="h-6 w-6" />,
    href: "#",
  },
];

const recentPages = [
  {
    title: "Q3 Product Roadmap",
    lastEdited: "2 hours ago",
    image: "https://picsum.photos/400/200?random=1",
    hint: "roadmap charts"
  },
  {
    title: "Weekly Sync Notes",
    lastEdited: "1 day ago",
    image: "https://picsum.photos/400/200?random=2",
    hint: "meeting notes"
  },
  {
    title: "New Feature Brainstorm",
    lastEdited: "3 days ago",
    image: "https://picsum.photos/400/200?random=3",
    hint: "brainstorm ideas"
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
        <p className="text-muted-foreground">
          Here&apos;s a look at what&apos;s happening in your workspace.
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold tracking-tight mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {quickActions.map((action) => (
            <Card key={action.title} className="flex flex-col justify-between hover:shadow-md transition-shadow">
              <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
                <div className="bg-secondary p-3 rounded-lg text-accent">
                    {action.icon}
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{action.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold tracking-tight mb-4">Recent Pages</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentPages.map((page) => (
            <Card key={page.title} className="overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="relative h-40 w-full">
                    <Image src={page.image} alt={page.title} layout="fill" objectFit="cover" data-ai-hint={page.hint} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              <CardHeader>
                <CardTitle className="truncate">{page.title}</CardTitle>
                <CardDescription>Last edited {page.lastEdited}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full">View Page</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
