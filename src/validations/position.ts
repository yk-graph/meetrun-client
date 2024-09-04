import * as z from 'zod'

export const PositionSchema = z.object({
  position: z.string().nullable().optional(),
})
