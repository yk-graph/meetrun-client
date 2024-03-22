import { PostCategory, Post as PrismaPost, User } from '@prisma/client'

export type Post = PrismaPost & {
  user: User
  postCategories: PostCategory[]
}
