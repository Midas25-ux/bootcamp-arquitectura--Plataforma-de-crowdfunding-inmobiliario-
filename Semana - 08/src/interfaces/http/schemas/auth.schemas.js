import { z } from 'zod';

export const registerSchema = z.object({
  email:    z.string().email('Email inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  role:     z.enum(['INVERSOR', 'PROMOTOR', 'ADMIN']),
});

export const loginSchema = z.object({
  email:    z.string().email('Email inválido'),
  password: z.string().min(1, 'La contraseña es obligatoria'),
});
