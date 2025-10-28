// app/blog/page.tsx
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, calculateReadingTime } from "@/lib/utils";

// Mock data for demo
const mockPosts = [
  {
    id: "1",
    title: "Getting Started with Next.js 15",
    excerpt: "Learn about the new features in Next.js 15 and how to get started with modern web development.",
    slug: "getting-started-nextjs-15",
    published: true,
    authorName: "John Developer",
    createdAt: new Date("2024-01-15"),
    content: "A comprehensive guide to Next.js 15...",
  },
  {
    id: "2", 
    title: "Building Modern UIs with Tailwind CSS",
    excerpt: "Discover how to create stunning user interfaces using Tailwind CSS utility classes.",
    slug: "building-modern-uis-tailwind",
    published: true,
    authorName: "Sarah Designer",
    createdAt: new Date("2024-01-10"),
    content: "Tailwind CSS makes styling easier...",
  },
  {
    id: "3",
    title: "TypeScript Best Practices",
    excerpt: "Essential TypeScript best practices for writing better, more maintainable code.",
    slug: "typescript-best-practices",
    published: true,
    authorName: "Mike TypeScript",
    createdAt: new Date("2024-01-05"),
    content: "TypeScript helps catch errors early...",
  }
];

'use client';

import Link from 'next/link';
import { trpc } from '@/lib/trpc/client';

export default function BlogPage() {
  const { data: postsData, isLoading, error } = trpc.post.getAll.useQuery({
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
              <Link href="/blog" className="hover:text-primary font-semibold">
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
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Blog Posts</h1>
          <p className="text-muted-foreground">
            Discover our latest articles and insights
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold mb-4">No posts yet</h2>
            <p className="text-muted-foreground mb-6">
              Be the first to create a blog post!
            </p>
            <Link 
              href="/dashboard/new-post"
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Create First Post
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post: any) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="line-clamp-2">
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="hover:text-primary"
                    >
                      {post.title}
                    </Link>
                  </CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>By {post.authorName}</span>
                    <span>{formatDate(new Date(post.createdAt))}</span>
                    <span>{calculateReadingTime(post.content)} min read</span>
                  </div>
                </CardHeader>
                <CardContent>
                  {post.excerpt && (
                    <p className="text-muted-foreground line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>
                  )}
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="text-primary hover:underline"
                  >
                    Read more →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}