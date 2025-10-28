'use client';

import Link from 'next/link';
import { trpc } from '@/lib/trpc/client';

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

export default function BlogPage() {
  // Use tRPC to get real posts, but fall back to mock data for demo
  const { data: postsData, isLoading, error } = trpc.post.getAll.useQuery({
    published: true,
    limit: 50,
    offset: 0
  });
  
  // Extract posts array from the response or use mock data
  const posts = postsData?.posts || mockPosts;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <header className="medium-header">
          <div className="medium-container">
            <nav className="medium-nav">
              <Link href="/" className="medium-logo">BlogPlatform</Link>
              <div className="flex items-center gap-8">
                <Link href="/" className="medium-nav-link">Home</Link>
                <Link href="/blog" className="medium-nav-link font-semibold">Blog</Link>
                <Link href="/dashboard" className="medium-nav-link">Dashboard</Link>
              </div>
            </nav>
          </div>
        </header>
        <main className="py-12">
          <div className="medium-container">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading articles...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="medium-header">
        <div className="medium-container">
          <nav className="medium-nav">
            <Link href="/" className="medium-logo">BlogPlatform</Link>
            <div className="flex items-center gap-8">
              <Link href="/" className="medium-nav-link">Home</Link>
              <Link href="/blog" className="medium-nav-link font-semibold">Blog</Link>
              <Link href="/dashboard" className="medium-nav-link">Dashboard</Link>
              <Link href="/dashboard/new-post">
                <button className="medium-button">Write</button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="py-12">
        <div className="medium-container">
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Stories</h1>
            <p className="text-xl text-gray-600">
              Discover thoughtful writing on topics that matter
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">No stories yet</h2>
              <p className="text-xl text-gray-600 mb-8">
                Be the first to share your thoughts with the world.
              </p>
              <Link href="/dashboard/new-post">
                <button className="medium-button">Write your first story</button>
              </Link>
            </div>
          ) : (
            <div className="space-y-12">
              {posts.map((post: any) => (
                <article key={post.id} className="border-b border-gray-200 pb-12">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-lg font-semibold text-gray-600">
                        {post.authorName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="mb-4">
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                          <span className="font-medium text-gray-900">{post.authorName}</span>
                          <span>·</span>
                          <time>
                            {new Date(post.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </time>
                          <span>·</span>
                          <span>{Math.ceil(post.content.length / 1000)} min read</span>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
                          <Link 
                            href={`/blog/${post.slug}`}
                            className="hover:text-gray-700 transition-colors"
                          >
                            {post.title}
                          </Link>
                        </h2>
                        {post.excerpt && (
                          <p className="text-lg text-gray-600 leading-relaxed">
                            {post.excerpt}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <Link 
                          href={`/blog/${post.slug}`}
                          className="text-green-700 hover:text-green-800 font-medium"
                        >
                          Read story
                        </Link>
                        <div className="flex items-center gap-4 text-gray-400">
                          <button className="hover:text-gray-600 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          </button>
                          <button className="hover:text-gray-600 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                          </button>
                          <button className="hover:text-gray-600 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to start writing?</h3>
              <p className="text-lg text-gray-600 mb-6">
                Join our community of writers and share your story with the world.
              </p>
              <Link href="/dashboard/new-post">
                <button className="medium-button">Start writing</button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
