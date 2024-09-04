import * as z from 'zod'

export const CompanySchema = z.object({
  company: z.string().nullable().optional(),
})
