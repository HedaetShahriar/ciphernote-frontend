"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { PageHeader } from "@/components/ui-kit";
import { useAuth, useRequiredUser } from "@/lib/auth-context";

import { AccessForm } from "./components/access-form";
import { AccountSummary } from "./components/account-summary";
import { ProfileForm } from "./components/profile-form";

export function SettingsView() {
  const router = useRouter();
  const { setUser, logout } = useAuth();
  const user = useRequiredUser();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    await logout();
    router.replace("/");
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your profile and sign-in details."
      />

      <div className="mt-7 grid gap-6 xl:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="grid content-start gap-6">
          <ProfileForm key={`profile-${user.id}`} user={user} onSaved={setUser} />
          <AccessForm key={`access-${user.id}`} user={user} onSaved={setUser} />
        </div>

        <div className="grid content-start gap-6 xl:sticky xl:top-8 xl:self-start">
          <AccountSummary
            user={user}
            signingOut={signingOut}
            onSignOut={() => void handleSignOut()}
          />
        </div>
      </div>
    </div>
  );
}
