import * as z from 'zod'
import { PostStatus } from '@prisma/client'

const PostStatusSchema = z.object({
  postId: z.string(),
  status: z.enum([PostStatus.OPEN, PostStatus.DRAFT, PostStatus.FIX, PostStatus.DONE, PostStatus.CANCEL]),
})

export default PostStatusSchema
