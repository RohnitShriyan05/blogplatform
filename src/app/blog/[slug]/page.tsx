// app/blog/[slug]/page.tsx
"use client";

import { trpc } from "@/lib/trpc/client";
import { notFound } from "next/navigation";
import Link from "next/link";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { data: post, isLoading } = trpc.post.getBySlug.useQuery({
    slug: params.slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold">
              BlogPlatform
            </Link>
            <nav className="flex gap-6">
              <Link href="/" className="hover:text-primary">
                Home
              </Link>
              <Link href="/blog" className="hover:text-primary">
                Blog
              </Link>
              <Link href="/dashboard" className="hover:text-primary">
                Dashboard
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <article className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
            <div className="flex items-center gap-4 text-muted-foreground mb-4">
              <span>By {post.authorName}</span>
              <span>•</span>
              <span>{formatDate(post.createdAt)}</span>
              <span>•</span>
              <span>{calculateReadingTime(post.content)} min read</span>
            </div>
            {post.excerpt && (
              <p className="text-xl text-muted-foreground italic">{post.excerpt}</p>
            )}
            <div className="flex flex-wrap gap-2 mt-4">
              {post.categories.map((category) => (
                <span
                  key={category.id}
                  className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                >
                  {category.name}
                </span>
              ))}
            </div>
          </header>

          <Card>
            <CardContent className="p-8">
              <div className="prose max-w-none">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 flex justify-between items-center">
            <Link
              href="/blog"
              className="text-primary hover:underline"
            >
              ← Back to all posts
            </Link>
            <div className="text-sm text-muted-foreground">
              Last updated: {formatDate(post.updatedAt)}
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}   