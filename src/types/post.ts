import { Meet as PrismaMeet, PostCategory, Post as PrismaPost, User } from '@prisma/client'

type Meet = PrismaMeet & {
  user: User
}

export type Post = PrismaPost & {
  user: User
  postCategories: PostCategory[]
  meets: Meet[]
}
