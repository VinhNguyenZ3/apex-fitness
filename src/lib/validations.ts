import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

const setSchema = z.object({
  reps: z.number().int().positive().optional(),
  weight: z.number().nonnegative().optional(),
  duration: z.number().nonnegative().optional(),
});

export const workoutLogSchema = z.object({
  workoutId: z.string().cuid(),
  date: z.string().datetime().optional(),
  duration: z.number().int().positive("Duration must be positive"),
  setsData: z.array(setSchema).min(1, "At least one set is required"),
  notes: z.string().max(500).optional(),
});

export const workoutFilterSchema = z.object({
  muscleGroup: z.string().optional(),
  difficulty: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(50).optional().default(12),
});

export const createWorkoutSchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().min(10).max(2000),
  videoUrl: z.string().url().optional().or(z.literal("")).transform(v => v || undefined),
  imageUrl: z.string().url().optional().or(z.literal("")).transform(v => v || undefined),
  muscleGroup: z.enum([
    "CHEST", "BACK", "SHOULDERS", "ARMS", "CORE", "LEGS", "GLUTES", "FULL_BODY", "CARDIO",
  ]),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "ELITE"]),
  isPremium: z.boolean().optional().default(false),
  duration: z.number().int().positive().optional(),
  calories: z.number().int().positive().optional(),
});
