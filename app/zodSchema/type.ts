import { z } from "zod";

export  const loginSchema = z.object({
   name:z.string().optional(),
  email: z.string().email({ message: "invalid email format" }),
  password: z.string().min(6, { message: "password is min 6 char" }),
});