import * as z from 'zod'

export const ActiveAreaSchema = z.object({
  prefectures: z.array(z.number()),
  cities: z.array(z.number()),
})
