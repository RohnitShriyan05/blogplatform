'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { trpc } from '@/app/api/trpc/client';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const { data: postsData, refetch } = trpc.post.getAll.useQuery({});
  
  const deletePost = trpc.post.delete.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  const handleDelete = async (postId: string, postTitle: string) => {
    if (confirm(`Are you sure you want to delete "${postTitle}"?`)) {
      await deletePost.mutateAsync({ id: postId });
    }
  };

  // Redirect to login if not authenticated
  if (!user) {
    router.push('/auth/login');
    return null;
  }

  const userPosts = postsData?.posts?.filter(post => 
    post.authorName === user.username
  ) || [];

  return (
    <div className="min-h-screen bg-white">
      <header className="medium-header">
        <div className="medium-container">
          <nav className="medium-nav">
            <Link href="/" className="medium-logo">BlogPlatform</Link>
            <div className="flex items-center gap-8">
              <Link href="/blog" className="medium-nav-link">Articles</Link>
              <Link href="/dashboard" className="medium-nav-link font-semibold">Dashboard</Link>
              <span className="text-gray-600">Welcome, {user.username}</span>
              <button 
                onClick={logout}
                className="text-gray-600 hover:text-gray-900"
              >
                Logout
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="py-12">
        <div className="medium-container">
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Your stories</h1>
            <p className="text-xl text-gray-600">Draft, publish and manage your articles</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 mb-12">
            <div className="medium-card p-8">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Write a story</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Share your ideas, experiences, and expertise with our community of thoughtful readers.
              </p>
              <Link href="/dashboard/new-post">
                <button className="medium-button">Start writing</button>
              </Link>
            </div>

            <div className="medium-card p-8">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Organize with topics</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Create categories to help readers discover your content and keep your stories organized.
              </p>
              <Link href="/dashboard/new-category">
                <button className="medium-button-outline">Manage categories</button>
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Your articles ({userPosts.length})</h2>
            
            {userPosts.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No stories yet</h3>
                <p className="text-gray-600 mb-6">Your published articles will appear here.</p>
                <Link href="/dashboard/new-post">
                  <button className="medium-button">Write your first story</button>
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {userPosts.map((post: any) => (
                  <div key={post.id} className="medium-card p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <Link href={`/blog/${post.slug}`}>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-gray-700 transition-colors">
                            {post.title}
                          </h3>
                        </Link>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {post.excerpt || post.content.substring(0, 150) + '...'}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <time>
                            {new Date(post.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </time>
                          <span>·</span>
                          <span>{Math.ceil(post.content.length / 1000)} min read</span>
                          {post.categories && post.categories.length > 0 && (
                            <>
                              <span>·</span>
                              <span>{post.categories[0].name}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 ml-6">
                        <Link href={`/dashboard/edit-post/${post.id}`}>
                          <button className="text-blue-600 hover:text-blue-800 transition-colors">
                            Edit
                          </button>
                        </Link>
                        <button 
                          onClick={() => handleDelete(post.id, post.title)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
