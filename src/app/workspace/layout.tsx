import { WorkspaceGuard } from "@/components/workspace/workspace-guard";

export default function WorkspaceLayout({ children }: LayoutProps<"/workspace">) {
  return <WorkspaceGuard>{children}</WorkspaceGuard>;
}
