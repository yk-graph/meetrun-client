'use client'

import Image from 'next/image'
import Link from 'next/link'

import { FormWrapper } from '@/components/profile'
import { getSafeUserById } from '@/services/user'
import { Post } from '@/types/post'
import { SafeUser } from '@/types/safe-user'

interface PostAttendeesProps {
  post: Post
}

const PostAttendees = ({ post }: PostAttendeesProps) => {
  return (
    <FormWrapper headerLabel="参加者一覧">
      <div className="flex flex-col gap-y-2 w-64 m-auto">
        {post.meets.map((meet) => (
          <Link href={`/users/${meet.userId}`} key={meet.userId} className="flex items-center gap-x-4">
            <div className="relative w-10 h-10 flex-shrink-0">
              <Image
                src={meet.user.avatar || '/images/common/default-user.png'}
                className="rounded-full object-cover cursor-pointer border border-white/25"
                alt={meet.user.name || 'avatar'}
                fill
                sizes="100%"
              />
            </div>
            <p>{meet.user.name} さん</p>
          </Link>
        ))}
      </div>
    </FormWrapper>
  )
}

export default PostAttendees
