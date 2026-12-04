import { z } from 'zod';

// the :id in the URL arrives as text, so coerce turns it into a number
export const idParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

// ?page=2&limit=5  (both optional; defaults are used when missing)
export const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const createProjectSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
});

export const updateProjectSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100).optional(),
});