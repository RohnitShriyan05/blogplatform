// lib/trpc/routers/dev-post.ts
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../index";
import { createSlug } from "@/lib/utils";
import { mockPosts } from "@/lib/mock-data";

let posts = [...mockPosts];

export const devPostRouter = createTRPCRouter({
  getAll: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(10),
        published: z.boolean().optional(),
      })
    )
    .query(async ({ input }) => {
      let filteredPosts = posts;
      
      if (input.published !== undefined) {
        filteredPosts = posts.filter(post => post.published === input.published);
      }
      
      return {
        posts: filteredPosts.slice(0, input.limit),
        total: filteredPosts.length,
      };
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const post = posts.find(p => p.slug === input.slug);
      return post || null;
    }),

  getById: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      const post = posts.find(p => p.id === input);
      return post || null;
    }),

  create: publicProcedure
    .input(
      z.object({
        title: z.string().min(1),
        content: z.string().min(1),
        excerpt: z.string().optional(),
        authorName: z.string().min(1),
        published: z.boolean().default(false),
        categoryIds: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const slug = createSlug(input.title);
      const newPost = {
        id: String(Date.now()),
        title: input.title,
        content: input.content,
        excerpt: input.excerpt || "",
        slug,
        published: input.published,
        authorName: input.authorName,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      posts.push(newPost);
      return newPost;
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().optional(),
        content: z.string().optional(),
        excerpt: z.string().optional(),
        authorName: z.string().optional(),
        published: z.boolean().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...updateData } = input;
      const postIndex = posts.findIndex(p => p.id === id);
      
      if (postIndex === -1) {
        throw new Error("Post not found");
      }
      
      posts[postIndex] = {
        ...posts[postIndex],
        ...updateData,
        updatedAt: new Date(),
      };
      
      return posts[postIndex];
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      const postIndex = posts.findIndex(p => p.id === input.id);
      
      if (postIndex === -1) {
        throw new Error("Post not found");
      }
      
      posts.splice(postIndex, 1);
      return { success: true };
    }),
});
