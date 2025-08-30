"use client";

import * as React from "react";
import {
  ChevronsUpDown,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "../ui/sidebar";
import { cn } from "@/lib/utils";
import { Icons } from "../icons";
import { InviteUserButton } from "./invite-user-button";


type Workspace = {
  name: string;
  avatar: string;
  initials: string;
};

const workspaces: Workspace[] = [
  { name: "Acme Inc.", avatar: "/avatars/01.png", initials: "AI" },
  { name: "Monsters Inc.", avatar: "/avatars/02.png", initials: "MI" },
];

export function WorkspaceSwitcher() {
  const [selectedWorkspace, setSelectedWorkspace] = React.useState<Workspace>(
    workspaces[0]
  );
  const { state: sidebarState } = useSidebar();
  const isCollapsed = sidebarState === 'collapsed';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-between h-auto px-2 py-2 text-left",
            isCollapsed && "justify-center px-0",
          )}
        >
          <div className="flex items-center gap-3">
            {isCollapsed ? (
                <Icons.logo className="h-6 w-6"/>
            ) : (
                <>
                <Avatar className="h-8 w-8">
                    <AvatarImage
                    src={`https://avatar.vercel.sh/${selectedWorkspace.name}.png`}
                    alt={selectedWorkspace.name}
                    />
                    <AvatarFallback>{selectedWorkspace.initials}</AvatarFallback>
                </Avatar>
                <span className="font-medium text-sidebar-foreground">{selectedWorkspace.name}</span>
                </>
            )}
          </div>
          <ChevronsUpDown className={cn("h-4 w-4 text-sidebar-foreground/50", isCollapsed && "hidden")} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64" align="start">
        <DropdownMenuLabel>My Workspaces</DropdownMenuLabel>
        <DropdownMenuGroup>
          {workspaces.map((workspace) => (
            <DropdownMenuItem
              key={workspace.name}
              onSelect={() => setSelectedWorkspace(workspace)}
              className="text-sm"
            >
              <Avatar className="mr-2 h-5 w-5">
                <AvatarImage
                  src={`https://avatar.vercel.sh/${workspace.name}.png`}
                  alt={workspace.name}
                />
                <AvatarFallback>{workspace.initials}</AvatarFallback>
              </Avatar>
              {workspace.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Workspace
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
            <InviteUserButton />
            <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Workspace Settings
            </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
