'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { trpc } from '@/app/api/trpc/client';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function NewPostPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();

  const { data: categories = [] } = trpc.category.getAll.useQuery();

  useEffect(() => {
    if (user) {
      setAuthorName(user.username);
    }
  }, [user]);

  // Redirect to login if not authenticated
  if (!user) {
    router.push('/auth/login');
    return null;
  }

  const createPost = trpc.post.create.useMutation({
    onSuccess: () => {
      router.push('/dashboard');
    },
    onError: (error) => {
      console.error('Error creating post:', error);
      alert('Failed to create post. Please try again.');
    },
  });

  const handleSave = async () => {
    if (!title.trim() || !content.trim() || !authorName.trim()) {
      alert('Please fill in title, content, and your username');
      return;
    }
    
    setIsLoading(true);
    try {
      await createPost.mutateAsync({
        title: title.trim(),
        content: content.trim(),
        excerpt: content.trim().substring(0, 200) + '...',
        authorName: authorName.trim(),
        published: true,
        categoryIds: selectedCategories,
      });
    } catch (error) {
      console.error('Failed to create post:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="medium-header">
        <div className="medium-container">
          <nav className="medium-nav">
            <Link href="/" className="medium-logo">BlogPlatform</Link>
            <div className="flex items-center gap-8">
              <Link href="/dashboard" className="medium-nav-link">← Back to dashboard</Link>
              <span className="text-gray-600">Welcome, {user.username}</span>
              <button
                onClick={handleSave}
                disabled={isLoading || !title.trim() || !content.trim() || !authorName.trim()}
                className="medium-button disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Publishing...' : 'Publish'}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-5xl font-bold text-gray-900 placeholder-gray-400 border-none outline-none bg-transparent resize-none mb-4"
            />
            
            <input
              type="text"
              placeholder="Your name (e.g., John Doe)"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="w-full text-lg text-gray-700 placeholder-gray-400 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Categories (optional)</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category: any) => (
                <button
                  key={category.id}
                  onClick={() => toggleCategory(category.id)}
                  className={`px-3 py-2 rounded-full text-sm transition-colors ${
                    selectedCategories.includes(category.id)
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
              {categories.length === 0 && (
                <Link href="/dashboard/new-category" className="text-blue-600 hover:text-blue-800 text-sm">
                  Create your first category →
                </Link>
              )}
            </div>
          </div>

          <div className="prose-custom">
            <textarea
              placeholder="Tell your story..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-96 text-xl text-gray-800 placeholder-gray-400 border-none outline-none bg-transparent resize-none leading-relaxed"
            />
          </div>

          <div className="border-t border-gray-200 pt-8 mt-12">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">
                  {content.length > 0 ? `${content.length} characters` : 'Ready to write'}
                </span>
                {authorName && (
                  <span className="text-sm text-gray-500">
                    by {authorName}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4">
                <Link href="/dashboard">
                  <button className="text-gray-600 hover:text-gray-900">Cancel</button>
                </Link>
                <button
                  onClick={handleSave}
                  disabled={isLoading || !title.trim() || !content.trim() || !authorName.trim()}
                  className="medium-button disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Publishing...' : 'Publish story'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
