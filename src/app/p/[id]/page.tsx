import type { Metadata } from "next";

import { PublicPostView } from "@/features/posts/public-post-view";

export const instant = false;

export const metadata: Metadata = {
  title: "A public post",
  description: "A post shared from Ciphernote.",
};

export default async function PublicPostPage({
  params,
}: PageProps<"/p/[id]">) {
  const { id } = await params;

  return <PublicPostView postId={id} />;
}
