import { z } from 'zod';

export const crearProyectoSchema = z.object({
  titulo:           z.string().min(5, 'El título debe tener al menos 5 caracteres'),
  descripcion:      z.string().min(20, 'La descripción debe tener al menos 20 caracteres'),
  metaFinanciacion: z.number().min(10_000_000, 'La meta mínima es 10.000.000'),
  tipo:             z.enum(['ARRIENDO', 'VENTA', 'PLUSVALIA']),
});

export const registrarInversionSchema = z.object({
  inversorId: z.string().min(1, 'inversorId es obligatorio'),
  monto:      z.number().min(500_000, 'El monto mínimo es 500.000'),
});
