"use client";

import { IconMenu2 } from "@tabler/icons-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { Brand } from "@/components/brand";
import { IconButton } from "@/components/ui-kit";
import { useAuth } from "@/lib/auth-context";
import { requestNewNote } from "@/lib/events";
import type { User } from "@/lib/types";

import { WorkspaceCommandMenu } from "./workspace/command-menu";
import { LocalDay } from "./workspace/local-day";
import { sectionLabels } from "./workspace/navigation";
import { SidebarContent } from "./workspace/sidebar-content";

export function WorkspaceShell({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((current) => !current);
      }
    };

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  const handleNewNote = () => {
    requestNewNote();
    setMenuOpen(false);

    if (pathname !== "/workspace/notes") {
      router.push("/workspace/notes");
    }
  };

  const handleLogout = async () => {
    setSigningOut(true);
    await logout();
    router.replace("/");
  };

  const segment = pathname.split("/")[2] ?? "notes";
  const section = sectionLabels[segment] ?? "Workspace";

  const sidebar = (
    <SidebarContent
      user={user}
      pathname={pathname}
      onNewNote={handleNewNote}
      onSignOut={() => void handleLogout()}
      signingOut={signingOut}
      onNavigate={() => setMenuOpen(false)}
      onCommand={() => {
        setMenuOpen(false);
        setCommandOpen(true);
      }}
      onClose={menuOpen ? () => setMenuOpen(false) : undefined}
    />
  );

  return (
    <div className="min-h-[100svh] lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)]">
      <aside className="grain-dark sticky top-0 hidden h-svh flex-col border-r border-cream/10 p-5 text-cream lg:flex">
        {sidebar}
      </aside>

      <header className="grain-dark sticky top-0 z-40 flex h-16 items-center justify-between border-b border-cream/10 px-4 text-cream lg:hidden">
        <Brand tone="dark" href="/workspace/notes" />
        <IconButton
          tone="onDark"
          label="Open navigation"
          onClick={() => setMenuOpen(true)}
        >
          <IconMenu2 size={18} stroke={1.7} />
        </IconButton>
      </header>

      <WorkspaceCommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        isAdmin={user.role === "Admin"}
        onNewNote={handleNewNote}
        onSignOut={() => void handleLogout()}
      />

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="grain-dark w-[19rem] max-w-[86vw] border-cream/10 p-5 text-cream"
        >
          <SheetTitle className="sr-only">Workspace navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Move between notes, the journal, administration, and settings.
          </SheetDescription>
          {sidebar}
        </SheetContent>
      </Sheet>

      <div className="min-w-0">
        <main className="mx-auto w-full max-w-[84rem] px-5 pb-16 pt-5 md:px-9 lg:px-12 lg:pb-20 lg:pt-8">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              Workspace / {section}
            </span>
            <div className="flex items-center gap-3 sm:gap-5">
              <LocalDay />
            </div>
          </div>

          <div className="pt-7 lg:pt-9">{children}</div>

          <footer className="mt-16 flex items-center justify-between gap-4 border-t border-line pt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
            <span>Ciphernote</span>
            <span>Notes · Journal</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
