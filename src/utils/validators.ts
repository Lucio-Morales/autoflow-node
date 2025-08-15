import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  full_name: z.string().min(2),
  role: z.enum(['admin', 'client']).optional().default('client'),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
