'use client'

import { useCallback, useState } from 'react'

import { HeadingWithSubtitle } from '@/components/common'
import { PostCarForOrganizer, PostCarForUser } from '@/components/post'
import { MypagePostWrapper } from '@/components/profile'
import { Post } from '@/types/post'
import { SafeUser } from '@/types/safe-user'

interface PostIndexProps {
  title: string
  subTitle: string
  type: 'post' | 'meet'
  user: SafeUser
  posts: Post[] | null
}

const PostIndexSection = ({ title, subTitle, type, user, posts }: PostIndexProps) => {
  return (
    <div className="pt-32 pb-10">
      <HeadingWithSubtitle title={subTitle} subtitle={title} />

      <div className="w-full">
        {posts ? (
          <MypagePostWrapper>
            {posts.map((post) =>
              type === 'post' ? (
                <PostCarForOrganizer key={post.id} user={user} post={post} />
              ) : (
                <PostCarForUser key={post.id} user={user} post={post} />
              )
            )}
          </MypagePostWrapper>
        ) : (
          <p className="text-lg text-center font-bold">検索にヒットしたポストがありません</p>
        )}
      </div>
    </div>
  )
}

export default PostIndexSection
