// lib/trpc/client.ts
import { createTRPCReact } from "@trpc/react-query";
import { type AppRouter } from "../../../lib/trpc/routers/index"; // Adjusted the path to match the correct location

export const trpc = createTRPCReact<AppRouter>();