// lib/trpc/routers/post.ts
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../index";
import { mockStore } from "@/lib/mock-store";

export const postRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        title: z.string().min(1),
        content: z.string().min(1),
        excerpt: z.string().optional(),
        authorName: z.string().min(1),
        published: z.boolean().default(false),
        categoryIds: z.array(z.string()),
      })
    )
    .mutation(async ({ input }) => {
      return mockStore.posts.create(input);
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().min(1).optional(),
        content: z.string().min(1).optional(),
        excerpt: z.string().optional(),
        authorName: z.string().min(1).optional(),
        published: z.boolean().optional(),
        categoryIds: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      return mockStore.posts.update(input.id, input);
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      return mockStore.posts.delete(input.id);
    }),

  getAll: publicProcedure
    .input(
      z.object({
        published: z.boolean().optional(),
        categorySlug: z.string().optional(),
        limit: z.number().default(10),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input }) => {
      return mockStore.posts.getAll({
        published: input.published,
        limit: input.limit,
        offset: input.offset,
      });
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      return mockStore.posts.getBySlug(input.slug);
    }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return mockStore.posts.getById(input.id);
    }),
});
