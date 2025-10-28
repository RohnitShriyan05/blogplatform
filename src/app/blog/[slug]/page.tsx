'use client';

import Link from 'next/link';
import { trpc } from '@/lib/trpc/client';
import { useParams } from 'next/navigation';

export default function BlogPostPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const { data: post, isLoading, error } = trpc.post.getBySlug.useQuery(
    { slug },
    { enabled: !!slug }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <header className="medium-header">
          <div className="medium-container">
            <nav className="medium-nav">
              <Link href="/" className="medium-logo">BlogPlatform</Link>
              <div className="flex items-center gap-8">
                <Link href="/blog" className="medium-nav-link">← Back to articles</Link>
                <Link href="/dashboard" className="medium-nav-link">Write</Link>
              </div>
            </nav>
          </div>
        </header>
        <main className="py-12">
          <div className="medium-container">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading article...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-white">
        <header className="medium-header">
          <div className="medium-container">
            <nav className="medium-nav">
              <Link href="/" className="medium-logo">BlogPlatform</Link>
              <div className="flex items-center gap-8">
                <Link href="/blog" className="medium-nav-link">← Back to articles</Link>
                <Link href="/dashboard" className="medium-nav-link">Write</Link>
              </div>
            </nav>
          </div>
        </header>
        <main className="py-12">
          <div className="medium-container">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Article not found</h1>
              <p className="text-gray-600 mb-6">The article you're looking for doesn't exist.</p>
              <Link href="/blog">
                <button className="medium-button">Browse all articles</button>
              </Link>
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
              <Link href="/blog" className="medium-nav-link">← Back to articles</Link>
              <Link href="/dashboard" className="medium-nav-link">Write</Link>
              <Link href="/dashboard/new-post">
                <button className="medium-button">Get started</button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="py-12">
        <article className="medium-container max-w-4xl">
          <header className="mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center gap-6 mb-8">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-gray-600">
                  {post.authorName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="font-medium text-gray-900">{post.authorName}</div>
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <time>
                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </time>
                  <span>·</span>
                  <span>{Math.ceil(post.content.length / 1000)} min read</span>
                </div>
              </div>
            </div>

            {post.categories && post.categories.length > 0 && (
              <div className="flex items-center gap-2 mb-8">
                {post.categories.map((category) => (
                  <span
                    key={category.id}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div className="prose-custom max-w-none">
            <div className="text-xl leading-relaxed text-gray-800 whitespace-pre-wrap">
              {post.content}
            </div>
          </div>

          <footer className="border-t border-gray-200 pt-12 mt-16">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span>Like</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span>Comment</span>
                </button>
              </div>

              <div className="flex items-center gap-4">
                <button className="text-gray-600 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
                <button className="text-gray-600 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                </button>
              </div>
            </div>
          </footer>
        </article>
      </main>
    </div>
  );
}
