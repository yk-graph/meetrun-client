'use client'

import { useLayoutEffect, useState } from 'react'

import { HeadingWithSubtitle, Loading } from '@/components/common'
import { PostCardForMeet, PostCarForOrganizer } from '@/components/post'
import { MypagePostWrapper, PostSearchRequirements } from '@/components/mypage'
import { Post } from '@/types/post'
import { SafeUser } from '@/types/safe-user'

interface PostIndexProps {
  title: string
  subTitle: string
  type: 'post' | 'meet' // post: 投稿した運動, meet: エントリーした運動
  user: SafeUser
  posts: Post[] | null
}

const PostIndexSection = ({ title, subTitle, type, user, posts }: PostIndexProps) => {
  const [initPost, setInitPost] = useState<Post[] | null>(null)

  useLayoutEffect(() => {
    if (!posts) return

    // デフォルトでは本日以降のPOSTを表示する
    const now = new Date()
    const initialData = posts.filter((post) => post.startDate >= now)

    setInitPost(initialData)
  }, [posts])

  return (
    <div className="pt-32 pb-10">
      <HeadingWithSubtitle title={subTitle} subtitle={title} />

      <div className="w-full">
        <div className="flex flex-col gap-y-8">
          {/* 検索条件ボタンと条件chips */}
          <PostSearchRequirements />

          {/* POSTカード */}
          {initPost ? (
            initPost.length !== 0 ? (
              <MypagePostWrapper>
                {initPost.map((post) =>
                  type === 'post' ? (
                    // typeがpost -> 自分が投稿した運動のPOSTカードを表示したい = 自分がオーナーのPOSTカードを表示する
                    <PostCarForOrganizer key={post.id} user={user} post={post} />
                  ) : (
                    // typeがmeet -> 自分がエントリーした運動のPOSTカードを表示したい = MeetのPOSTカードを表示する
                    <PostCardForMeet key={post.id} user={user} post={post} />
                  )
                )}
              </MypagePostWrapper>
            ) : (
              <p className="text-lg text-center font-bold">該当するポストはありません</p>
            )
          ) : (
            <Loading />
          )}
        </div>
      </div>
    </div>
  )
}

export default PostIndexSection
