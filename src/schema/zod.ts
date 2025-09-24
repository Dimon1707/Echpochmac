import { z } from "zod";

const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const signInSchema = z.object({
    email: z.string()
        .min(1, { message: "Email is required" })
        .refine((val) => emailRegex.test(val), { message: "Invalid email" }),
    password: z.string()
        .min(1, { message: "Password is required" })
        .min(8, { message: "Password must be more than 8 characters" })
        .max(32, { message: "Password must be less than 32 characters" }),
});
