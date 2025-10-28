// lib/trpc/routers/category.ts
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../index";
import { mockStore } from "@/lib/mock-store";

export const categoryRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(1),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      return mockStore.categories.create(input);
    }),

  getAll: publicProcedure.query(async () => {
    return mockStore.categories.getAll();
  }),
});
