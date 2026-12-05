import { z } from 'zod';

export const registerSchema = z
    .object({
        fullName: z
            .string()
            .trim()
            .min(2, 'Full name must be at least 2 characters long')
            .max(100, 'Full name must not exceed 100 characters'),

        email: z
            .string()
            .trim()
            .email('Please provide a valid email address')
            .transform((value) => value.toLowerCase()),

        phone: z
            .string()
            .trim()
            .regex(
                /^\+[1-9]\d{7,14}$/,
                'Phone number must be in international E.164 format',
            )
            .optional(),

        password: z
            .string()
            .min(8, 'Password must be at least 8 characters long')
            .refine(
                (value) => new TextEncoder().encode(value).length <= 1024,
                'Password must not exceed 1024 UTF-8 bytes',
            ),
    })
    .strict();

export type RegisterInput = z.infer<typeof registerSchema>;