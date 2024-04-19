'use client'

import { useLayoutEffect } from 'react'

import { HeadingWithSubtitle, Loading } from '@/components/common'
import { MypagePostWrapper, PostSearchRequirements } from '@/components/mypage'
import { PostCarForOrganizer, PostCardForMeet } from '@/components/post'
import { useMypagePost } from '@/stores'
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
  const { setInitialPosts, filteredPost, filterPost } = useMypagePost()

  useLayoutEffect(() => {
    // POSTがない場合 -> 初期状態のnullのまま※何も処理しない | POSTがある場合 -> 本日以降のPOSTを表示するzustandの関数をcallする
    if (!posts) return

    // fetchした全てのPOSTデータを保持する処理
    setInitialPosts(posts)

    // デフォルトでは募集中の投稿ステータスの全てのPOSTを表示する
    filterPost({
      dateSearchTerm: 'afterNow',
      statusSearchTerm: 'OPEN',
    })
  }, [posts])

  return (
    <div className="pt-32 pb-10">
      <HeadingWithSubtitle title={subTitle} subtitle={title} />

      <div className="w-full">
        <div className="flex flex-col gap-y-8">
          {/* 検索条件ボタンと条件chips */}
          <PostSearchRequirements />

          {/* POSTカード */}
          {filteredPost ? (
            filteredPost.length !== 0 ? (
              <MypagePostWrapper>
                {filteredPost.map((post) =>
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
