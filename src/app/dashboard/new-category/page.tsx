'use client';

import Link from 'next/link';
import { useState } from 'react';
import { trpc } from '@/lib/trpc/client';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function NewCategoryPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();

  const { data: categories = [] } = trpc.category.getAll.useQuery();

  // Redirect to login if not authenticated
  if (!user) {
    router.push('/auth/login');
    return null;
  }

  const createCategory = trpc.category.create.useMutation({
    onSuccess: () => {
      router.push('/dashboard');
    },
    onError: (error) => {
      console.error('Error creating category:', error);
      alert('Failed to create category. Please try again.');
    },
  });

  const handleSave = async () => {
    if (!name.trim()) {
      alert('Please enter a category name');
      return;
    }
    
    setIsLoading(true);
    try {
      await createCategory.mutateAsync({
        name: name.trim(),
        description: description.trim(),
      });
    } catch (error) {
      console.error('Failed to create category:', error);
    } finally {
      setIsLoading(false);
    }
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
                disabled={isLoading || !name.trim()}
                className="medium-button disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Creating...' : 'Create category'}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="py-12">
        <div className="medium-container max-w-2xl">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Create a new category</h1>
            <p className="text-xl text-gray-600">
              Organize your content and help readers discover stories by topic.
            </p>
          </div>

          <div className="medium-card p-8">
            <div className="space-y-8">
              <div>
                <label htmlFor="name" className="block text-lg font-semibold text-gray-900 mb-3">
                  Category name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="e.g., Technology, Lifestyle, Business"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 text-lg border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-lg font-semibold text-gray-900 mb-3">
                  Description (optional)
                </label>
                <textarea
                  id="description"
                  placeholder="Describe what this category is about..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 text-lg border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                />
              </div>

              <div className="border-t border-gray-200 pt-8">
                <div className="flex items-center justify-between">
                  <Link href="/dashboard">
                    <button className="text-gray-600 hover:text-gray-900 text-lg">Cancel</button>
                  </Link>
                  <button
                    onClick={handleSave}
                    disabled={isLoading || !name.trim()}
                    className="medium-button disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Creating...' : 'Create category'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Existing categories</h2>
            <div className="space-y-4">
              {categories.length > 0 ? (
                categories.map((category) => (
                  <div key={category.id} className="medium-card p-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                      {category.description && (
                        <p className="text-gray-600">{category.description}</p>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No categories yet. Create your first one above!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
