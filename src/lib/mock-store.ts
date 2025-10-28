// lib/mock-store.ts
export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  authorName: string;
  slug: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
  categoryIds: string[];
  categories?: Category[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

// In-memory store
let posts: Post[] = [
  {
    id: '1',
    title: 'Welcome to Our Blogging Platform',
    content: 'This is a sample post to demonstrate our new Medium-style blogging platform. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    excerpt: 'This is a sample post to demonstrate our new Medium-style blogging platform.',
    authorName: 'Platform Admin',
    slug: 'welcome-to-our-blogging-platform',
    published: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    categoryIds: ['tech'],
    categories: [{ id: 'tech', name: 'Technology', slug: 'technology', createdAt: new Date(), updatedAt: new Date() }]
  },
  {
    id: '2',
    title: 'The Future of Web Development',
    content: 'Web development is constantly evolving with new technologies and frameworks. In this post, we explore the latest trends and what to expect in the coming years. From AI integration to improved user experiences, the future looks bright for web developers.',
    excerpt: 'Web development is constantly evolving with new technologies and frameworks.',
    authorName: 'Tech Writer',
    slug: 'the-future-of-web-development',
    published: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    categoryIds: ['tech'],
    categories: [{ id: 'tech', name: 'Technology', slug: 'technology', createdAt: new Date(), updatedAt: new Date() }]
  }
];

let categories: Category[] = [
  {
    id: 'tech',
    name: 'Technology',
    slug: 'technology',
    description: 'Articles about technology and innovation',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    slug: 'lifestyle',
    description: 'Lifestyle and personal development articles',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'business',
    name: 'Business',
    slug: 'business',
    description: 'Business and entrepreneurship content',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const mockStore = {
  posts: {
    getAll: (filters?: { published?: boolean; limit?: number; offset?: number }) => {
      let filteredPosts = posts;
      
      if (filters?.published !== undefined) {
        filteredPosts = posts.filter(p => p.published === filters.published);
      }
      
      const start = filters?.offset || 0;
      const end = start + (filters?.limit || filteredPosts.length);
      
      return {
        posts: filteredPosts.slice(start, end).map(post => ({
          ...post,
          categories: categories.filter(cat => post.categoryIds.includes(cat.id))
        })),
        total: filteredPosts.length
      };
    },
    
    getBySlug: (slug: string) => {
      const post = posts.find(p => p.slug === slug);
      if (!post) return null;
      
      return {
        ...post,
        categories: categories.filter(cat => post.categoryIds.includes(cat.id))
      };
    },
    
    getById: (id: string) => {
      const post = posts.find(p => p.id === id);
      if (!post) return null;
      
      return {
        ...post,
        categories: categories.filter(cat => post.categoryIds.includes(cat.id))
      };
    },
    
    update: (id: string, data: Partial<{
      title: string;
      content: string;
      excerpt?: string;
      authorName: string;
      published: boolean;
      categoryIds: string[];
    }>) => {
      const postIndex = posts.findIndex(p => p.id === id);
      if (postIndex === -1) return null;
      
      const updatedData: any = { ...data };
      if (data.title) {
        updatedData.slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      }
      
      posts[postIndex] = {
        ...posts[postIndex],
        ...updatedData,
        updatedAt: new Date(),
      };
      
      return {
        ...posts[postIndex],
        categories: categories.filter(cat => posts[postIndex].categoryIds.includes(cat.id))
      };
    },
    
    delete: (id: string) => {
      const postIndex = posts.findIndex(p => p.id === id);
      if (postIndex === -1) return false;
      
      posts.splice(postIndex, 1);
      return true;
    },
    
    create: (data: {
      title: string;
      content: string;
      excerpt?: string;
      authorName: string;
      published: boolean;
      categoryIds: string[];
    }) => {
      const slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const newPost: Post = {
        id: Date.now().toString(),
        ...data,
        slug,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      posts.unshift(newPost);
      return newPost;
    }
  },
  
  categories: {
    getAll: () => categories,
    
    create: (data: { name: string; description?: string }) => {
      const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const newCategory: Category = {
        id: Date.now().toString(),
        ...data,
        slug,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      categories.push(newCategory);
      return newCategory;
    }
  }
};
