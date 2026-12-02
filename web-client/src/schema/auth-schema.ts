import { z } from "zod";



const emailSchema = z.email();
const usernameSchema = z
  .string()
  .min(3)
  .max(30)
  .regex(/^[a-zA-Z0-9._]+$/);

export const LoginSchema = z.object({
  identity: z
    .string()
    .min(1, { message: "Identity is required" })
    .pipe(
      z.union([emailSchema, usernameSchema], {
        message: "Must be a valid email or username",
      })
    ),
  password: z.string().min(1, { message: "Password is required" }),
});
export const RegisterSchema = LoginSchema.extend({username : z.string().min(1, { message: "Username is required"})})

export type LoginPayload = z.infer<typeof LoginSchema>;
export type RegisterPayload = z.infer<typeof RegisterSchema>