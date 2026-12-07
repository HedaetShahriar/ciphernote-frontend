"use client";

import { IconLogout } from "@tabler/icons-react";

import { Separator } from "@/components/ui/separator";
import {
  Avatar,
  Badge,
  Button,
  RoleBadge,
} from "@/components/ui-kit";
import { formatDate } from "@/lib/format";
import type { User } from "@/lib/types";

export function AccountSummary({
  user,
  signingOut,
  onSignOut,
}: {
  user: User;
  signingOut: boolean;
  onSignOut: () => void;
}) {
  return (
    <section className="rounded-[1.35rem] border border-line bg-paper-raised p-6">
      <div className="flex items-start gap-3">
        <Avatar name={user.name} size="lg" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-ink">{user.name}</p>
          <p className="mt-0.5 truncate text-[12px] text-muted-foreground">
            {user.email}
          </p>
          <div className="mt-2">
            <RoleBadge role={user.role} />
          </div>
        </div>
      </div>

      <Separator className="my-5" />

      <div className="flex items-center justify-between gap-3 text-[12px]">
        <span className="text-muted-foreground">Member since</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft">
          {formatDate(user.createdAt)}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-[12px] text-muted-foreground">Interests</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {user.interests.length > 0 ? (
            user.interests.map((interest) => (
              <Badge key={interest} tone="outline">
                {interest}
              </Badge>
            ))
          ) : (
            <span className="text-[11px] text-muted-foreground">
              No interests yet
            </span>
          )}
        </div>
      </div>

      <Separator className="my-5" />

      <Button
        variant="secondary"
        className="w-full"
        onClick={onSignOut}
        loading={signingOut}
        iconLeft={<IconLogout size={15} stroke={1.8} />}
      >
        Sign out
      </Button>
    </section>
  );
}
