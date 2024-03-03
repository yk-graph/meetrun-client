import * as z from 'zod'

const CoverImageSchema = z.object({
  coverImage: z.string(),
})

export default CoverImageSchema
