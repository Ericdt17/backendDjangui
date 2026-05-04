import { z } from 'zod';
import { ROLE_USER, ROLE_ADMIN } from '#constants/roles.js';

export const signupSchema = z.object({
  name: z.string().min(1).max(255).trim(),
  email: z.string().max(255).toLowerCase().trim(),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{6,31}$/, 'Invalid phone number')
    .max(32),
  password: z.string().min(8).max(128),
  role: z.enum([ROLE_USER, ROLE_ADMIN]).default(ROLE_USER),
});

export const signinSchema = z.object({
  email: z.string().toLowerCase().trim().optional(),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{6,31}$/, 'Invalid phone number')
    .max(32)
    .optional(),
  password: z.string().min(1).max(255),
}).refine((data) => Boolean(data.email || data.phoneNumber), {
  message: 'email or phoneNumber is required',
});

