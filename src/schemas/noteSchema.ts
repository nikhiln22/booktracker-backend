import { z } from "zod";

export const createNoteSchema = z.object({
  content: z
    .string()
    .min(5, "Content must be at least 5 characters")
    .max(1000, "Content too long")
    .refine((val) => val.trim().length >= 5, "Content cannot be just spaces")
    .refine(
      (val) => /[a-zA-Z]/.test(val),
      "Content must contain at least one letter"
    ),
});

export const uuidSchema = z.string().uuid("Invalid UUID format");
