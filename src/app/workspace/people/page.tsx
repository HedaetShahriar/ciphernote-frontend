import type { Metadata } from "next";

import { AdminGate } from "@/components/admin-gate";
import { PeopleView } from "@/features/people/people-view";

export const instant = false;

export const metadata: Metadata = {
  title: "People",
};

export default function PeoplePage() {
  return (
    <AdminGate>
      <PeopleView />
    </AdminGate>
  );
}
