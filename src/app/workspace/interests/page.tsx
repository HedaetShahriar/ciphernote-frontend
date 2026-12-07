import type { Metadata } from "next";

import { AdminGate } from "@/components/admin-gate";
import { InterestsView } from "@/features/interests/interests-view";

export const instant = false;

export const metadata: Metadata = {
  title: "Interests",
};

export default function InterestsPage() {
  return (
    <AdminGate>
      <InterestsView />
    </AdminGate>
  );
}
