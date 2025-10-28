// lib/trpc/routers/dev-category.ts
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../index";
import { createSlug } from "@/lib/utils";
import { mockCategories } from "@/lib/mock-data";

let categories = [...mockCategories];

export const devCategoryRouter = createTRPCRouter({
  getAll: publicProcedure.query(async () => {
    return categories;
  }),

  getById: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      const category = categories.find(c => c.id === input);
      return category || null;
    }),

  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        slug: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const slug = input.slug || createSlug(input.name);
      const newCategory = {
        id: String(Date.now()),
        name: input.name,
        description: input.description || "",
        slug,
        createdAt: new Date(),
      };
      
      categories.push(newCategory);
      return newCategory;
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().optional(),
        description: z.string().optional(),
        slug: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...updateData } = input;
      const categoryIndex = categories.findIndex(c => c.id === id);
      
      if (categoryIndex === -1) {
        throw new Error("Category not found");
      }
      
      categories[categoryIndex] = {
        ...categories[categoryIndex],
        ...updateData,
      };
      
      return categories[categoryIndex];
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      const categoryIndex = categories.findIndex(c => c.id === input.id);
      
      if (categoryIndex === -1) {
        throw new Error("Category not found");
      }
      
      categories.splice(categoryIndex, 1);
      return { success: true };
    }),
});
