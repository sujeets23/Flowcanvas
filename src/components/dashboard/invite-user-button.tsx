"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Users } from "lucide-react";
import { generateWorkspaceInvite } from "@/ai/flows/generate-workspace-invite";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { DropdownMenuItem } from "../ui/dropdown-menu";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

const InviteUserSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

type InviteUserFormValues = z.infer<typeof InviteUserSchema>;

export function InviteUserButton() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<InviteUserFormValues>({
    resolver: zodResolver(InviteUserSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: InviteUserFormValues) => {
    startTransition(async () => {
      try {
        const result = await generateWorkspaceInvite({
          userEmail: data.email,
          workspaceName: "Acme Inc.",
          workspaceMembers: ["owner@acme.inc", "member1@acme.inc"],
          securityConfiguration: "Only allow users with the acme.inc domain.",
        });

        toast({
          title: result.shouldApprove
            ? "Invitation Sent!"
            : "Review Required",
          description: result.reason,
          variant: result.shouldApprove ? "default" : "destructive",
        });

        if (result.shouldApprove) {
          setOpen(false);
          form.reset();
        }
      } catch (error) {
        toast({
          title: "An Error Occurred",
          description: "Could not process the invitation. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          <Users className="mr-2 h-4 w-4" />
          Invite Users
        </DropdownMenuItem>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Invite a new member</DialogTitle>
          <DialogDescription>
            Enter the email of the person you want to invite. Our AI will check
            if it complies with the workspace security policy.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="name@company.com" {...field} className="pl-9" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Alert>
              <AlertTitle className="font-semibold">Security Policy</AlertTitle>
              <AlertDescription>
                Only users with an `acme.inc` email can be automatically approved.
              </AlertDescription>
            </Alert>
            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Inviting..." : "Send Invitation"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
