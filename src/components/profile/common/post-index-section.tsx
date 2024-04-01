'use client'

import { useCallback, useState } from 'react'

import { HeadingWithSubtitle } from '@/components/common'
import { PostCard, PostWrapper } from '@/components/post'
import { Post } from '@/types/post'
import { SafeUser } from '@/types/safe-user'

interface PostIndexProps {
  title: string
  subTitle: string
  user: SafeUser
  posts: Post[] | null
}

const PostIndexSection = ({ title, subTitle, user, posts }: PostIndexProps) => {
  return (
    <div className="pt-32 pb-10">
      <HeadingWithSubtitle title={subTitle} subtitle={title} />

      <div className="w-full">
        {posts ? (
          <PostWrapper>
            {posts.map((post) => (
              <PostCard key={post.id} user={user} post={post} />
            ))}
          </PostWrapper>
        ) : (
          <p className="text-lg text-center font-bold">検索にヒットしたポストがありません</p>
        )}
      </div>
    </div>
  )
}

export default PostIndexSection
