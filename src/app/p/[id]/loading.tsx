import { Brand } from "@/components/brand";
import { PostSkeleton } from "@/features/posts/components/post-skeleton";

export default function PublicPostLoading() {
  return (
    <div className="min-h-[100svh]">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Brand />
      </header>
      <main className="mx-auto w-full max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <PostSkeleton />
      </main>
    </div>
  );
}
