import * as z from 'zod'

export const SnsSchema = z.object({
  twitter: z.string().nullable().optional(),
  facebook: z.string().nullable().optional(),
  instagram: z.string().nullable().optional(),
  threads: z.string().nullable().optional(),
})
