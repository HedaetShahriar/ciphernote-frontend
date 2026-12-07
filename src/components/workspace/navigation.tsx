import {
  IconCompass,
  IconNotebook,
  IconSettings,
  IconUsers,
  IconWorld,
  type Icon,
} from "@tabler/icons-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

export const sectionLabels: Record<string, string> = {
  notes: "Notes",
  journal: "Journal",
  interests: "Interests",
  people: "People",
  settings: "Settings",
};

export interface NavItemConfig {
  href: string;
  label: string;
  icon: Icon;
}

export const mainNav: readonly NavItemConfig[] = [
  { href: "/workspace/notes", label: "Notes", icon: IconNotebook },
  { href: "/workspace/journal", label: "Journal", icon: IconWorld },
];

export const adminNav: readonly NavItemConfig[] = [
  { href: "/workspace/interests", label: "Interests", icon: IconCompass },
  { href: "/workspace/people", label: "People", icon: IconUsers },
];

export const settingsNav: NavItemConfig = {
  href: "/workspace/settings",
  label: "Settings",
  icon: IconSettings,
};

export function NavLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItemConfig;
  pathname: string;
  onNavigate: () => void;
}) {
  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors duration-200",
        active
          ? "bg-cream font-medium text-forest"
          : "text-cream/60 hover:bg-cream/[0.06] hover:text-cream",
      )}
    >
      <Icon
        size={17}
        stroke={active ? 1.9 : 1.6}
        className={
          active ? "text-forest" : "text-cream/55 group-hover:text-cream/80"
        }
      />
      <span className="flex-1">{item.label}</span>
      {active ? <span className="size-1.5 rounded-full bg-lime-deep" /> : null}
    </Link>
  );
}
