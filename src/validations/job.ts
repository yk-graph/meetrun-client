import * as z from 'zod'

export const JobSchema = z.object({
  jobs: z.array(z.string().optional()),
})
