'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function HomePage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      <header className="medium-header">
        <div className="medium-container">
          <nav className="medium-nav">
            <Link href="/" className="medium-logo">BlogPlatform</Link>
            <div className="flex items-center gap-8">
              <Link href="/blog" className="medium-nav-link">Articles</Link>
              {user ? (
                <>
                  <Link href="/dashboard" className="medium-nav-link">Dashboard</Link>
                  <span className="text-gray-600">Welcome, {user.username}</span>
                  <button 
                    onClick={logout}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="medium-nav-link">Sign in</Link>
                  <Link href="/auth/register">
                    <button className="medium-button">Get started</button>
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-20 bg-white">
          <div className="medium-container text-center">
            <h1 className="text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Human<br />stories & ideas
            </h1>
            <p className="text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
              A place to read, write, and deepen your understanding
            </p>
            {user ? (
              <Link href="/dashboard/new-post">
                <button className="medium-button text-xl px-12 py-4">
                  Start writing
                </button>
              </Link>
            ) : (
              <Link href="/auth/register">
                <button className="medium-button text-xl px-12 py-4">
                  Start reading
                </button>
              </Link>
            )}
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="medium-container">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-900 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Write</h3>
                <p className="text-gray-600 leading-relaxed">
                  Share your thoughts and expertise with a community of thoughtful readers.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gray-900 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Read</h3>
                <p className="text-gray-600 leading-relaxed">
                  Discover stories, thinking, and expertise from writers on any topic.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gray-900 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Connect</h3>
                <p className="text-gray-600 leading-relaxed">
                  Join a community of millions of readers and writers building connections.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="medium-container text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {user ? 'Ready to share your story?' : 'Ready to dive deeper into any topic?'}
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              {user ? 'Start writing and connect with readers who care about your ideas.' : 'Join millions of people who turn to BlogPlatform to work through ideas and connect with others.'}
            </p>
            {user ? (
              <Link href="/dashboard/new-post">
                <button className="medium-button text-lg px-8 py-3">
                  Write your story
                </button>
              </Link>
            ) : (
              <Link href="/auth/register">
                <button className="medium-button text-lg px-8 py-3">
                  Get started
                </button>
              </Link>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
