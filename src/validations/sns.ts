import * as z from 'zod'

const SnsSchema = z.object({
  twitter: z.string().nullish(),
  facebook: z.string().nullish(),
  instagram: z.string().nullish(),
  threads: z.string().nullish(),
})

export default SnsSchema
