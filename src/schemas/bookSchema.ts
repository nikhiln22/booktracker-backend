import { z } from "zod";

export const createBookSchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .refine(
      (val) => /^[a-zA-Z]/.test(val.trim()),
      "Title must start with a letter"
    ),

  author: z
    .string()
    .min(2, "Author must be at least 2 characters")
    .refine(
      (val) => /^[a-zA-Z]/.test(val.trim()),
      "Author must start with a letter"
    ),

  status: z
    .enum(["not_started", "in_progress", "finished"])
    .default("not_started"),
});

export const updateBookSchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .refine(
      (val) => /^[a-zA-Z]/.test(val.trim()),
      "Title must start with a letter"
    )
    .optional(),

  author: z
    .string()
    .min(2, "Author must be at least 2 characters")
    .refine(
      (val) => /^[a-zA-Z]/.test(val.trim()),
      "Author must start with a letter"
    )
    .optional(),

  status: z.enum(["not_started", "in_progress", "finished"]).optional(),
});
