import * as z from 'zod'

export const CoverImageSchema = z.object({
  coverImage: z.string(),
})
