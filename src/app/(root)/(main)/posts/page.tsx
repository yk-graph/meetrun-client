import Link from 'next/link'
import type { Post } from '@prisma/client'
import { PrismaClientInitializationError, PrismaClientKnownRequestError } from '@prisma/client/runtime/library'

import { db } from '@/lib/db'
import { SafeUser } from '@/types/safe-user'

type PostIndex = Post & { user: SafeUser }

export default async function PostsPage() {
  // let posts: PostIndex[]

  // try {
  //   posts = await db.post.findMany({
  //     include: {
  //       user: true,
  //     },
  //   })
  // } catch (error: unknown) {
  //   let errorMessages

  //   if (error instanceof PrismaClientInitializationError) {
  //     errorMessages = 'データベースへの接続に失敗しました'
  //   }

  //   if (error instanceof PrismaClientKnownRequestError) {
  //     errorMessages = `何かしらのエラーが発生しました \n エラーコード : ${error.code}`
  //   }

  //   throw new Error(errorMessages)
  // }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Post Page</h1>
      {/* <ul>
        {posts.map((post: PostIndex) => (
          <Link key={post.id} href={`/posts/${post.id}`}>
            <li>
              <h2 className="font-bold">
                {post.title}
                <br />@{post.place}
              </h2>
              <p>owner is... {post.user.name}さん</p>
            </li>
            <hr className="my-2" />
          </Link>
        ))}
      </ul> */}
    </div>
  )
}
