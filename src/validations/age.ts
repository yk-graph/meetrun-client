import * as z from 'zod'

export const AgeSchema = z.object({
  age: z.string().optional(),
})
