'use client';

import Link from 'next/link';
import { trpc } from '@/app/api/trpc/client';

export default function BlogPage() {
  const { data: postsData, isLoading, error } = trpc.post.getAll.useQuery({
    published: true,
    limit: 20,
    offset: 0,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <header className="medium-header">
          <div className="medium-container">
            <nav className="medium-nav">
              <Link href="/" className="medium-logo">BlogPlatform</Link>
              <div className="flex items-center gap-8">
                <Link href="/blog" className="medium-nav-link font-semibold">Articles</Link>
                <Link href="/dashboard" className="medium-nav-link">Write</Link>
                <Link href="/dashboard/new-post">
                  <button className="medium-button">Get started</button>
                </Link>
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

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <header className="medium-header">
          <div className="medium-container">
            <nav className="medium-nav">
              <Link href="/" className="medium-logo">BlogPlatform</Link>
              <div className="flex items-center gap-8">
                <Link href="/blog" className="medium-nav-link font-semibold">Articles</Link>
                <Link href="/dashboard" className="medium-nav-link">Write</Link>
                <Link href="/dashboard/new-post">
                  <button className="medium-button">Get started</button>
                </Link>
              </div>
            </nav>
          </div>
        </header>
        <main className="py-12">
          <div className="medium-container">
            <div className="text-center">
              <p className="text-red-600">Error loading articles. Please try again later.</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const posts = postsData?.posts || [];

  return (
    <div className="min-h-screen bg-white">
      <header className="medium-header">
        <div className="medium-container">
          <nav className="medium-nav">
            <Link href="/" className="medium-logo">BlogPlatform</Link>
            <div className="flex items-center gap-8">
              <Link href="/blog" className="medium-nav-link font-semibold">Articles</Link>
              <Link href="/dashboard" className="medium-nav-link">Write</Link>
              <Link href="/dashboard/new-post">
                <button className="medium-button">Get started</button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="py-12">
        <div className="medium-container">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Stories worth reading</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover thoughtful writing from writers on any topic, every day.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No stories yet</h3>
              <p className="text-gray-600 mb-6">Be the first to share your story with the community.</p>
              <Link href="/dashboard/new-post">
                <button className="medium-button">Write the first story</button>
              </Link>
            </div>
          ) : (
            <div className="space-y-12">
              {posts.map((post: any) => (
                <article key={post.id} className="medium-card p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-lg font-semibold text-gray-600">
                        {post.authorName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="font-medium text-gray-900">{post.authorName}</span>
                        <span className="text-gray-500">·</span>
                        <time className="text-gray-500">
                          {new Date(post.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </time>
                      </div>
                      
                      <Link href={`/blog/${post.slug}`}>
                        <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-gray-700 transition-colors">
                          {post.title}
                        </h2>
                      </Link>
                      
                      <p className="text-gray-600 text-lg leading-relaxed mb-4">
                        {post.excerpt || post.content.substring(0, 200) + '...'}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {post.categories && post.categories.length > 0 && (
                            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                              {post.categories[0].name}
                            </span>
                          )}
                          <span className="text-gray-500 text-sm">
                            {Math.ceil(post.content.length / 1000)} min read
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-4 text-gray-500">
                          <button className="hover:text-gray-700 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          </button>
                          <button className="hover:text-gray-700 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                          </button>
                          <button className="hover:text-gray-700 transition-colors">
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
        </div>
      </main>
    </div>
  );
}
