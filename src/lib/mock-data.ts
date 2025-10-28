// src/lib/mock-data.ts
export const mockCategories = [
  { id: "1", name: "Design", description: "UI/UX Design articles", slug: "design", createdAt: new Date() },
  { id: "2", name: "Technology", description: "Latest tech trends", slug: "technology", createdAt: new Date() },
  { id: "3", name: "Programming", description: "Coding tutorials and tips", slug: "programming", createdAt: new Date() },
];

export const mockPosts = [
  {
    id: "1",
    title: "Getting Started with Next.js 15",
    content: `# Getting Started with Next.js 15

Next.js 15 brings exciting new features for building modern web applications.

## What's New

- App Router improvements
- Enhanced performance
- Better developer experience

## Getting Started

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

This will create a new Next.js application with the latest features.`,
    excerpt: "Learn about the new features in Next.js 15 and how to get started with modern web development.",
    slug: "getting-started-nextjs-15",
    published: true,
    authorName: "John Developer",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2", 
    title: "Building Modern UIs with Tailwind CSS",
    content: `# Building Modern UIs with Tailwind CSS

Tailwind CSS is a utility-first CSS framework that makes it easy to build beautiful interfaces.

## Why Tailwind?

- Utility-first approach
- Responsive design made easy
- Great developer experience

## Example

\`\`\`html
<div class="bg-blue-500 text-white p-4 rounded-lg">
  Beautiful button
</div>
\`\`\``,
    excerpt: "Discover how to create stunning user interfaces using Tailwind CSS utility classes.",
    slug: "building-modern-uis-tailwind",
    published: true,
    authorName: "Sarah Designer",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "3",
    title: "TypeScript Best Practices",
    content: `# TypeScript Best Practices

Learn the best practices for writing maintainable TypeScript code.

## Key Points

- Use strict mode
- Leverage type inference
- Create reusable types

## Example

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
}
\`\`\``,
    excerpt: "Essential TypeScript best practices for writing better, more maintainable code.",
    slug: "typescript-best-practices",
    published: false,
    authorName: "Mike TypeScript",
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-05"),
  }
];
