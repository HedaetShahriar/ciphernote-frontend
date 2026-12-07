import { IconLogout, IconPlus, IconSearch, IconX } from "@tabler/icons-react";

import { Brand } from "@/components/brand";
import { Avatar, Button, IconButton } from "@/components/ui-kit";
import type { User } from "@/lib/types";

import {
  adminNav,
  mainNav,
  NavLink,
  settingsNav,
} from "./navigation";

export function SidebarContent({
  user,
  pathname,
  onNewNote,
  onSignOut,
  signingOut,
  onNavigate,
  onCommand,
  onClose,
}: {
  user: User;
  pathname: string;
  onNewNote: () => void;
  onSignOut: () => void;
  signingOut: boolean;
  onNavigate: () => void;
  onCommand: () => void;
  onClose?: () => void;
}) {
  const isAdmin = user.role === "Admin";

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between gap-3">
        <Brand tone="dark" href="/workspace/notes" />
        {onClose ? (
          <IconButton
            tone="onDark"
            label="Close navigation"
            onClick={onClose}
            tooltip={false}
          >
            <IconX size={16} stroke={1.8} />
          </IconButton>
        ) : null}
      </div>

      <Button
        variant="accent"
        className="mt-7 w-full justify-start"
        onClick={onNewNote}
        iconLeft={<IconPlus size={17} stroke={2} />}
      >
        New note
      </Button>

      <button
        type="button"
        onClick={onCommand}
        className="mt-2 flex w-full items-center gap-2 rounded-xl border border-cream/10 bg-cream/[0.03] px-3 py-2.5 text-left text-[12px] text-cream/55 transition-colors hover:border-cream/20 hover:bg-cream/[0.06] hover:text-cream/70"
      >
        <IconSearch size={14} stroke={1.8} />
        <span className="flex-1">Quick jump</span>
        <kbd className="rounded border border-cream/15 px-1.5 py-0.5 font-mono text-[8px] tracking-[0.08em] text-cream/55">
          ⌘K
        </kbd>
      </button>

      <div className="scroll-slim mt-5 min-h-0 flex-1 overflow-y-auto pr-1">
        <p className="px-3 font-mono text-[8.5px] uppercase tracking-[0.22em] text-cream/55">
          Workspace
        </p>
        <nav className="mt-2 grid gap-1" aria-label="Workspace">
          {mainNav.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          ))}
        </nav>

        {isAdmin ? (
          <div className="mt-7">
            <p className="px-3 font-mono text-[8.5px] uppercase tracking-[0.22em] text-cream/55">
              Administration
            </p>
            <nav className="mt-2 grid gap-1" aria-label="Administration">
              {adminNav.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onNavigate={onNavigate}
                />
              ))}
            </nav>
          </div>
        ) : null}
      </div>

      <div className="mt-5 border-t border-cream/10 pt-4">
        <nav aria-label="Account">
          <NavLink
            item={settingsNav}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        </nav>

        <div className="mt-2 flex items-center gap-2.5 rounded-xl px-2 py-2">
          <Avatar name={user.name} size="md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-medium text-cream">
              {user.name}
            </p>
            <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-cream/55">
              {user.role}
            </p>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            disabled={signingOut}
            aria-label="Sign out"
            title="Sign out"
            className="grid size-8 shrink-0 place-items-center rounded-full text-cream/55 transition-colors hover:bg-cream/10 hover:text-cream disabled:opacity-40"
          >
            <IconLogout size={16} stroke={1.7} />
          </button>
        </div>
      </div>
    </div>
  );
}
