import * as z from 'zod'

export const GenderSchema = z.object({
  gender: z.string().optional(),
})
