'use client'

import Image from 'next/image'

import { HeadingWithSubtitle, UserInfo } from '@/components/common'
import { Post } from '@/types'

interface OrganizerSectionProps {
  post: Post
}

const OrganizerSection = ({ post }: OrganizerSectionProps) => {
  return (
    <div className="pt-[520px] md:pt-[480px] pb-10 w-full md:w-[600px] mx-auto">
      <HeadingWithSubtitle title="募集した人" subtitle="organizer" center />

      {/* アバター */}
      <div className="flex justify-center">
        <div className="relative w-[200px] h-[200px]">
          <Image
            src={post.user.avatar || '/images/common/default-user.png'}
            alt="ユーザー画像"
            fill
            sizes="100%"
            className="rounded-full object-cover"
            priority
          />
        </div>
      </div>

      {/* ユーザー情報 */}
      <div className="mt-4 flex flex-col gap-10">
        <UserInfo
          name={post.user.name}
          gender={post.user.gender}
          age={post.user.age}
          twitter={post.user.twitter}
          facebook={post.user.facebook}
          instagram={post.user.instagram}
          threads={post.user.threads}
        />

        {/* プロフィール */}
        <div className="text-center">
          <h3 className="font-bold">プロフィール</h3>
          <div className="h-[1px] w-10 bg-slate-300 my-1.5 m-auto" />
          <div>{post.user.profile}</div>
        </div>
      </div>
    </div>
  )
}

export default OrganizerSection
