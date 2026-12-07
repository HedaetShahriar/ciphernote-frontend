"use client";

import {
  IconArrowUpRight,
  IconLogout,
  IconPlus,
  IconSettings,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

import { adminNav, mainNav, settingsNav } from "./navigation";

export function WorkspaceCommandMenu({
  open,
  onOpenChange,
  isAdmin,
  onNewNote,
  onSignOut,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isAdmin: boolean;
  onNewNote: () => void;
  onSignOut: () => void;
}) {
  const router = useRouter();

  const goTo = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Quick jump"
      description="Move through the workspace or start a new note."
      className="sm:max-w-xl"
    >
      <Command>
        <CommandInput placeholder="Jump to a page or action…" autoFocus />
        <CommandList className="max-h-[22rem]">
          <CommandEmpty>Nothing matches that.</CommandEmpty>
          <CommandGroup heading="Workspace">
            {mainNav.map((item) => (
              <CommandItem
                key={item.href}
                value={`${item.label} ${item.href}`}
                onSelect={() => goTo(item.href)}
              >
                <item.icon size={16} stroke={1.7} />
                {item.label}
                <IconArrowUpRight
                  size={13}
                  stroke={1.8}
                  className="ml-auto text-muted-foreground"
                />
              </CommandItem>
            ))}
            <CommandItem
              value="settings account preferences"
              onSelect={() => goTo(settingsNav.href)}
            >
              <IconSettings size={16} stroke={1.7} />
              {settingsNav.label}
              <IconArrowUpRight
                size={13}
                stroke={1.8}
                className="ml-auto text-muted-foreground"
              />
            </CommandItem>
          </CommandGroup>

          {isAdmin ? (
            <>
              <CommandSeparator />
              <CommandGroup heading="Administration">
                {adminNav.map((item) => (
                  <CommandItem
                    key={item.href}
                    value={`${item.label} ${item.href}`}
                    onSelect={() => goTo(item.href)}
                  >
                    <item.icon size={16} stroke={1.7} />
                    {item.label}
                    <IconArrowUpRight
                      size={13}
                      stroke={1.8}
                      className="ml-auto text-muted-foreground"
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          ) : null}

          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem
              value="new note write compose"
              onSelect={() => {
                onOpenChange(false);
                onNewNote();
              }}
            >
              <IconPlus size={16} stroke={1.8} />
              New note
            </CommandItem>
            <CommandItem
              value="sign out logout"
              onSelect={() => {
                onOpenChange(false);
                onSignOut();
              }}
            >
              <IconLogout size={16} stroke={1.7} />
              Sign out
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
