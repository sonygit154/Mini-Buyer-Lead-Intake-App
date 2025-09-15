import { z } from "zod";

export const buyerSchema = z.object({
  fullName: z.string().min(2).max(80),
  phone: z.string().regex(/^[0-9]{10,15}$/, "Phone must be 10–15 digits"),
  email: z.string().email().optional(),
  budgetMin: z.number().int().optional(),
  budgetMax: z.number().int().optional(),
}).refine(
  (data) =>
    !data.budgetMin ||
    !data.budgetMax ||
    data.budgetMax >= data.budgetMin,
  {
    message: "budgetMax must be greater than or equal to budgetMin",
    path: ["budgetMax"],
  }
);